"use client";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icons";
import f from "./film-interface.module.css";

const colors = ["#36d1dc","#5b86e5","#7bcdb5","#e9b77c"];
const initial = [
  {id:1,title:"Launch ideas",body:"Explore a softer colour palette for the launch.",date:"Just now",color:colors[0],duration:17,tags:["Design","Launch"],actions:[{text:"Explore a softer colour palette",done:false},{text:"Review the launch message",done:false}],summary:"Explore a softer palette for the launch and keep the product message clear."},
  {id:2,title:"Project direction",body:"Make the main concept simpler.",date:"Yesterday",color:colors[1],duration:12,tags:["Strategy","Project"],actions:[{text:"Simplify the core idea",done:false},{text:"Review the direction",done:false}],summary:"Refine the project direction around one clear idea."},
  {id:3,title:"Morning thoughts",body:"Capture the little things.",date:"Monday",color:colors[3],duration:9,tags:["Personal","Ideas"],actions:[{text:"Capture everyday observations",done:false}],summary:"Save small observations for later reflection."}
];
const sample="Explore a softer colour palette for the launch. Keep the message simple and bring the product into focus.";
const words=sample.split(" ");
const time = s=>String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");
function SortIcon(){return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M7 12h10M10 17h4"/></svg>}
function Status({dark}){return <div className={f.status} style={{color:dark?"#eff8ff":"#172331"}}><b>9:41</b><span aria-hidden="true"><svg width="20" height="16" viewBox="0 0 20 16" fill="currentColor">{[4,7,10,13].map((h,i)=><rect key={i} x={i*4.5} y={15-h} width="3.3" height={h} rx="1"/>)}</svg><svg width="27" height="16" viewBox="0 0 27 16" fill="none" stroke="currentColor"><rect x="1" y="2" width="23" height="12" rx="3"/><rect x="4" y="5" width="17" height="6" rx="1" fill="currentColor" stroke="none"/><path d="M26 6v4"/></svg></span></div>}
function Wave({running,elapsed}){return <div className={f.wave} aria-hidden="true">{Array.from({length:65},(_,i)=>{const env=Math.pow(Math.sin(Math.PI*(i+.5)/65),.65);const v=.22+.28*Math.abs(Math.sin(i*.57+elapsed*8))+.25*Math.abs(Math.sin(i*1.77-elapsed*11))+.20*Math.abs(Math.cos(i*.27+elapsed*4.3));return <span key={i} style={{height:4+(running?62:43)*env*v,background:`hsl(${184+i*.52} 68% 54%)`}}/>})}</div>}

export default function FilmInterface(){
  const [view,setView]=useState("notes"),[notes,setNotes]=useState(()=>initial.map(v=>({...v}))),[q,setQ]=useState(""),[sort,setSort]=useState(false),[filter,setFilter]=useState(null),[menu,setMenu]=useState(null),[elapsed,setElapsed]=useState(0),[paused,setPaused]=useState(false),[selected,setSelected]=useState(null),[draft,setDraft]=useState(null),[play,setPlay]=useState(false),[position,setPosition]=useState(0),[scale,setScale]=useState(.9),[savedOnly,setSavedOnly]=useState(false),[panel,setPanel]=useState("transcript"),[tagInput,setTagInput]=useState(""),[tagPage,setTagPage]=useState(0);
  const viewport=useRef(null);
  useEffect(()=>{const el=viewport.current;if(!el)return;const r=new ResizeObserver(([entry])=>setScale(entry.contentRect.width/390));r.observe(el);return ()=>r.disconnect()},[]);
  useEffect(()=>{if(view!=="record"||paused)return;const t=setInterval(()=>setElapsed(s=>s+1),1000);return ()=>clearInterval(t)},[view,paused]);
  useEffect(()=>{if(!play||view!=="detail"||!draft)return;const t=setInterval(()=>setPosition(s=>Math.min(draft.duration,s+1)),1000);return ()=>clearInterval(t)},[view,play,draft]);
  const back=()=>{setView("notes");setPlay(false);setMenu(null);};
  const changePanel=p=>{setPanel(p);setTagInput("");setTagPage(0);};
  const record=()=>{setElapsed(0);setPaused(false);setView("record");setMenu(null);};
  const finish=()=>{setSelected(null);setDraft({id:Math.max(...notes.map(n=>n.id))+1,title:"New launch idea",body:sample,date:"Just now",color:colors[0],duration:Math.max(1,elapsed),tags:["Launch"],actions:[{text:"Explore a softer colour palette",done:false},{text:"Keep the message simple",done:false}],summary:"The launch should focus on a softer palette, a simple message and the product."});setView("detail");setPanel("transcript");setTagPage(0);setPosition(0);setPlay(false);};
  const open=n=>{setSelected(n.id);setDraft({...n});setPanel("transcript");setTagInput("");setTagPage(0);setPosition(0);setPlay(false);setView("detail");setMenu(null);};
  const save=()=>{if(!draft.title.trim())return;setNotes(list=>selected?list.map(n=>n.id===selected?{...draft}:n):[{...draft},...list]);setQ("");setFilter(null);setSavedOnly(false);back();};
  const shown=notes.filter(n=>(n.title+" "+n.body+" "+n.tags.join(" ")).toLowerCase().includes(q.toLowerCase())&&(!filter||n.color===filter)&&(!savedOnly||n.pinned)).sort((a,b)=>Number(!!b.pinned)-Number(!!a.pinned)||(sort?a.title.localeCompare(b.title):0));
  const pin=n=>{setNotes(list=>list.map(v=>v.id===n.id?{...v,pinned:!v.pinned}:v));setMenu(null);};
  const addTag=()=>{const next=tagInput.trim();if(next&&!draft.tags.some(t=>t.toLowerCase()===next.toLowerCase())&&draft.tags.length<8){setDraft({...draft,tags:[...draft.tags,next]});setTagPage(Math.floor(draft.tags.length/2));}setTagInput("");};
  const removeTag=t=>{const tags=draft.tags.filter(v=>v!==t);setDraft({...draft,tags});setTagPage(p=>Math.min(p,Math.max(0,Math.ceil(tags.length/2)-1)));};
  const samplePreview=words.slice(0,Math.min(words.length,Math.max(1,elapsed*3))).join(" ");
  return <div ref={viewport} className="autonote-demo-viewport" data-demo-screen={view} aria-label="Interactive AutoNote concept">
    <div className={f.ui} style={{zoom:scale}} data-film-ui>
      <section className={view==="record"?f.dark:f.light} aria-label={view==="notes"?"Notes":view==="record"?"Voice note":"Note editor"}>
        <Status dark={view==="record"}/>
        {view==="notes" && <>
          <header className={f.heading}><h1>Notes</h1><button aria-label="Sort or filter notes" onClick={()=>setMenu(menu==="sort"?null:"sort")}><SortIcon/></button></header>
          <label className={f.search}><Icon.Search size={20} color="#70899b" strokeWidth={1.8}/><input aria-label="Search notes" placeholder="Search notes" value={q} onChange={e=>setQ(e.target.value)}/></label>
          {(filter||savedOnly||sort)&&<button className={f.activeFilter} onClick={()=>{setFilter(null);setSavedOnly(false);setSort(false)}} aria-label="Clear filters">{savedOnly?"Pinned notes":filter?"Colour filter":"A–Z order"} <Icon.X size={11}/></button>}
          <div className={f.cards} data-filtered={!!(filter||savedOnly||sort)}>
          {shown.map((n,i)=><article key={n.id} className={f.card} data-highlight={i===0&&!q&&n.id===1} style={{"--note-color":n.color}}>
            <button className={f.cardOpen} aria-label={"Open "+n.title} onClick={()=>open(n)}><b>{n.title}</b>{n.pinned&&<span className={f.pinIcon}><Icon.Bookmark size={13} color="#7094a4"/></span>}<span className={f.date}>{n.date}</span><p>{n.body}</p></button>
            <button className={f.more} aria-label={"Options for "+n.title} onClick={()=>setMenu(menu===n.id?null:n.id)}>···</button>
            {menu===n.id&&<div className={f.cardMenu}><button className={f.pinAction} onClick={()=>pin(n)}><Icon.Bookmark size={17}/>{n.pinned?"Unpin note":"Pin note"}</button><div className={f.menuColors}>{colors.map((c,j)=><button key={c} aria-label={["Cyan","Blue","Mint","Gold"][j]} style={{background:c}} onClick={()=>{setNotes(ns=>ns.map(v=>v.id===n.id?{...v,color:c}:v));setMenu(null)}}/>)}</div></div>}
          </article>)}
          {!shown.length&&<p className={f.empty}>No matching notes.</p>}
          </div>
          {shown.length>3&&<div className={f.scrollHint} aria-hidden="true">Scroll for more notes <Icon.ChevronRight size={12}/></div>}
          {menu==="sort"&&<div className={f.sortMenu}><button onClick={()=>{setSort(v=>!v);setMenu(null)}}>{sort?"Recent first":"Sort by title"}</button><span>Filter by colour</span><div>{colors.map((c,j)=><button key={c} aria-label={["Cyan notes","Blue notes","Mint notes","Gold notes"][j]} aria-pressed={filter===c} onClick={()=>{setFilter(c);setMenu(null)}} style={{background:c}}/>)}</div><button onClick={()=>{setSavedOnly(v=>!v);setMenu(null)}}>{savedOnly?"Show all notes":"Pinned notes only"}</button><button onClick={()=>{setFilter(null);setSort(false);setSavedOnly(false);setMenu(null)}}>All notes</button></div>}
          <button className={f.mic} aria-label="Start sample recording" onClick={record}><Icon.Mic size={28} color="#fff" strokeWidth={1.8}/></button>
        </>}
        {view==="record" && <>
          <header className={f.recordHeading}><h1>AutoNote</h1><button aria-label="Cancel sample recording" onClick={back}><Icon.X size={23} color="#fff"/></button></header>
          <p className={f.voiceLabel}>VOICE NOTE</p>
          <div className={f.recordPanel}><h2>{paused?"Paused":"Recording"}</h2><div className={f.timer}>{time(elapsed)}</div><Wave running={!paused} elapsed={elapsed}/><p>{paused?"Ready to resume":"Listening to your idea…"}</p></div><div className={f.captureText}><span>LIVE CAPTURE · SAMPLE</span><p>{samplePreview}<i aria-hidden="true"/></p></div>
          <button className={f.pause} aria-label={paused?"Resume sample recording":"Pause sample recording"} onClick={()=>setPaused(p=>!p)}>{paused?<Icon.Play size={23} color="white"/>:<Icon.Pause size={23} color="white"/>}</button>
          <button className={f.stop} aria-label="Finish sample recording" onClick={finish}><span/></button><p className={f.finishLabel}>Tap to finish</p>
        </>}
        {view==="detail"&&draft&&<>
          <header className={f.heading}><h1>{selected?"Note":"New note"}</h1><button aria-label="Back to notes" onClick={back}><Icon.ChevronLeft size={24}/></button></header>
          <div className={f.playback}><Wave running={play&&position<draft.duration} elapsed={position}/><button aria-label={play&&position<draft.duration?"Pause sample playback":"Simulate playback"} onClick={()=>{if(position>=draft.duration)setPosition(0);setPlay(p=>position>=draft.duration?true:!p)}}>{play&&position<draft.duration?<Icon.Pause size={20} color="white"/>:<Icon.Play size={20} color="white"/>}</button><input className={f.seek} type="range" aria-label="Seek sample playback" min="0" max={draft.duration} value={position} onChange={e=>setPosition(Number(e.target.value))}/><span className={f.playTime}>{time(position)} / {time(draft.duration)}</span></div>
          <div className={f.transcript} data-long-title={draft.title.length>24}>
            <textarea className={f.titleInput} data-extra-long={draft.title.length>62} aria-label="Note title" rows={draft.title.length>24?3:1} maxLength={120} spellCheck={false} value={draft.title} onChange={e=>setDraft({...draft,title:e.target.value.replace(/\n/g," ")})}/>
            <div className={f.detailTabs} role="group" aria-label="Note sections">{[["transcript","Transcript"],["summary","Summary"],["organise","Organise"]].map(([id,label])=><button key={id} aria-pressed={panel===id} onClick={()=>changePanel(id)}>{label}</button>)}</div>
            {panel==="transcript"&&<><span className={f.transcriptLabel}>LIVE TRANSCRIPT</span><textarea aria-label="Note content" value={draft.body} onChange={e=>setDraft({...draft,body:e.target.value})}/></>}
            {panel==="summary"&&<div className={f.detailContent}><span className={f.overline}>SAMPLE SUMMARY</span><p>{draft.summary}</p><h3>Action items <small>{draft.actions.filter(a=>a.done).length}/{draft.actions.length}</small></h3>{draft.actions.map((a,i)=><button className={f.actionItem} key={i} aria-pressed={a.done} onClick={()=>setDraft({...draft,actions:draft.actions.map((v,j)=>j===i?{...v,done:!v.done}:v)})}><span>{a.done&&<Icon.Check size={14} color="#fff"/>}</span>{a.text}</button>)}</div>}
            {panel==="organise"&&<div className={f.detailContent+" "+f.organiseContent}><div className={f.organiseHeading}><span className={f.overline}>COLOUR & TAGS</span>{draft.tags.length>2&&<div className={f.tagPager} aria-label="Tag pages"><button aria-label="Previous tags" disabled={tagPage===0} onClick={()=>setTagPage(p=>p-1)}><Icon.ChevronLeft size={16}/></button><span>{tagPage*2+1}–{Math.min(tagPage*2+2,draft.tags.length)} / {draft.tags.length}</span><button aria-label="Next tags" disabled={(tagPage+1)*2>=draft.tags.length} onClick={()=>setTagPage(p=>p+1)}><Icon.ChevronRight size={16}/></button></div>}</div><div className={f.organiseColors}>{colors.map((c,j)=><button key={c} style={{background:c}} aria-pressed={draft.color===c} aria-label={["Cyan","Blue","Mint","Gold"][j]+" category"} onClick={()=>setDraft({...draft,color:c})}/>)}</div><div className={f.tags} role="group" aria-label="Note tags">{draft.tags.slice(tagPage*2,tagPage*2+2).map(t=><button key={t} aria-label={"Remove tag "+t} onClick={()=>removeTag(t)}>#{t}<Icon.X size={12}/></button>)}</div><label className={f.tagInput}><input value={tagInput} maxLength={22} placeholder="Add a tag" aria-label="Add a tag" onChange={e=>setTagInput(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"){e.preventDefault();addTag()}}}/><button aria-label="Add tag" onClick={addTag}><Icon.Plus size={18}/></button></label><button className={f.detailPin} aria-pressed={!!draft.pinned} onClick={()=>setDraft({...draft,pinned:!draft.pinned})}><Icon.Bookmark size={19}/>{draft.pinned?"Pinned to notes":"Pin this note"}</button></div>}
            <div className={f.ready}><span>{play?`Playback simulation · ${time(position)}`:"Transcript ready"}</span><Icon.Check size={20} color="#219c91"/></div>
          </div>
          <button className={f.save} disabled={!draft.title.trim()} onClick={save}>Save note</button>
        </>}
        <div className={f.indicator} aria-hidden="true" style={{background:view==="record"?"#dce9f7":"#222d37"}}/>
      </section>
    </div>
  </div>;
}
