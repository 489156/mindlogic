import { handbook } from '../../../shared/handbook.js';
handbook({ title:'외부망 개발 안내서', medium:'HTTPS 웹', description:'도구의 쓰임을 비교하고 공식 자료를 찾아보세요. 목록은 이 사이트에서 읽으며, 검색어는 브라우저 안에서만 처리해요.', online:true,
  async load(){const r=await fetch('./toolkit.json',{cache:'no-cache',mode:'same-origin',redirect:'error'});if(!r.ok)throw new Error('목록 요청');return r.json();} });
