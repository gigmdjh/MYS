/* 대학 생활 로맨스 시뮬레이션: 장면과 선택지 효과를 이 파일에서 편집합니다. */
window.STORY = {
  title: "Campus After Hours",
  start: "arrival",
  characters: {
    haru: { name: "요코카와 하루", role: "같은 학과 동기", description: "차분하고 다정하지만 속마음을 쉽게 드러내지 않는다." },
    mio: { name: "미나세 미오", role: "학생회 선배", description: "사교적이고 능숙하다. 관계가 불확실해지면 질투가 강해진다." },
    rin: { name: "쿠로카와 린", role: "도서관에서 만난 동기", description: "말수가 적고 독립적이다. 신뢰가 쌓이면 깊이 의지한다." }
  },
  scenes: {
    arrival: {
      chapter: "PROLOGUE", location: "대학 정문", date: "4월 · 월요일 09:10",
      background: "", character: null, speaker: "나레이션",
      text: "새 학기가 시작됐다. 낯선 강의실, 처음 보는 얼굴들, 그리고 앞으로 몇 년을 함께 보낼 사람들.\n\n입학식이 끝난 뒤, 나는 안내 지도를 들고 캠퍼스 한가운데 서 있었다. 이곳에서 어떤 관계를 맺게 될지는 아직 알 수 없었다.",
      next: "haru_meet"
    },
    haru_meet: {
      chapter: "CHAPTER 01", location: "중앙 잔디밭", date: "4월 · 월요일 09:24",
      character: { name: "요코카와 하루", image: "assets/characters/Default.png", position: "right", fallback: "🌸" },
      speaker: "요코카와 하루",
      text: "저기, 혹시 신입생이야? 나도 강의실 찾는 중인데… 같이 찾아볼래?\n\n그녀는 먼저 말을 걸고는 조금 쑥스러운 듯 웃었다. 명찰에는 ‘요코카와 하루’라고 적혀 있었다.",
      next: "haru_choice"
    },
    haru_choice: {
      chapter: "CHAPTER 01", location: "중앙 잔디밭", date: "4월 · 월요일 09:25",
      character: { name: "요코카와 하루", image: "assets/characters/Smile.png", position: "right", fallback: "🌸" },
      speaker: "나", text: "하루에게 어떻게 대답할까?",
      choices: [
        { label: "“좋아. 같이 찾으면 금방 찾겠네.”", hint: "자연스럽게 친해진다", effects: { haru: { affection: 2, trust: 1 } }, next: "mio_meet" },
        { label: "“고마워. 혹시 학과도 같아?”", hint: "서로에 대해 차근차근 알아본다", effects: { haru: { affection: 1, trust: 2 } }, next: "mio_meet" },
        { label: "“괜찮아, 지도 보고 혼자 갈 수 있어.”", hint: "아직은 거리를 둔다", effects: { haru: { affection: -1, trust: 0 } }, next: "mio_meet" }
      ]
    },
    mio_meet: {
      chapter: "CHAPTER 01", location: "학생회 안내 부스", date: "4월 · 월요일 10:05",
      character: { name: "미나세 미오", image: "assets/characters/Shy.png", position: "right", fallback: "🎀" },
      speaker: "미나세 미오",
      text: "신입생 맞지? 나는 학생회 2학년 미나세 미오야. 궁금한 거 있으면 언제든 물어봐. 연락처도 알려줄까?\n\n그녀는 익숙하게 웃으며 휴대전화를 내밀었다. 친절한 태도였지만, 상대의 반응을 살피는 눈빛은 의외로 예리했다.",
      next: "mio_choice"
    },
    mio_choice: {
      chapter: "CHAPTER 01", location: "학생회 안내 부스", date: "4월 · 월요일 10:07",
      character: { name: "미나세 미오", image: "assets/characters/Smile.png", position: "right", fallback: "🎀" },
      speaker: "나", text: "미오의 제안을 어떻게 받아들일까?",
      choices: [
        { label: "연락처를 교환하고 점심도 함께 먹자고 한다", hint: "빠르게 가까워지지만 기대도 커진다", effects: { mio: { affection: 2, trust: 1, obsession: 1 } }, next: "rin_meet" },
        { label: "연락처만 교환하고 고맙다고 인사한다", hint: "부담 없이 관계를 시작한다", effects: { mio: { affection: 1, trust: 1 } }, next: "rin_meet" },
        { label: "“필요하면 학생회에 찾아갈게.”", hint: "친절을 받아들이되 선을 지킨다", effects: { mio: { affection: -1, trust: 1, obsession: 1 } }, next: "rin_meet" }
      ]
    },
    rin_meet: {
      chapter: "CHAPTER 01", location: "중앙 도서관", date: "4월 · 화요일 16:40",
      character: { name: "쿠로카와 린", image: "assets/characters/Expressionless.png", position: "right", fallback: "📚" },
      speaker: "쿠로카와 린",
      text: "……그 책, 찾는 거야? 반납대 옆에 있어.\n\n도서관에서 같은 책을 찾던 학생이 짧게 알려주었다. 무뚝뚝해 보였지만, 네가 고맙다고 하자 시선을 피하면서도 자리를 떠나지 않았다. 그녀의 이름은 쿠로카와 린이었다.",
      next: "rin_choice"
    },
    rin_choice: {
      chapter: "CHAPTER 01", location: "중앙 도서관", date: "4월 · 화요일 16:42",
      character: { name: "쿠로카와 린", image: "assets/characters/Default.png", position: "right", fallback: "📚" },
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
      character: { name: "요코카와 하루", image: "assets/characters/Smile.png", position: "right", fallback: "🌸" },
      speaker: "요코카와 하루",
      text: "처음 만났을 때부터 너랑 있으면 이상하게 마음이 편했어. 이제는 그 마음을 친구라는 말로만 숨기고 싶지 않아.\n\n너희는 서로의 마음을 확인했다. 서두르지 않고 솔직하게 이야기하는 두 사람의 관계는 연인이 된 뒤에도 천천히 깊어질 것이다.",
      ending: "하루 — 서로를 믿는 연인"
    },
    ending_mio: {
      chapter: "ENDING", location: "축제 뒤편", date: "7월 · 금요일 20:18",
      character: { name: "미나세 미오", image: "assets/characters/Shy.png", position: "right", fallback: "🎀" },
      speaker: "미나세 미오",
      text: "오늘은 다른 사람 말고 나랑 같이 있어 줘. ……미안, 내가 너무 욕심을 부렸지? 네 마음을 제대로 듣고 싶어.\n\n미오가 불안한 마음을 인정하고 네 이야기를 들을 준비가 되어 있다면, 두 사람은 서로의 경계를 존중하는 관계를 시작할 수 있다.",
      ending: "미오 — 불안을 넘어선 약속"
    },
    ending_rin: {
      chapter: "ENDING", location: "조용한 도서관 앞", date: "7월 · 금요일 20:05",
      character: { name: "쿠로카와 린", image: "assets/characters/Default.png", position: "right", fallback: "📚" },
      speaker: "쿠로카와 린",
      text: "네가 올 것 같아서 조금 더 기다렸어. 나도 이제는 혼자 괜찮은 척하지 않아도 될 것 같아.\n\n린은 자신의 마음을 천천히 털어놓았다. 두 사람은 서로에게 의지하면서도 각자의 시간을 존중하는 사이가 되었다.",
      ending: "린 — 조용히 깊어지는 사랑"
    },
    ending_obsession: {
      chapter: "ENDING · DARK", location: "축제 뒤편의 골목", date: "7월 · 금요일 21:02",
      character: { name: "미나세 미오", image: "assets/characters/Upset.png", position: "right", fallback: "🎀" },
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