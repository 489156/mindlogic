import './handbook.css';

const $ = (s) => document.querySelector(s);
function text(tag, value, className) {
  const el = document.createElement(tag);
  el.textContent = value;
  if (className) el.className = className;
  return el;
}

export function handbook({ title, description, medium, load, online }) {
  // Markup is constant. All data, including the online JSON, is inserted as text.
  $('#app').innerHTML = `<a class="skip" href="#query">도구 검색으로 이동</a>
    <header><span class="wordmark">mindlogic</span><span id="medium"></span></header>
    <main><div class="intro"><div><h1></h1><p id="intro"></p></div><div class="format"><span>배포 형식</span><strong id="format"></strong></div></div>
    <section aria-labelledby="list-title"><div class="heading"><h2 id="list-title">도구 찾아보기</h2><span id="total" role="status"></span></div>
    <div class="controls"><label for="query">이름·용도 검색<input id="query" name="query" type="search" placeholder="예: 검증…" autocomplete="off"></label>
    <label for="stage">적용 단계<select id="stage" name="stage"><option value="">전체 단계</option></select></label><button id="clear" type="button">검색 초기화</button></div>
    <div id="problem" hidden><p id="error" role="alert"></p><button id="retry" type="button">목록 다시 읽기</button></div><div id="entries"></div></section></main>
    <footer>mindlogic 개발·배포 안내서 <span>검색 내용은 저장하지 않아요.</span></footer>`;
  $('h1').textContent = title;
  $('#intro').textContent = description;
  $('#medium').textContent = online ? '외부망용' : '내부망용';
  $('#format').textContent = medium;
  let tools = [];
  function render() {
    const q = $('#query').value.trim().toLocaleLowerCase('ko');
    const stage = $('#stage').value;
    const filtered = tools.filter(t => (!stage || t.stage === stage) && [t.name,t.stage,t.use,t.limit,t.status].join(' ').toLocaleLowerCase('ko').includes(q));
    $('#total').textContent = `${tools.length}개 중 ${filtered.length}개`;
    const list = $('#entries'); list.replaceChildren();
    if (!filtered.length) { list.append(text('p','일치하는 도구가 없어요. 검색어를 줄이거나 단계를 바꿔 주세요.','empty')); return; }
    for (const t of filtered) {
      const d=document.createElement('details'), s=document.createElement('summary');
      s.append(text('span',t.stage,'stage'),text('strong',t.name),text('span',t.status,'status'));d.append(s);
      const content=document.createElement('div'); content.className='detail';
      for (const [title,body] of [['적용 위치',t.use],['확인할 점',t.limit]]) {
        const p=document.createElement('p');p.append(text('b',title+' '), document.createTextNode(body));content.append(p);
      }
      if (online) {const a=text('a','공식 자료 열기'); a.href=t.url;a.target='_blank';a.rel='noopener noreferrer';content.append(a);}
      else content.append(text('small',`출처: ${t.source} · 개발 문서에 원문 수록`));
      d.append(content);list.append(d);
    }
  }
  async function read() {
    $('#problem').hidden=true; $('#total').textContent='목록 읽는 중…'; $('#entries').replaceChildren();
    try {
      const rows=await load();
      if (!Array.isArray(rows) || !rows.length || rows.some(t=>!t || ['name','stage','use','limit','status',online?'url':'source'].some(k=>typeof t[k]!=='string'||!t[k].trim()) || (online && !/^https:\/\//i.test(t.url)))) throw new Error('목록 형식');
      tools=rows;
      const select=$('#stage'),previous=select.value;select.replaceChildren(new Option('전체 단계',''));
      for(const stage of new Set(rows.map(t=>t.stage))) select.add(new Option(stage,stage));
      select.value=previous;render();
    }catch { tools=[];$('#total').textContent='';$('#problem').hidden=false;$('#error').textContent=online?'도구 목록을 읽지 못했어요. 연결 상태를 확인한 뒤 다시 읽어 주세요.':'도구 목록을 읽지 못했어요. 배포한 원본 파일을 다시 열어 주세요.'; }
  }
  $('#query').addEventListener('input',()=>{if(tools.length)render()});$('#stage').addEventListener('change',()=>{if(tools.length)render()});
  $('#clear').addEventListener('click',()=>{ $('#query').value='';$('#stage').value='';if(tools.length)render();$('#query').focus(); });
  $('#retry').addEventListener('click',async()=>{await read();(tools.length?$('#query'):$('#retry')).focus();});read();
}
