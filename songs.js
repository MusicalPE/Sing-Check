// 노래첵! 곡 목록
// Claude에서 연 노래첵!에서 악보를 읽은 뒤 "곡 목록용으로 복사"를 누르고,
// 아래 SONGS 목록의 맨 끝(마지막 ] 바로 위)에 붙여 넣으면 곡 고르기에 나와요.
//
// title     : 곡 이름
// bpm       : 빠르기 (4분음표 기준)
// transpose : 조옮김 (반음 수, 악보 그대로면 0)
// offset    : MR에서 노래가 시작되는 초 (MR 없으면 0)
// mr        : 저장소에 올린 MR 파일 경로, 예: "mr/twinkle.mp3" (없으면 "")
//             파일 이름은 영어·숫자로 하는 게 안전해요. 직접 만든 MR만 올리세요.
// notes     : 음 목록 (C4:1 = 가온 도 4분음표, G4:0.5 = 솔 8분음표, 쉼:1 = 4분쉼표)

// 여기 있는 노래는 저작권이 끝난 민요와 옛 노래의 가락이에요. 계이름을 보기 쉽게 모두 다장조로 적고, 부르기 좋은 높이는 transpose로 맞췄어요.
// 저작권이 남아 있는 노래는 이 파일에 올리지 말고 "학생에게 보내기"도 수업 범위 안에서만 쓰세요.
window.SONGS = [
  {
    title: "작은 별",
    bpm: 90,
    transpose: 0,
    offset: 0,
    mr: "",
    notes: `
C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2
G4 G4 F4 F4 E4 E4 D4:2 G4 G4 F4 F4 E4 E4 D4:2
C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2
`
  },
  {
    title: "나비야",
    bpm: 110,
    transpose: 0,
    offset: 0,
    mr: "",
    notes: `
G4 E4 E4:2 F4 D4 D4:2 C4 D4 E4 F4 G4 G4 G4:2
G4 E4 E4 E4 F4 D4 D4:2 C4 E4 G4 G4 E4 E4 E4:2
D4 D4 D4 D4 D4 E4 F4:2 E4 E4 E4 E4 E4 F4 G4:2
G4 E4 E4:2 F4 D4 D4:2 C4 E4 G4 G4 E4 E4 E4:2
`
  },
  {
    title: "비행기",
    bpm: 100,
    transpose: 0,
    offset: 0,
    mr: "",
    notes: `
E4:1.5 D4:0.5 C4 D4 | E4 E4 E4:2 | D4 D4 D4:2 | E4 E4 E4:2
E4:1.5 D4:0.5 C4 D4 | E4 E4 E4:2 | D4 D4 E4:1.5 D4:0.5 | C4:4
`
  },
  {
    title: "뻐꾸기",
    bpm: 120,
    transpose: 5,
    offset: 0,
    mr: "",
    notes: `
G4 E4 쉼 | G4 E4 쉼 | D4 C4 D4 | C4:2 쉼
D4 D4 E4 | F4 D4 쉼 | E4 E4 F4 | G4 E4 쉼
G4 E4 쉼 | G4 E4 쉼 | F4 E4 D4 | C4:2 쉼
`
  },
  {
    title: "런던 다리",
    bpm: 110,
    transpose: 0,
    offset: 0,
    mr: "",
    notes: `
G4:1.5 A4:0.5 G4 F4 | E4 F4 G4:2 | D4 E4 F4:2 | E4 F4 G4:2
G4:1.5 A4:0.5 G4 F4 | E4 F4 G4:2 | D4:2 G4:2 | E4 C4:3
`
  },
  {
    title: "자크 형제 (돌림노래)",
    bpm: 110,
    transpose: 5,
    offset: 0,
    mr: "",
    notes: `
C4 D4 E4 C4 | C4 D4 E4 C4 | E4 F4 G4:2 | E4 F4 G4:2
G4:0.5 A4:0.5 G4:0.5 F4:0.5 E4 C4 | G4:0.5 A4:0.5 G4:0.5 F4:0.5 E4 C4 | C4 G3 C4:2 | C4 G3 C4:2
`
  },
  {
    title: "노를 저어라 (돌림노래)",
    bpm: 130,
    transpose: 0,
    offset: 0,
    mr: "",
    notes: `
C4:1.5 C4:1.5 | C4 D4:0.5 E4:1.5 | E4 D4:0.5 E4 F4:0.5 | G4:3
C5:0.5 C5:0.5 C5:0.5 G4:0.5 G4:0.5 G4:0.5 | E4:0.5 E4:0.5 E4:0.5 C4:0.5 C4:0.5 C4:0.5 | G4 F4:0.5 E4 D4:0.5 | C4:3
`
  },
  {
    title: "생일 축하 노래",
    bpm: 100,
    transpose: -7,
    offset: 0,
    mr: "",
    notes: `
G4:0.75 G4:0.25 | A4 G4 C5 | B4:2 G4:0.75 G4:0.25 | A4 G4 D5
C5:2 G4:0.75 G4:0.25 | G5 E5 C5 | B4 A4 F5:0.75 F5:0.25 | E5 C5 D5
C5:2
`
  },
  {
    title: "아리랑",
    bpm: 90,
    transpose: 5,
    offset: 0,
    mr: "",
    notes: `
G3:1.5 A3:0.5 G3:0.5 A3:0.5 | C4:1.5 D4:0.5 C4:0.5 D4:0.5 | E4 D4:0.5 E4:0.25 D4:0.25 C4:0.5 A3:0.5 | G3:1.5 A3:0.5 G3:0.5 A3:0.5
C4:1.5 D4:0.5 C4:0.5 D4:0.5 | E4:0.5 D4:0.5 C4:0.5 A3:0.5 G3:0.5 A3:0.5 | C4:1.5 D4:0.5 C4 | C4:3
G4:2 G4 | G4 E4 D4 | E4 D4:0.5 E4:0.25 D4:0.25 C4:0.5 A3:0.5 | G3:1.5 A3:0.5 G3:0.5 A3:0.5
C4:1.5 D4:0.5 C4:0.5 D4:0.5 | E4:0.5 D4:0.5 C4:0.5 A3:0.5 G3:0.5 A3:0.5 | C4:1.5 D4:0.5 C4 | C4:3
`
  },
  {
    title: "환희의 송가",
    bpm: 110,
    transpose: 0,
    offset: 0,
    mr: "",
    notes: `
E4 E4 F4 G4 | G4 F4 E4 D4 | C4 C4 D4 E4 | E4:1.5 D4:0.5 D4:2
E4 E4 F4 G4 | G4 F4 E4 D4 | C4 C4 D4 E4 | D4:1.5 C4:0.5 C4:2
D4 D4 E4 C4 | D4 E4:0.5 F4:0.5 E4 C4 | D4 E4:0.5 F4:0.5 E4 D4 | C4 D4 G3:2
E4 E4 F4 G4 | G4 F4 E4 D4 | C4 C4 D4 E4 | D4:1.5 C4:0.5 C4:2
`
  },
  {
    title: "오 수재너",
    bpm: 120,
    transpose: 0,
    offset: 0,
    mr: "",
    notes: `
C4:0.5 D4:0.5 | E4 G4 G4:1.5 A4:0.5 | G4 E4 C4:1.5 D4:0.5 | E4 E4 D4 C4
D4:3 C4:0.5 D4:0.5 | E4 G4 G4:1.5 A4:0.5 | G4 E4 C4:1.5 D4:0.5 | E4 E4 D4 D4
C4:4 | F4:2 F4:2 | A4 A4:2 A4 | G4 G4 E4 C4
D4:3 C4:0.5 D4:0.5 | E4 G4 G4:1.5 A4:0.5 | G4 E4 C4:1.5 D4:0.5 | E4 E4 D4 D4
C4:3
`
  },
  {
    title: "클레멘타인",
    bpm: 100,
    transpose: 5,
    offset: 0,
    mr: "",
    notes: `
C4:0.75 C4:0.25 | C4 G3 E4:0.75 E4:0.25 | E4 C4 C4:0.75 E4:0.25 | G4 G4 F4:0.75 E4:0.25
D4:2 D4:0.75 E4:0.25 | F4 F4 E4:0.75 D4:0.25 | E4 C4 C4:0.75 E4:0.25 | D4 G3 B3:0.75 D4:0.25
C4:2
`
  },
  {
    title: "작별 (올드 랭 사인)",
    bpm: 90,
    transpose: 2,
    offset: 0,
    mr: "",
    notes: `
G3 | C4:1.5 C4:0.5 C4 E4 | D4:1.5 C4:0.5 D4 E4 | C4:1.5 C4:0.5 E4 G4
A4:3 A4 | G4:1.5 E4:0.5 E4 C4 | D4:1.5 C4:0.5 D4 E4 | C4:1.5 A3:0.5 A3 G3
C4:3 A4 | G4:1.5 E4:0.5 E4 C4 | D4:1.5 C4:0.5 D4 A4 | G4:1.5 E4:0.5 E4 G4
A4:3 C5 | G4:1.5 E4:0.5 E4 C4 | D4:1.5 C4:0.5 D4 E4 | C4:1.5 A3:0.5 A3 G3
C4:3
`
  },
  {
    title: "징글벨 (후렴)",
    bpm: 120,
    transpose: 0,
    offset: 0,
    mr: "",
    notes: `
E4 E4 E4:2 | E4 E4 E4:2 | E4 G4 C4:1.5 D4:0.5 | E4:4
F4 F4 F4:1.5 F4:0.5 | F4 E4 E4 E4:0.5 E4:0.5 | E4 D4 D4 E4 | D4:2 G4:2
E4 E4 E4:2 | E4 E4 E4:2 | E4 G4 C4:1.5 D4:0.5 | E4:4
F4 F4 F4:1.5 F4:0.5 | F4 E4 E4 E4:0.5 E4:0.5 | G4 G4 F4 D4 | C4:4
`
  },
  {
    title: "고요한 밤",
    bpm: 80,
    transpose: -2,
    offset: 0,
    mr: "",
    notes: `
G4:1.5 A4:0.5 G4 | E4:3 | G4:1.5 A4:0.5 G4 | E4:3
D5:2 D5 | B4:3 | C5:2 C5 | G4:3
A4:2 A4 | C5:1.5 B4:0.5 A4 | G4:1.5 A4:0.5 G4 | E4:3
A4:2 A4 | C5:1.5 B4:0.5 A4 | G4:1.5 A4:0.5 G4 | E4:3
D5:2 D5 | F5:1.5 D5:0.5 B4 | C5:3 | E5:3
C5 G4 E4 | G4:1.5 F4:0.5 D4 | C4:3
`
  },

];
