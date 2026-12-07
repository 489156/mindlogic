# mindlogic — NO CLI · Only Web 바이브코딩 → 내부망(오프라인 Stand-alone) 제작 마스터 가이드

> **목적**: 로컬 터미널(CLI) 없이 **온라인 웹 브라우저 환경(NO CLI, Only Web)**에서 바이브코딩으로 프로그램을 제작하고, 외부망이 차단된 **내부망(오프라인 Stand-alone / 폐쇄망)** 환경에서 별도 서버·설치 없이 단독 구동되는 결과물을 산출하기 위한 스킬·플러그인·오픈소스 총람 및 실행 표준.

---

## 1. 환경 제약 및 설계 전제

| 구분 | 환경 조건 | 핵심 제약 및 대응 원칙 |
|---|---|---|
| **제작 환경** | **NO CLI · Only Web (온라인)** | 로컬 터미널(`npm`/`npx`/`git`), 로컬 stdio MCP 서버, 로컬 훅 스크립트 실행 불가 → **순수 프롬프트형 `SKILL.md`/`AGENTS.md` 업로드·붙여넣기** 및 **브라우저 확장·GitHub Actions 클라우드 빌드** 활용 |
| **실행 환경** | **내부망 (오프라인 Stand-alone)** | 외부 CDN·웹폰트·API 요청 불가, 백엔드 서버 설치 불가 → **단일 HTML(`index.html`) 인라인 번들** 또는 완전 오프라인 로컬 실행 구조(`file://` 호환) 채택 |

### NO CLI·Only Web 호환성 분류 기준
- **최상 (100% 호환)**: 순수 마크다운(`SKILL.md` / `AGENTS.md`) 지침만으로 동작. 웹 AI의 프로젝트 지식(Project Knowledge) 업로드 또는 대화창 붙여넣기로 즉시 실행 가능.
- **부분 호환 (발췌 사용)**: 플러그인의 훅·CLI·로컬 자동화 기능은 사용 불가하나, 저장소 내 `SKILL.md`·`rules/`·템플릿 문서를 웹에서 복사해 지침으로 활용 가능.
- **낮음 (CLI 필수)**: 로컬 바이너리·OS 런타임·stdio MCP 서버·터미널 반복 루프가 핵심 기능이어서 웹-온리 환경에서는 원형 실행 불가(방법론·프롬프트 참고용).

---

## 2. 핵심 지정 4종 정밀 분석 (`grill-me`, `ECC`, `REA`, `ponytail`)

