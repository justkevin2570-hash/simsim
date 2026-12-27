# CLAUDE.md — 수학 교사는 심심했다

이 저장소에서 작업하는 AI 코드 어시스턴트가 따라야 할 지침입니다.

## 프로젝트 개요

- 수학 교사가 수업 자료와 직접 만든 앱을 모아두는 개인 사이트입니다.
- 루트(`/`)의 정적 HTML 페이지를 Vercel로 배포합니다. `main` 브랜치에 합쳐지면 자동으로 배포됩니다.
- `AutoTesk/school-admin-helper/`는 별도의 Next.js 앱(학교 행정업무 도우미)입니다. 이 폴더 안에서 작업할 때는 그 폴더의 `CLAUDE.md`를 따릅니다.

## 사이트 구조

- `index.html`: 메인. 펼침 카드 메뉴
  - 수학: 수행평가(`Math/assessment.html`), 서·논술형 문항(`Math/essay.html`)
  - 개발 앱: 서서니 노트(Windows, 다운로드, 이름을 누르면 `apps/ssnnote.html` 소개 페이지), Symmetry Rush(Android, 출시됨: "Google Play" 버튼(`.get-play`, ▷ 옆에 Google/Play 두 줄로 가운데 맞춤, 휴대폰에서도 그대로), 이름을 누르면 `apps/symmetry-rush.html` 소개 페이지), 국보 찾아 삼만리(Android, 출시 예정, 이름을 누르면 `apps/gukbo.html` 소개 페이지), 바꿀랑(베타 버전)(학교 시간표 관리 앱, Windows, 다운로드, 이름을 누르면 `apps/bakkulang.html` 소개 페이지). 새 앱은 국보 찾아 삼만리처럼 이름·설명·기기 배지·"출시 예정" 버튼으로 추가
  - 동료교사 사이트: 펼치면 Foreducator 한 줄(이름, 한 줄 소개, 열기 버튼)이 보임
