// Начальное содержимое сайта. После подключения Firebase всё правится в личном кабинете.
window.SEED = {
  version: 6,
  profile: {
    name: "Abdurasul",
    heroTitle: {ru: "Делаю сайты, 3D и видео", en: "I make websites, 3D and video", ko: "웹사이트, 3D, 영상을 만듭니다"},
    heroLead: {ru: "Я Абдурасул, студент факультета искусственного интеллекта в Корее. Моделирую в Blender, монтирую видео в DaVinci Resolve и делаю сайты.", en: "I'm Abdurasul, an AI student in Korea. I model in Blender, edit video in DaVinci Resolve and build websites.", ko: "한국에서 인공지능을 전공하는 대학생 압두라술입니다. Blender로 3D 모델링을 하고, DaVinci Resolve로 영상을 편집하며, 웹사이트를 만듭니다."},
    about: {ru: "Привет! Меня зовут Абдурасул (압두라술), мне 20 лет. Я из Узбекистана, а сейчас учусь в Корее: третий курс факультета искусственного интеллекта в университете Joongbu (중부대학교).\n\nВ свободное время делаю сайты, 3D-модели в Blender и монтирую видео в DaVinci Resolve. Мой первый опубликованный проект — сайт с калькуляторами зарплаты для США. Сейчас пробую сделать небольшую игру на Unity.\n\nМогу сделать сайт и вам: портфолио, визитку или сайт на любую тему по вашему желанию.", en: "Hi! My name is Abdurasul (압두라술), I'm 20. I'm from Uzbekistan and now study in Korea: third year at the Faculty of Artificial Intelligence, Joongbu University (중부대학교).\n\nIn my free time I build websites, make 3D models in Blender and edit video in DaVinci Resolve. My first published project is a US salary calculator website. Now I'm trying to make a small game in Unity.\n\nI can build a site for you too: a portfolio, a business card site or a site on any topic you like.", ko: "안녕하세요! 저는 압두라술(Abdurasul)이고, 20살입니다. 우즈베키스탄 출신이며 지금은 한국 중부대학교 인공지능학과 3학년에 재학 중입니다.\n\n여가 시간에는 웹사이트를 만들고, Blender로 3D 모델을 만들고, DaVinci Resolve로 영상을 편집합니다. 처음으로 공개한 프로젝트는 미국 급여 계산기 웹사이트입니다. 지금은 Unity로 작은 게임을 만들어 보고 있습니다.\n\n포트폴리오, 명함 사이트, 원하시는 어떤 주제의 사이트든 만들어 드릴 수 있습니다."},
    facts: {ru: "Возраст | 20 лет\nОткуда | Узбекистан\nУчёба | Университет Joongbu (중부대학교), Корея\nФакультет | Искусственный интеллект (인공지능), 3 курс", en: "Age | 20\nFrom | Uzbekistan\nStudy | Joongbu University (중부대학교), Korea\nMajor | Artificial Intelligence (인공지능), 3rd year", ko: "나이 | 20세\n출신 | 우즈베키스탄\n학교 | 중부대학교\n전공 | 인공지능학과 3학년"},
    languages: {ru: "Русский | родной\nУзбекский | родной\nКорейский | разговорный\nАнглийский | базовый", en: "Russian | native\nUzbek | native\nKorean | conversational\nEnglish | basic", ko: "러시아어 | 모국어\n우즈베크어 | 모국어\n한국어 | 일상 회화\n영어 | 기초"},
    skills: {ru: "Blender — 3D-модели и сцены\nDaVinci Resolve — базовый монтаж\nСайты — HTML, CSS, GitHub Pages, SEO\nРабота с ИИ-инструментами", en: "Blender — 3D models and scenes\nDaVinci Resolve — basic editing\nWebsites — HTML, CSS, GitHub Pages, SEO\nWorking with AI tools", ko: "Blender — 3D 모델과 장면\nDaVinci Resolve — 기본 영상 편집\n웹사이트 — HTML, CSS, GitHub Pages, SEO\nAI 도구 활용"},
    offer: {ru: "Портфолио, визитка или сайт на любую тему по вашему желанию — с формой заявок и личным кабинетом, как здесь.", en: "A portfolio, a business card site or a site on any topic you like, with a request form and a personal dashboard, like this one.", ko: "포트폴리오, 명함 사이트, 원하시는 어떤 주제의 사이트든. 이 사이트처럼 요청 양식과 관리자 페이지도 포함됩니다."},
    photosUz: [
      {src: "img/uz-registan.jpg", caption: {ru: "Самарканд, площадь Регистан", en: "Samarkand, Registan Square", ko: "사마르칸트, 레기스탄 광장"}, credit: "Bernard Gagnon · CC0 · Wikimedia Commons"},
      {src: "img/uz-bukhara.jpg", caption: {ru: "Бухара, минарет Калян", en: "Bukhara, Kalyan Minaret", ko: "부하라, 칼랸 미나레트"}, credit: "Bgag · CC0 · Wikimedia Commons"},
      {src: "img/uz-khiva.jpg", caption: {ru: "Хива, ворота Ичан-Калы", en: "Khiva, Itchan Kala gate", ko: "히바, 이찬 칼라 성문"}, credit: "Bgag · CC0 · Wikimedia Commons"},
      {src: "img/uz-chimgan.jpg", caption: {ru: "Горы Чимган", en: "Chimgan Mountains", ko: "침간 산"}, credit: "Jabez · Public domain · Wikimedia Commons"}
    ],
    photosUni: [],
    contacts: "Telegram | @UZ_FBR\nKakaoTalk | https://open.kakao.com/o/ssvfiL1i\nПочта | abifaruh223@gmail.com\nGitHub | https://github.com/Abi-1-1"
  },
  projects: [
    {
      id: "work-pay-calculator", order: 1, published: true, status: "done", image: "img/wpc-1.jpg", gallery: ["img/wpc-2.jpg", "img/wpc-3.jpg"],
      title: {ru: "Work Pay Calculator", en: "Work Pay Calculator", ko: "Work Pay Calculator"},
      kind: {ru: "Веб-сайт", en: "Website", ko: "웹사이트"},
      short: {ru: "Бесплатный сайт с калькуляторами зарплаты для США.", en: "A free US salary calculator website.", ko: "미국 급여를 계산하는 무료 웹사이트."},
      body: {ru: "8 калькуляторов: почасовая и годовая зарплата, сверхурочные, зарплата «на руки», бюджет.\n\nНалоги 2026 года по всем штатам со ссылками на источники (IRS, SSA). Адаптивная вёрстка, SEO, подключены поиск Google и реклама. Редизайн в стиле Liquid Glass.", en: "8 calculators: hourly and yearly pay, overtime, take-home pay, budget.\n\n2026 taxes for every state with sources (IRS, SSA). Responsive layout, SEO, Google Search and ads set up. Liquid Glass redesign.", ko: "시급·연봉, 초과 근무, 실수령액, 예산 등 8가지 계산기.\n\n미국 모든 주의 2026년 세금을 출처(IRS, SSA)와 함께 반영. 반응형 레이아웃, SEO, Google 검색과 광고 연동. Liquid Glass 스타일로 리디자인."},
      stack: "HTML, CSS, JavaScript, GitHub Pages",
      links: "Открыть сайт | https://abi-1-1.github.io"
    },
    {
      id: "soydet", order: 2, published: true, status: "dev", image: "",
      title: {ru: "Игра «Сойдёт!»", en: "Soydet! (a game)", ko: "게임 «Soydet!»"},
      kind: {ru: "Игра на Unity", en: "Unity game", ko: "Unity 게임"},
      short: {ru: "Пробую сделать небольшую физическую игру про стройку моста.", en: "Trying to make a small physics game about building a bridge.", ko: "다리를 짓는 작은 물리 게임을 만들어 보고 있습니다."},
      body: {ru: "Ранний прототип. Подробности появятся позже.", en: "Early prototype. More details later.", ko: "초기 프로토타입입니다. 자세한 내용은 나중에 공개합니다."},
      stack: "Unity, C#, Blender",
      links: ""
    }
  ]
};