| 명칭 | 저장소 | 핵심 역할 및 메커니즘 | NO CLI·웹 호환성 | 내부망 Stand-alone 제작 활용법 |
|---|---|---|---|---|
| **grill-me** | [mattpocock/skills](https://github.com/mattpocock/skills) (`grill-me`, `grilling`) | 코딩 전 **의사결정 트리 기반 집요한 인터뷰**로 미결정 사항을 라운드별로 모두 확정. 무상태(파일 미생성), 각 질문에 추천안을 제시해 `yes`로 신속 확정 가능 | **최상 (100%)** | 구현 전 내부망 제약(외부망 차단, 브라우저 종류, 데이터 영구 저장·백업 방식, 권한·화면 흐름)을 누락 없이 확정하는 **1단계 필수 스킬** |
| **ECC** (Everything Claude Code) | [affaan-m/ECC](https://github.com/affaan-m/ECC) (구 `affaan-m/everything-claude-code`) | v2.x 기준 261~311개 스킬, 71개 에이전트, 규칙(`rules`), 훅(`hooks`), MCP 인벤토리, AgentShield 보안 스캐너를 통합한 대규모 에이전트 하네스 OS | **부분 호환** | 훅·worktree·MCP 관리는 CLI 필수. 전체 설치 대신 보안·프론트엔드·접근성·테스트 관련 개별 `SKILL.md`와 `rules/` 마크다운만 선별해 웹 프로젝트 지식으로 투입 |
| **REA** (Reverse Engineer Anything) | [morluto/rea](https://github.com/morluto/rea) | 소스코드 없는 앱(네이티브 바이너리·Ghidra/LLDB, Electron/JS, .NET, APK, 라이브 웹)을 분석해 근거(`Evidence`)와 함께 재구현하는 도구 및 MCP 플러그인(`reverse-engineer-anything`) | **낮음 (CLI 필수)** | 실제 바이너리·로컬 MCP 분석은 로컬 Node 및 OS 런타임 필수. 웹-온리 환경에서는 증거 기반 분석·재구현 프롬프트 구조 참고 용도로 제한 |
| **ponytail** (Ponytail 5) | [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) | "가장 게으른 시니어 개발자" 원칙 규칙셋. 유효성 검증·보안·접근성·오류처리는 유지하되 불필요한 코드·추상화를 최소화(벤치마크 기준 코드량 -53%, 출력 토큰 -45%, 비용 -26%). 핵심이 단일 파일(`skills/ponytail/SKILL.md` / 축약본 `AGENTS.md`) | **최상 (100%)** | 단일 HTML 오프라인 앱 제작 시 코드 비대화·컨텍스트 초과·불필요한 외부 라이브러리 도입을 차단하는 **핵심 코드 품질 가드레일** |

---

## 3. 기획·명세·워크플로 스킬 및 오픈소스 프레임워크

NO CLI 환경에서는 각 저장소의 CLI 설치 명령 대신 **GitHub 웹에서 `SKILL.md`·규칙·명세 템플릿을 직접 열어 웹 AI 지침에 주입**합니다.

| 프로젝트 / 스킬 | 저장소 | 핵심 기능 | NO CLI·웹 호환성 |
|---|---|---|---|
| **mattpocock/skills (확장군)** | [mattpocock/skills](https://github.com/mattpocock/skills) | `grill-me`·`grilling`(인터뷰), `grill-with-docs`(용어집·ADR 동시 구축), `to-spec`(대화→명세서 변환), `to-tickets`(작업 분해), `wayfinder`(대규모 결정 지도), `handoff`(세션 인수인계 요약), `writing-for-agents`(에이전트 문서 작성) 등 57개 스킬 | **최상** (`grill-me` → `to-spec` → `handoff`는 파일시스템 없이 웹 대화만으로 완결) |
| **Superpowers** | [obra/superpowers](https://github.com/obra/superpowers) | `brainstorming` → `writing-plans` → Red/Green TDD 및 리뷰를 강제하는 개발 방법론 스킬 세트 | **부분 호환** (Git worktree·서브에이전트 자동화는 CLI 특화, 브레인스토밍·계획·검증 `SKILL.md`는 웹 이식 가능) |
| **BMad Method (v7)** | [BMAD-code-org/BMAD-METHOD](https://github.com/BMAD-code-org/BMAD-METHOD) | 애자일 조직 페르소나 기반 AiDD 프레임워크(기획·UX·아키텍처·개발 단계별 코칭). 오픈 Agent Skills 형식 기반으로 `grill-me` 등 타 스킬과 병행 가능 | **부분 호환** (페르소나·워크플로 마크다운 문서를 웹 프로젝트 지식에 업로드해 활용) |
| **Compound Engineering** | [EveryInc/compound-engineering-plugin](https://github.com/EveryInc/compound-engineering-plugin) | 39개 스킬 기반 4단계 루프(`ce-brainstorm` → `ce-plan` → `ce-work` → `ce-compound` 학습 누적) 및 `ce-simplify-code`, `ce-code-review`, `ce-debug` | **부분 호환** (Git/PR 스킬은 CLI 필요, 브레인스토밍·기획·단순화·리뷰 스킬은 웹 지침으로 활용) |
| **gstack** | [garrytan/GStack](https://github.com/garrytan/GStack) | YC Garry Tan 제작 엔지니어링 팀 스킬팩(`/office-hours` 아이디어 검증, `/review` 버그 리뷰, `/qa` 브라우저 QA, `/gstack-ship` 배포) | **부분 호환** (브라우저 QA·컴파일 도구는 CLI 필요, `/office-hours`·`/review` 프롬프트 로직은 웹에서 활용) |
| **Trellis** | [robmclarty/trellis](https://github.com/robmclarty/trellis) / [sebmafate/trellis](https://github.com/sebmafate/trellis) | 명세 주도 파이프라인(`pitch` → `spec` → `clarify` → `compliance` → `plan` → `prep`). `robmclarty/trellis`는 규제·보안 점검(`/trellis:compliance`) 포함 | **부분 호환** (단계별 산출물 템플릿과 컴플라이언스 점검 프롬프트를 웹 대화 절차로 차용) |
| **GitHub Spec Kit** | [github/spec-kit](https://github.com/github/spec-kit) | 프로젝트 헌법(`constitution`) 정의 후 `specify → plan → tasks → implement → converge` 단계를 강제하는 Spec-Driven Development(SDD) 툴킷 | **부분 호환** (Python CLI 도구이나, "내부망 오프라인 제약"을 헌법 문서에 고정하는 구조가 웹 바이브코딩에 매우 유효) |
| **OpenSpec** | [Fission-AI/OpenSpec](https://github.com/Fission-AI/OpenSpec) | "명세가 산출물, 코드는 컴파일 타깃" 철학의 구조화 요구사항 명세 프레임워크(`validation_criteria`, `constraints`, `scope`) | **부분 호환** (명세 포맷과 검증 기준 스키마를 웹 프롬프트 표준으로 차용) |
| **GSD (Get Shit Done)** | [open-gsd/gsd-core](https://github.com/open-gsd/gsd-core) / [open-gsd/get-shit-done-redux](https://github.com/gsd-open/get-shit-done-redux) (구 `gsd-build/get-shit-done`) | 장기 세션의 컨텍스트 부패(context rot)를 방지하는 메타프롬프팅·단계별 작업 분해 시스템(`new-project → discuss → plan → execute`) | **부분 호환** (병렬 실행은 CLI 필요, 단계 분할·컨텍스트 초기화 프로토콜만 웹 세션 운영에 적용) |
| **Agency Agents** | [iTzFaisal/agency-agents](https://github.com/itzfaisal/agency-agents) (원본 `msitarzewski/agency-agents`) | 소프트웨어·보안·재무·법무·디자인 등 184개 도메인 전문가 페르소나 `SKILL.md` 컬렉션 | **최상** (필요한 전문가 `SKILL.md`만 선택해 웹 프로젝트 지식에 업로드) |
| **Smart Ralph / Ralph** | [tzachbon/smart-ralph](https://github.com/tzachbon/smart-ralph), `snarktank/ralph` | 명세 기반 반복 자율 실행 루프(Ralph Wiggum loop + 컨텍스트 압축) | **낮음 (CLI 중심)** |
| **oh-my-claudecode (OMC)** | [Yeachan-Heo/oh-my-claudecode](https://github.com/yeachan-heo/oh-my-claudecode) | Claude Code 멀티에이전트 오케스트레이션(Autopilot 등) | **낮음 (CLI 전용)** |

---

## 4. UI·문서 산출물 공식 스킬 및 스킬 탐색 레지스트리

| 명칭 | 출처 | 핵심 기능 | NO CLI·웹 활용 포인트 |
|---|---|---|---|
| **anthropics/skills** | [anthropics/skills](https://github.com/anthropics/skills) | Anthropic 공식 오픈소스 스킬(Apache 2.0): **`web-artifacts-builder`**(React+Tailwind+shadcn/ui를 단일 `bundle.html`로 번들), **`frontend-design`**(AI 템플릿 티 제거 UI 지침), **`xlsx`/`docx`/`pdf`/`pptx`**(오피스 파일 생성·편집), **`skill-creator`**(자체 커스텀 스킬 작성), **`webapp-testing`**(Playwright 테스트) | `frontend-design`·`skill-creator`는 순수 `SKILL.md`로 즉시 사용. `web-artifacts-builder`는 웹 샌드박스 환경에서 단일 HTML 앱 번들링 표준 패턴 제공 |
| **vercel-labs/agent-skills** | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | `react-best-practices`, `web-design-guidelines`, `vercel-deploy` 등 공식 Agent Skills | 공식 README에서 **NO CLI 웹 사용법**(Claude.ai Project Knowledge 업로드 또는 `SKILL.md` 직접 붙여넣기)을 표준 경로로 안내 |
| **skills.sh** | [skills.sh](https://www.skills.sh) | Agent Skills 통합 탐색 디렉토리(설치 순위·저장소별 스킬 목록·원문 확인) | CLI 없이 웹 브라우저에서 검증된 스킬을 탐색·발췌 |
| **Awesome Claude ECC Index** | [awesomeclaude.ai/everything-claude-code](https://awesomeclaude.ai/everything-claude-code) | ECC 657개 에이전트·스킬·명령·규칙·훅·MCP 웹 검색 인덱스 | ECC 전체를 클론하지 않고 필요한 `SKILL.md`만 웹에서 검색·복사 |

---

## 5. 오프라인 Stand-alone(내부망) 패키징 플러그인 & 오픈소스

| 프로젝트 / 플러그인 | 유형 / 출처 | 핵심 역할 | NO CLI·Only Web 연계 전략 |
|---|---|---|---|
| **SingleFile** | 브라우저 확장 ([gildas-lormeau/SingleFile](https://github.com/gildas-lormeau/SingleFile)) | 현재 웹 페이지의 HTML·CSS·이미지·폰트를 **클릭 한 번으로 단일 오프라인 HTML 파일**로 저장(Chrome, Edge, Firefox, Safari 지원) | **가장 간편한 NO CLI 추출 수단** — 온라인 프리뷰에 띄운 정적/문서형 앱을 브라우저 확장으로 즉시 단일 HTML 저장(복잡한 SPA 상태 앱은 빌드 번들링 권장) |
| **vite-plugin-singlefile** | Vite 플러그인 ([richardtallent/vite-plugin-singlefile](https://github.com/richardtallent/vite-plugin-singlefile)) | Vite 빌드 결과물의 모든 JS·CSS를 **단 1개의 `dist/index.html`로 인라인화**. 로컬 더블클릭(`file://`) 구동 지원 | 로컬 CLI 없이 **GitHub 웹 UI + GitHub Actions**에서 자동 빌드 후 `dist/index.html` 아티팩트만 다운로드해 내부망 반입 |
| **Parcel + `html-inline`** | 번들링 조합 ([anthropics/skills/web-artifacts-builder](https://github.com/anthropics/skills/blob/main/skills/web-artifacts-builder/SKILL.md)) | React/TypeScript 프로젝트를 소스맵 없는 단일 `bundle.html`로 인라인 패키징 | 웹 샌드박스(Claude.ai 등) 내 스크립트 실행 환경에서 단일 HTML 추출 패턴 |
| **Zero-Network Single-HTML 레퍼런스** | 오픈소스 예시 ([moefingers/qr](https://github.com/moefingers/qr)) | `vite-plugin-singlefile` + `?worker&inline`(Blob URL 워커) + 폰트 `woff2`·파비콘 빌드타임 인라인으로 **런타임 네트워크 요청 0건** 달성 | AI에게 "외부 요청 0건 단일 HTML" 아키텍처 기준 샘플로 제시 |

### `file://` 단일 HTML 구동 시 기술적 제약(`vite-plugin-singlefile` 기준)
- **사용 가능**: `localStorage`, IndexedDB, Hash 기반 라우팅(`#/page`), Blob 다운로드(JSON/CSV/HTML 내보내기), 인라인 SVG·Data URI 이미지.
- **사용 불가(회피 필수)**: Web History API 라우팅(`/page`), HTTP 쿠키(`document.cookie`), 분할된 동적 `import()` 청크, 외부 CDN 스크립트·폰트, 별도 서버 API 호출.

---

## 6. 오프라인 내장 DB·런타임 오픈소스 (백엔드 없는 내부망 앱용)

| 프로젝트 | 저장소 | 핵심 역할 | 폐쇄망 Stand-alone 적용 유의사항 |
|---|---|---|---|
| **Dexie.js** | [dexie/Dexie.js](https://github.com/dexie/Dexie.js) | 브라우저 내장 **IndexedDB** 래퍼. 서버 없이 대용량 구조화 데이터 오프라인 영구 저장 | 단일 HTML 환경에서 가장 안정적. 브라우저 캐시 초기화에 대비해 **JSON 백업/복원 버튼** 반드시 병행 구현 |
| **sql.js** | [sql-js/sql.js](https://github.com/sql-js/sql.js) | **SQLite WASM**. 브라우저 내 SQL 쿼리 실행 및 `.sqlite` 파일 단위 임포트/익스포트 지원 | 기본 메모리 동작이므로 파일 내보내기 또는 IndexedDB 영속화 연결 필요. WASM 파일 인라인/로컬 동봉 필요 |
| **PGlite** | [electric-sql/PGlite](https://github.com/electric-sql/PGlite) | **PostgreSQL WASM**(약 3MB gzip). IndexedDB 영속화(`idb://`) 및 `pgvector` 등 확장 지원 | 단일 사용자·단일 연결 전용. 내부망 로컬 분석·검색 도구에 적합 |
| **Pyodide** | [pyodide/pyodide](https://github.com/pyodide/pyodide) | 브라우저 내 **CPython WASM** 런타임(NumPy, pandas 등 파이썬 패키지 실행) | 기본값은 온라인 CDN에서 wheel을 내려받으므로, **완전 폐쇄망**에서는 런타임·wheel 파일 사전 로컬 번들링 필수 |

---

## 7. 실전 실행 표준: NO CLI 웹 바이브코딩 → 내부망 단일 HTML

### 권장 4단계 워크플로
1. **요구사항 확정 (`grill-me` → `to-spec`)**: 새 웹 대화에서 `grill-me`로 기능·데이터 구조·예외 상황·내부망 제약을 의사결정 트리 방식으로 확정한 뒤 `to-spec`으로 명세서 고정.
2. **가드레일 주입 (`ponytail` + `frontend-design` + 아래 내부망 헌법)**: 코드 최소화·보안·접근성 원칙과 폐쇄망 제약을 시스템 지침/프로젝트 지식에 고정.
3. **제작 및 패키징 (2트랙 선택)**
   - **트랙 A (순수 단일 HTML 직접 생성 — 최우선 권장)**: 빌드 도구 없이 바닐라 HTML+CSS+JS(또는 인라인 번들) 1개 파일로 완결. NO CLI 환경에서 실패 확률 최저.
   - **트랙 B (복잡한 React/TS 앱 — GitHub Actions 클라우드 빌드)**: GitHub 웹에서 코드 커밋 → GitHub Actions가 `vite-plugin-singlefile` 실행 → 생성된 `dist/index.html` 아티팩트만 다운로드.
4. **폐쇄망 반입 전 오프라인 검증**: 아래 체크리스트 전 항목 통과 후 내부망 전달.

### 웹 AI 지침용 「내부망 오프라인 단일 HTML 헌법」 (복사·붙여넣기용)

```markdown
[내부망 오프라인 Stand-alone 제작 헌법]
1. 결과물은 외부 네트워크 요청이 0건인 단일 HTML 파일(index.html)로 완결한다.
2. 외부 CDN(<script src="https://...">, Google Fonts, 외부 아이콘 링크, 외부 API)을 절대 사용하지 않는다.
3. 모든 CSS, JS, SVG 아이콘은 HTML 내부에 인라인하고, 시스템 기본 한글 폰트 스택(Pretendard Fallback 포함)과 `word-break: keep-all`을 적용한다.
4. 로컬 파일 열기(file://) 환경에서 동작해야 하므로 History API 라우팅을 금지하고, 필요 시 Hash 라우팅(#/)만 사용한다.
5. 상태 저장은 localStorage 또는 IndexedDB를 사용하되, 브라우저 캐시 삭제에 대비한 "데이터 JSON 백업(내보내기) / 복원(불러오기)" 기능을 반드시 포함한다.
6. 불필요한 추상화·장식 코드는 배제하되(ponytail 원칙), 입력값 검증·오류 메시지·키보드 접근성은 생략하지 않는다.
```

### 폐쇄망 반입 전 최종 점검 체크리스트
- [ ] **네트워크 0건 검증**: 브라우저 개발자도구(F12) → Network 탭을 열고 오프라인(Offline) 모드 체크 후 `file://`로 열었을 때 실패 요청(빨간색 항목) 0건
- [ ] **콘솔 오류 0건 검증**: Console 탭에 CORS·MIME·모듈 로딩·스크립트 오류 0건
- [ ] **브라우저 호환성**: 내부망 표준 브라우저(Edge/Chrome 등)에서 레이아웃·인쇄·파일 다운로드 정상 동작
- [ ] **데이터 이식성**: 데이터 입력 → 새로고침 유지 확인 → JSON 백업 다운로드 → 초기화 후 JSON 복원 정상 동작
- [ ] **보안·민감정보 점검**: 샘플 데이터에 실제 사내 기밀·개인정보 미포함, API 키·토큰 하드코딩 없음

---

## 8. 저장소 운영 안내 (`489156/mindlogic`)
- 본 `README.md`는 `master` 브랜치 기준 초기 마스터 문서로 등록됨.
- 이후 신규 스킬 문서, 단일 HTML 프로그램, GitHub Actions 워크플로 추가 작업은 별도 작업 브랜치(`feat/<작업명>`)에서 커밋·푸시 후 Pull Request(PR)로 병합하는 절차를 권장함.
