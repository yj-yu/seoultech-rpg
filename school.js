/* school.js: 이 저장소의 학교 설정. 엔진 파일은 지거국, 국립대 *-rpg 저장소가 같고 학교마다 다른 것은 이 파일, content/*.json, tools/site.json, campus.json 뿐이다.
   지도는 서울과학기술대학교 공릉캠퍼스(OSM way 380910936). start 는 정문 안쪽, yaw 는 대학본부 쪽. */
window.SCHOOL = {
 "id": "seoultech",
 "short": [
  "서울과기대",
  "SeoulTech"
 ],
 "full": [
  "서울과학기술대학교",
  "Seoul National University of Science and Technology"
 ],
 "campus": [
  "공릉캠퍼스",
  "Gongneung campus"
 ],
 "start": [
  -195,
  222
 ],
 "yaw": 2.02,
 "titles": [
  [
   1,
   "새내기",
   "Freshman"
  ],
  [
   3,
   "캠퍼스 산책러",
   "Campus Stroller"
  ],
  [
   5,
   "지도 장인",
   "Campus Cartographer"
  ],
  [
   8,
   "붕어방 벤치 단골",
   "Bungeobang Bench Regular"
  ],
  [
   12,
   "도서관 단골",
   "Library Regular"
  ],
  [
   16,
   "연구실 야행성",
   "Lab Night Owl"
  ],
  [
   20,
   "졸업 프로젝트 생존자",
   "Capstone Survivor"
  ],
  [
   25,
   "캠퍼스 안내자",
   "Campus Guide"
  ],
  [
   30,
   "서울과기대 전설",
   "SeoulTech Legend"
  ]
 ],
 "quests": [
  {
   "id": "lib",
   "t": [
    "도서관 찾아가기",
    "Visit the library"
   ],
   "kind": "library",
   "goal": 1,
   "xp": 50
  },
  {
   "id": "lab",
   "t": [
    "연구동 세 곳 둘러보기",
    "Visit three research buildings"
   ],
   "kind": "lab",
   "goal": 3,
   "xp": 100
  },
  {
   "id": "food",
   "t": [
    "학생회관 식당 두 곳 찾기",
    "Find both student union cafeterias"
   ],
   "kind": "food",
   "goal": 2,
   "xp": 60
  },
  {
   "id": "club",
   "t": [
    "체육관이나 동아리실 들르기",
    "Drop by the gym or the club rooms"
   ],
   "kind": "club",
   "goal": 1,
   "xp": 50
  },
  {
   "id": "brick",
   "t": [
    "붉은 벽돌 옛 건물 두 곳(다산관, 대륙관) 찾기",
    "Find the two old red brick halls (Dasan, Daeryuk)"
   ],
   "rx": "^(다산관|대륙관)$",
   "goal": 2,
   "xp": 90
  },
  {
   "id": "dorm",
   "t": [
    "학사(기숙사) 세 곳 둘러보기",
    "Tour three dorms"
   ],
   "kind": "dorm",
   "goal": 3,
   "xp": 80
  },
  {
   "id": "incub",
   "t": [
    "창업보육센터 두 곳 들르기",
    "Visit both startup incubators"
   ],
   "rx": "창업보육센터",
   "goal": 2,
   "xp": 60
  },
  {
   "id": "century",
   "t": [
    "100주년기념관과 창학관에서 학교 역사 느끼기",
    "Feel the school's history at the Centennial Hall and Changhak Hall"
   ],
   "rx": "100주년기념관|창학관",
   "goal": 2,
   "xp": 60
  },
  {
   "id": "unions",
   "t": [
    "제1, 제2학생회관 모두 들르기",
    "Visit both student centers"
   ],
   "rx": "학생회관",
   "goal": 2,
   "xp": 50
  }
 ],
 "testBuilding": "대학본부"
};
document.documentElement.style.setProperty("--c1", "#0b3d91");
document.documentElement.style.setProperty("--c2", "#d4202a");
/* school-mascot: 학교 색과 상징물(mascot.js, loading.js가 읽는다). 출처는 mascot.source */
Object.assign(window.SCHOOL, {
 "colors": {
  "main": "#1a3b73",
  "accent": "#ff6b5b"
 },
 "mascot": {
  "kind": "dragon",
  "body": "#d9443a",
  "belly": "#f2e9e4",
  "accent": "#3c7be0",
  "dark": "#8a2a24",
  "name": [
   "테크뇽",
   "Tech-nyong"
  ],
  "about": [
   "서울과기대 아기 용 테크뇽은 붕어방 연못에 모인 학생들의 소원에서 태어났어요. 연못에 빠진 학생을 구하다 뿔 하나가 깨졌대요.",
   "Tech-nyong is a baby dragon born from wishes made at the Bungeobang pond. One horn chipped when it saved a student who fell in."
  ],
  "lines": [
   [
    "붕어방에 동전 던지지 마세요. 제 집이에요.",
    "Please don't toss coins in Bungeobang. That's my home."
   ]
  ],
  "source": "https://www.seoultech.ac.kr/site/www/mascot/Techdragon_guide.pdf",
  "emoji": "🐲"
 }
});

