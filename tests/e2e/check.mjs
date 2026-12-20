// Browser check of the built app (dist/index.html). Needs Google Chrome.
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
const browser=await chromium.launch({channel:'chrome'});
try{
const page=await browser.newPage(),errors=[];
page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(2300);
await page.goto('file://'+process.cwd()+'/dist/index.html');
const click=a=>page.locator('[data-act="'+a+'"]:visible').first().click(),has=async t=>assert.ok((await page.locator('body').innerText()).includes(t),t);
for(const width of [1366,1024,390]){
 await page.setViewportSize({width,height:width===1366?815:768});
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
}
await page.setViewportSize({width:1366,height:768});
const rows=()=>page.locator('.t8 tbody tr').count(),closePanel=async()=>{await page.keyboard.press('Escape');await page.locator('#pan7').waitFor({state:'detached'})};
await has('Who needs help');assert.equal(await rows(),4);
await click('row:S010');await has('Contact Nour today');await has('No reply yet');assert.equal(await page.locator('text=Open full page').count(),0);
await page.click('.nt9-add');await page.press('#nt9-in','Escape');assert.equal(await page.locator('#nt9-in').count(),0);assert.equal(await page.locator('#pan7').count(),1);
await page.click('.nt9-add');await page.fill('#nt9-in','Test note');await page.click('.nt9-s');await has('Test note');assert.equal(await page.locator('.nt9').count(),2);await click('undo');assert.equal(await page.locator('.nt9').count(),1);
await click('student:S010');await page.fill('dialog textarea','Edited');await click('send');await has('Emailed student');await click('undo');await closePanel();
await click('row:S032');await has('Contact Lea today');await click('ta:S032');await click('close');await closePanel();
await click('bell');await click('grades');await page.locator('dialog .line').first().click();await page.locator('[data-act^="reviewed:"]').click();await has('Submission reviewed');
await click('tab:everyone');await page.selectOption('#f7','watch');await click('row:S027');await click('watch:S027');await page.reload();await click('tab:everyone');await page.selectOption('#f7','watch');await click('row:S027');await has('Check in Mon');await closePanel();
await click('bell');await click('quiz');await click('quizdraft');await click('send');await click('bell');await click('quiz');await has('Both TAs contacted');await click('close');
await click('tab:now');await click('row:S015');await click('hide:S015:handin');await has('Signal dismissed');await click('undo');await closePanel();
await click('tab:everyone');assert.equal(await page.locator('.t8 tbody tr').count(),32);assert(await page.evaluate(()=>{const w=document.querySelector('.sum8');return w.scrollWidth<=w.clientWidth}));await click('row:S008');await has('Aleksandra');await closePanel();
await click('tab:now');assert.equal(await rows(),4);await click('tab:everyone');for(const [t,n] of [['watch',1],['noflag',26],['left',1],['',32]]){await page.selectOption('#f7',t);assert.equal(await rows(),n)}
await click('tab:everyone');for(const [t,n] of [['missing',10],['low',3],['quiet',3],['grade',6],['',32]]){await page.selectOption('#w7',t);assert.equal(await rows(),n)}
await click('tab:everyone');await page.fill('#q7','Ana Jovanović');assert.equal(await page.locator('.t8 tbody tr').count(),2);await page.fill('#q7','');
await page.selectOption('#g7','G2');assert.equal(await page.locator('.t8 tbody tr').count(),16);await page.selectOption('#g7','');
for(const p of ['home','assignments','grades','people']){await click('page:'+p);await has('What we plan to put here')}
await click('list');const caseStudy=page.getByRole('button',{name:'Case study'});assert.equal(await page.locator('[data-act="history"]').count(),0);
await caseStudy.click();await page.keyboard.press('Escape');assert.equal(await page.locator('.rvmenu').count(),0);assert(await caseStudy.evaluate(e=>e===document.activeElement));
await caseStudy.click();await page.getByRole('button',{name:'Research'}).click();await page.keyboard.press('Escape');assert(await caseStudy.evaluate(e=>e===document.activeElement));
await caseStudy.click();await page.getByRole('button',{name:'Review guide'}).click();await has('Problems');await page.getByRole('button',{name:'Close the review guide'}).click();
await caseStudy.click();await click('reset');await click('confirm');await click('tab:now');assert.equal(await rows(),4);
for(const width of [1024,390]){await page.setViewportSize({width,height:768});await click('row:S010');assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 await page.waitForTimeout(400);const b=await page.locator('#pan7').boundingBox();assert(b.x+b.width<=width+1);await closePanel()}
assert.deepEqual(errors,[]);console.log('Browser checks passed');
}finally{await browser.close()}
