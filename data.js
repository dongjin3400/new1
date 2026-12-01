/* ============================================================
   사이트 내용은 이 파일만 고치면 바뀝니다.
   - 크랙 링크:     crackUrl 에 주소를 넣으면 상단 버튼이 활성화돼요
   - 로고 이미지:   logo 에 "assets/logo.webp" 처럼 경로를 넣으면 글자 로고 대신 표시돼요
   - 웹툰:          webtoon.cover(표지) / webtoon.pages(컷 이미지 목록)를 채우면 열려요
   - 캐릭터 공개:   revealed: true 로 바꾸고 name / avatar / tags 채우기
   - 표정 이미지:   expressions 안에 키: "assets/파일명.webp" 추가
   ============================================================ */
const DATA = {
  title: ["영창마법소녀", "일일기록"],
  dateline: "영창 · 일일기록 · 아침 점호 직전",
  tagline: "맑은 하늘 아래, 닫힌 문 너머의 소녀들.",
  crackUrl: "",
  logo: "",

  webtoon: {
    title: "세계관 웹툰",
    cover: "",   // 예: "assets/webtoon-cover.webp"
    pages: []    // 예: ["assets/wt-01.webp", "assets/wt-02.webp"]
  },

  /* 호실 / 시설 (배치도에 그려지는 순서) */
  rooms: [
    { id: "101", kind: "cell", tone: "c1", title: "101호",
      desc: "복도 첫 번째 방. 창으로 아침 햇살이 가장 먼저 들어온다." },
    { id: "102", kind: "cell", tone: "c2", title: "102호",
      desc: "복도 한가운데에 있는 방. 점호가 끝나면 가장 먼저 조용해진다." },
    { id: "103", kind: "cell", tone: "c3", title: "103호",
      desc: "문틈으로 늘 작은 불빛이 새어 나오는 방." },
    { id: "104", kind: "cell", tone: "c4", title: "104호",
      desc: "복도 끝의 독방. 침대는 하나뿐이다." },
    { id: "counsel", kind: "office", title: "상담실",
      desc: "점호가 끝나면 호명된 순서대로 한 명씩 불려오는 곳. 닫힌 마음이 처음 열리는 자리.",
      note: "상담 기록은 아직 공개되지 않았습니다." }
  ],

  /* 입소자 7명 (2 · 2 · 2 · 1) */
  characters: [
    { id: "rumina", name: "루미나", room: "101", revealed: true,
      avatar: "assets/rumina-face.webp",
      tags: ["연보라 머리", "핑크 눈", "별 브로치"],
      note: "상담 기록 열람 제한",
      expressions: {
        neutral:   "assets/rumina-neutral.webp",
        smile:     "assets/rumina-smile.webp",
        happy:     "assets/rumina-happy.webp",
        sad:       "assets/rumina-sad.webp",
        angry:     "assets/rumina-angry.webp",
        flustered: "assets/rumina-flustered.webp",
        surprised: "assets/rumina-surprised.webp",
        disgust:   "assets/rumina-disgust.webp",
        breakdown: "assets/rumina-breakdown.webp",
        affection: "assets/rumina-affection.webp"
      } },
    { id: "c2", room: "101", revealed: false },
    { id: "c3", room: "102", revealed: false },
    { id: "c4", room: "102", revealed: false },
    { id: "c5", room: "103", revealed: false },
    { id: "c6", room: "103", revealed: false },
    { id: "nia", name: "니아", room: "104", revealed: true,
      avatar: "assets/nia-face.webp",
      tags: ["검정 머리", "민트 브릿지", "빨간 눈", "초승달 브로치"],
      note: "요주의 · 독방 수감",
      extras: [
        { key: "yandere_smile",  label: "얀데레 웃음", extra: true },
        { key: "yandere_obsess", label: "얀데레 집착", extra: true }
      ],
      expressions: {
        neutral:   "assets/nia-neutral.webp",
        smile:     "assets/nia-smile.webp",
        happy:     "assets/nia-happy.webp",
        sad:       "assets/nia-sad.webp",
        angry:     "assets/nia-angry.webp",
        flustered: "assets/nia-flustered.webp",
        surprised: "assets/nia-surprised.webp",
        disgust:   "assets/nia-disgust.webp",
        breakdown: "assets/nia-breakdown.webp",
        affection: "assets/nia-affection.webp",
        yandere_smile:  "assets/nia-yandere-smile.webp",
        yandere_obsess: "assets/nia-yandere-obsess.webp"
      } }
  ],

  /* 표정 (10종). 이미지가 없으면 '준비 중'으로 잠겨 보입니다 */
  expressions: [
    { key: "neutral",   label: "기본 / 무표정" },
    { key: "smile",     label: "미소" },
    { key: "happy",     label: "환한 웃음" },
    { key: "sad",       label: "슬픔" },
    { key: "angry",     label: "분노" },
    { key: "flustered", label: "당황 / 부끄러움" },
    { key: "surprised", label: "놀람" },
    { key: "disgust",   label: "불쾌 / 경멸" },
    { key: "breakdown", label: "멘탈 나감" },
    { key: "affection", label: "애정 표현" }
  ]
};
