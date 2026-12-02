# 마법소녀수용소 일일기록

크랙 작품 소개 사이트입니다. 설치나 빌드 없이 정적 파일만으로 동작해요.

## 파일 구성
- `data.js` : **인물 · 세계관 글 · 크랙 링크 (자주 고치는 파일)**
- `index.html` / `style.css` / `script.js` : 뼈대 / 스타일 / 동작
- `assets/` : 이미지

## 자주 하는 수정
- **이미지 넣기**: `assets/아이디-표정.webp` 이름으로 10장을 넣고 `data.js`에서 그 인물의 `art`를 `true`로 바꿉니다.
  - 아이디: `suzu` `yukina` `akari` `miori` `kokoro` `hikari` `tsukino`
  - 표정: `neutral` `smile` `happy` `sad` `angry` `flustered` `surprised` `disgust` `breakdown` `affection`
- **성격 · 외모 · 특이사항**: `profile`의 빈 칸을 채우면 나타납니다. 빈 칸은 숨겨져요.
- **방 풍경**: `assets/place-호실.webp`(눌렀을 때 크게), `assets/place-호실-bg.webp`(배치도 칸)를 같은 이름으로 바꾸면 됩니다. 상담실은 `counsel`이에요.
- **웹툰**: `assets/wt화수-순서.webp`(예: `wt1-01.webp`)로 그림을 넣고 `data.js`의 `webtoon`에 `{ title: "제목", cuts: 장수 },`를 한 줄 추가합니다. 비어 있으면 준비 중 칸이 보여요.
- **크랙 링크**: `crackUrl`에 주소를 넣으면 버튼이 켜집니다.
- **인물 바로가기**: 주소 뒤에 `#suzu`처럼 아이디를 붙이면 그 인물이 바로 열립니다.

## 배포 (GitHub Pages)
Settings → Pages → Branch를 `main` / `(root)`로 설정합니다.
