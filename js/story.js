/* 스토리 데이터: 이미지 경로와 대사를 이 파일에서 편집할 수 있습니다.
   캐릭터/배경 파일을 assets 폴더에 넣은 뒤 경로를 지정하세요. */
window.STORY = {
  title: "After Hours",
  start: "intro_1",
  scenes: {
    intro_1: {
      chapter: "PROLOGUE", location: "퇴근 후, 작은 카페", date: "금요일 · 20:14",
      background: "assets/backgrounds/cafe-evening.jpg",
      character: null, speaker: "나레이션",
      text: "비가 내리던 금요일 밤. 야근을 마치고 들른 작은 카페에서, 낯익은 얼굴과 마주쳤다.\n\n서른을 앞둔 우리에게 우연은 예전만큼 가볍지 않았다.",
      next: "intro_2"
    },
    intro_2: {
      chapter: "CHAPTER 01", location: "창가 자리", date: "금요일 · 20:16",
      background: "assets/backgrounds/cafe-evening.jpg",
      character: { name: "요코카와 하루", image: "assets/characters/Default.png", position: "right", fallback: "☕" },
      speaker: "요코카와 하루", text: "어? 여기서 다 보네. 아직 퇴근 안 했어? 얼굴이 꽤 피곤해 보이는데.",
      next: "choice_1"
    },
    choice_1: {
      chapter: "CHAPTER 01", location: "창가 자리", date: "금요일 · 20:16",
      background: "assets/backgrounds/cafe-evening.jpg",
      character: { name: "요코카와 하루", image: "assets/characters/Default.png", position: "right", fallback: "☕" },
      speaker: "나", text: "어떻게 대답할까?",
      choices: [
        { label: "“너도 아직 안 갔네. 같이 앉아도 돼?”", hint: "조금 더 가까워진다", affection: 2, next: "warm_1" },
        { label: "“잠깐 바람 쐬러 나왔어. 너는?”", hint: "천천히 서로의 근황을 묻는다", affection: 1, next: "calm_1" },
        { label: "“그냥 일이 많았어. 오랜만이다.”", hint: "조심스럽게 거리를 유지한다", affection: 0, next: "distant_1" }
      ]
    },
    warm_1: {
      chapter: "CHAPTER 01", location: "창가 자리", date: "금요일 · 20:20",
      background: "assets/backgrounds/cafe-evening.jpg",
      character: { name: "요코카와 하루", image: "assets/characters/Smile.png", position: "right", fallback: "☕" },
      speaker: "요코카와 하루", text: "물론이지. 사실 나도 혼자 있기 싫어서 조금 더 있다 가려던 참이었어.\n\n요코카와 하루은 맞은편 의자를 빼며 작게 웃었다. 가까이서 보니 예전보다 어른스러워졌지만, 웃는 표정은 그대로였다.",
      next: "common_1"
    },
    calm_1: {
      chapter: "CHAPTER 01", location: "창가 자리", date: "금요일 · 20:20",
      background: "assets/backgrounds/cafe-evening.jpg",
      character: { name: "요코카와 하루", image: "assets/characters/Default.png", position: "right", fallback: "☕" },
      speaker: "요코카와 하루", text: "나도 프로젝트 마감 때문에 늦었어. 요즘은 하루가 어떻게 가는지 모르겠다.\n\n요코카와 하루은 컵을 두 손으로 감싸 쥐었다. 잠깐의 침묵이 어색하면서도 싫지는 않았다.",
      next: "common_1"
    },
    distant_1: {
      chapter: "CHAPTER 01", location: "카페 입구", date: "금요일 · 20:18",
      background: "assets/backgrounds/cafe-evening.jpg",
      character: { name: "요코카와 하루", image: "assets/characters/Default.png", position: "right", fallback: "☕" },
      speaker: "요코카와 하루", text: "그러게. 진짜 오랜만이다. 바쁘게 사는 건 여전하네.\n\n요코카와 하루은 가볍게 웃었지만, 대화가 더 이어지길 기다리는 듯 자리를 뜨지 않았다.",
      next: "common_1"
    },
    common_1: {
      chapter: "CHAPTER 01", location: "창가 자리", date: "금요일 · 20:24",
      background: "assets/backgrounds/cafe-evening.jpg",
      character: { name: "요코카와 하루", image: "assets/characters/Smile.png", position: "right", fallback: "☕" },
      speaker: "요코카와 하루", text: "혹시 시간 괜찮으면 조금 더 얘기할래? 예전에 네가 추천해 준 영화, 나 결국 봤거든.\n\n창밖의 빗줄기가 조금씩 잦아들었다. 오늘 밤이 여기서 끝나지 않아도 좋겠다는 생각이 들었다.",
      next: "choice_2"
    },
    choice_2: {
      chapter: "CHAPTER 01", location: "창가 자리", date: "금요일 · 20:25",
      background: "assets/backgrounds/cafe-evening.jpg",
      character: { name: "요코카와 하루", image: "assets/characters/Smile.png", position: "right", fallback: "☕" },
      speaker: "나", text: "요코카와 하루과 조금 더 시간을 보내기로 했다. 어떤 이야기를 꺼낼까?",
      choices: [
        { label: "요즘 연애나 인간관계에 대해 묻는다", hint: "관계의 가능성을 솔직하게 살핀다", affection: 2, next: "ending_warm" },
        { label: "함께 봤던 영화 이야기를 이어간다", hint: "공통의 추억부터 천천히 쌓는다", affection: 1, next: "ending_calm" },
        { label: "시간이 늦었다며 다음을 기약한다", hint: "다음 만남의 여지를 남긴다", affection: 0, next: "ending_open" }
      ]
    },
    ending_warm: {
      chapter: "END OF DEMO", location: "카페 창가", date: "금요일 · 21:03",
      background: "assets/backgrounds/cafe-evening.jpg",
      character: { name: "요코카와 하루", image: "assets/characters/Smile.png", position: "right", fallback: "☕" },
      speaker: "요코카와 하루", text: "사실 나도 그게 궁금했어. 우리 다음엔 카페 말고 저녁 먹으면서 얘기할까?\n\n요코카와 하루의 시선이 잠깐 머물렀다. 오랜만의 재회는 어쩌면 새로운 시작일지도 모른다.",
      ending: "서로에게 한 걸음 가까이",
      next: null
    },
    ending_calm: {
      chapter: "END OF DEMO", location: "카페 창가", date: "금요일 · 21:03",
      background: "assets/backgrounds/cafe-evening.jpg",
      character: { name: "요코카와 하루", image: "assets/characters/Default.png", position: "right", fallback: "☕" },
      speaker: "요코카와 하루", text: "다음에 그 영화 감독의 다른 작품도 같이 보자. 너랑 얘기하면 시간 가는 줄 모르겠어.\n\n두 사람은 연락처를 다시 확인하고, 다음 만남을 약속했다. 천천히 시작하는 것도 나쁘지 않다.",
      ending: "천천히 쌓아가는 사이",
      next: null
    },
    ending_open: {
      chapter: "END OF DEMO", location: "카페 입구", date: "금요일 · 20:48",
      background: "assets/backgrounds/cafe-evening.jpg",
      character: { name: "요코카와 하루", image: "assets/characters/Default.png", position: "right", fallback: "☕" },
      speaker: "요코카와 하루", text: "그래, 다음엔 내가 먼저 연락할게. 오늘 만나서 반가웠어. 조심히 들어가.\n\n짧은 인사 뒤에도 메시지 창에는 한동안 커서가 깜빡였다. 이야기는 아직 끝나지 않았다.",
      ending: "다음 만남을 기다리며",
      next: null
    }
  }
};