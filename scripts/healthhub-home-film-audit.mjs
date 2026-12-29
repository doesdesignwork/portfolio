import assert from "node:assert/strict";
import { chromium, devices } from "playwright";
const base=process.env.AUDIT_BASE_URL || "http://127.0.0.1:3000";
const browser=await chromium.launch({headless:true,...(process.env.SHOWREEL_CHROME_PATH?{executablePath:process.env.SHOWREEL_CHROME_PATH}:{}),args:["--autoplay-policy=no-user-gesture-required"]});
const feature="#healthhub-feature",film="[data-healthhub-film]",selector=film+" video",casePath="/work/healthhub-caregiver-ux/",prototype="#healthhub-prototype";
try {
  for(const width of [320,390,768,1180,1440]){
    const p=await browser.newPage({viewport:{width,height:width<768?844:1000},reducedMotion:"reduce"});
    await p.goto(base+"/#healthhub-feature",{waitUntil:"domcontentloaded"});
    const v=p.locator(selector);assert.equal(await v.count(),1);assert.equal(await p.locator("[data-healthhub-demo]").count(),0);
    const links=p.locator(feature+" a");assert.equal(await links.count(),2);
    assert.equal(await links.nth(0).getAttribute("href"),casePath);assert.equal(await links.nth(1).getAttribute("href"),casePath+prototype);
    await v.scrollIntoViewIfNeeded();const b=await v.boundingBox();assert.ok(Math.abs(b.width-b.height)<1.1,JSON.stringify(b));assert.ok(b.x>=-.5&&b.x+b.width<=width+.5,JSON.stringify(b));assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
    assert.ok(await p.evaluate(sel=>{let v=document.querySelector(sel);return v.loop&&v.muted&&v.playsInline&&!v.controls},selector));
    assert.ok(await p.evaluate(sel=>document.querySelector(sel).paused,selector));
    if(width===390||width===1440){
      await links.nth(0).click();await p.waitForURL(url=>url.pathname===casePath);
      assert.equal(await p.locator("[data-healthhub-demo]").count(),1);assert.equal(await p.locator(film).count(),0);
      const jump=p.locator('a.healthhub-prototype-jump');assert.equal(await jump.getAttribute("href"),prototype);await jump.click();await p.waitForURL(url=>url.hash===prototype);
      await p.locator(prototype).locator("[data-hh-term]").click();assert.ok(await p.getByRole("dialog").getByText("What is HbA1c?").isVisible());
      await p.getByRole("button",{name:"Got it"}).click();
      await p.goto(base+"/#healthhub-feature",{waitUntil:"domcontentloaded"});await p.locator(feature+" a").nth(1).click();await p.waitForURL(url=>url.pathname===casePath&&url.hash===prototype);
      assert.equal(await p.locator(prototype+" [data-healthhub-demo]").count(),1);
      assert.ok(await p.locator(prototype).isVisible());
      const back=p.getByRole("link",{name:/Back to portfolio/});assert.equal(await back.getAttribute("href"),"/#healthhub-feature");
    }
    console.log("Layout + links",width,"PASS");await p.close();
  }
  for(const mode of ["normal","blocked","reduced"]){
    const p=await browser.newPage({...devices["iPhone 13"],reducedMotion:mode==="reduced"?"reduce":"no-preference"});
    if(mode==="blocked")await p.addInitScript(()=>{
      let allow=false;document.addEventListener("click",()=>{allow=true},{capture:true});const orig=HTMLMediaElement.prototype.play,desc=Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype,"autoplay");
      const isFilm=v=>!!v.closest("[data-healthhub-film]");
      Object.defineProperty(HTMLMediaElement.prototype,"autoplay",{...desc,set(val){desc.set.call(this,isFilm(this)&&!allow?false:val)}});
      HTMLMediaElement.prototype.play=function(){if(isFilm(this)&&!allow)return Promise.reject(new DOMException("Autoplay blocked","NotAllowedError"));return orig.call(this)};
    });
    // Exercise actual scrolling after the responsive layout/fonts settle, rather
    // than racing initial hash navigation and client hydration on slow CI.
    await p.bringToFront();
    await p.goto(base,{waitUntil:"load"});
    await p.evaluate(()=>document.fonts.ready);
    const v=p.locator(selector);await v.scrollIntoViewIfNeeded();
    await v.evaluate(el=>el.scrollIntoView({block:"center",behavior:"instant"}));
    await p.waitForFunction(sel=>{const v=document.querySelector(sel),r=v.getBoundingClientRect();return !document.hidden&&r.top<innerHeight&&r.bottom>0&&r.left<innerWidth&&r.right>0},selector);
    console.log("Visible playback target",mode,await v.evaluate(v=>({src:v.getAttribute("src"),visible:!document.hidden,canDecode:v.canPlayType('video/mp4; codecs="avc1.64002a"'),rect:v.getBoundingClientRect().toJSON()})));
    const supported=await v.evaluate(v=>v.canPlayType('video/mp4; codecs="avc1.64002a"')!=="");
    if(process.env.SHOWREEL_CHROME_PATH)assert.equal(supported,true,"Chrome must decode the real H.264 film");
    const btn=p.locator(film+" button");
    if(mode!=="normal"){await p.waitForFunction(sel=>{let v=document.querySelector(sel);return v.paused&&getComputedStyle(v.nextElementSibling).pointerEvents==="auto"},selector);await btn.click()}
    await p.waitForFunction(sel=>document.querySelector(sel).getAttribute("src")==="/healthhub/launch-square.mp4",selector);
    if(supported){
      await p.waitForFunction(sel=>{let v=document.querySelector(sel);return !v.paused&&v.currentTime>.25&&v.readyState>=2},selector);
      const state=await v.evaluate(v=>({muted:v.muted,inline:v.playsInline,loop:v.loop,controls:v.controls,paused:v.paused,autoplay:v.autoplay,duration:v.duration,buttonOpacity:getComputedStyle(v.nextElementSibling).opacity,videoWidth:v.videoWidth,videoHeight:v.videoHeight}));
      assert.equal(state.muted,true);assert.equal(state.inline,true);assert.equal(state.loop,true);assert.equal(state.controls,false);assert.equal(state.paused,false);assert.equal(state.buttonOpacity,"0");assert.equal(state.videoWidth,1080);assert.equal(state.videoHeight,1080);assert.ok(Math.abs(state.duration-22)<.03);
      if(mode==="normal")assert.equal(state.autoplay,true);
      await v.evaluate(el=>{el.currentTime=el.duration-.25});
      await p.waitForFunction(sel=>{let v=document.querySelector(sel);return !v.paused&&v.currentTime<2},selector);
      await p.locator("#work-title").evaluate(el=>el.scrollIntoView({block:"start",behavior:"instant"}));await p.waitForFunction(sel=>document.querySelector(sel).paused,selector);
      console.log("Playback",mode,"PASS",JSON.stringify(state));
    }else console.log("Playback source + fallback",mode,"PASS; H.264 decode unavailable in this browser");
    await p.close();
  }
} finally {await browser.close()}
