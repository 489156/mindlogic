# mindlogic | Windows 내부망·외부망 개발과 배포

**같은 안내서를 내부망에는 HTML 한 파일로, 외부망에는 HTTPS 사이트로 전달한다.** Windows 사용자는 프로그램 설치나 터미널 없이 두 경로를 사용할 수 있다. 예제로 제공하는 안내서에서는 도구를 검색하고, 적용 단계로 거르고, 사용 근거와 한계를 펼쳐 볼 수 있다.

| 구분 | 내부망: 파일을 받는 사람 | 외부망: 주소로 접속하는 사람 |
|---|---|---|
| 개발 원본 | [내부망 개발](tracks/internal/dev/README.md) — 목록은 HTML 안에 포함. 승인 반입한 편집기로 오프라인 내용 수정 가능 | [외부망 개발](tracks/external/dev/README.md) — Windows의 브라우저에서 원본 수정, 목록은 같은 사이트의 JSON으로 조회 |
| 배포 단위 | [내부망 배포](tracks/internal/deploy/README.md) — `offline/index.html` 한 개. 개발 편집기는 담당자에게만 별도 전달 | [외부망 배포](tracks/external/deploy/README.md) — `site/` 폴더. Windows IIS 또는 선택형 GitHub Pages |
| 개발 지침 | [내부망용 스킬](.github/skills/internal-singlefile/SKILL.md): 파일 정책, 원본, 반입·회수 | [외부망용 스킬](.github/skills/external-static-web/SKILL.md): 상대 경로, 목록 오류·재시도, 게시·롤백 |
| 배포 전 판정 | 캐시 없는 오프라인 첫 실행, 외부 요청 0, HTML 한 개, 편집본 재열기 | HTTPS 하위 경로, 같은 출처의 요청, 검색·실패·복구, 게시 파일 선별 |

## 처음 사용할 때: Windows 브라우저에서 세 단계

1. **고치기** — 저장소에서 `.` 키로 웹 편집기를 연다. 위 표의 `개발`에서 해당 트랙의 도구 목록을 선택해 바꾼 뒤 작업 브랜치로 커밋하고 변경 제안(PR)을 만든다. 공통 검색·화면은 [shared](shared)에서 관리한다. `github.dev` 자체에서는 코드를 실행하지 않는다.
2. **검증본 받기** — PR의 **Checks**에서 `internal · Windows Edge`, `external · Windows Edge` 결과를 확인한다. 또는 기본 브랜치의 **[Actions → 두 트랙 검증 및 패키징](https://github.com/489156/mindlogic/actions/workflows/two-track.yml) → Run workflow**에서 `both`, `internal`, `external` 중 하나를 고른다. 성공한 실행 하단 **Artifacts**에서 `mindlogic-<트랙>-…`와 같은 실행의 `evidence-<트랙>-…`를 받는다. 내부망 내용을 직접 고칠 담당자만 `author-internal-…`도 받는다.
3. **전달하기** — 내부망은 승인된 경로로 반입한 파일을 더블클릭한다. 외부망은 검증한 폴더를 IIS에 연결하거나, 공개가 승인된 곳에서 별도 **[외부망 웹 게시](https://github.com/489156/mindlogic/actions/workflows/publish-external.yml)** 작업을 실행한다. 검증 작업은 사이트를 게시하지 않는다. 현재 앱은 읽기 전용이며 공유 원장·사용자 계정·검색 기록이 없다.

## 무엇을 실제로 적용했나

| 목적 | 채택 및 결과 |
|---|---|
| 요구 확인·검토 | 내부망에 `grilling`·Ponytail, 외부망에 ECC `verification-loop`·Web Design Guidelines의 판정 방식을 반영했다. 각 스킬 파일에는 입력, 작업 순서, 결과 기록 양식이 있다. 일반 웹 채팅에서는 본문을 복사해서 쓴다. |
| 내부망 패키징 | Vite + `vite-plugin-singlefile`로 실행 코드·스타일·도구 목록을 HTML에 내장한다. 실행 코드와 스타일의 지문으로 정책을 만들고 글꼴·목록을 밖에서 불러오지 않는다. |
| 외부망 패키징 | Vite가 상대 경로와 해시 자산을 생성하고 `rollup-plugin-visualizer`가 번들 분석표를 별도 보관한다. `web.config`는 IIS용이며 Pages에는 올리지 않는다. |
| 검증·인계 | Playwright + axe-core가 최종 배포본을 시험한다. `manifest.json`은 바이트 크기·SHA-256·원본 식별, `check.json`은 환경·기능 시험 결과, `bundle.json`은 외부망 모듈 분석에 사용한다. |

**적용 범위와 근거:** [도구 → 적용 파일 → 시험 → 원문 대응표](docs/toolchain.md) · [두 트랙 인수·증거 기록](docs/acceptance.md).

**Windows 검증:** [Edge에서 두 트랙 모두 통과한 실행](https://github.com/489156/mindlogic/actions/runs/47918254547/attempts/2). 내부망은 통신 없이 편집본을 다시 열었고, 외부망은 HTTPS 목록 요청이 실패한 뒤 재시도로 복구했다. 실행 결과와 배포 ZIP은 해당 실행의 **Artifacts**에서 확인한다.

## 저장소 구조

```text
tracks/internal/dev/      단일 파일 개발 원본·목록 편집기 원본
tracks/internal/deploy/   파일 수·용량·통신 정책 / 생성물 out/offline/
tracks/external/dev/      웹 개발 원본·같은 사이트에 둘 목록
tracks/external/deploy/   IIS 응답 헤더·게시 절차 / 생성물 out/site/
shared/                   두 판에 공통인 검색·필터·표시
ops/                      포장·지문 생성, 배포본·편집기·HTTPS 검사
.github/skills/           환경별 작업 지침 2종
.github/workflows/        검증·산출물 전달 / 선택형 외부망 게시
docs/                     채택 근거·원문 대장·인수 기록
```

`out/`, `authoring/`, `evidence/`는 실행할 때 생성한다. 서로 다른 트랙의 산출물을 덮어쓰지 않는다. 재현에 필요한 정확한 버전은 [잠금 파일](package-lock.json)에 있다. 사내 관리형 Windows 정책·실제 한글 입력기·인증서와 공개 범위는 대상 PC와 운영 사이트에서 별도 인수한다.

### 기존 조사 자료

[기존 마스터 가이드 보존본](docs/offline-research.md) · [7개 영역 67개 도구 비교](docs/catalog.md) · [도구 CSV](docs/catalog.csv) · [97개 원문 근거](docs/sources.csv) · [TiddlyWiki 오프라인 실험](docs/offline-check.md). 비교 후보가 모두 이 앱에 설치된 것은 아니다.