/* school-landmarks: 대표 랜드마크(campus-landmarks.js가 읽는다). 자리는 OSM 노드와 길, 모양은 공개 자료 설명을 보고 단순화한 것 */
window.SCHOOL.landmarks = [
 {
  "id": "gate", "kind": "gate", "style": "parts", "at": [-225.1, 247.3], "w": 14,
  "name": ["서울과학기술대학교 정문", "SeoulTech Main Gate"],
  "plate": ["서울과학기술대학교", "SEOULTECH"],
  "about": ["서울과학기술대학교 정문. 화강석 기둥과 현대식 캐노피 아래로 오늘도 많은 사람이 드나들어요.", "SeoulTech Main Gate. Plenty of people pass under the granite piers and modern canopy every day."],
  "parts": [
   { "t": "box", "c": "#c8c3b8", "s": [2.2, 0.6, 2.8], "p": [6.4, 0.3, 0], "m": 1 },
   { "t": "box", "c": "#e6e2d8", "s": [1.8, 7.2, 2.2], "p": [6.4, 4.2, 0], "m": 1 },
   { "t": "box", "c": "main", "s": [0.18, 5.8, 0.55], "p": [5.48, 4.0, 0.55], "m": 1 },
   { "t": "box", "c": "accent", "s": [0.18, 5.8, 0.25], "p": [5.48, 4.0, 0.1], "m": 1 },
   { "t": "box", "c": "#c9c4b8", "s": [3.2, 0.5, 1.4], "p": [9.0, 0.25, -0.2], "m": 1 },
   { "t": "box", "c": "#d8d3c8", "s": [2.8, 3.0, 0.9], "p": [9.0, 2.0, -0.2], "m": 1 },
   { "t": "box", "c": "#3b424c", "s": [2.9, 0.25, 1.0], "p": [9.0, 3.6, -0.2], "m": 1 },
   { "t": "box", "c": "#353c47", "s": [16.8, 0.95, 2.6], "p": [0, 7.6, 0] },
   { "t": "box", "c": "#ebe7de", "s": [17.4, 0.45, 2.9], "p": [0, 8.25, 0] },
   { "t": "box", "c": "main", "s": [17.2, 0.22, 2.8], "p": [0, 7.05, 0] },
   { "t": "box", "c": "accent", "s": [11.0, 0.14, 2.75], "p": [0, 6.88, 0] },
   { "t": "plate", "s": [9.6, 0.82], "p": [0, 7.62, 1.34], "bg": "main", "fg": "#ffffff" }
  ]
 },
 {"id": "changeui", "kind": "gate", "style": "frame", "at": [321.8, 100.9], "name": ["창의문", "Changeui Gate"], "plate": ["창의문", "CHANGEUI GATE"], "about": ["공릉 쪽으로 난 창의문. 이름처럼 새로운 생각이 드나드는 문이에요.", "Changeui Gate on the Gongneung side. As the name says, a gate for new ideas."]},
 {"id": "clock", "kind": "clocktower", "at": [-109.7, 24], "name": ["캠퍼스 시계", "Campus Clock"], "about": ["캠퍼스 한가운데 시계. 수업 시간 맞추기 좋아요.", "The clock in the middle of campus, handy for getting to class on time."], "h": 8, "r": 0.9},
 {
  "id": "bungeobang", "kind": "gate", "style": "parts", "at": [-109.5, -163.5], "rot": -18, "fit": false, "w": 14,
  "name": ["붕어방 수변 데크", "Bungeobang Pond Deck"],
  "plate": ["붕어방", "BUNGEOBANG"],
  "about": ["서울과기대의 상징 연못 붕어방. 수변 나무 데크와 벤치에서 쉬며 아기 용 테크뇽의 전설을 떠올려 보세요.", "Bungeobang, SeoulTech's signature pond. Rest on the wooden waterside deck and recall the legend of baby dragon Tech-nyong."],
  "parts": [
   { "t": "cyl", "c": "#4f3a28", "s": [0.16, 0.18, 1.8, 8], "p": [3.8, 0.1, 1.9], "m": 1 },
   { "t": "cyl", "c": "#4f3a28", "s": [0.16, 0.18, 1.8, 8], "p": [3.8, 0.1, -1.9], "m": 1 },
   { "t": "cyl", "c": "#4f3a28", "s": [0.16, 0.18, 1.8, 8], "p": [1.3, 0.1, 1.9], "m": 1 },
   { "t": "cyl", "c": "#4f3a28", "s": [0.16, 0.18, 1.8, 8], "p": [1.3, 0.1, -1.9], "m": 1 },
   { "t": "box", "c": "#5a422e", "s": [8.6, 0.24, 4.2], "p": [0, 0.78, 0] },
   { "t": "box", "c": "#9c724a", "s": [9.0, 0.18, 4.6], "p": [0, 0.98, 0] },
   { "t": "box", "c": "#5a422e", "s": [0.14, 1.05, 0.14], "p": [-4.2, 1.58, 2.15], "rep": [7, 1.4, 0, 0] },
   { "t": "box", "c": "#7c5737", "s": [8.6, 0.12, 0.16], "p": [0, 2.08, 2.15] },
   { "t": "box", "c": "#7c5737", "s": [8.6, 0.08, 0.1], "p": [0, 1.55, 2.15] },
   { "t": "box", "c": "#5a422e", "s": [0.14, 1.05, 0.14], "p": [4.2, 1.58, 0.75], "m": 1 },
   { "t": "box", "c": "#5a422e", "s": [0.14, 1.05, 0.14], "p": [4.2, 1.58, -0.75], "m": 1 },
   { "t": "box", "c": "#7c5737", "s": [0.16, 0.12, 4.3], "p": [4.2, 2.08, 0], "m": 1 },
   { "t": "box", "c": "#8c633e", "s": [2.2, 0.12, 0.55], "p": [2.4, 1.45, 1.15], "m": 1 },
   { "t": "box", "c": "#4a3828", "s": [0.12, 0.42, 0.48], "p": [1.5, 1.24, 1.15], "m": 1 },
   { "t": "box", "c": "#4a3828", "s": [0.12, 0.42, 0.48], "p": [3.3, 1.24, 1.15], "m": 1 },
   { "t": "box", "c": "#b8b2a6", "s": [2.6, 0.45, 0.9], "p": [-2.8, 1.28, -1.85] },
   { "t": "box", "c": "#464d56", "s": [2.2, 1.35, 0.28], "p": [-2.8, 2.12, -1.85] },
   { "t": "plate", "s": [2.0, 0.62], "p": [-2.8, 2.18, -1.69], "bg": "main", "fg": "#f6f2e8", "back": false }
  ]
 }
];

