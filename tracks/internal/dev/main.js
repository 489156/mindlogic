import { handbook } from '../../../shared/handbook.js';
handbook({ title:'내부망 개발 안내서', medium:'단일 HTML', description:'파일을 열기만 하면 도구 목록을 검색할 수 있어요. 항목을 펼쳐 어디에 적용했고 무엇을 확인해야 하는지 살펴보세요.', online:false, load:()=>JSON.parse(document.getElementById('directory').textContent) });
