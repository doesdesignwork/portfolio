import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const baseUrl=process.env.AUDIT_BASE_URL ?? 'http://127.0.0.1:3000';
const browser=await chromium.launch({executablePath:process.env.SHOWREEL_CHROME_PATH || undefined,headless:true});
try {
for (const route of ['/', '/work/healthhub-caregiver-ux/']){
 for(const width of [320,390,768,1180,1440]){
  const p=await browser.newPage({viewport:{width,height:width<768?844:1000},reducedMotion:'reduce'});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  const r=await p.goto(baseUrl+route,{waitUntil:'domcontentloaded',timeout:45000});assert.equal(r.status(),200);
  const demo=p.locator('[data-healthhub-demo]'); const size=()=>demo.locator('[data-device-screen]').evaluate(x=>({w:x.clientWidth,h:x.clientHeight})); let initial;await demo.scrollIntoViewIfNeeded();await p.evaluate(()=>document.fonts.ready);
  assert.equal(await demo.count(),1); initial=await size(); assert.ok(Math.abs(initial.h/initial.w-19.5/9)<.012,JSON.stringify(initial));
  assert.ok(await demo.locator('[data-hh-term]').isVisible());
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,route+' '+width+' overflow');
  const smaller=await demo.evaluate(el=>[...el.querySelectorAll('*')].filter(x=>x instanceof HTMLElement&&x.getBoundingClientRect().width>0&&[...x.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())&&parseFloat(getComputedStyle(x).fontSize)<15.95).map(x=>[x.textContent.trim().slice(0,32),getComputedStyle(x).fontSize]));
  assert.equal(smaller.length,0,JSON.stringify(smaller));
  const term=demo.locator('[data-hh-term]');await term.click();const dialog=demo.getByRole('dialog');await dialog.waitFor();assert.ok(await dialog.getByText('What is HbA1c?').isVisible());assert.equal(await p.evaluate(()=>document.activeElement.getAttribute('aria-label')),'Close explanation');
  await p.keyboard.press('Escape');assert.equal(await dialog.count(),0); assert.deepEqual(await size(),initial);await p.waitForFunction(()=>document.activeElement?.hasAttribute("data-hh-term"));
  await demo.getByRole('button',{name:'Before',exact:true}).click();assert.equal(await term.count(),0);assert.ok(await demo.getByText('The original flow displays', {exact:false}).isVisible());
  await demo.getByRole('button',{name:'With explanations'}).click();const input=demo.getByRole('searchbox');await input.fill('xyz');assert.ok(await demo.getByText('No matching sample reports').isVisible());await demo.getByRole('button',{name:'Clear search'}).click();await demo.getByRole('button',{name:'Lab results',exact:true}).click();assert.equal(await demo.getByText('Visit summary').count(),0);await demo.getByRole('button',{name:'View lab report'}).click();assert.ok(await demo.getByText('Lab Report Details').isVisible());assert.deepEqual(await size(),initial);await demo.locator('[data-hh-term]').click();assert.ok(await dialog.isVisible());await dialog.getByRole('button',{name:'Got it'}).click();assert.ok(await demo.getByText('Lab Report Details').isVisible());await demo.getByRole('button',{name:'Back to health reports'}).click();await demo.getByRole('button',{name:'Restart HealthHub demo'}).click();
  assert.equal(errors.length,0,errors.join(';'));
  console.log(route,width,'passed');
  await p.close();
 }
}
} finally {await browser.close();}
