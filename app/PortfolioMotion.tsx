"use client";

import { useEffect } from "react";

const clamp = (value: number, minimum: number, maximum: number) =>
  Math.min(Math.max(value, minimum), maximum);

const sectionOrder = ["top", "work", "archive", "about", "contact"] as const;

const labelReplacements = new Map([
  ["Selected work", "Featured work"],
  ["Skip to selected work", "Skip to featured work"],
  ["View selected work", "View featured work"],
  ["Selected case studies", "Featured case studies"],
  ["Selected archive", "Archive"],
]);

export default function PortfolioMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const revealItems = Array.from(
      document.querySelectorAll<HTMLElement>(".site-page--home :is([data-reveal],main>section>header,#archive>div>a,#about>div:first-child,#about section,.brand-home-manifesto>*,#top>dl>div)"),
    );
    const sideIndex = document.querySelector<HTMLElement>("[data-side-index]");
    const sectionLinks = Array.from(
      document.querySelectorAll<HTMLAnchorElement>("[data-section-link]"),
    );
    const sections = sectionOrder
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));
    const counterCurrent = document.querySelector<HTMLElement>(
      "[data-section-counter-current]",
    );

    const restoredLabels: Array<[HTMLElement, string]> = [];
    document.querySelectorAll<HTMLElement>(".site-page *").forEach((element) => {
      if (element.children.length > 0) return;
      const current = element.textContent?.trim() ?? "";
      const replacement = labelReplacements.get(current);
      if (!replacement) return;
      restoredLabels.push([element, element.textContent ?? current]);
      element.textContent = replacement;
    });

    root.classList.add("motion-enabled");

    if (reduceMotion.matches) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      root.classList.add("motion-reduced");
    }

    let activeSection = "";
    let counterTimer: number | undefined;

    const setActiveSection = (id: string, animate = true) => {
      if (!sectionOrder.includes(id as (typeof sectionOrder)[number])) return;
      if (activeSection === id) return;

      activeSection = id;
      sideIndex?.setAttribute("data-active-section", id);

      sectionLinks.forEach((link) => {
        const isActive = link.dataset.sectionLink === id;
        if (isActive) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });

      const index = sectionOrder.indexOf(id as (typeof sectionOrder)[number]) + 1;
      if (counterCurrent) {
        window.clearTimeout(counterTimer);
        counterCurrent.classList.remove("is-changing");

        if (animate && !reduceMotion.matches) {
          requestAnimationFrame(() => {
            counterCurrent.textContent = String(index).padStart(2, "0");
            counterCurrent.classList.add("is-changing");
            counterTimer = window.setTimeout(
              () => counterCurrent.classList.remove("is-changing"),
              380,
            );
          });
        } else {
          counterCurrent.textContent = String(index).padStart(2, "0");
        }
      }
    };

    let scrollFrame = 0;
    const updateActiveFromScroll = () => {
      scrollFrame = 0;
      if (!sections.length) return;

      const readingLine = window.innerHeight * 0.36;
      let current = sections[0];

      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= readingLine) {
          current = section;
        }
      });

      const pageBottom = window.scrollY + window.innerHeight;
      if (pageBottom >= document.documentElement.scrollHeight - 4) {
        current = sections[sections.length - 1];
      }

      setActiveSection(current.id);
    };

    const queueSectionUpdate = () => {
      if (scrollFrame) return;
      scrollFrame = window.requestAnimationFrame(updateActiveFromScroll);
    };

    sectionLinks.forEach((link) => {
      const handleClick = () => {
        const target = link.dataset.sectionLink;
        if (target) setActiveSection(target);
      };

      link.addEventListener("click", handleClick);
      link.dataset.sectionReady = "true";
    });

    window.addEventListener("scroll", queueSectionUpdate, { passive: true });
    window.addEventListener("resize", queueSectionUpdate);
    updateActiveFromScroll();

    let revealObserver: IntersectionObserver | null = null;

    if (!reduceMotion.matches) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          let order = 0;
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            const el = entry.target as HTMLElement;
            el.classList.remove("ddw-wait");
            if (el.getBoundingClientRect().top > innerHeight*.28 && !el.matches(":focus-within")) {
              const rise = innerWidth < 700 ? 40 : 60;
              const motion = el.animate([
                {opacity:0,translate:`0 ${rise}px`},
                {opacity:.18,translate:`0 ${rise*.55}px`,offset:.25},
                {opacity:1,translate:"0 0"}
              ],{duration:1250,delay:Math.min(order++,3)*110,easing:"cubic-bezier(.22,.55,.3,1)",fill:"backwards"});
              el.addEventListener("focusin",()=>motion.finish(),{once:true});
            }
            revealObserver?.unobserve(entry.target);
          });
        },
        {
          threshold: 0,
          rootMargin: `0px 0px -${Math.round(innerHeight*.12)}px 0px`,
        },
      );

      revealItems.forEach((item) => {
        const bounds = item.getBoundingClientRect();
        if (bounds.top < window.innerHeight * 0.96 && bounds.bottom > 0) {
          item.classList.add("is-visible");
        } else {
          item.classList.add("ddw-wait");
          revealObserver?.observe(item);
        }
      });
    }

    const cleanups: Array<() => void> = [];

    const menu = document.querySelector<HTMLElement>(".site-page--home aside.tab");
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
      cleanups.push(()=>{controller.abort();window.clearTimeout(timer);});
    }

    if (!reduceMotion.matches && finePointer.matches) {
      const magneticItems = Array.from(
        document.querySelectorAll<HTMLElement>("[data-magnetic]"),
      );

      magneticItems.forEach((item) => {
        const handleMove = (event: PointerEvent) => {
          const bounds = item.getBoundingClientRect();
          const relativeX = event.clientX - (bounds.left + bounds.width / 2);
          const relativeY = event.clientY - (bounds.top + bounds.height / 2);
          const x = clamp((relativeX / bounds.width) * 30, -15, 15);
          const y = clamp((relativeY / bounds.height) * 30, -15, 15);

          item.style.setProperty("--mag-x", `${x.toFixed(2)}px`);
          item.style.setProperty("--mag-y", `${y.toFixed(2)}px`);
          item.setAttribute("data-magnetic-active", "true");
        };

        const handleLeave = () => {
          item.style.setProperty("--mag-x", "0px");
          item.style.setProperty("--mag-y", "0px");
          item.removeAttribute("data-magnetic-active");
        };

        item.addEventListener("pointermove", handleMove);
        item.addEventListener("pointerleave", handleLeave);
        item.addEventListener("blur", handleLeave, true);

        cleanups.push(() => {
          item.removeEventListener("pointermove", handleMove);
          item.removeEventListener("pointerleave", handleLeave);
          item.removeEventListener("blur", handleLeave, true);
        });
      });
    }

    return () => {
      revealObserver?.disconnect();
      cleanups.forEach((cleanup) => cleanup());
      window.removeEventListener("scroll", queueSectionUpdate);
      window.removeEventListener("resize", queueSectionUpdate);
      if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
      window.clearTimeout(counterTimer);
      sectionLinks.forEach((link) => {
        link.removeAttribute("data-section-ready");
      });
      restoredLabels.forEach(([element, original]) => {
        element.textContent = original;
      });
      root.classList.remove("motion-enabled", "motion-reduced");
    };
  }, []);

  return null;
}
