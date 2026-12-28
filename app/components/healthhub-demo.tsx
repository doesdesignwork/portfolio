"use client";

import { useEffect, useId, useRef, useState } from "react";
import styles from "./healthhub-demo.module.css";

type IconName = "info" | "search" | "back" | "close" | "report" | "check" | "refresh" | "arrow" | "user" | "activity";

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/></>,
    search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></>,
    back: <path d="m14 5-7 7 7 7"/>,
    close: <path d="m6 6 12 12M18 6 6 18"/>,
    report: <><path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6M9 16h6"/></>,
    check: <><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></>,
    refresh: <><path d="M20 10a8 8 0 1 0-2 7M20 4v6h-6"/></>,
    arrow: <path d="M5 12h14m-6-6 6 6-6 6"/>,
    user: <><circle cx="12" cy="8" r="3"/><path d="M5 20v-2a7 7 0 0 1 14 0v2"/></>,
    activity: <path d="M3 12h5l3-7 3 14 3-7h4"/>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

export default function HealthHubDemo() {
  const id = useId();
  const [mode, setMode] = useState<"original" | "concept">("concept");
  const [view, setView] = useState<"list" | "detail">("list");
  const [filter, setFilter] = useState<"all" | "lab">("all");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [read, setRead] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const reportRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const listScroll = useRef(0);
  const searchId = id + "-search";
  const termId = id + "-term";
  const normalized = query.trim().toLowerCase();
  const matchesLab = !normalized || ["hba1c", "hb a1c", "a1c", "blood glucose", "blood sugar", "lab", "endocrine", "test"].some((text) => text.includes(normalized));
  const matchesVisit = filter === "all" && (!normalized || ["consultation", "visit", "summary", "outpatient"].some((text) => text.includes(normalized)));

  useEffect(() => {
    if (open) closeRef.current?.focus();
    else if (triggerRef.current) {
      triggerRef.current.focus();
      triggerRef.current = null;
    }
  }, [open]);

  useEffect(() => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollTop = view === "detail" ? 0 : listScroll.current;
  }, [view]);

  function showDefinition(event: React.MouseEvent<HTMLButtonElement>) {
    triggerRef.current = event.currentTarget;
    setOpen(true);
    setRead(true);
  }
  function closeDefinition() {
    setOpen(false);
  }
  function changeMode(next: "original" | "concept") {
    setMode(next);
    setOpen(false);
    setRead(false);
  }
  function reset() {
    listScroll.current = 0;
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
    setMode("concept"); setView("list"); setFilter("all"); setQuery(""); setOpen(false); setRead(false);
  }
  const term = mode === "concept" ? (
    <button type="button" className={styles.term} onClick={showDefinition} aria-haspopup="dialog" data-hh-term>
      HbA1c <Icon name="info" size={18} />
    </button>
  ) : <span className={styles.plainTerm}>HbA1c</span>;

  return (
    <div className={styles.demo} data-healthhub-demo data-no-scroll-motion="true">
      <div className={styles.demoBar}>
        <span>Interactive concept</span>
        <button type="button" className={styles.reset} onClick={reset} aria-label="Restart HealthHub demo"><Icon name="refresh" size={18}/> Reset</button>
      </div>
      <div className={styles.switch} role="group" aria-label="Compare original and redesigned interaction">
        <button type="button" aria-pressed={mode === "original"} onClick={() => changeMode("original")}>Before</button>
        <button type="button" aria-pressed={mode === "concept"} onClick={() => changeMode("concept")}>With explanations</button>
      </div>

      <div className={styles.device}>
        <div className={styles.hardwareDetails} aria-hidden="true">
          <span className={styles.actionButton}/><span className={styles.volumeUp}/><span className={styles.volumeDown}/><span className={styles.powerButton}/>
        </div>
        <div className={styles.app} inert={open || undefined} data-device-screen>
          <div className={styles.statusBar} aria-hidden="true">
            <span>9:41</span><span className={styles.cameraIsland}><i/></span>
            <svg viewBox="0 0 58 16" width="58" height="16" fill="currentColor">
              <rect x="0" y="11" width="3" height="4" rx="1"/><rect x="5" y="8" width="3" height="7" rx="1"/><rect x="10" y="4" width="3" height="11" rx="1"/><rect x="15" y="1" width="3" height="14" rx="1"/>
              <path d="M23 5a11 11 0 0 1 15 0l-2 2a8 8 0 0 0-11 0zM26 9a6 6 0 0 1 9 0l-2 2a3 3 0 0 0-5 0z"/><circle cx="30.5" cy="13" r="1.4"/>
              <rect x="42" y="3" width="13" height="10" rx="2" fill="none" stroke="currentColor"/><rect x="44" y="5" width="9" height="6" rx="1"/><path d="M56 6h2v4h-2z"/>
            </svg>
          </div>
          <div className={styles.appTop}>
            {view === "detail" ? <button type="button" className={styles.iconButton} aria-label="Back to health reports" onClick={() => { setView("list"); requestAnimationFrame(() => reportRef.current?.focus({preventScroll:true})); }}><Icon name="back"/></button> : <div className={styles.appMark}><Icon name="activity" size={22}/></div>}
            <span className={styles.appBrand}>Health<span>Hub</span></span>
            <span className={styles.profile} aria-label="Sample patient"><Icon name="user" size={19}/></span>
          </div>
          <div className={styles.appContent} ref={scrollRef} tabIndex={0} role="region" aria-label="Scrollable sample report content">
            {view === "list" ? <>
              <div className={styles.screenHeading}>
                <h4>Health Reports</h4>
                <p>Sample patient · Fictional records</p>
              </div>
              {mode === "concept" && <div className={styles.hint}>
                <Icon name="info" size={20}/>
                <p><strong>Did you know?</strong> Tap a dotted term to see a plain-language explanation.</p>
              </div>}
              <label className={styles.search} htmlFor={searchId}>
                <Icon name="search" size={19}/>
                <input id={searchId} placeholder="Search health reports" value={query} onChange={(e) => setQuery(e.target.value)} type="search" aria-label="Search sample health reports"/>
              </label>
              <div className={styles.filters} role="group" aria-label="Filter sample health reports">
                <button type="button" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>All records</button>
                <button type="button" aria-pressed={filter === "lab"} onClick={() => setFilter("lab")}>Lab results</button>
              </div>
              <h5 className={styles.subhead}>Recent records</h5>
              {matchesLab && <article className={styles.result} aria-label="Fictional HbA1c lab result">
                <div className={styles.resultTop}><span>Blood test</span><span>12 Jun 2026</span></div>
                {term}
                <div className={styles.valueLine}><strong>5.6<span>%</span></strong><div>Sample result<br/><span>Illustrative value</span></div></div>
                <button ref={reportRef} className={styles.reportButton} type="button" onClick={() => {listScroll.current = scrollRef.current?.scrollTop ?? 0; setView("detail");}}>View lab report <Icon name="arrow" size={19}/></button>
              </article>}
              {matchesVisit && <div className={styles.visit}><Icon name="report" size={23}/><div><strong>Visit summary</strong><span>Outpatient · 10 Jun 2026</span></div></div>}
              {!matchesLab && !matchesVisit && <div className={styles.empty}><Icon name="search" size={25}/><strong>No matching sample reports</strong><p>Try HbA1c or clear your search.</p><button type="button" onClick={() => {setQuery(""); setFilter("all");}}>Clear search</button></div>}
            </> : <>
              <div className={styles.screenHeading}><h4>Lab Report Details</h4><p>Sample patient · Fictional record</p></div>
              <div className={styles.detailInfo}><span className={styles.category}>Endocrine function</span><p>12 Jun 2026 · Blood test</p><p>Sample clinic</p></div>
              {mode === "concept" && <div className={styles.hint}><Icon name="info"/><p>Tap the clinical term to learn what it means.</p></div>}
              <article className={styles.result}>
                <div className={styles.resultTop}><span>Test result</span><span>Sample</span></div>
                {term}
                <div className={styles.valueLine}><strong>5.6<span>%</span></strong><div>Illustrative value<br/><span>Not a diagnosis</span></div></div>
              </article>
              <div className={styles.detailNote}><Icon name="report"/><p>Your result stays in view. In a real service, clinical context would be reviewed by your healthcare team.</p></div>
            </>}
          </div>
          <div className={styles.appBottom}><Icon name="report"/><span>Health reports</span><span>Demo data only</span></div>
          <div className={styles.homeIndicator} aria-hidden="true"><span/></div>
        </div>
        {open && <div className={styles.overlay} onClick={closeDefinition}>
          <section className={styles.definition} role="dialog" aria-labelledby={termId} aria-modal="false" onClick={(e) => e.stopPropagation()} onKeyDown={(e) => { if (e.key === "Escape") { e.stopPropagation(); closeDefinition(); } }}>
            <div className={styles.definitionTop}><span><Icon name="info" size={18}/> Lab test</span><button type="button" ref={closeRef} aria-label="Close explanation" className={styles.iconButton} onClick={closeDefinition}><Icon name="close"/></button></div>
            <h4 id={termId}>What is HbA1c?</h4>
            <p>HbA1c is a blood test that reflects your average blood sugar over roughly the last three months. It helps healthcare professionals understand blood sugar over time.</p>
            <p className={styles.limit}>This explains the term, not your individual result.</p>
            <a className={styles.source} href="https://www.niddk.nih.gov/health-information/diagnostic-tests/a1c-test" target="_blank" rel="noreferrer">Reference: NIDDK <Icon name="arrow" size={16}/></a>
            <button type="button" className={styles.gotIt} onClick={closeDefinition}>Got it <Icon name="check" size={20}/></button>
          </section>
        </div>}
      </div>
      <div className={styles.feedback} aria-live="polite">
        {open ? <><Icon name="check"/><span>Explanation opens in the report context.</span></> : mode === "original" ? <><Icon name="info"/><span>The original flow displays the term without an inline explanation.</span></> : read ? <><Icon name="check"/><span>You're back at the same report. Context preserved.</span></> : <><Icon name="activity"/><span>Try tapping <strong>HbA1c</strong> in the report above.</span></>}
      </div>
    </div>
  );
}
