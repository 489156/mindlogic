# 내부망 개발 | 목록은 현장에서, 실행 코드는 검증 경로에서

[트랙 선택](../../../README.md) · [작업 스킬](../../../.github/skills/internal-singlefile/SKILL.md) · [반입·회수](../deploy/README.md)

| 수정 범위 | 담당자가 수행할 작업 | 다음 단계 |
|---|---|---|
| **인터넷 없는 PC에서 목록만 변경** | 승인받은 `author-internal-…` 압축을 풀어 `catalog-editor.html`을 Edge로 연다. 여섯 필드의 값을 고치고 **수정본 HTML 저장** 및 **원본용 JSON 저장**을 각각 누른다. | 다운로드 폴더에서 HTML 사본을 다시 열어 변경된 이름을 검색한다. 원본 JSON은 사내에서 관리한다. 이 변경본은 기존 서명·승인을 승계하지 않으므로 다시 검수 후 배포한다. |
| 정식 목록 변경 | 허용된 외부망 Windows 브라우저에서 [toolkit.json](toolkit.json)을 편집한다. `name`(이름), `stage`(단계), `status`(적용 수준), `use`(적용 위치), `limit`(한계), `source`(출처 표기)를 모두 채운다. | PR에서 내부망 검증 통과. 관리 목적상 내부에서 수정한 내용을 반출할 때에는 공개 가능한 내용만 승인 후 반영한다. |
| 검색·문구·화면 변경 | 시작점 [main.js](main.js), 공통 동작 [handbook.js](../../../shared/handbook.js), 공통 스타일 [handbook.css](../../../shared/handbook.css)를 수정한다. | 공통 코드가 바뀌면 두 트랙을 모두 시험한다. 완성된 HTML의 코드를 직접 고치면 해시 정책이 맞지 않는다. |

**파일 기준:** [vite.config.mjs](vite.config.mjs)는 JS/CSS와 읽기 전용 JSON을 한 파일에 넣는다. [editor.html](editor.html)은 편집기 *원본*으로 단독 실행용이 아니다. 패키징이 검증 대상 HTML을 넣어 완성한 `catalog-editor.html`을 사용한다. 편집기는 앱 코드를 변경하지 않으며 저장 버튼을 누르기 전에 창을 닫으면 입력 내용이 남지 않는다.

승인된 개발 실행기가 있을 때만 Node 24 + `npm ci --ignore-scripts` 후 `npm run dev:internal`로 미리 본다. 패키징은 `npm run build:internal`, 인수는 `npm run check:internal`. 사용 부서 PC에는 이 도구들이 필요하지 않다.
