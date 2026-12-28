import assert from "node:assert/strict";
import { chromium } from "playwright";

const base = process.env.AUDIT_BASE_URL || "http://127.0.0.1:3000";
const browser = await chromium.launch({
  headless: true,
  ...(process.env.SHOWREEL_CHROME_PATH ? { executablePath: process.env.SHOWREEL_CHROME_PATH } : {}),
  args: ["--autoplay-policy=no-user-gesture-required", "--no-sandbox"],
});
const portraitSource = "/showreel/from-mark-to-world-mobile-v7-munch-autonote.mp4";
const wideSource = "/showreel/from-mark-to-world-v5-munch-autonote.mp4";
const getState = (page) => page.locator("#showreel video").evaluate((v) => {
  const box = v.getBoundingClientRect();
  return {
    x: box.x, y: box.y, w: box.width, h: box.height, src: v.getAttribute("src"),
    poster: v.getAttribute("poster"), naturalW: v.videoWidth, naturalH: v.videoHeight,
    canDecode: v.canPlayType('video/mp4; codecs="avc1.640028, mp4a.40.2"') !== "",
    ready: v.readyState, paused: v.paused, muted: v.muted, autoplay: v.autoplay,
    loop: v.loop, controls: v.controls, time: v.currentTime,
    overflow: document.documentElement.scrollWidth > innerWidth,
  };
});
try {
  for (const [width, height] of [[320,720],[390,844],[430,932],[767,900],[768,1024],[844,390],[1440,810],[1920,1080]]) {
    const page = await browser.newPage({ viewport: { width, height }, reducedMotion: "no-preference" });
    const requests = [];
    page.on("request", req => { if (req.url().includes("/showreel/") && req.url().includes(".mp4")) requests.push(new URL(req.url()).pathname); });
    await page.goto(base, {waitUntil:"domcontentloaded"});
    const isPortrait = width <= 767 && height > width;
    const expected = isPortrait ? portraitSource : wideSource;
    await page.waitForFunction(src => document.querySelector("#showreel video")?.getAttribute("src") === src, expected);
    const supportsVideo = (await getState(page)).canDecode;
    if (supportsVideo) await page.waitForFunction(() => { const v=document.querySelector("#showreel video"); return v.readyState >= 2 && !v.paused; }, {timeout:15000});
    const v = await getState(page);
    assert.equal(v.src, expected);
    assert.equal(v.poster, isPortrait ? "/showreel/poster-mobile-v4.jpg" : "/showreel/poster.jpg");
    assert.equal(v.x,0); assert.equal(v.w,width);
    assert.ok(Math.abs(v.h - width*(isPortrait ? 16/9 : 9/16)) < 1, JSON.stringify(v));
    assert.equal(v.controls,false); assert.equal(v.loop,true); assert.equal(v.overflow,false);
    assert.ok(requests.every(x => x === expected), JSON.stringify(requests));
    if (supportsVideo) {
      assert.equal(v.naturalW,isPortrait ? 1080 : 1920); assert.equal(v.naturalH,isPortrait ? 1920 : 1080);
      assert.equal(v.paused,false);
      await page.locator("#showreel [role=button]").click();
      assert.notEqual((await getState(page)).muted,v.muted);
      await page.locator("#showreel [role=button]").press("p");
      assert.equal((await getState(page)).paused,true);
    }
    console.log(JSON.stringify({width,height,...v,requests:[...new Set(requests)]}));
    await page.close();
  }
  // Rotation: preserve media time, mute and pause state, then use the wide asset.
  const p = await browser.newPage({viewport:{width:390,height:844}});
  await p.goto(base);
  await p.waitForFunction(src => document.querySelector("#showreel video")?.getAttribute("src") === src,portraitSource);
  if ((await getState(p)).canDecode) {
    await p.waitForFunction(() => {const v=document.querySelector("#showreel video");return v.readyState>=2&&!v.paused;});
    await p.locator("#showreel [role=button]").press("p");
    assert.equal((await getState(p)).paused,true);
    await p.locator("#showreel video").evaluate(v=>{v.currentTime=14.5;v.muted=true;});
    await p.waitForFunction(()=>Math.abs(document.querySelector("#showreel video").currentTime-14.5)<.1);
    await p.setViewportSize({width:844,height:390});
    await p.waitForFunction(src=>{let v=document.querySelector("#showreel video");return v.getAttribute("src")===src&&v.readyState>=2&&Math.abs(v.currentTime-14.5)<.3;},wideSource);
    const r=await getState(p);assert.equal(r.muted,true);assert.equal(r.paused,true);console.log("Rotation retained timestamp, mute and manual pause.");
  }
  await p.close();
  const reduced=await browser.newPage({viewport:{width:390,height:844},reducedMotion:"reduce"});
  await reduced.goto(base);
  await reduced.waitForFunction(src=>document.querySelector("#showreel video").getAttribute("src")===src,portraitSource);
  await reduced.waitForTimeout(500);
  const q=await getState(reduced);assert.equal(q.paused,true);assert.equal(q.autoplay,false);assert.equal(q.poster,"/showreel/poster-mobile-v4.jpg");console.log("Reduced-motion portrait poster verified.");
  await reduced.close();
} finally { await browser.close(); }
