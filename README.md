# After Hours — 비주얼 노벨 프로토타입

무료 정적 웹 기술(HTML/CSS/JavaScript)로 만드는 현대 일상 로맨스 비주얼 노벨입니다. 빌드 도구나 유료 서버 없이 GitHub Pages에 배포할 수 있습니다.

## 현재 포함된 기능

- 대화와 장면 전환
- 선택지 및 선택에 따른 호감도 변화
- 여러 데모 엔딩
- 자동 저장, 빠른 저장, 저장 슬롯 3개
- 글자 출력 효과, 속도 설정, 자동 진행, 화면 가리기
- 키보드 단축키 (Space·Enter, 1~3, A, L, H, Esc)
- 대화 기록과 글자 크기 설정
- PC와 모바일 화면 대응
- 직접 만든 캐릭터·배경 이미지 경로 지정

## 이미지 넣기

이미지를 다음 폴더에 저장합니다.

- 배경: `assets/backgrounds/`
- 캐릭터: `assets/characters/캐릭터ID/`

예시 파일 이름:
- `assets/backgrounds/cafe-evening.jpg`
- `assets/characters/seoyun/neutral.png`
- `assets/characters/seoyun/smile.png`

그다음 `js/story.js`에서 `background` 또는 캐릭터의 `image` 경로를 실제 파일명과 일치시키세요. PNG, JPG, WebP 등 브라우저가 지원하는 이미지 형식을 권장합니다. 저장소 파일명은 대소문자까지 정확히 일치해야 합니다.

캐릭터 이미지는 투명 배경 PNG, 세로 전신 또는 허리 위 구도가 편리합니다. 배경 이미지는 가로형 16:9를 권장합니다. 이는 권장 규격이며 필수는 아닙니다.

## 스토리 편집

스토리는 `js/story.js`의 `window.STORY.scenes` 안에 장면 단위로 작성합니다.

- `next`: 다음 장면 ID
- `choices`: 선택지 배열
- `affection`: 선택했을 때 더해지는 호감도
- `ending`: 엔딩 장면 표시
- `background`: 배경 이미지 상대 경로
- `character.image`: 캐릭터 스프라이트 상대 경로 (비워 두면 이름이 적힌 실루엣 표시)
- `text`: 빈 줄(`\n\n`)마다 대사창이 한 쪽씩 넘어갑니다

엔딩 기준값은 `js/game.js`의 `ENDING_RULES`에서 조정합니다.

선택지의 `next` 값은 반드시 실제 장면 ID와 일치해야 합니다.

## GitHub Pages 배포

1. GitHub 저장소의 **Settings → Pages**로 이동합니다.
2. Build and deployment에서 **Deploy from a branch**를 선택합니다.
3. Branch를 `main`, 폴더를 `/(root)`로 설정하고 저장합니다.
4. 배포가 완료되면 Pages 화면에 표시되는 주소로 접속합니다.

## 저장 데이터 안내

세이브는 브라우저의 `localStorage`에 저장됩니다. 같은 브라우저/기기에서만 유지되며 브라우저 데이터를 지우면 사라질 수 있습니다. 서버 계정이나 클라우드 세이브는 아직 구현되지 않았습니다.

## 성인 로맨스 콘텐츠

등장인물은 모두 성인으로 설정합니다. 현재는 관계와 감정 중심의 로맨스 데모이며, 노골적인 성행위 묘사 대신 성숙한 분위기와 성인 간의 합의된 관계를 다루도록 구성했습니다.
