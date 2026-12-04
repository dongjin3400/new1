/* ============================================================
   사이트 내용은 이 파일만 고치면 바뀝니다.

   - 크랙 링크   : crackUrl 에 주소를 넣으면 버튼이 '크랙에서 플레이'로 바뀌어요.
   - 이미지 켜기 : assets/ 에 "아이디-표정.webp" 이름으로 10장을 넣고 art: true 로 바꾸면 끝.
                   예) assets/suzu-neutral.webp, assets/suzu-smile.webp ...
   - 인물 정보   : profile 의 빈 칸("")을 채우면 화면에 나타나요. 빈 칸은 숨겨집니다.
   - focus       : 첫 화면 좁은 칸에서 얼굴이 보이는 위치 (가로% 세로%)
   ============================================================ */
const DATA = {
  title: ["마법소녀수용소", "일일기록"],
  crackUrl: "https://crack.wrtn.ai/detail/6b0cf5dc21f4f08990d8cef9",

  rooms: [
    { id: "101", title: "101호", desc: "복도 첫 번째 방. 창으로 아침 햇살이 가장 먼저 들어온다." },
    { id: "102", title: "102호", desc: "복도 한가운데에 있는 방. 점호가 끝나면 가장 먼저 조용해진다." },
    { id: "103", title: "103호", desc: "문틈으로 늘 작은 불빛이 새어 나오는 방." },
    { id: "104", title: "104호", desc: "복도 끝의 독방. 침대는 하나뿐이다." }
  ],
  office: { id: "counsel", title: "상담실", desc: "호명된 순서대로 한 명씩. 닫힌 문이 처음 열리는 자리." },

  characters: [
    { id: "suzu", name: "호시노 스즈", title: "뭇별의 마법소녀", room: "101",
      color: "#b48cff", deep: "#2b1a55", art: true, focus: "50% 30%", quote: "",
      profile: { "성격": "", "외모": "", "특이사항": "" } },

    { id: "yukina", name: "시라세 유키나", title: "서리의 마법소녀", room: "101",
      color: "#e3eefb", deep: "#33435c", art: true, focus: "51% 30%", quote: "",
      profile: { "성격": "", "외모": "", "특이사항": "" } },

    { id: "akari", name: "히나타 아카리", title: "여명의 마법소녀", room: "102",
      color: "#ff9d4d", deep: "#51260f", art: true, focus: "31% 30%", quote: "",
      profile: { "성격": "", "외모": "", "특이사항": "" } },

    { id: "miori", name: "와카바 미오리", title: "잎새의 마법소녀", room: "102",
      color: "#aee35f", deep: "#24401a", art: true, focus: "53% 30%", quote: "",
      profile: { "성격": "", "외모": "", "특이사항": "" } },

    { id: "hikari", name: "나루카미 히카리", title: "편광의 마법소녀", room: "103",
      color: "#ffdc52", deep: "#473a0c", art: true, focus: "63% 30%", quote: "",
      profile: { "성격": "", "외모": "", "특이사항": "" } },

    { id: "tsukino", name: "쿠로세 츠키노", title: "초승달의 마법소녀", room: "103",
      color: "#3fe3b8", deep: "#0b3a35", art: true, focus: "36% 30%", quote: "",
      profile: { "성격": "", "외모": "", "특이사항": "" } },

    { id: "kokoro", name: "모모사키 코코로", title: "사랑의 마법소녀", room: "104",
      color: "#ff4d97", deep: "#541234", art: true, focus: "53% 30%", quote: "",
      profile: { "성격": "", "외모": "", "특이사항": "" } }
  ],

  /* 표정 10종 (파일 이름에 쓰는 key) */
  expressions: [
    { key: "neutral",   label: "무표정" },
    { key: "smile",     label: "미소" },
    { key: "happy",     label: "환한 웃음" },
    { key: "sad",       label: "슬픔" },
    { key: "angry",     label: "분노" },
    { key: "flustered", label: "당황" },
    { key: "surprised", label: "놀람" },
    { key: "disgust",   label: "경멸" },
    { key: "breakdown", label: "붕괴" },
    { key: "affection", label: "애정" }
  ],

  /* 세계관: official = 공식 기록 / truth = 속마음 읽기를 켜면 드러나는 글 */
  world: [
    { head: "항성 A-175",
      official: "서기 3000년을 지나 고도의 문명을 이룩한 인류는, 지구로 날아들던 사상 초유의 항성 A-175를 격추시켰다.",
      truth: "별은 사라지지 않았다. 부서지면서 지구 곳곳에 에너지를 쏟아부었을 뿐이다." },
    { head: "원소번호 bh3",
      official: "살포된 에너지는 훗날 원소번호 bh3으로 명명되었다. 장기간 접촉하면 특정 세대 여성의 육체에 동화된다.",
      truth: "여성만 바꾸는 것처럼 보였다. 감각이 극도로 좋은 몇몇 남성에게서도 이능이 입증되었다. 제0급 기밀." },
    { head: "마법소녀",
      official: "bh3가 육체에 동화된 여성을 마법소녀라 부른다. 능력의 수위와 범위, 강도는 천차만별이다.",
      truth: "기적의 담보는 정신력이다. 마음이 무너진 채로 힘을 쓰면, 기적은 사고가 된다." },
    { head: "마녀",
      official: "마녀는 토벌 대상이다. 마법소녀는 협회의 시험을 거쳐 사냥할 마녀를 배정받는다.",
      truth: "마녀는 죽은 마법소녀다. 죽기 전 가장 강했던 욕망의 모습으로 다시 만들어진다." },
    { head: "마법소녀 협회",
      official: "상위 마법소녀들이 국가와 연대해 세운 기관. 8급부터 1급까지를 나누고, 특출한 몇 명을 ‘혜성’이라 부른다.",
      truth: "협회의 이름 아래 국가의 용병으로 쓰인다. 배치는 점점 감당할 수 없어지고, 평균수명은 매우 짧다." },
    { head: "수용소",
      official: "탈주한 마법소녀는 잠재적 위험으로 분류하여 수용소에 격리한다.",
      truth: "죽이면 마녀가 된다. 살려 두자니 진실을 알아버렸다. 그래서 가두었고, 당신에게 맡겼다." }
  ],

  /* 웹툰: 한 화에 한 줄. 비어 있으면 '준비 중' 칸이 보여요.
     - title : 그 화의 제목
     - cuts  : 그림 장수. assets/ 에 wt1-01.webp, wt1-02.webp ... 처럼 넣으면 순서대로 이어 보여요. (wt화수-순서)
     - thumb : 목록에 쓸 그림 주소 (생략하면 첫 장)
     - ext   : 그림 확장자 (생략하면 webp. 예: "jpg")
     예) { title: "아침 점호", cuts: 12 }, */
  webtoon: [
  ]
};

