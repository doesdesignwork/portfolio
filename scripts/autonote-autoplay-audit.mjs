import assert from "node:assert/strict";
import { chromium, devices } from "playwright";
const base=process.env.AUDIT_BASE_URL || "http://localhost:3097";
const browser=await chromium.launch({
  ...(process.env.SHOWREEL_CHROME_PATH ? {executablePath:process.env.SHOWREEL_CHROME_PATH}:{}),
  args:["--autoplay-policy=no-user-gesture-required"]
});
try {
 for (const path of ["/#autonote-feature","/autonote/landing-preview.html"]) {
  for (const mode of ["normal","blocked","reduced"]) {
   const page=await browser.newPage({...devices["iPhone 13"], reducedMotion:mode==="reduced"?"reduce":"no-preference"});
   if (mode==="blocked") await page.addInitScript(()=>{
    // Simulate a mobile browser that refuses automatic play until a gesture,
    // including both property-driven and script-driven playback.
    let allow=false;
    document.addEventListener("click",()=>{allow=true},{capture:true});
    const orig=HTMLMediaElement.prototype.play;
    const desc=Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype,"autoplay");
    const isFilm=v=>v.id==="video"||!!v.closest("[data-autonote-film]");
    Object.defineProperty(HTMLMediaElement.prototype,"autoplay",{
      ...desc,set(val){desc.set.call(this,isFilm(this)&&!allow?false:val)}
    });
    HTMLMediaElement.prototype.play=function(){
      if(isFilm(this)&&!allow) return Promise.reject(new DOMException("Autoplay blocked","NotAllowedError"));
      return orig.call(this);
    };
   });
   await page.goto(base+path,{waitUntil:"domcontentloaded"});
   const selector=path.startsWith("/#")?"[data-autonote-film] video":"#video";
   const v=page.locator(selector);
   await v.evaluate(el=>el.scrollIntoView({block:"center",behavior:"instant"}));
   const btn=page.locator(path.startsWith("/#")?"[data-autonote-film] button":"#play");
   if(mode!=="normal") {
    await page.waitForFunction(sel=>{const v=document.querySelector(sel);return v.paused&&getComputedStyle(v.nextElementSibling).pointerEvents==="auto"},selector);
    await btn.click();
   }
   await page.waitForFunction(sel=>{const v=document.querySelector(sel);return !v.paused&&v.currentTime>.25&&v.readyState>=2},selector);
   const state=await v.evaluate(v=>({muted:v.muted,inline:v.playsInline,loop:v.loop,controls:v.controls,paused:v.paused,autoplay:v.autoplay,duration:v.duration,buttonOpacity:getComputedStyle(v.nextElementSibling).opacity}));
   assert.equal(state.muted,true);assert.equal(state.inline,true);assert.equal(state.loop,true);assert.equal(state.controls,false);assert.equal(state.paused,false);assert.equal(state.buttonOpacity,"0");
   if(mode==="normal") assert.equal(state.autoplay,true);
   await v.evaluate(v=>{v.currentTime=v.duration-.25});
   await page.waitForFunction(sel=>{const v=document.querySelector(sel);return !v.paused&&v.currentTime<2},selector);
   console.log(path,mode,"PASS",JSON.stringify(state));
   await page.close();
  }
 }
} finally { await browser.close(); }
