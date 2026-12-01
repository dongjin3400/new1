# 마법소녀 영창 (가제)

작품 홍보 + 설정 갤러리 사이트입니다. 설치나 빌드 없이 정적 파일만으로 동작해요.

## 파일 구성
- `index.html` : 페이지 뼈대와 세계관 · 프롤로그 글
- `data.js` : **호실 · 캐릭터 · 표정 목록 (자주 고치는 파일)**
- `style.css` : 파스텔 스타일
- `script.js` : 배치도 · 팝업 · 갤러리 동작
- `assets/` : 이미지

## 자주 하는 수정
- **캐릭터 공개**: `data.js`에서 해당 캐릭터의 `revealed`를 `true`로 바꾸고 `name`, `avatar`, `tags`를 채우면 배치도 · 입소자 카드가 바로 바뀝니다.
- **표정 이미지 추가**: 이미지를 `assets/`에 넣고 `expressions` 안에 `smile: "assets/파일명.webp"`처럼 한 줄 추가하면 갤러리의 잠금이 풀립니다.
- **크랙 링크**: `crackUrl`에 주소를 넣으면 상단에 버튼이 생깁니다.
- **작품 제목**: `data.js`의 `title`.

## 배포 (GitHub Pages)
저장소 Settings → Pages → Branch를 `main` / `(root)`로 설정하면
`https://<계정>.github.io/<저장소>/` 주소로 열립니다.
