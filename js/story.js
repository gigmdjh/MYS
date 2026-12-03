/* 대학 생활 로맨스 시뮬레이션: 장면과 선택지 효과를 이 파일에서 편집합니다. */
window.STORY = {
  title: "Campus After Hours",
  start: "prologue_01",
  characters: {
    haru: {
      name: "요코카와 하루", role: "같은 학과 동기", age: 20,
      university: "사쿠라 대학", birthday: "6월 1일", heightCm: 155,
      weightKg: 49, bust: "H컵",
      appearance: ["고양이상", "날카롭지만 귀여운 인상", "흑장발", "주황색 눈", "파스텔 블루 후드", "검은 짧은 후드", "허벅지까지 오는 스타킹"],
      personality: ["INFP", "조용함", "정이 많음", "눈치가 빠름", "낮은 자존감", "관심 있는 남성에게는 먼저 적극적으로 다가감", "한 사람에게 깊이 마음을 줌", "M 성향"],
      traits: ["가끔 멍해짐", "의외로 사격 실력이 뛰어남", "마음을 연 사람에게 어리광을 부리고 스킨십에 거리낌이 적음"],
      description: "조용하고 정이 많으며 눈치가 빠르지만 자존감은 낮다. 평소에는 쉽게 다가가지 않으나, 연애 감정이 생긴 한 사람에게는 의외로 솔직하고 적극적이다."
    },
    mio: { name: "미나세 미오", role: "학생회 선배", description: "사교적이고 능숙하다. 관계가 불확실해지면 질투가 강해진다." },
    rin: { name: "쿠로카와 린", role: "도서관에서 만난 동기", description: "말수가 적고 독립적이다. 신뢰가 쌓이면 깊이 의지한다." }
  },
  scenes: {
    prologue_01: {
      chapter: "PROLOGUE", location: "자취방", date: "4월 · 일요일 23:48",
      background: "", character: null, speaker: "나레이션",
      text: "밤은 깊었지만 잠은 오지 않았다. 책상 위에는 내일 필요한 서류와 새 학생증, 아직 한 번도 펼쳐 보지 않은 강의 안내서가 놓여 있었다.\n\n고등학교를 졸업하고 나면 모든 것이 조금은 선명해질 줄 알았다. 하지만 막상 새로운 생활을 앞두자, 무엇을 하고 싶은지보다 무엇을 놓치게 될지가 먼저 떠올랐다.\n\n휴대전화 화면에는 내일의 일정이 떠 있었다. 처음 가는 캠퍼스, 처음 만날 사람들. 앞으로의 몇 년이 어떤 모습일지는 알 수 없었다. 그래도 내일 아침이 오면, 일단 문을 열고 나가야 했다.",
      next: "prologue_02"
    },
    prologue_02: {
      chapter: "PROLOGUE", location: "대학으로 향하는 길", date: "4월 · 월요일 08:42",
      background: "", character: null, speaker: "나레이션",
      text: "아침 공기는 생각보다 차가웠다. 역에서 내린 학생들은 각자의 목적지를 향해 걸어갔고, 나는 사람들의 흐름을 따라 낯선 길로 들어섰다.\n\n대학 생활은 수업과 과제만으로 채워지지는 않을 것이다. 우연히 나눈 대화, 별 뜻 없이 건넨 친절, 답장을 망설이게 하는 짧은 메시지. 그런 사소한 순간들이 누군가와 가까워지게 만들고, 때로는 서로를 오해하게 만들지도 모른다.\n\n누구에게 마음을 열지, 누구의 기대에 응할지, 그리고 어디까지 다가갈지는 결국 내가 정하게 될 것이다. 아직은 아무것도 시작되지 않았다. 그래서 무엇이든 달라질 수 있었다.",
      next: "arrival"
    },
    arrival: {
      chapter: "PROLOGUE", location: "대학 정문", date: "4월 · 월요일 09:10",
      background: "", character: null, speaker: "나레이션",
      text: "새 학기가 시작됐다. 낯선 강의실, 처음 보는 얼굴들, 그리고 앞으로 몇 년을 함께 보낼 사람들.\n\n입학식이 끝난 뒤, 나는 안내 지도를 들고 캠퍼스 한가운데 서 있었다. 이곳에서 어떤 관계를 맺게 될지는 아직 알 수 없었다.",
      next: "haru_meet"
    },
    haru_meet: {
      chapter: "CHAPTER 01", location: "중앙 잔디밭", date: "4월 · 월요일 09:24",
      character: { name: "요코카와 하루", image: "assets/characters/요코카와 하루/Smile.png", position: "right", fallback: "🌸" },
      speaker: "요코카와 하루",
      text: "저기, 혹시 신입생이야? 나도 강의실 찾는 중인데… 같이 찾아볼래?\n\n그녀는 먼저 말을 걸고는 조금 쑥스러운 듯 웃었다. 명찰에는 ‘요코카와 하루’라고 적혀 있었다.",
      next: "haru_choice"
    },
    haru_choice: {
      chapter: "CHAPTER 01", location: "중앙 잔디밭", date: "4월 · 월요일 09:25",
      character: { name: "요코카와 하루", image: "assets/characters/요코카와 하루/Smile.png", position: "right", fallback: "🌸" },
      speaker: "나", text: "하루에게 어떻게 대답할까?",
      choices: [
        { label: "“좋아. 같이 찾으면 금방 찾겠네.”", hint: "자연스럽게 친해진다", effects: { haru: { affection: 2, trust: 1 } }, next: "mio_meet" },
        { label: "“고마워. 혹시 학과도 같아?”", hint: "서로에 대해 차근차근 알아본다", effects: { haru: { affection: 1, trust: 2 } }, next: "mio_meet" },
        { label: "“괜찮아, 지도 보고 혼자 갈 수 있어.”", hint: "아직은 거리를 둔다", effects: { haru: { affection: -1, trust: 0 } }, next: "mio_meet" }
      ]
    },
    mio_meet: {
      chapter: "CHAPTER 01", location: "학생회 안내 부스", date: "4월 · 월요일 10:05",
      character: { name: "미나세 미오", image: "assets/characters/요코카와 하루/Shy.png", position: "right", fallback: "🎀" },
      speaker: "미나세 미오",
      text: "신입생 맞지? 나는 학생회 2학년 미나세 미오야. 궁금한 거 있으면 언제든 물어봐. 연락처도 알려줄까?\n\n그녀는 익숙하게 웃으며 휴대전화를 내밀었다. 친절한 태도였지만, 상대의 반응을 살피는 눈빛은 의외로 예리했다.",
      next: "mio_choice"
    },
    mio_choice: {
      chapter: "CHAPTER 01", location: "학생회 안내 부스", date: "4월 · 월요일 10:07",
      character: { name: "미나세 미오", image: "assets/characters/요코카와 하루/Smile.png", position: "right", fallback: "🎀" },
      speaker: "나", text: "미오의 제안을 어떻게 받아들일까?",
      choices: [
        { label: "연락처를 교환하고 점심도 함께 먹자고 한다", hint: "빠르게 가까워지지만 기대도 커진다", effects: { mio: { affection: 2, trust: 1, obsession: 1 } }, next: "rin_meet" },
        { label: "연락처만 교환하고 고맙다고 인사한다", hint: "부담 없이 관계를 시작한다", effects: { mio: { affection: 1, trust: 1 } }, next: "rin_meet" },
        { label: "“필요하면 학생회에 찾아갈게.”", hint: "친절을 받아들이되 선을 지킨다", effects: { mio: { affection: -1, trust: 1, obsession: 1 } }, next: "rin_meet" }
      ]
    },
    rin_meet: {
      chapter: "CHAPTER 01", location: "중앙 도서관", date: "4월 · 화요일 16:40",
      character: { name: "쿠로카와 린", image: "assets/characters/요코카와 하루/Expressionless.png", position: "right", fallback: "📚" },
      speaker: "쿠로카와 린",
      text: "……그 책, 찾는 거야? 반납대 옆에 있어.\n\n도서관에서 같은 책을 찾던 학생이 짧게 알려주었다. 무뚝뚝해 보였지만, 네가 고맙다고 하자 시선을 피하면서도 자리를 떠나지 않았다. 그녀의 이름은 쿠로카와 린이었다.",
      next: "rin_choice"
    },
    rin_choice: {
      chapter: "CHAPTER 01", location: "중앙 도서관", date: "4월 · 화요일 16:42",
      character: { name: "쿠로카와 린", image: "assets/characters/요코카와 하루/Smile.png", position: "right", fallback: "📚" },
      speaker: "나", text: "린과 어떤 대화를 나눌까?",
      choices: [
        { label: "“고마워. 이 책 좋아해? 감상도 듣고 싶어.”", hint: "공통 관심사로 신뢰를 쌓는다", effects: { rin: { affection: 2, trust: 2 } }, next: "midterm" },
        { label: "“고마워. 혹시 여기 자주 와?”", hint: "다음 만남의 가능성을 남긴다", effects: { rin: { affection: 1, trust: 1 } }, next: "midterm" },
        { label: "책을 받아 들고 조용히 자리를 옮긴다", hint: "관계가 아직 시작되지 않는다", effects: { rin: { affection: -1, trust: 0 } }, next: "midterm" }
      ]
    },
    midterm: {
      chapter: "CHAPTER 02", location: "학생 식당", date: "5월 · 금요일 12:20",
      character: null, speaker: "나레이션",
      text: "몇 주가 흘렀다. 하루와는 강의실에서 자주 마주쳤고, 미오는 종종 먼저 메시지를 보냈다. 린은 도서관에서 볼 때마다 조금씩 긴 대화를 나누게 됐다.\n\n세 사람과 가까워지는 방식은 달랐다. 누구에게 시간을 쓸지, 누구의 마음을 진지하게 받아들일지는 네 선택에 달려 있었다.",
      next: "day_off"
    },
    day_off: {
      chapter: "CHAPTER 02", location: "휴일 오후", date: "5월 · 토요일 13:00",
      character: null, speaker: "나", text: "주말에 누구와 시간을 보낼까?",
      choices: [
        { label: "하루와 학교 근처 전시회를 보러 간다", hint: "편안함과 신뢰를 쌓는다", effects: { haru: { affection: 2, trust: 2 } }, next: "message_event" },
        { label: "미오와 학생회 행사 준비를 돕는다", hint: "친밀감이 커지고 기대도 높아진다", effects: { mio: { affection: 2, trust: 1, obsession: 1 } }, next: "message_event" },
        { label: "린과 도서관에서 과제를 한다", hint: "조용하지만 깊은 관계가 된다", effects: { rin: { affection: 2, trust: 2 } }, next: "message_event" }
      ]
    },
    message_event: {
      chapter: "CHAPTER 02", location: "기숙사 / 자취방", date: "5월 · 토요일 21:36",
      character: null, speaker: "나레이션",
      text: "밤이 되자 휴대전화에 메시지가 도착했다. 하루는 오늘 찍은 사진을 보냈고, 미오는 ‘다음에도 나랑 있어 줄 거지?’라고 물었다. 린은 짧게 ‘오늘 고마웠어. 내일도 도서관에 갈 거야?’라고 보냈다.\n\n모두에게 같은 대답을 할 수는 없다. 네가 어떻게 답하느냐에 따라 기대와 신뢰, 집착의 방향이 달라질 것이다.",
      next: "reply_choice"
    },
    reply_choice: {
      chapter: "CHAPTER 02", location: "메시지 화면", date: "5월 · 토요일 21:38",
      character: null, speaker: "나", text: "어떤 태도를 선택할까?",
      choices: [
        { label: "관심 있는 사람에게 솔직하게 답하고 서로의 취향과 경계를 이야기한다", hint: "선택한 관계의 신뢰가 오른다", effects: { haru: { trust: 1, training: 1 }, mio: { trust: 1, training: 1 }, rin: { trust: 1, training: 1 } }, next: "final_day" },
        { label: "모두에게 다정하게 답하고 약속은 미룬다", hint: "호감은 남지만 신뢰가 흔들릴 수 있다", effects: { haru: { affection: 1, trust: -1 }, mio: { affection: 1, trust: -1, obsession: 2 }, rin: { affection: 1, trust: -1 } }, next: "final_day" },
        { label: "부담스러운 연락은 솔직하게 선을 긋는다", hint: "일부 호감은 줄어도 관계의 경계가 분명해진다", effects: { haru: { trust: 1 }, mio: { affection: -1, trust: 1, obsession: -1 }, rin: { trust: 1 } }, next: "final_day" }
      ]
    },
    final_day: {
      chapter: "CHAPTER 03", location: "학기 말 축제", date: "7월 · 금요일 18:30",
      character: null, speaker: "나레이션",
      text: "첫 학기의 마지막 축제. 불빛과 음악 사이에서 세 사람은 각자 다른 표정으로 너를 기다리고 있었다.\n\n지금까지의 선택은 이미 관계에 흔적을 남겼다. 누구에게 가장 큰 마음을 주었는지, 얼마나 신뢰를 쌓았는지, 그리고 관계가 집착으로 기울었는지에 따라 오늘 밤의 결말은 달라진다.",
      resolveEnding: true,
      next: null
    },
    ending_haru: {
      chapter: "ENDING", location: "축제의 강변", date: "7월 · 금요일 20:12",
      character: { name: "요코카와 하루", image: "assets/characters/요코카와 하루/Smile.png", position: "right", fallback: "🌸" },
      speaker: "요코카와 하루",
      text: "처음 만났을 때부터 너랑 있으면 이상하게 마음이 편했어. 이제는 그 마음을 친구라는 말로만 숨기고 싶지 않아.\n\n너희는 서로의 마음을 확인했다. 서두르지 않고 솔직하게 이야기하는 두 사람의 관계는 연인이 된 뒤에도 천천히 깊어질 것이다.",
      ending: "하루 — 서로를 믿는 연인"
    },
    ending_mio: {
      chapter: "ENDING", location: "축제 뒤편", date: "7월 · 금요일 20:18",
      character: { name: "미나세 미오", image: "assets/characters/요코카와 하루/Shy.png", position: "right", fallback: "🎀" },
      speaker: "미나세 미오",
      text: "오늘은 다른 사람 말고 나랑 같이 있어 줘. ……미안, 내가 너무 욕심을 부렸지? 네 마음을 제대로 듣고 싶어.\n\n미오가 불안한 마음을 인정하고 네 이야기를 들을 준비가 되어 있다면, 두 사람은 서로의 경계를 존중하는 관계를 시작할 수 있다.",
      ending: "미오 — 불안을 넘어선 약속"
    },
    ending_rin: {
      chapter: "ENDING", location: "조용한 도서관 앞", date: "7월 · 금요일 20:05",
      character: { name: "쿠로카와 린", image: "assets/characters/요코카와 하루/Smile.png", position: "right", fallback: "📚" },
      speaker: "쿠로카와 린",
      text: "네가 올 것 같아서 조금 더 기다렸어. 나도 이제는 혼자 괜찮은 척하지 않아도 될 것 같아.\n\n린은 자신의 마음을 천천히 털어놓았다. 두 사람은 서로에게 의지하면서도 각자의 시간을 존중하는 사이가 되었다.",
      ending: "린 — 조용히 깊어지는 사랑"
    },
    ending_obsession: {
      chapter: "ENDING · DARK", location: "축제 뒤편의 골목", date: "7월 · 금요일 21:02",
      character: { name: "미나세 미오", image: "assets/characters/요코카와 하루/Upset.png", position: "right", fallback: "🎀" },
      speaker: "나레이션",
      text: "연락을 피하고 애매한 약속만 반복한 결과, 미오의 불안은 집착으로 바뀌었다. 그녀는 네가 다른 사람과 함께 있는 모습을 보고도 웃으려 했지만, 손에 든 휴대전화가 계속 떨렸다.\n\n관계는 호감만으로 유지되지 않는다. 쌓인 불신을 외면한 채 상대를 붙잡으려 하면, 결국 두 사람 모두 상처를 입을 수 있다.",
      ending: "미오 — 불신의 끝"
    },
    ending_lonely: {
      chapter: "ENDING", location: "불 꺼진 강의동", date: "7월 · 금요일 21:20",
      character: null, speaker: "나레이션",
      text: "누구와도 깊은 관계를 만들지 않은 채 첫 학기가 끝났다. 그것이 실패라고 단정할 수는 없다. 다만 다음 학기에는 먼저 손을 내밀어 볼 수도 있겠다는 생각이 들었다.",
      ending: "혼자 맞이한 여름"
    }
  }
};
(() => {
  const scenes = window.STORY.scenes;
  const cast = {
    haru: { name:"요코카와 하루", image:"assets/characters/요코카와 하루/Expressionless.png", fallback:"🌸",
      morning:["하루는 네 걸음에 맞춰 걸으며 오늘 수업 이야기를 나눴다.","하루가 강의 노트를 보여 주며 웃었다. 작은 도움을 주고받는 일이 자연스러워졌다.","하루는 평소보다 솔직하게 고민을 털어놓았다. 네가 귀 기울이자 표정이 편안해졌다."],
      evening:["하루와 역까지 걸었다. 헤어지기 전 그녀는 다음에도 함께 가자고 했다.","수업이 끝난 뒤 카페에 들렀다. 편안한 침묵마저 어색하지 않았다.","하루는 오늘 즐거웠다며 네가 자신을 어떻게 생각하는지 물었다."] },
    mio: { name:"미나세 미오", image:"assets/characters/요코카와 하루/Expressionless.png", fallback:"🎀",
      morning:["미오는 캠퍼스 입구에서 기다리고 있었다. 반가워하면서도 누구와 왔는지 은근히 확인했다.","미오는 오늘 일정을 함께 보자고 했다. 네 시간을 더 알고 싶어 했다.","미오는 네 옆자리에 앉아 다른 사람과 얼마나 친한지 떠보듯 물었다."],
      evening:["학생회 일을 마치자 미오는 오늘 하루를 독점하고 싶었다고 말했다.","미오는 네가 좋아하는 메뉴를 기억해 냈다. 네 반응을 세심하게 살폈다.","미오는 다음 약속을 확인했다. 네가 애매하게 답하자 웃음이 잠깐 흔들렸다."] },
    rin: { name:"쿠로카와 린", image:"assets/characters/요코카와 하루/Expressionless.png", fallback:"📚",
      morning:["린은 강의 자료를 건네며 어제보다 편안한 목소리로 인사했다.","린은 사람이 적은 길을 골라 함께 걸으며 좋아하는 책 이야기를 나눴다.","린은 발표가 걱정된다고 털어놓았다. 함께 준비하자는 말에 작게 웃었다."],
      evening:["린과 도서관을 나섰다. 그녀는 내일도 같은 시간에 올 거냐고 물었다.","린과 조용한 식당에서 저녁을 먹었다. 말이 많지 않아도 편안했다.","린은 누군가에게 기대는 게 아직 익숙하지 않다고 털어놓았다."] }
  };
  function effects(id, day) {
    if (id === "mio") return { affection:1, trust:day >= 3 ? 1 : 0, obsession:1, training:day >= 3 ? 1 : 0 };
    return { affection:1, trust:1, training:(id === "rin" && day === 4) || (id === "haru" && day === 4) ? 1 : 0 };
  }
  for (let day=2; day<=4; day++) {
    const morning="morning_day"+day, after="after_class_day"+day, evening="evening_day"+day;
    const date=day===2?"4월 · 수요일":day===3?"4월 · 목요일":"4월 · 금요일";
    const next=day<4?"morning_day"+(day+1):"final_day";
    scenes[morning]={chapter:"CAMPUS LIFE",location:"등굣길",date:date+" 08:20",character:null,speaker:"나레이션",
      text:"아침 공기가 서늘하다. 오늘은 누구와 함께 학교에 갈까?",
      choices:Object.entries(cast).map(([id,p])=>({label:p.name+"와 함께 등교하기",hint:"등굣길의 대화가 관계에 영향을 준다",effects:{[id]:effects(id,day)},next:morning+"_"+id}))};
    Object.entries(cast).forEach(([id,p])=>{ scenes[morning+"_"+id]={chapter:"CAMPUS LIFE",location:"등굣길",date:date+" 08:25",character:{name:p.name,image:p.image,position:"right",fallback:p.fallback},speaker:p.name,text:p.morning[day-2],next:after}; });
    scenes[after]={chapter:"CAMPUS LIFE",location:"강의동",date:date+" 16:10",character:null,speaker:"나레이션",
      text:"강의와 과제를 마치자 해가 기울고 있었다. 누구와 함께 하교할지 정할 시간이다.",next:evening};
    scenes[evening]={chapter:"CAMPUS LIFE",location:"하굣길",date:date+" 16:20",character:null,speaker:"나",
      text:"수업이 끝났다. 오늘은 누구와 함께 집에 갈까?",
      choices:Object.entries(cast).map(([id,p])=>({label:p.name+"와 함께 하교하기",hint:"하굣길의 대화가 관계에 영향을 준다",effects:{[id]:effects(id,day)},next:evening+"_"+id}))};
    Object.entries(cast).forEach(([id,p])=>{ scenes[evening+"_"+id]={chapter:"CAMPUS LIFE",location:"하굣길",date:date+" 16:25",character:{name:p.name,image:p.image,position:"right",fallback:p.fallback},speaker:p.name,text:p.evening[day-2],next}; });
  }
  scenes.ending_haru={chapter:"ENDING · HARU",location:"축제의 강변",date:"7월 · 금요일 20:12",character:{name:"요코카와 하루",image:"assets/characters/요코카와 하루/Smile.png",position:"right",fallback:"🌸"},speaker:"요코카와 하루",text:"네가 내 곁에 있어 줘서 고마워. 같이 걸었던 아침과 집에 돌아가던 저녁들이 내겐 특별했어. 앞으로도 서로를 믿고 천천히 알아 가자.",ending:"하루 — 서로를 믿는 연인"};
  scenes.ending_haru_friend={chapter:"ENDING · HARU",location:"강의동 앞",date:"7월 · 금요일 18:40",character:{name:"요코카와 하루",image:"assets/characters/요코카와 하루/Smile.png",position:"right",fallback:"🌸"},speaker:"요코카와 하루",text:"너랑 보낸 시간은 즐거웠어. 지금은 친구로 지내는 게 좋을 것 같아. 다음 학기에도 같이 수업 듣자.",ending:"하루 — 좋은 친구로 남다"};
  scenes.ending_haru_bad={chapter:"ENDING · HARU",location:"비 내리는 정문",date:"7월 · 금요일 19:10",character:{name:"요코카와 하루",image:"assets/characters/요코카와 하루/Sad.png",position:"right",fallback:"🌸"},speaker:"나레이션",text:"약속은 자주 어긋났고 진심을 나눌 기회도 놓쳤다. 마지막 인사에는 서운함이 남았다. 관계는 한쪽의 노력만으로 이어지지 않는다.",ending:"하루 — 엇갈린 마음"};
  scenes.ending_mio={chapter:"ENDING · MIO",location:"축제 뒤편",date:"7월 · 금요일 20:18",character:{name:"미나세 미오",image:"assets/characters/요코카와 하루/Smile.png",position:"right",fallback:"🎀"},speaker:"미나세 미오",text:"나, 네가 좋아. 그렇지만 네 마음을 억지로 정하고 싶지는 않아. 서로 솔직하게 말하고 불안할 때는 숨기지 말자.",ending:"미오 — 불안을 넘어선 약속"};
  scenes.ending_mio_friend={chapter:"ENDING · MIO",location:"학생회실",date:"7월 · 금요일 18:50",character:{name:"미나세 미오",image:"assets/characters/요코카와 하루/Smile.png",position:"right",fallback:"🎀"},speaker:"미나세 미오",text:"너랑 있으면 즐거웠어. 지금은 선배와 후배로 지내는 게 더 편할 것 같아. 그래도 학생회 일은 언제든 도와주러 와.",ending:"미오 — 선후배 사이"};
  scenes.ending_obsession={chapter:"ENDING · DARK",location:"축제 뒤편의 골목",date:"7월 · 금요일 21:02",character:{name:"미나세 미오",image:"assets/characters/요코카와 하루/Upset.png",position:"right",fallback:"🎀"},speaker:"나레이션",text:"미오의 불안은 서로의 경계를 존중하지 못하는 집착으로 바뀌었다. 애매한 약속과 쌓인 불신 속에서 둘은 상처를 남겼다.",ending:"미오 — 불신의 끝"};
  scenes.ending_rin={chapter:"ENDING · RIN",location:"조용한 도서관 앞",date:"7월 · 금요일 20:05",character:{name:"쿠로카와 린",image:"assets/characters/요코카와 하루/Smile.png",position:"right",fallback:"📚"},speaker:"쿠로카와 린",text:"네가 올 거라고 생각했어. 이제는 혼자 괜찮은 척하지 않아도 될 것 같아. 서로의 시간을 존중하면서 같이 있고 싶어.",ending:"린 — 조용히 깊어지는 사랑"};
  scenes.ending_rin_friend={chapter:"ENDING · RIN",location:"도서관 출구",date:"7월 · 금요일 18:55",character:{name:"쿠로카와 린",image:"assets/characters/요코카와 하루/Smile.png",position:"right",fallback:"📚"},speaker:"쿠로카와 린",text:"너랑 책 이야기를 나눌 수 있어서 좋았어. 연애 감정인지는 아직 모르겠지만 친구로서 계속 만나고 싶어.",ending:"린 — 가장 편한 친구"};
  scenes.ending_rin_bad={chapter:"ENDING · RIN",location:"텅 빈 열람실",date:"7월 · 금요일 19:30",character:{name:"쿠로카와 린",image:"assets/characters/요코카와 하루/Sad.png",position:"right",fallback:"📚"},speaker:"나레이션",text:"린은 마음을 열기까지 오래 걸렸지만, 네가 약속을 가볍게 여기는 동안 다시 조용히 거리를 두었다. 전하지 못한 말들이 정적 속에 남았다.",ending:"린 — 닿지 못한 진심"};
  scenes.final_day.resolveEnding=true;
})();