- `style.css`: 모든 페이지가 같이 쓰는 공통 스타일
- `Math/select.html`, `Math/고등학교 수학/…`: 수업 자료 페이지. 현재 메인 메뉴에서는 연결하지 않음
- `work.html`: 예전 업무 자동화 페이지. 메뉴에서 빠졌지만 파일은 남겨둠
- `teachers.html`: 예전 동료교사 사이트 페이지. 메인 펼침 메뉴로 옮기면서 링크는 끊었지만 파일은 남겨둠
- `apps/ssnnote.html`: 서서니 노트 소개 페이지 (소개, 주요 기능, 화면 둘러보기, 자주 묻는 질문). 휴대폰에서는 받기 대신 "PC 전용". 화면 사진은 2개씩 2줄로 두고, 누르면 그 자리에서 크게 보임(아무 곳이나 누르거나 Esc로 닫힘). 사진은 `images/apps/ssnnote/`에 목록용 600px(`이름.webp`)과 크게 보기용 1600px(`이름-large.webp`) WebP 두 가지로 둠. 의견 보내기는 구글 설문지(`https://forms.gle/wweJmB8y38NeY2dt6`)로 연결. 업데이트 소식은 자료가 생기면 추가. 사용 설명서 칸은 없고, 맨 위 "사용 설명서" 버튼이 따로 뗀 `apps/ssnnote/manual.html`(17장 펼침 설명서)로 바로 감. 앱의 「…」 → 도움말 → 사용 설명서가 `ssnnote.html#manual`(또는 `#장-이름`)을 열기 때문에, 그 주소로 들어오면 `app-page.js`가 설명서 페이지로 보냄(버튼의 `data-manual`). 장 펼치기 동작은 `app-page.js`, 모양은 `style.css`의 `.manual`. 사용자가 새 설명서 파일을 주면 그 안의 `<style>`·`<script>`를 공통 파일로 옮김
- `apps/ssnnote/manual.html`: 서서니 노트 사용 설명서 페이지(17장 펼침, 목차, 모두 펼치기·접기). 맨 위 "← 서서니 노트 소개"
- `apps/symmetry-rush.html`: Symmetry Rush 소개 페이지 (소개, 주요 기능, 화면 둘러보기, 의견 보내기). 사진은 `images/apps/symmetry-rush/`
- `apps/gukbo.html`: 국보 찾아 삼만리 소개 페이지 (소개, 주요 기능, 화면 둘러보기, 의견 보내기). 사진은 `images/apps/gukbo/`
- `apps/bakkulang.html`: 바꿀랑 소개 페이지 (소개, 주요 기능, 화면 둘러보기, 의견 보내기). 사용 설명서 칸은 없고, 맨 위 받기 옆 "사용 설명서(관리자용)"·"사용 설명서(교사용)" 버튼이 수첩으로 바로 감. 사진은 `images/apps/bakkulang/`
- `apps/bakkulang/teacher.html`, `apps/bakkulang/admin.html`: 사용자가 준 바꿀랑 교사용 수첩·관리자용 설치 수첩. 정거장 7개를 따라 하며 "끝냈어요"를 누르면 그 브라우저에 진행이 저장되고(localStorage), 교체 화면 움직이는 예시가 있음. 앱과 같은 자체 디자인을 그대로 두고, 맨 위 "← 바꿀랑 소개" 링크(`.back`)와 탭 아이콘만 있으면 됨(사용자가 새 파일을 주면 이 둘이 빠졌는지 확인)
- `apps/bakkulang/outside-view.html`: 사용자가 준 바꿀랑 학교 밖 보기 세팅 수첩(정거장 7개). 관리자 설치 수첩의 8번 정거장(선택, 점선 카드)에서 "7단계 한눈에 보기" 토글과 "세팅 수첩 열기" 버튼으로 연결하고, 맨 위 돌아가기 링크는 `admin.html#s8`("← 관리자 설치 수첩 8번으로"). 사용자가 새 admin.html을 주면 8번 정거장·7번의 "다음" 링크·부록 2 링크를 다시 넣고, 진행 표시는 선택 정거장을 빼고 "○ / 7"로 셈
- `apps/bakkulang/fonts/`: 바꿀랑 수첩 세 개(교사용·관리자용·학교 밖 보기)가 쓰는 글꼴. 사용자가 준 Guide Sans·Guide Mono(IBM Plex를 줄인 것, OFL 라이선스 `OFL.txt` 함께 둠). 수첩은 구글 폰트 대신 `fonts/fonts.css`를 불러옴. 사용자가 새 수첩 파일을 주면 구글 폰트 링크가 다시 들어왔는지 확인
- 바꿀랑 수첩 세 개를 새 파일로 바꿀 때 다시 넣을 것: 왼쪽 노선이 잘리지 않게 하는 한 줄(`.side{padding-inline:8px;margin-inline:-8px}`, PC 화면만), 관리자 수첩 1번의 "(필요 용량 1GB, 권장 용량 3GB)", 위의 8번 정거장·진행 "○ / 7"·학교 밖 보기 수첩 돌아가기 링크
- 사용 설명서 버튼은 맨 위 받기 옆에 테두리만 있는 모양(`.get-guide`). 서서니 노트는 "사용 설명서" 하나(설명서 페이지로 바로 감), 바꿀랑은 관리자용·교사용 두 개(수첩으로 바로 감). 버튼이 많으면 휴대폰에서 다음 줄로 내려감
- 네 앱 소개 페이지의 의견 보내기는 모두 같은 구글 설문지(`https://forms.gle/wweJmB8y38NeY2dt6`)로 연결
- `apps/app-page.js`: 앱 소개 페이지 공통 동작 (휴대폰 "PC 전용" 바꾸기, 화면 사진 크게 보기). 새 앱 소개 페이지는 `apps/ssnnote.html`을 본떠 만들고 이 파일을 불러옴
- `images/apps/`: 개발 앱 아이콘(서서니 노트, Symmetry Rush, 국보 찾아 삼만리, 128px PNG). 지금은 페이지에서 쓰지 않지만 나중에 쓸 수 있어 남겨둠. 지우지 않음

## 디자인 원칙

- 심플하고 따뜻한 느낌을 유지합니다.
- 색과 폰트는 `style.css`의 변수(`--bg`, `--ink`, `--accent`, `--sage` 등)만 씁니다. 새 색을 임의로 늘리지 않습니다.
  - 흰색에 가까운 따뜻한 배경 `#fdfaf5`(카드는 흰색 `#ffffff`), 진한 갈색 글씨 `#3b302a`
  - 수학은 테라코타 `#c8714e`, 개발 앱은 세이지 그린 `#7d9474`, 동료교사 사이트는 머스터드 `#9a7426`(바탕 `#f3e6c8`)
  - 메인 메뉴 아이콘은 모두 같은 굵기(1.8)의 선 그림 SVG로, 둥근 칸 정가운데에 둠. 선 색은 진한 쪽(`--accent-strong`, `--sage-strong`, `--mustard`)
