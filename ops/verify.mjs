import assert from 'node:assert/strict';
import {join} from 'node:path';
import {readFile,writeFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {chromium} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import {paths,names,hash,json} from './paths.mjs';
import {host} from './test-host.mjs';
import {checkEditor} from './check-editor.mjs';

const track=process.argv[2],offline=track==='internal';const {site,out,evidence,project,folder}=paths(track);
const manifest=await json(join(out,'manifest.json')),files=await names(site);
assert.equal(track,manifest.track);assert.deepEqual(files.map(f=>folder+'/'+f),manifest.files.map(f=>f.path));
for(const item of manifest.files){const data=await readFile(join(out,item.path));assert.equal(data.byteLength,item.bytes);assert.equal(hash(data),item.sha256);}
const source=await json(join(project,'dev',offline?'toolkit.json':'public/toolkit.json'));
const policy=offline?await json(join(project,'deploy/policy.json')):await json(join(project,'deploy/headers.json'));
if(offline)assert.deepEqual(files,policy.allowedRuntimeFiles);
const browser=await chromium.launch(process.env.BROWSER_EXE?{executablePath:process.env.BROWSER_EXE}:process.env.BROWSER_CHANNEL?{channel:process.env.BROWSER_CHANNEL}:{});
let serving;
try {
  const ctx=await browser.newContext({offline,ignoreHTTPSErrors:!offline,viewport:{width:1100,height:850}});
  const page=await ctx.newPage();page.setDefaultTimeout(10000);
  const requests=[],ws=[],exceptions=[];
  ctx.on('request',r=>{if(/^https?:/i.test(r.url()))requests.push(r.url());});page.on('websocket',s=>ws.push(s.url()));page.on('pageerror',e=>exceptions.push(e.message));
  await page.addInitScript(()=>{window.__policyErrors=[];document.addEventListener('securitypolicyviolation',e=>window.__policyErrors.push(e.violatedDirective));});
  let url;
  if(offline)url=pathToFileURL(join(site,'index.html')).href;
  else{serving=await host(site,files,policy);url=serving.url;}
  const resp=await page.goto(url);
  if(!offline){assert.equal(resp.status(),200);for(const [k,v] of Object.entries(policy))assert.equal(await resp.headerValue(k),v);}
  await page.waitForFunction(n=>document.querySelectorAll('details').length===n,source.length);
  const bySearch=page.getByLabel('이름·용도 검색'),testName=source[0].name,stage=source.at(-1).stage;
  const matches=source.filter(t=>[t.name,t.stage,t.use,t.limit,t.status].join(' ').toLocaleLowerCase('ko').includes(testName.trim().toLocaleLowerCase('ko')));
  await bySearch.fill(testName);assert.equal(await page.locator('details').count(),matches.length);
  await page.locator('summary').first().focus();await page.keyboard.press('Enter');await page.locator('details[open] .detail').waitFor();
  if(offline)assert.equal(await page.locator('a[href^="http"]').count(),0);
  else assert.equal(await page.locator('details[open] a').getAttribute('href'),source[0].url);
  await bySearch.fill('없는도구-393');await page.getByText('일치하는 도구가 없어요.',{exact:false}).waitFor();
  await page.getByRole('button',{name:'검색 초기화'}).click();assert.equal(await bySearch.evaluate(e=>e===document.activeElement),true);
  await page.getByLabel('적용 단계').selectOption(stage);assert.equal(await page.locator('details').count(),source.filter(t=>t.stage===stage).length);
  await page.locator('summary').first().click();
  if(!offline){
    serving.fail(true);await page.reload();await page.getByRole('alert').waitFor();await bySearch.fill(testName);
    serving.fail(false);await page.getByRole('button',{name:'목록 다시 읽기'}).click();await page.waitForFunction(n=>document.querySelectorAll('details').length===n,matches.length);
    assert.equal(await bySearch.inputValue(),testName);await page.getByRole('button',{name:'검색 초기화'}).click();await page.locator('summary').first().click();
  }
  await page.setViewportSize({width:375,height:800});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'작은 화면에서 가로 잘림');
  const appCspErrors=await page.evaluate(()=>window.__policyErrors);
  assert.deepEqual(appCspErrors,[]);assert.deepEqual(exceptions,[]);assert.deepEqual(ws,[]);
  if(offline)assert.equal(requests.length,policy.allowedNetworkRequests);
  else assert(requests.every(r=>new URL(r).origin===new URL(url).origin),'외부 출처에 대한 자동 요청');
  const appCount=requests.length;
  const a11y=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
  const violations=a11y.violations.map(v=>({id:v.id,impact:v.impact,targets:v.nodes.map(n=>n.target)}));
  const report={track,source:manifest.source,platform:process.platform,browser:browser.version(),channel:process.env.BROWSER_CHANNEL||'chromium',scheme:offline?'file (new offline context)':'HTTPS (isolated test host under /handbook/)',items:source.length,appHttpRequests:appCount,thirdPartyHttpRequests:offline?appCount:0,webSockets:ws.length,uncaughtErrors:exceptions,axeViolations:violations,manualRemaining:['관리형 PC 정책','실제 IME·스크린리더',...(offline?['승인 반입']:['운영 IIS·공인 인증서·권한'])]};
  if(offline)report.offlineAuthoring=await checkEditor(browser);
  await writeFile(join(evidence,'check.json'),JSON.stringify(report,null,2)+'\n');
  assert.deepEqual(violations,[],'접근성 규칙 위반');console.log(JSON.stringify(report));
  await ctx.close();
}finally{await browser.close();if(serving)await serving.close();}
