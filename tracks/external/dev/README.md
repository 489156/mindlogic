# 외부망 개발 | Windows 브라우저로 편집·제안·검증

[트랙 선택](../../../README.md) · [작업 스킬](../../../.github/skills/external-static-web/SKILL.md) · [온라인 게시](../deploy/README.md)

1. 저장소의 `.` 키 → 웹 편집기에서 새 작업 브랜치 생성 → [public/toolkit.json](public/toolkit.json) 또는 [main.js](main.js) 수정. 목록은 `name`, `stage`, `status`, `use`, `limit`, `url`을 가진 배열이다. `url`에는 사용자가 선택해 열 **공식 HTTPS 원문**을 넣는다. 사용자 입력을 서버로 보내지 않는다.
2. **Source Control**에서 변경 파일을 선택해 커밋하고 브랜치를 게시한다. GitHub 저장소의 **Pull requests → New pull request**에서 기준 `master`, 비교 브랜치를 선택한다. 공통 검색이나 디자인은 [shared](../../../shared)를 수정한다.
3. PR의 **Checks**에서 Windows Edge 결과를 확인한다. 미리보기 서버가 필요하면 조직이 허용한 실행 환경을 사용한다. `github.dev`에는 터미널이나 빌드 실행기가 없으므로 브라우저 편집만 성공한 변경을 검증 완료로 판단하지 않는다.
4. `evidence-external-…/bundle.json`에서 번들 모듈을 확인하고 `check.json`에서 기능·접근성 결과를 확인한다. 목록을 바꾼 경우 열리는 링크와 설명을 직접 검토한다. 통과한 후 기본 브랜치 반영·게시 절차로 이동한다.

**개발 원칙:** 정적 자산은 `./` 기준. 외부 요청·원격 글꼴을 화면 로딩에 쓰지 않는다. 공식 자료 링크는 사용자의 선택으로 새 창에서 열린다. 로딩·빈 결과·목록 요청 실패·재시도를 구분하며 검색어는 브라우저 안에서만 필터링한다.

승인된 개발 실행기에서는 Node 24, `npm ci --ignore-scripts`, `npm run dev:external`을 사용한다. `npm run build:external` 후 `npm run check:external`이 실제 배포 파일을 검사한다. Windows에서 이미 설치한 Edge를 쓰려면 PowerShell에서 `$env:BROWSER_CHANNEL='msedge'`를 지정한다. HTTPS 시험은 Git for Windows의 OpenSSL 또는 PATH에 등록한 OpenSSL을 사용한다. 이 도구는 웹사이트 이용자에게 필요하지 않다.
