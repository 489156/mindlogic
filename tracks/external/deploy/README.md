# 외부망 배포 | IIS 또는 브라우저 전용 게시

[트랙 선택](../../../README.md) · [웹 개발](../dev/README.md) · [원문·도구 대응](../../../docs/toolchain.md)

## A. 승인된 Windows IIS 사이트

1. **두 트랙 검증 및 패키징 → master → external** 성공 후 `mindlogic-external-…` 및 같은 번호의 검수 파일을 받는다. `site/`의 `index.html`, `assets/`, `toolkit.json`, `web.config`를 한 버전으로 보관한다. `manifest.json`, 검수 파일, 개발 원본은 웹 루트 밖에 둔다.
2. 운영자가 IIS **Static Content**, 기본 문서, 지정 경로 읽기 권한을 확인한다. IIS 관리자에서 승인 사이트·응용 프로그램의 실제 경로를 새 `site/` 폴더로 지정한다. 대상 이름의 인증서와 HTTPS 바인딩, 접근 범위·HTTP 처리 정책을 사이트에 맞게 설정한다. 이전 버전 폴더와 실제 경로를 먼저 기록한다.
3. 패키징이 [headers.json](headers.json)에서 생성한 `web.config`가 목록 JSON 형식·기본 문서·응답 헤더를 설정한다. 상위 사이트가 해당 설정을 잠갔다면 운영자가 승인된 상위 설정에 반영한다. 정적 호스팅에 파일을 복사하는 것만으로 HTTPS나 접근 제한이 생기지는 않는다.
4. Edge 새 창에서 최종 HTTPS 주소를 연다. 개발자 도구 **Network**에서 HTML·JS·CSS·JSON 성공, 문서의 CSP와 `nosniff`, 같은 출처 목록 요청을 확인한다. 하위 경로의 끝은 `/` 또는 `/index.html`이어야 한다. 목록을 필터링하고 공식 원문을 한 번 연다. 실패하면 이전 폴더를 다시 연결하고 같은 방법으로 점검한다. 서로 다른 릴리스의 HTML과 해시 자산을 섞지 않는다.

## B. GitHub 웹 화면만으로 게시 (선택)

1. 공개 가능한 안내서인지 확인한다. 이 저장소는 공개 저장소이며, 저장소를 공개하는 것과 Pages 사이트를 게시하는 것은 별개다. 비공개 저장소에 이 절차를 재사용할 때는 계정 플랜·조직 정책에서 Pages를 허용하는지 확인한다. **저장소가 비공개여도 게시된 사이트는 공개될 수 있다.** 허용되지 않는 경우 A 경로를 사용한다.
2. 저장소 **Settings → Pages → Build and deployment → Source: GitHub Actions**. 필요한 검토자·배포 브랜치 정책은 `github-pages` 환경에 설정한다. 해당 옵션이 없으면 저장소 운영자에게 권한과 플랜을 확인한다.
3. **Actions → 외부망 웹 게시 (GitHub Pages) → Run workflow → master**. 이 작업은 외부망판을 새로 빌드해 Windows Edge에서 시험한 뒤 `index.html`, `toolkit.json`, `assets/`만 게시한다. PR·커밋·일반 패키징은 게시를 시작하지 않는다.
4. 성공한 `publish` 작업의 **환경 URL**을 열어 목록·검색·링크를 확인한다. `web.config`는 게시 대상이 아니므로 IIS의 응답 헤더를 Pages에서 받았다고 판정하지 않는다. HTML 내 정책은 적용되지만 HTTP 전용 헤더가 필수면 A 경로를 선택한다. 롤백은 마지막 정상 변경을 복원하는 PR을 병합한 뒤 같은 게시 작업을 다시 실행한다.

두 경로 모두 운영 인증서·실제 공개 범위·회사 브라우저 정책의 최종 확인은 운영자 몫이다. 릴리스 식별자·공개 주소·인수자·복구에 쓸 버전을 사내 기록에 남긴다.