/* 인물 문양 (SVG, 100x100) */
const EMBLEMS = {
  suzu: '<path d="M50 12 56 44 88 50 56 56 50 88 44 56 12 50 44 44Z"/><path d="M80 14l2.2 8.8L91 25l-8.800 2.200L80 36l-2.200-8.800L69 25l8.800-2.200Z"/><path d="M22 68l1.800 7.200L31 77l-7.200 1.800L22 86l-1.800-7.200L13 77l7.200-1.800Z"/><circle cx="26" cy="24" r="2.500"/><circle cx="78" cy="78" r="2.500"/>',
  yukina: '<g fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round">' + [0,60,120,180,240,300].map(a => `<path transform="rotate(${a} 50 50)" d="M50 50V10M38 18l12 11 12-11M41 34l9 8 9-8"/>`).join("") + '</g>',
  akari: '<path d="M24 66a26 26 0 0 1 52 0Z"/><g fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round"><path d="M8 66h84M22 77h56M36 88h28M50 30V14M24.500 40.500 13 29M75.500 40.500 87 29"/></g>',
  miori: [0,90,180,270].map(a => `<path transform="rotate(${a} 50 50)" d="M50 48C36 39 26 29 30 18c3-9 15-11 20-2 5-9 17-7 20 2 4 11-6 21-20 30Z"/>`).join(""),
  kokoro: '<path d="M50 88C22 66 10 52 10 35 10 22 20 13 31 13c8 0 15 4 19 12 4-8 11-12 19-12 11 0 21 9 21 22 0 17-12 31-40 53Z"/>',
  hikari: '<path d="M60 5 18 57h25L34 95 82 40H55Z"/>',
  tsukino: '<path d="M62 10a42 42 0 1 0 28 60A36 36 0 1 1 62 10Z"/>'
};
