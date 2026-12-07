# 도구 카탈로그: 온라인 제작과 내부망 실행

[마스터 가이드](../README.md) · [Excel에서 필터링할 CSV](catalog.csv) · [원문 근거 대장](sources.csv) · [반입 판정표](acceptance.md)

**2026-12-07 · 7개 영역, 67개 비교 항목.** 한 행에 함께 쓰거나 대조할 도구를 묶었다. 행 수는 독립 저장소 개수가 아니다. 이전 조사 후보, 원작자 저장소, 공식 규격 및 망분리 업무에 직접 필요한 대안을 포함했다. 끝없이 바뀌는 공개 생태계의 전수조사를 뜻하지 않는다. 제품 기능은 ‘근거’의 원문, 적용 우선순위·한계는 이 조사에서 내린 판단이다. 설치 수·별 수·저자 벤치마크는 순위에 사용하지 않았다.

| 이용 방식 | 사용자가 실제로 하는 일 |
|---|---|
| 웹 지침 / 웹 참고 | 브라우저에서 원문을 읽고 필요한 규칙과 참조 문서만 웹 AI에 전달한다. 명령 등록이나 플러그인 설치와 다르다. |
| 웹 조작 | 웹 편집기·메뉴 또는 회사가 허용한 브라우저 확장을 사용한다. |
| 원격 | 사용자는 웹으로 조작하되, 승인된 온라인 작업 환경이 빌드·스크립트·테스트를 실행한다. 원격 실행도 금지되면 제외한다. |
| 내장 / 동봉 | 내부망 브라우저 기본 기능을 쓰거나 최종 파일에 라이브러리와 자산을 넣는다. 동봉은 가능 조건이지 `file://` 호환 판정이 아니다. |
| 로컬 필요 / 설치형 | 원형 도구나 실행 파일에 설치·호환 런타임·조직 승인이 필요하다. 무설치 브라우저 전용 경로에서는 제외한다. |

