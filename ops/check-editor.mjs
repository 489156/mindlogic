import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import {root} from './paths.mjs';

export async function checkEditor(browser){
  const dir=await mkdtemp(join(tmpdir(),'mindlogic-editor-'));
  const ctx=await browser.newContext({offline:true});let network=0;
  ctx.on('request',r=>{if(/^https?:/.test(r.url()))network++;});
  try{
    const page=await ctx.newPage();page.setDefaultTimeout(10000);
    await page.goto(pathToFileURL(join(root,'authoring/internal/catalog-editor.html')).href);
    const input=page.getByLabel('도구 목록 (JSON)'),rows=JSON.parse(await input.inputValue());
    await input.fill('[]');await page.getByText('수정본 HTML 저장').click();await page.getByText('한 항목 이상 입력해 주세요.').waitFor();
    rows[0].name='내부 편집 시험';rows[0].use='한글 & <기호> $&를 원문대로 표시해요.';
    await input.fill(JSON.stringify(rows));
    for(const [button,name] of [['수정본 HTML 저장','sample.html'],['원본용 JSON 저장','toolkit.json']]){
      const [download]=await Promise.all([page.waitForEvent('download'),page.getByText(button).click()]);await download.saveAs(join(dir,name));
    }
    assert.deepEqual(JSON.parse(await readFile(join(dir,'toolkit.json'),'utf8')),rows);
    const fresh=await browser.newContext({offline:true});
    try{
      const copy=await fresh.newPage();fresh.on('request',r=>{if(/^https?:/.test(r.url()))network++;});
      await copy.goto(pathToFileURL(join(dir,'sample.html')).href);await copy.getByLabel('이름·용도 검색').fill(rows[0].name);
      await copy.locator('summary').click();await copy.getByText(rows[0].use,{exact:false}).waitFor();
      assert.equal(await copy.locator('details').count(),1);assert.equal(network,0);
    }finally{await fresh.close();}
    return {htmlReopened:true,jsonRoundTrip:true,appHttpRequests:network};
  }finally{await ctx.close();await rm(dir,{recursive:true,force:true});}
}