- 폰트: 제목은 고운바탕, 본문은 고운돋움
- 페이지마다 따로 `<style>`을 만들지 말고 `style.css`에 클래스를 추가해서 씁니다. 인라인 스타일은 쓰지 않습니다.
- 새 페이지는 기존 페이지처럼 왼쪽 위 뒤로 가기 링크(`.back`), 머리말(`.page-header`), `since 2026` 푸터 구성을 따릅니다.
- 아직 없는 페이지로 가는 링크는 만들지 않고 "준비 중"(`.disabled`, `.get-soon`)으로 표시합니다.
- 바꾼 화면은 데스크톱(1280px)과 모바일(390px)에서 모두 확인합니다.

## 디자인 참고 스킬 (ui-ux-pro-max)

- `.claude/skills/ui-ux-pro-max/`에 UI/UX 참고 스킬이 들어 있습니다. (출처: nextlevelbuilder/ui-ux-pro-max-skill, MIT 라이선스)
- 검색 도구는 저장소 루트에서 `python3 .claude/skills/ui-ux-pro-max/scripts/search.py "<검색어>" --domain <분야>`로 실행합니다. 스킬 설명에 나오는 `${CLAUDE_PLUGIN_ROOT}` 경로 대신 이 경로를 씁니다.
- 접근성, 터치 크기, 대비 같은 점검에 참고합니다. **색·폰트·전체 분위기는 이 문서의 디자인 원칙이 항상 우선**이고, 스킬이 추천하는 스타일로 사이트를 바꾸려면 먼저 사용자에게 물어봅니다.
- `.claude/` 폴더는 `.vercelignore`로 사이트 배포에서 빠집니다.

## 디자인 스킬 (impeccable)

- `.claude/skills/impeccable/`(스킬)과 `.claude/agents/impeccable-*.md`(도우미)에 디자인 점검·다듬기 스킬이 들어 있습니다. (출처: pbakaus/impeccable, Apache-2.0 라이선스, `LICENSE` 함께 둠)
- `/impeccable audit`, `/impeccable critique`, `/impeccable polish`처럼 불러 씁니다. 엔진은 처음 쓸 때 저장소 밖(`~/.impeccable/`)에 내려받습니다.
- 편집할 때마다 자동으로 검사하는 훅은 설치하지 않았습니다. 필요하면 `.claude/skills/impeccable/scripts/impeccable detect --changed`로 직접 검사합니다.
- ui-ux-pro-max와 마찬가지로 **이 문서의 디자인 원칙(색·폰트·따뜻한 분위기)이 항상 우선**입니다. 스킬이 사이트를 새로 디자인(redesign)하자고 해도 먼저 사용자에게 계획과 시안을 보여주고 확인을 받습니다.

## 작업 흐름

- 사용자와는 한국어로, 어려운 용어 없이 쉽게 이야기합니다.
- 디자인을 크게 바꿀 때는 계획과 시안(스크린샷)을 먼저 보여주고 확인을 받은 뒤 적용합니다.
- 작업 브랜치에서 커밋하고 `main`으로 가는 PR을 만듭니다.
- **작은 수정은 PR을 만든 뒤 확인 없이 바로 합칩니다.** 합친 뒤에는 무엇을 바꿨는지와 PR 링크를 알려줍니다.
- 다음 경우에는 합치기 전에 먼저 사용자에게 물어봅니다.
  - 파일이나 페이지를 삭제할 때
  - `AutoTesk/school-admin-helper/` 앱을 수정할 때
  - 사이트 구조나 메뉴 구성을 크게 바꿀 때

## 링크

- Symmetry Rush 구글 플레이: `https://play.google.com/store/apps/details?id=com.symmetryrush.game` (메인과 소개 페이지 두 곳)

- 바꿀랑(베타 버전) 다운로드: `https://github.com/justkevin2570-hash/baggulrang/releases/latest/download/baggulrang.zip`
  - 항상 최신 릴리스를 받습니다. 새 릴리스에도 파일 이름이 `baggulrang.zip`이어야 합니다.

- 서서니 노트 다운로드: `https://github.com/justkevin2570-hash/SSNnote/releases/latest/download/SSNnote_Setup.exe`
  - 항상 최신 릴리스를 받습니다. 새 릴리스에도 설치 파일 이름이 `SSNnote_Setup.exe`여야 합니다.
