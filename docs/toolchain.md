# 환경별 도구 채택 대장

[트랙 선택](../README.md) · [기존 비교 카탈로그](catalog.md) · [인수 판정](acceptance.md)

2026-12-07 기준. **지침**은 원문 절차를 읽고 이 저장소의 작업·판정에 적용한 것, **실행**은 빌드/시험에서 실제 호출한 것, **운영 선택**은 대상 호스트에서 담당자가 수행할 일이다. 스킬 전체나 확장 모음을 사용자 PC에 설치하지 않는다.

| 환경 · 구분 | 도구 / 원문 | 실제 연결점 | 합격 근거 또는 한계 |
|---|---|---|---|
| 내부 · 지침 | [grill-me](https://github.com/mattpocock/skills/blob/b2fb44151ea2afdfc7a15b5928eff495285e2dc4/skills/productivity/grill-me/SKILL.md) + [grilling](https://github.com/mattpocock/skills/blob/b2fb44151ea2afdfc7a15b5928eff495285e2dc4/skills/productivity/grilling/SKILL.md) | [내부 스킬](../.github/skills/internal-singlefile/SKILL.md) 1단계 | 사용자 수·원본·파일 허용 정책 질문을 채택. 웹 채팅의 하위 에이전트 자동 실행을 전제하지 않음 |
| 내부 · 지침 | [Ponytail](https://github.com/DietrichGebert/ponytail/blob/ebd8654c2c627f721eb8f9c0d1bd4090a29f9e10/AGENTS.md) | 의존성 추가 대신 [브라우저 기본 검색·details](../shared/handbook.js) | 키보드 Enter로 펼치기, 단일 파일 구성 검증 |
| 내부 · 실행 | [vite-plugin-singlefile](https://github.com/richardtallent/vite-plugin-singlefile) `2.3.4` | [내부 설정](../tracks/internal/dev/vite.config.mjs), [패키징](../ops/package.mjs) | CSS·JS 내장, 단일 파일 및 용량 검사. 외부 CDN 사용 안 함 |
| 내부 · 실행 | 저장소 자체 [오프라인 편집기](../tracks/internal/dev/editor.html) | 검증한 표시 코드와 정책을 유지하고 목록 데이터만 변경 | [오프라인 편집 시험](../ops/check-editor.mjs): 빈 배열 거부, HTML 다운로드·새 환경 재열기, JSON 원문 일치 |
| 내부 · 대안 | [TiddlyWiki](https://tiddlywiki.com/) | [기존 한글 저장·복원 실험](offline-check.md) | 편집형 위키가 필요한 경우 비교 후보. 현재 안내서에는 미동봉 |
| 외부 · 지침 | [ECC verification-loop](https://github.com/affaan-m/ECC/blob/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/verification-loop/SKILL.md) | [외부 스킬](../.github/skills/external-static-web/SKILL.md), [검증 작업](../.github/workflows/two-track.yml) | 빌드·시험·차이 확인·미시험 분리. ECC 전용 훅은 미설치 |
| 외부 · 지침 | [Vercel Web Design Guidelines](https://github.com/vercel-labs/agent-skills/blob/5a37a6329fbad3666c3207392a6a7c0110e92efb/skills/web-design-guidelines/SKILL.md), [KRDS 오류](https://www.krds.go.kr/html/site/global/global_07.html) | 검색 레이블·포커스, [목록 실패·재시도 UI](../shared/handbook.js) | 요청을 실패시킨 뒤 검색어를 유지하고 목록 재조회. 한국어 스크린리더는 현장 시험 |
| 외부 · 개발 | [github.dev](https://docs.github.com/en/codespaces/the-githubdev-web-based-editor) + [Actions 수동 실행](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow) | [편집→PR→검증](../tracks/external/dev/README.md) | Windows 브라우저는 편집, 원격 Windows 실행기가 빌드·시험 담당 |
| 공통 · 실행 | [Vite 정적 배포](https://vite.dev/guide/static-deploy.html) `8.4.1` | [외부 설정](../tracks/external/dev/vite.config.mjs), 내부는 단일 파일 플러그인 추가 | 외부는 상대 경로·해시 자산, 내부는 JS·CSS 내장 |
| 외부 · 실행 | [rollup-plugin-visualizer](https://github.com/btd/rollup-plugin-visualizer) `7.3.0` | 외부 설정의 `raw-data` 출력 | `evidence/external/bundle.json` 생성, 공개 웹 폴더에서 제외 |
| 공통 · 실행 | [Playwright 브라우저](https://playwright.dev/docs/browsers) `1.65.2` + [axe-core 연동](https://playwright.dev/docs/accessibility-testing) `@axe-core/playwright 4.14.1` | [최종 산출물 검사](../ops/verify.mjs), Windows CI의 `msedge` 채널 | 검색·필터·작은 화면·자동 접근성 규칙. 내부는 첫 실행 오프라인, 외부는 하위 HTTPS 테스트 호스트 |
| 외부 · 운영 선택 | [Microsoft IIS 응답 헤더](https://learn.microsoft.com/en-us/iis/configuration/system.webserver/httpprotocol/customheaders/) | [헤더 원본](../tracks/external/deploy/headers.json) → `web.config` | 시험 호스트의 헤더·실제 IIS 사이트 설정을 구분 |
| 외부 · 운영 선택 | [GitHub Pages 워크플로](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) · [비공개 저장소의 공개 범위](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) | [선택형 게시](../.github/workflows/publish-external.yml) | 수동 실행, master만, 외부망 정적 자산만. 계정 플랜·사이트 공개 범위 확인 후 사용 |

## 배포 경계를 구분하는 법

- npm 의존성은 개발·검수용이다. [버전 잠금 파일](../package-lock.json)의 각 항목에서 정확한 버전과 라이선스 메타데이터를 확인한다. 적용한 지침은 자체 요약과 원문 링크이며 제3자 스킬의 전체 파일을 재배포하지 않는다.
- 내부망 런타임은 시스템 글꼴과 한 HTML, 외부망 런타임은 HTML·JS·CSS·같은 출처 JSON이다. Windows Edge, GitHub 서비스, IIS를 오픈소스 라이브러리로 분류하지 않는다.
- 분석표·편집기·검증 로그·정식 릴리스 지문은 업무 웹사이트의 공개 파일과 분리한다. 후보 도구를 실제 반입하려면 [기존 G13~G15 기준](acceptance.md)으로 고지·재현성·롤백을 재검토한다.