/* 교내 셔틀(공용 school-routes.js): loop는 campus-traffic.js 의 고리 이름, stops는 [id, 한국어, English, 건물 이름, 건물이 없을 때 [x, z], 길에서 물러설 거리] */
window.SCHOOL.shuttle = Object.assign({ loop: "east", name: ["교내 순환 셔틀", "Campus loop shuttle"], stops: [
    ["gate", "정문", "Main Gate", null, [-200, 215], 3.5],
    ["hq", "대학본부", "Administration Bldg", "대학본부", null, 3.5],
    ["pond", "붕어방", "Bungeobang", null, [-105, -122], 3.5],
    ["lib", "도서관", "Central Library", "도서관/정보전산원", null, 3.5],
    ["union", "제1학생회관", "Student Union 1", "제1학생회관", null, 3.5],
    ["cube", "테크노큐브", "Techno Cube", "테크노큐브", null, 3.5],
    ["mirae", "미래관", "Mirae Hall", "미래관", null, 3.5]
  ] }, window.SCHOOL.shuttle || {});
// 지역 메뉴(학식 버프 메뉴에 더해짐): [한국어, English, 아이콘, 속도 배수, 초]
window.SCHOOL.menu = [["부대찌개", "Army base stew", "🍲", 1.14, 170], ["공릉동 국수", "Gongneung noodles", "🍜", 1.17, 110]];
// school-facades: 건물 외벽 종류(campus-facades.js가 읽는다). 근거: 위키백과(다산관, 창학관 등록문화재 제12호, 대륙관 제369호), 서울시 미디어허브 사진 기사(경성제대 이공학부 본관, 중앙 탑과 현관), 대학저널 기사(고풍스러운 옛 건물과 새 건물이 어울림). 옛 본관들은 화강석, 프론티어관과 테크노큐브 같은 고층 새 건물은 유리, 나머지 강의동은 벽돌과 콘크리트 로드뷰(2026-12-04): 프론티어관 같은 새 동은 흰 석재 타일 8층에 작은 펀치 창, 옛 동은 벽돌.
window.SCHOOL.facades = { mix: {brick:.4, stone:.3, ribbon:.2, glass:.1}, names: [["다산관|창학관|대륙관", "brick"], ["대학본부|100주년기념관", "stone"], ["도서관", "stone"], ["프론티어관|테크노큐브|상상관|서울테크노파크$|미래관|창업보육센터", "glass"], ["학사$", "dorm"]], tint: {stone:"#f0eeea", brick:"#a85242"} };