**판본 확인:** 지정 4종의 링크는 읽은 커밋에 고정했다. 해당 판본의 저장소 루트 라이선스는 각각 [Matt](https://github.com/mattpocock/skills/blob/b2fb44151ea2afdfc7a15b5928eff495285e2dc4/LICENSE), [ECC](https://github.com/affaan-m/ECC/blob/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/LICENSE), [REA](https://github.com/morluto/rea/blob/8bbe10baf194e17e862ebf73373afadaa86e081d/LICENSE), [Ponytail](https://github.com/DietrichGebert/ponytail/blob/ebd8654c2c627f721eb8f9c0d1bd4090a29f9e10/LICENSE) 모두 MIT다. 이 결과를 종속 코드·폰트·상표·별도 자산에 일괄 적용하지 않는다. 나머지는 조회일의 원문과 지문을 대장에 기록했다. `HEAD`와 공식 문서 페이지는 바뀔 수 있다.

## 1. 요구사항과 코드 검토 — 지정 4종

| 번호 · 후보 | 이용 방식 | 언제 유용한가 | 조건·제외 기준 | 근거 |
|---|---|---|---|---|
| R01 **grill-me + grilling** | 웹 지침 | 질문에 답해야 다음 결정이 가능한 순서를 그린다. 예: 공동 승인 필요 여부 → 저장 방식 → 복구 책임자. | 시작 파일은 `grilling` 호출 한 줄이다. 일반 채팅에는 실제 질문 절차까지 전달하고, 파일 탐색·하위 에이전트 호출은 지원 여부를 따로 본다. | [S001](https://github.com/mattpocock/skills/blob/b2fb44151ea2afdfc7a15b5928eff495285e2dc4/skills/productivity/grill-me/SKILL.md) · [S002](https://github.com/mattpocock/skills/blob/b2fb44151ea2afdfc7a15b5928eff495285e2dc4/skills/productivity/grilling/SKILL.md) |
| R02 **ECC (Everything Claude Code)** | 웹 지침 / 원격 | `coding-standards`는 읽기 쉬운 변경의 기준, `verification-loop`는 변경 후 어떤 증거를 남길지 정하는 자료. | 원격 실행 없이 빌드·테스트가 통과했다고 쓰지 않는다. 전체 훅·메모리·연결 도구는 채팅 지침과 별개다. | [S004](https://github.com/affaan-m/ECC/blob/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/README.md) · [S007](https://github.com/affaan-m/ECC/blob/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/coding-standards/SKILL.md) · [S006](https://github.com/affaan-m/ECC/blob/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/verification-loop/SKILL.md) |
| R03 **REA (Reverse Engineer Anything)** | 로컬 필요 | 기존 소프트웨어를 이해할 때 관찰한 동작·근거·모르는 점을 나누는 참고 사례. | 원본 분석은 사용자 컴퓨터의 도구와 로컬 MCP 등 실행 환경이 필요하다. 기본 조합에서 제외. 내부 프로그램·자료를 온라인 도구에 보내지 않는다. | [S005](https://github.com/morluto/rea/blob/8bbe10baf194e17e862ebf73373afadaa86e081d/README.md) |
| R04 **Ponytail** | 웹 지침 | 기존 코드와 브라우저 기본 기능부터 검토해 새 의존성을 줄인다. 예: 소형 조회표에 별도 상태 관리 도구를 추가하지 않는다. | 입력 경계 검증·데이터 손실 방지·접근성은 삭제 대상이 아니다. 원 프로젝트의 성능 수치를 우리 앱의 기대효과로 쓰지 않는다. | [S009](https://github.com/DietrichGebert/ponytail/blob/ebd8654c2c627f721eb8f9c0d1bd4090a29f9e10/AGENTS.md) |

## 2. 명세·작업 분할·인수인계

| 번호 · 후보 | 이용 방식 | 언제 유용한가 | 조건·제외 기준 | 근거 |
|---|---|---|---|---|
| R05 **Matt Pocock 확장 스킬** | 웹 지침 / 원격 | `grill-with-docs`로 용어·결정 기록, `to-spec`으로 명세, `to-tickets`로 검증 가능한 작업, `handoff`로 다음 담당자에게 전달. | 원본 `to-spec`은 이슈 추적기에 게시한다. 연동 없는 웹에서는 게시 대신 명세 본문을 결과물로 달라고 한다. | [S003](https://github.com/mattpocock/skills/blob/b2fb44151ea2afdfc7a15b5928eff495285e2dc4/README.md) · [S008](https://github.com/mattpocock/skills/blob/b2fb44151ea2afdfc7a15b5928eff495285e2dc4/skills/engineering/to-spec/SKILL.md) |
| R06 **GitHub Spec Kit** | 웹 지침 / 원격 | 외부 통신 금지·데이터 보관 위치를 프로젝트 원칙으로 쓰고 기능 명세·작업 목록까지 연결한다. | 웹에서는 양식 활용. 초기화·자동 실행은 지원되는 실행 환경이 필요하다. | [S017](https://github.com/github/spec-kit/blob/HEAD/README.md) |
| R07 **OpenSpec** | 웹 지침 / 원격 | 이미 운영 중인 도구의 변경 사유·기존 동작과의 차이·구현 작업을 함께 관리한다. | 특정 JSON 필드가 표준이라고 가정하지 말고 채택한 버전의 제안·명세 형식을 따른다. | [S018](https://github.com/Fission-AI/OpenSpec/blob/HEAD/README.md) |
| R08 **Superpowers** | 웹 지침 / 원격 | 설계를 먼저 합의하고 테스트·구현·리뷰를 분리한다. 수식이나 복원 로직을 바꿀 때 유용하다. | 워크트리와 자동 테스트는 별도 실행이 필요하다. 단순 안내 페이지에 전 과정을 강제할 필요는 없다. | [S015](https://github.com/obra/superpowers/blob/HEAD/README.md) |
| R09 **BMAD Method** | 웹 지침 / 원격 | 현업·설계·검증 관점에서 같은 요구를 검토한다. 복수 담당자의 인수 기준이 다를 때 유용하다. | 역할을 시뮬레이션해도 실제 현업 승인이나 검토가 이뤄진 것은 아니다. | [S016](https://github.com/bmad-code-org/BMAD-METHOD/blob/HEAD/README.md) |
| R10 **Compound Engineering** | 웹 지침 / 원격 | `ce-compound`의 방식으로 해결한 오류·원인·재발 검사법을 남긴다. | Git 작업과 자동 실행에는 별도 권한 필요. 내부 사례 원문 대신 공개 가능한 합성 예시를 쓴다. | [S019](https://github.com/EveryInc/compound-engineering-plugin/blob/HEAD/README.md) |
| R11 **gstack** | 웹 지침 / 원격 | `office-hours`로 문제를 좁히고 `review`로 변경점을 읽는다. QA와 결과 기록을 분리한다. | 브라우저 구동·PR 생성은 지침 복사만으로 되지 않는다. | [S020](https://github.com/garrytan/gstack/blob/HEAD/README.md) |
| R12 **Trellis — robmclarty** | 웹 지침 / 원격 | 제안→명세→모호점 확인→구현 계획. 준수 검토 질문을 누락 조건 목록으로 사용한다. | `compliance` 산출물은 법률 해석·인증·사내 승인이 아니다. | [S021](https://github.com/robmclarty/trellis/blob/HEAD/README.md) |
| R13 **Trellis — sebmafate** | 웹 지침 / 원격 | 결정·구조·상태를 다음 단계가 읽는 문서로 남기는 별도 프로젝트. | 위 Trellis와 저자·명령·성숙도가 다르다. 두 저장소의 기능을 합산하지 않는다. | [S022](https://github.com/sebmafate/trellis/blob/HEAD/README.md) |
| R14 **GSD Core / Redux** | 웹 지침 / 원격 | 긴 작업을 단계별 명세·검증·재개 기록으로 나눈다. 이전 저장소의 이전 안내와 Redux 계열도 구분했다. | 장기 세션에 한 계열만 선택. 이름이 비슷해도 배포 패키지·권한·유지 주체를 동일시하지 않는다. | [S023](https://github.com/open-gsd/gsd-core/blob/HEAD/README.md) · [S024](https://github.com/gsd-build/get-shit-done/blob/HEAD/README.md) · [S025](https://github.com/gsd-open/get-shit-done-redux/blob/HEAD/README.md) |
| R15 **Agency Agents** | 웹 지침 | 전문가 역할 문서를 골라, 업무 담당자와 접근성 검토자가 같은 변경을 어떻게 다르게 읽는지 비교한다. | 원본과 포크의 항목 수를 혼용하지 않는다. 페르소나 출력은 전문가 서명이 아니다. | [S026](https://github.com/msitarzewski/agency-agents/blob/HEAD/README.md) · [S027](https://github.com/iTzFaisal/agency-agents/blob/HEAD/README.md) |
| R16 **Smart Ralph / Ralph** | 로컬 필요 / 원격 | 반복 수정이 필요한 경우에만 작업 종료 조건·진행 기록 방식을 참조한다. | 자동 루프에는 실행기와 비용·종료 한도가 필요하다. 일반 웹 대화에 붙이면 자동화되는 도구가 아니다. | [S028](https://github.com/tzachbon/smart-ralph/blob/HEAD/README.md) · [S029](https://github.com/snarktank/ralph/blob/HEAD/README.md) |
| R17 **oh-my-claudecode (OMC)** | 로컬 필요 / 원격 | 여러 코딩 에이전트를 조율하는 실행 환경. 규모가 큰 팀 프로젝트의 비교 대상. | 단일 HTML의 기본 제작 요건이 아니다. 협업 실행 환경이 없으면 제외한다. | [S030](https://github.com/Yeachan-Heo/oh-my-claudecode/blob/HEAD/README.md) |

## 3. 윤문·UX 라이팅·코드 AI-slop 제거

| 번호 · 후보 | 이용 방식 | 언제 유용한가 | 조건·제외 기준 | 근거 |
|---|---|---|---|---|
| R18 **Humanizer** | 웹 지침 | 과장된 중요성, 출처 없는 평가, 정보 없는 마무리를 찾아 원문 사실만 남긴다. | 영어 문체 단서를 한국어 판정기에 쓰지 않는다. 사람 글인지 판별하는 용도가 아니다. | [S035](https://github.com/blader/humanizer/blob/HEAD/README.md) |
| R19 **Stop Slop** | 웹 지침 | 기술문서 한 단락에서 서두·중복·상투어를 점검한다. 프로젝트 지식에 본문과 참조 예시를 넣는 경로를 저자가 명시한다. | 수동태·문장부호 금지 규칙보다 책임 주체, 공인 용어, 법적 양태 보존이 우선이다. | [S036](https://github.com/hardikpandya/stop-slop/blob/HEAD/README.md) |
| R20 **Skill Deslop (산문)** | 웹 지침 | 문장 구조·리듬·불필요한 설명을 비교한다. 기술문서의 문단별 편집에 적합하다. | Cursor의 동명 코드 스킬과 구분한다. 점수 상승보다 원문 대비 의미 보존을 검사한다. | [S037](https://github.com/stephenturner/skill-deslop/blob/HEAD/README.md) |
| R21 **Cursor deslop (코드)** | 웹 지침 / 원격 | 변경분만 보고 불필요한 주석·타입 회피·중첩을 정리한다. | 원본은 기준 브랜치와의 차이를 읽는다. 웹에서는 변경 전후 코드 제공. 신뢰 경계의 검증과 저장 실패 처리는 유지한다. | [S038](https://github.com/cursor/plugins/blob/HEAD/cursor-team-kit/skills/deslop/SKILL.md) |
| R22 **UX Writing Skill** | 웹 지침 | 버튼·빈 상태·오류·권한 메시지를 목적, 간결성, 어조, 명확성으로 검토한다. | 화면별 문구를 한국어 용어집과 대조한다. 원 플러그인 설치 지원과 지침 재사용은 다르다. | [S039](https://github.com/content-designer/ux-writing-skill/blob/HEAD/README.md) |
| R23 **Apple UX Writing (커뮤니티)** | 웹 지침 | 경고창 제목·설명·행동 버튼의 역할을 나눠 쓰고 번역해도 의미가 남는지 본다. | Apple의 공식 배포 스킬이 아니다. Windows 업무 화면에 플랫폼 문법을 그대로 복제하지 않는다. | [S092](https://github.com/rshankras/claude-code-apple-skills/blob/HEAD/skills/design/ux-writing/SKILL.md) |
| R24 **Microcopy** | 웹 지침 | 버튼·도움말·복원 안내를 요소별로 편집한다. | 영어 단어 수 제한을 한글 글자 수로 환산하지 않는다. 실제 버튼과 확대 화면에서 검사한다. | [S093](https://github.com/mikefluff/skills/blob/HEAD/skills/microcopy/SKILL.md) |
| R25 **UX Microcopy Writer** | 웹 지침 | 화면 상태·컨트롤·문구·선택 이유를 묶은 문구 대장을 만든다. | 분석 서비스 연결은 선택 사항. 사내 이벤트 로그·화면 녹화를 외부에 전송하는 모드는 제외한다. | [S094](https://github.com/insightful-pipe/content-creative-skills/blob/HEAD/skills/ux-microcopy-writer/SKILL.md) |
| R26 **Microsoft Writing Style Guide** | 웹 참고 | 영문 도움말·버튼에 일관된 동사와 짧은 문장을 적용한다. | 회사 고유 용어와 정책적 예외는 용어집에서 별도로 승인한다. | [S041](https://learn.microsoft.com/en-us/style-guide/welcome/) |
| R27 **KRDS 오류 패턴 / 토스 오류 메시지** | 웹 참고 | 한국어 오류를 발생 위치·이유·다음 행동으로 작성한다. 오류 후 입력 유지와 초점 복귀까지 함께 본다. | 공공 디자인 가이드와 민간 사례를 구분한다. 브랜드 말투를 강제하지 않는다. | [S042](https://www.krds.go.kr/html/site/global/global_07.html) · [S043](https://toss.tech/article/how-to-write-error-message) |
| R28 **Vale** | 원격 | 승인한 용어·금칙어·표기법을 반복 검사한다. 예: `백업`과 `동기화`의 혼용을 검토 대상으로 표시. | 프로젝트 규칙과 예외 목록이 있어야 한다. 사실 검증기나 한국어 문법 판정기가 아니다. | [S040](https://github.com/errata-ai/vale/blob/HEAD/README.md) |

## 4. 제품 디자인·디자인 시스템·국제화

| 번호 · 후보 | 이용 방식 | 언제 유용한가 | 조건·제외 기준 | 근거 |
|---|---|---|---|---|
| R29 **Anthropic frontend-design** | 웹 지침 | 업무 우선순위를 반영한 시각 위계와 타이포그래피를 설계한다. | 홍보용 첫 화면의 연출보다 자주 쓰는 표·검색·복구 행동을 우선한다. | [S033](https://github.com/anthropics/skills/blob/HEAD/skills/frontend-design/SKILL.md) |
| R30 **Impeccable** | 웹 지침 / 원격 | `critique`로 찾기 어려운 동작을 짚고 `audit`·`harden` 관점으로 빈 상태·긴 문자열·오류를 재검토한다. | 내장 검사 실행 결과와 사람이 지침만 읽고 내린 평가를 구분한다. | [S044](https://github.com/pbakaus/impeccable/blob/HEAD/README.md) |
| R31 **Taste Skill** | 웹 지침 / 원격 | 획일적인 페이지를 피하는 레이아웃·여백 검토. 내부 안내 자료의 표지나 읽기 화면에 선택 적용. | 자동 브라우저 검사에는 실행 환경 필요. 업무 양식에 홍보용 사진·스크롤 연출을 기본값으로 넣지 않는다. | [S045](https://github.com/Leonxlnx/taste-skill/blob/HEAD/README.md) |
| R32 **UI UX Pro Max** | 웹 지침 / 원격 | 표·양식 오류·미저장 상태·IME·접근성 가이드를 기능별로 참조한다. | 검색 스크립트와 실제 데이터 파일이 필요하다. 추천 웹폰트·외부 아이콘 URL을 최종 앱에 남기지 않는다. | [S046](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/HEAD/README.md) |
| R33 **Emil Kowalski skills** | 웹 지침 | 포커스 전환·펼침·닫기의 시각적 피드백과 모션을 검토한다. | 반복 업무는 속도를 우선하고 모션 줄이기 설정·키보드 조작을 함께 시험한다. | [S047](https://github.com/emilkowalski/skills/blob/HEAD/README.md) |
| R34 **Awesome DESIGN.md** | 웹 참고 | 토큰·밀도·타이포를 문서화하는 구조를 참고해 사내 `DESIGN.md`를 만든다. | 브랜드 사례 분석집이다. 로고·유료 폰트·트레이드 드레스를 사용할 권리를 주지 않는다. | [S048](https://github.com/VoltAgent/awesome-design-md/blob/HEAD/README.md) |
| R35 **Vercel Agent Skills** | 웹 지침 / 원격 | `web-design-guidelines`의 포커스·양식 검토, `react-best-practices`의 렌더링·번들 크기 항목만 선별한다. | 웹에서 최신 지침을 읽는 단계와 오프라인 런타임을 분리한다. 배포·호스팅 전용 스킬은 불필요하다. | [S034](https://github.com/vercel-labs/agent-skills/blob/HEAD/README.md) |
| R36 **IBM Carbon / Microsoft Fluent UI** | 웹 참고 / 동봉 | 엔터프라이즈 표·양식·상태 표시의 기준을 하나 선택한다. 디자인 언어만 차용하거나 필요한 컴포넌트만 번들한다. | 두 시스템 전체를 중첩하지 않는다. 컴포넌트를 썼다는 사실은 접근성 준수의 증거가 아니다. | [S049](https://github.com/carbon-design-system/carbon/blob/HEAD/README.md) · [S050](https://github.com/microsoft/fluentui/blob/HEAD/README.md) |
| R37 **i18next / 브라우저 Intl** | 동봉 / 내장 | 번역문은 앱에 동봉하고 날짜·통화·정렬은 로캘에 따라 표시한다. 작은 앱은 내장 `Intl`과 번역문 목록으로 충분하다. | 언어와 통화는 별개다. 영문 전환으로 원화가 달러가 되지 않도록 통화 코드와 원본 금액을 따로 보관한다. | [S053](https://github.com/i18next/i18next/blob/HEAD/README.md) · [S054](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl) |

## 5. 품질 검증·보안·공급망

| 번호 · 후보 | 이용 방식 | 언제 유용한가 | 조건·제외 기준 | 근거 |
|---|---|---|---|---|
| R38 **WCAG 2.2 / WAI-ARIA APG** | 웹 참고 | 검증 기준은 WCAG, 복합 위젯의 키보드 상호작용 예시는 APG를 본다. 가급적 기본 HTML 컨트롤부터 사용한다. | APG 예시를 복사한 것만으로는 합격이 아니다. 보조기술·확대·한국어 레이블을 포함해 실제 작업을 완료한다. | [S052](https://www.w3.org/TR/WCAG22/) · [S051](https://www.w3.org/WAI/ARIA/apg/) |
| R39 **axe-core** | 원격 / 검수 동봉 | 초기 화면뿐 아니라 메뉴·대화상자·오류가 열린 상태도 자동 검사한다. | 자동 검출 가능한 항목만 다룬다. 결과 0건 ≠ WCAG 또는 KWCAG 준수 인증. | [S056](https://github.com/dequelabs/axe-core/blob/HEAD/README.md) |
| R40 **Playwright** | 원격 | 새 프로필에서 최종 파일을 열고 오프라인 저장·복구, 키보드 흐름, 통신 시도를 기록한다. | 개발 서버 화면이 아니라 반입할 파일을 시험한다. 회사 PC의 다운로드·보안 정책까지 재현하지는 못한다. | [S055](https://github.com/microsoft/playwright/blob/HEAD/README.md) · [S090](https://playwright.dev/docs/network) |
| R41 **fast-check** | 원격 | 합성 자료로 ‘내보내기→불러오기 후 값·순서 동일’ 등 반복 성립해야 하는 조건을 검사한다. | 날짜·소수점·중복 키·긴 한글을 생성 범위에 포함한다. 무작위 실데이터 반출은 불필요하다. | [S057](https://github.com/dubzzz/fast-check/blob/HEAD/packages/fast-check/README.md) |
| R42 **Trail of Bits Skills** | 웹 지침 / 원격 | `spec-to-code-compliance`, `differential-review`, `supply-chain-risk-auditor`에서 자체 코드와 패키지 변경의 방어적 리뷰 질문을 선별한다. | 분석기 실행 없는 문서 검토는 스캔 결과가 아니다. 발견사항에는 재확인 근거·담당자를 기록한다. | [S058](https://github.com/trailofbits/skills/blob/HEAD/README.md) |
| R43 **DOMPurify** | 동봉 | 서식 있는 외부 HTML을 실제로 표시해야 할 때만 허용 목록을 정해 정화한다. | 일반 문자열은 텍스트로 렌더링한다. JSON 형식 검증·CSV 셀 처리·프로그램 권한 검사를 대신하지 않는다. | [S059](https://github.com/cure53/DOMPurify/blob/HEAD/README.md) |
| R44 **Ajv** | 원격 / 동봉 | JSON 복원 전 형식·필수값·스키마 버전을 검사한다. 필요하면 빌드 때 검증 코드를 미리 생성한다. | 통과 후에도 금액 합계, 중복 키, 참조 무결성 같은 업무 규칙을 별도로 확인한다. | [S060](https://github.com/ajv-validator/ajv/blob/HEAD/README.md) |
| R45 **OWASP ASVS / Logging Cheat Sheet** | 웹 참고 | 해당 통제만 골라 입력·출력·로그 보호·민감 정보 최소화 항목을 검수표와 연결한다. | 서버 없는 앱에서 중앙 신원·부인방지·변조 방지 감사를 보장한다고 쓰지 않는다. 적용 제외 사유도 기록한다. | [S061](https://github.com/OWASP/ASVS/blob/HEAD/README.md) · [S097](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) |
| R46 **Syft / SPDX** | 원격 / 웹 참고 | 원본 의존성·빌드 산출물을 기준으로 구성요소 명세서(SBOM)를 만든다. 버전·라이선스·로컬 동봉 자산을 연결한다. | 압축된 단일 HTML만 분석하면 번들에 들어간 코드·폰트가 누락될 수 있다. 수동 대조와 고지문 확인 필요. | [S062](https://github.com/anchore/syft/blob/HEAD/README.md) · [S064](https://spdx.dev/learn/overview/) |
| R47 **OSV-Scanner** | 원격 | 잠금 파일과 지원 생태계의 알려진 취약점을 날짜와 함께 기록한다. | 검색 결과 없음은 무결점 보장이 아니다. 조회 데이터 반출 정책을 확인하고, 오프라인 스캔은 자료를 먼저 준비한다. | [S063](https://github.com/google/osv-scanner/blob/HEAD/README.md) |
| R48 **NIST SSDF / SLSA provenance** | 웹 참고 | 개발·릴리스 책임과 빌드 출처를 기록하는 기준. 어떤 원본과 입력에서 해당 반입본이 나왔는지 추적한다. | 해시 하나 또는 문서 도입만으로 인증·등급 달성을 주장하지 않는다. | [S066](https://csrc.nist.gov/pubs/sp/800/218/final) · [S065](https://slsa.dev/spec/v1.1/provenance) |

## 6. 패키징·업무 데이터·오프라인 런타임

| 번호 · 후보 | 이용 방식 | 언제 유용한가 | 조건·제외 기준 | 근거 |
|---|---|---|---|---|
| R49 **TiddlyWiki** | 웹 조작 / 동봉 | 매뉴얼·용어집을 단일 HTML로 편집하고 새 사본으로 저장한다. 이 조사에서 한글 기록의 오프라인 왕복을 실측했다. | 새 사본 저장과 원본 덮어쓰기는 다르다. 동시 편집·중앙 대장은 별도 요구다. | [S072](https://tiddlywiki.com/dev/static/TiddlyWiki.html) |
| R50 **Twine** | 웹 조작 / 동봉 | 조건 분기형 교육·업무 안내에서 Build → Publish to File로 자립형 HTML을 만든다. | 본문에 원격 이미지·영상이 있으면 별도 동봉이 필요하다. 이 조사에서는 공식 내보내기 문서만 확인했다. | [S073](https://twinery.org/reference/en/story-library/exporting.html) |
| R51 **SingleFile** | 웹 조작 | 승인된 브라우저 확장으로 현재 화면·문서를 오프라인 보관한다. | 웹페이지 사본 도구다. 동적 입력·저장·서버 응답을 독립 업무 앱으로 변환해 주지 않는다. | [S069](https://github.com/gildas-lormeau/SingleFile/blob/HEAD/README.MD) |
| R52 **vite-plugin-singlefile** | 원격 | 웹에서 편집한 앱의 JS·CSS를 승인된 빌드 환경에서 `index.html`로 인라인한다. | `public/`, 지연 청크, Worker, WASM, 원격 폰트는 따로 점검한다. 단일 파일 개수만 세어 통과시키지 않는다. | [S070](https://github.com/richardtallent/vite-plugin-singlefile/blob/HEAD/README.md) |
| R53 **Anthropic Web Artifacts Builder** | 원격 | 복잡한 화면을 스크립트로 단일 HTML로 묶는 Parcel·html-inline 예시. | 웹 채팅이 빌드 도구까지 제공해야 원형 실행 가능. 단순 업무 계산기에는 바닐라 HTML이 더 작다. | [S032](https://github.com/anthropics/skills/blob/HEAD/skills/web-artifacts-builder/SKILL.md) |
| R54 **제로 네트워크 예시: moefingers/qr** | 웹 참고 / 원격 | 워커·글꼴·아이콘까지 인라인하는 사례. 기존 코드 구조와 결과물의 관계를 확인한다. | 무통신은 저자의 해당 앱 설명이다. 이 조사에서 해당 앱을 시험한 결과도, 모든 Vite 앱이 그렇다는 뜻도 아니다. | [S071](https://github.com/moefingers/qr/blob/HEAD/README.md) |
| R55 **GitHub Actions 웹 실행·결과 다운로드** | 웹 조작 / 원격 | 사전에 구성된 작업을 Actions 화면에서 실행해 결과물을 받는다. 브라우저 사용자가 로컬 명령을 입력할 필요가 없다. | 클라우드 실행 승인·저장소 권한·수동 트리거 설정 필요. 외부 Action은 전체 커밋 SHA 고정, 최소 권한, 결과는 만료 전 별도 보관. | [S068](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow) · [S091](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/download-workflow-artifacts) · [S067](https://docs.github.com/en/actions/reference/security/secure-use) |
| R56 **Tauri (Windows 조건부)** | 원격 / 설치형 | OS 파일·프린터 연동 등이 반드시 필요하고 설치가 허용될 때 데스크톱 대안으로 검토한다. | 실행 파일·서명·보안팀 반입 승인과 WebView2 준비가 필요하다. 온라인 부트스트랩에 기대면 첫 오프라인 설치가 실패할 수 있다. | [S074](https://v2.tauri.app/distribute/windows-installer/) |
| R57 **Dexie.js** | 동봉 | 브라우저에 구조화 자료를 임시·작업 저장한다. 로컬판만 사용하고 필요 없는 클라우드 동기화는 제외한다. | `file://`·프로필·정책별 확인 전 유일한 원장으로 쓰지 않는다. 별도 백업을 다른 프로필에서 복원해 본다. | [S075](https://github.com/dexie/Dexie.js/blob/HEAD/README.md) |
| R58 **sql.js** | 동봉 | 브라우저에서 SQLite를 읽고 쓰고, 명시적으로 파일을 내보내 전달한다. | 기본은 메모리 DB다. WASM이 포함돼도 파일 로딩 방식이 `file://`에서 작동하는지 시험한다. | [S076](https://github.com/sql-js/sql.js/blob/HEAD/README.md) |
| R59 **PGlite** | 동봉 | PostgreSQL 문법이 꼭 필요한 1인용 분석기 후보. 메모리 또는 IndexedDB 저장을 선택한다. | 서버의 다중 사용자 권한 모델을 가져오는 도구가 아니다. WASM·데이터 파일·확장·메모리 요구량 확인. | [S077](https://github.com/electric-sql/pglite/blob/HEAD/README.md) |
| R60 **Pyodide** | 동봉 | Python으로만 제공되는 기존 계산이 있을 때 브라우저에서 재사용한다. | 런타임·사용 패키지·추가 자원을 동봉하고 첫 기동을 새 프로필에서 측정한다. 간단한 계산에는 과하다. | [S078](https://github.com/pyodide/pyodide/blob/HEAD/README.md) |
| R61 **ExcelJS** | 동봉 | 서식이 있는 XLSX를 브라우저에서 읽고 쓴다. 배포 템플릿과 합성 데이터를 왕복한다. | 브라우저판은 문서 기반 워크북을 다루며 스트리밍 방식은 제외된다. 수식 재계산·호환성·대용량 메모리는 별개 시험이다. | [S079](https://github.com/exceljs/exceljs/blob/HEAD/README.md) |
| R62 **Papa Parse** | 동봉 | CSV의 인용부호·개행·문자 인코딩을 확인하고 내보낼 때 `escapeFormulae` 옵션을 검토한다. | 식별자 선행 0과 문자열 셀을 유지한다. 실제 사내 스프레드시트로 열어 숫자·날짜 오인식과 수식 해석을 확인한다. | [S080](https://www.papaparse.com/docs) |
| R63 **Anthropic 문서·제작 스킬** | 웹 지침 / 원격 | `xlsx`, `docx`, `pdf`, `pptx`는 산출물 제작, `skill-creator`는 자체 스킬 작성에 참고한다. | 스킬을 읽는 것과 실행기에서 문서를 생성하는 것은 다르다. 최종 오프라인 HTML의 오피스 엔진이 아니다. 각 파일의 배포 조건 확인. | [S031](https://github.com/anthropics/skills/blob/HEAD/README.md) |

## 7. 탐색 디렉터리 — 원작자를 찾는 용도

| 번호 · 후보 | 이용 방식 | 언제 유용한가 | 조건·제외 기준 | 근거 |
|---|---|---|---|---|
| R64 **Agent Skills 규격 / skills.sh** | 웹 참고 | 스킬 본문·참조 파일·스크립트의 경계를 읽고 원작자 저장소로 이동한다. | 목록 노출·설치 수는 안전성, 웹 호환성, 유지보수 품질을 증명하지 않는다. | [S014](https://agentskills.io/specification) · [S084](https://skills.sh/) |
| R65 **Awesome Agent Skills / Awesome Claude Skills** | 웹 참고 | VoltAgent·ComposioHQ의 분야별 목록에서 후보를 찾는다. | 목록 전체 설치 금지. 필요한 원문과 참조 파일, 실행 코드, 권한, 고지 조건을 따로 고른다. | [S085](https://github.com/VoltAgent/awesome-agent-skills/blob/HEAD/README.md) · [S086](https://github.com/ComposioHQ/awesome-claude-skills/blob/HEAD/README.md) |
| R66 **Awesome Claude Code / Agentic Awesome Skills** | 웹 참고 | 플러그인·훅·워크플로와 개별 스킬의 추가 탐색 경로. | 동명 프로젝트가 많다. 저자·저장소 주소·판본을 같이 남기며 인기도 순위를 권장 순위로 쓰지 않는다. | [S087](https://github.com/hesreallyhim/awesome-claude-code/blob/HEAD/README.md) · [S088](https://github.com/sickn33/agentic-awesome-skills/blob/HEAD/README.md) |
| R67 **Awesome Claude ECC Index** | 웹 참고 | 큰 ECC 목록에서 기능 이름을 찾는 제3자 색인. | 기능 판정은 본가 파일에서 다시 확인한다. 색인의 항목 수를 현재 버전의 스펙으로 인용하지 않는다. | [S089](https://awesomeclaude.ai/everything-claude-code) · [S004](https://github.com/affaan-m/ECC/blob/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/README.md) |

## 이전 목록의 정정 및 미채택 항목

- **Solo Founder `copywriting`:** [현재 원작자 목록](https://github.com/whawkinsiv/solo-founder-skills/blob/HEAD/README.md)과 조회한 기본 브랜치 트리에서 종전의 독립 `copywriting/SKILL.md`를 확인하지 못했다. `about-me`는 톤 기록에 쓰이지만 동일 도구로 등재하지 않았다. 화면 문구에는 UX Writing Skill을 우선한다.
- **접근성·저장·개인정보:** 단일 HTML, 로컬 저장, 암호화, 자동 검사 통과 중 어느 하나도 기업 승인이나 데이터 복구를 보장하지 않는다. [판정표](acceptance.md)의 시험과 증거를 함께 본다.
- **검증 범위:** 직접 실행한 후보와 범위는 [오프라인 시험 기록](offline-check.md)에만 명시했다. 그 밖의 후보는 원문 기반 적합성 검토다. 출처 대장의 SHA-256은 **문서 응답의 지문**이며 배포 파일 서명이 아니다.
