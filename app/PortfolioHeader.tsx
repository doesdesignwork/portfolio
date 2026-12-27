"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import styles from "./home.module.css";

const sideSections = [
  ["top", "Introduction"],
  ["work", "Featured work"],
  ["archive", "Archive"],
  ["about", "Experience"],
  ["contact", "Contact"],
] as const;

export default function PortfolioHeader({ cv = false }: { cv?: boolean }) {
  const menuRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const menu = menuRef.current;
    const toggle = menu?.querySelector("button");
    const panel = menu?.querySelector<HTMLElement>("#index");
    if (menu && toggle && panel) {
      const controller = new AbortController();
      const options = {signal:controller.signal};
      let timer: number | undefined;
      let hover = false;
      const show = (open:boolean, byHover=false) => {
        window.clearTimeout(timer);
        hover = open && byHover;
        menu.classList.toggle("open",open);
        panel.inert = !open;
        toggle.setAttribute("aria-expanded",String(open));
        toggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");
      };
      menu.addEventListener("pointerenter",e=>{
        if(e.pointerType!=="mouse")return;
        window.clearTimeout(timer);
        if(panel.inert)timer=window.setTimeout(()=>show(true,true),90);
      },options);
      menu.addEventListener("pointerleave",()=>{
        window.clearTimeout(timer);
        if(hover) timer=window.setTimeout(()=>{
          if(!menu.querySelector(":focus-visible"))show(false);
        },260);
      },options);
      toggle.addEventListener("click",()=>show(panel.inert),options);
      document.addEventListener("click",e=>{
        if(e.target instanceof Element && (!menu.contains(e.target)||e.target.closest("a")))show(false);
      },options);
      document.addEventListener("keydown",e=>{
        if(e.key==="Escape"&&!panel.inert){toggle.focus();show(false);}
      },options);
      menu.addEventListener("focusout",e=>{
        if(!menu.contains(e.relatedTarget as Node)&&!menu.matches(":hover"))show(false);
      },options);
      return () => { controller.abort(); window.clearTimeout(timer); };
    }


  }, []);
  return (
    <>
      <header className={`${styles.header} brand-header`}>
        <Link
          className={`${styles.wordmark} brand-wordmark`}
          href={cv ? "/" : "#showreel"}
          aria-label="Gerard Teo, portfolio home"
        >
          <Image
            src="/assets/g-image.webp"
            alt=""
            width={48}
            height={48}
            sizes="48px"
            priority
          />
        </Link>
        <a className="workstatus" href="mailto:g@doesdesignwork.com" aria-label="Available for work"><span className="roll" aria-hidden="true" /></a>
        <nav aria-label="Primary navigation">
          <Link href="/cv/" aria-current={cv ? "page" : undefined}>CV</Link>
          <Link href={cv ? "/#contact" : "#contact"}>Contact</Link>
        </nav>
      </header>
      <aside ref={menuRef} className="tab" aria-label="Page index">
        <button type="button" aria-expanded="false" aria-controls="index" aria-label="Open navigation">
          <span className="edge" aria-hidden="true"><i /></span>
        </button>
        <div id="index" inert>
          <nav aria-label={cv ? "Portfolio sections" : "On this page"}>
            {sideSections.map(([id,label],index) => (
              <Link key={id} href={cv ? `/#${id}` : `#${id}`} data-section-link={id}>
                <small>0{index+1}</small>{label}
              </Link>
            ))}
            {!cv && <Link className="mobile" href="/cv/">View CV →</Link>}
          </nav>
        </div>
      </aside>
    </>
  );
}
