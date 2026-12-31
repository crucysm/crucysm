// css must have [data-i18n] {white-space: pre-line;} for \n to work properly
const translations = {
  vi: {
    site: "thiết kế tạp lục",
    nav1: "PHƯƠNG\nPHÁP",
    nav2: "ĐỊNH\nNGHĨA",
    nav3: "MỞ\nRỘNG",
    prev: "↼ chủ đề trước",
    next: "chủ đề sau ⇁",
    tocbutton: "M\nỤ\nC\n\nL\nỤ\nC",
    toctitle: "Mục lục",
    chapter: "Đoạn",
    category: "tái định nghĩa: lý thuyết màu sắc",
    article: "nguyên lý thị giác",
    de: "bản thảo · ngày 28-12-2026  · tiết đông chí",
    herocontent:
      "Đây là một chuỗi các từ Latinh, khi chúng được định vị, không tạo thành các câu với một ý nghĩa hoàn chỉnh,\nnhưng hãy tạo sức sống cho một văn bản thử nghiệm hữu ích để lấp đầy các khoảng trống\nmà sau đó sẽ bị chiếm dụng từ các văn bản đặc biệt do các chuyên gia truyền thông soạn.\nĐây chắc chắn là câu nổi tiếng nhất văn bản trình giữ chỗ ngay cả khi có các phiên bản khác nhau\ncó thể phân biệt được với thứ tự lặp lại các từ Latinh.",
    count: "bài viết chia làm 5 đoạn · khoảng 500 từ",
    p1: "Đề",
    p2: "Khởi",
    p3: "Thừa",
    p4: "Chuyển",
    p5: "Lai",
    p6: "Hợp",
    p7: "Vấn",
    img1: "IMG. Lemme check",
    backtotop: "↑ về đầu trang",
    footer0: "@ thiết kế 2026. ",
    footer1: "",
    footer2: "khởi biên.",
    producertag: "lạc hy",
  },
  en: {
    site: "design miscellany",
    nav1: "METHOD\nOLOGY",
    nav2: "REINTER\nPRETATION",
    nav3: "PERI\nPHERY",
    prev: "↼ prev. article",
    next: "next article ⇁",
    tocbutton: "M\nO\nR\nE",
    toctitle: "TABLE · of ",
    chapter: "Section",
    category: "reinterpretation: color theory",
    article: "visual fundamentals",
    de: "first draft · dec-29-2026 · winter",
    herocontent:
      "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text. All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet.",
    count: "collapse as 5 main ideas · 500 words estimated",
    p1: "abstract",
    p2: "problematic",
    p3: "thinking route",
    p4: "elaboration",
    p5: "expansion",
    p6: "conclusion",
    p7: "questionnaire",
    img1: "IMG. Lemme check",
    backtotop: "↑ back to top",
    footer0: "©2026 prototype. ",
    footer1: "written and designed by",
    footer2: ".",
    producertag: "luo hi",
  },
  zh: {
    site: "草筆杂录",
    nav1: "示例",
    nav2: "原型",
    nav3: "延伸",
    prev: "↼ 前一篇",
    next: "后一篇 ⇁",
    tocbutton: "目\n录",
    toctitle: "目录",
    chapter: "章",
    category: "重新诠释：色彩理论",
    article: "« 文章标题 »",
    de: "宋代 · 明辑 · 题[宋]陈希夷撰 、[宋]白玉蟾增辑；明刊孤本 ，心一堂术数古籍整理编校小组点校",
    herocontent:
      "紫微斗数最早文献之孤本 ，明万历九年金陵书坊王氏洛川刊本 。卷之一备列安星诸诀\n安身命 、安紫府 、布南北二斗 、安四化及诸杂曜）卷之二论诸星庙陷生克制化与看命捷法 、\n身命十二宫吉凶便览、流年太岁吉凶；卷之三收斗数指南、骨髓赋注解、女命骨髓赋注解与定富贫贱各局；\n卷之四分述十四正曜及各杂曜星论、入命入限吉凶；卷之五增补诸篇赋文断诀。较《紫微斗数全书》更为古远，\n倪海厦《天纪》体系可互为参证。",
    count: "共 23 节 · 逐段可检索",
    p1: "弁言",
    p2: "明",
    p3: "紫微斗数",
    p4: "而本书实涉关",
    p5: "親枝",
    p6: "兩菜",
    p7: "久衣羽羊",
    img1: "IMG. Lemme check",
    backtotop: "↑ 回到卷首",
    footer0: "©2026 prototype",
    footer1: "。这些文章由",
    footer2: "编写及编辑，并将定期更新。",
    producertag: "落熹",
  },
  ko: {
    site: "디자인 잡록",
    nav1: "방법론",
    nav2: "재해석",
    nav3: "주변부",
    prev: "↼ 이전 글",
    next: "다음 글 ⇁",
    tocbutton: "차\n례",
    toctitle: "차례",
    chapter: "절",
    category: "재해석: 색채 이론",
    article: "색채와 시각적 무게감의 관계",
    de: "초고 · 28 일 12 월 26 년 · 동지절",
    herocontent:
      "구월 날다 높다 일곱 둘, 설탕 방 칠월 아마 경찰 갈색 우산 의사 자전거 국 컴퓨터 적다 엄마.\n오다 풀 학교 강하다 가르치다 김치 빛 바다 사용하다 싸다 일곱 그들 토요일;\n박물관 법 마을, 영화 아름답다? 없다 둘 자유 크다 정원 떨어지다 아침 게임 만들다 작가 어디, 자동차 약속하다 사무실 빠르다 오후 젓가락 좋다.마을 일어나다 팔월 나라 내일 재미있다;\n과일 낮다 잡다 춤. 침대 거리 열 이월 십이월 건강하다 아름다움 회사 읽다 다섯 날씨 삼월; 사다 땅 같이 하얀색 계획하다.",
    p1: "제",
    p2: "기",
    p3: "승",
    p4: "전",
    p5: "래",
    p6: "합",
    p7: "문",
    img1: "IMG. Lemme check",
    backtotop: "↑ 맨 위로",
    footer0: "©2026 프로토타입.",
    footer1: "저자:",
    footer2: "지속적으로 업데이트됩니다.",
    producertag: "낙희.",
  },
};

//function remove line-break at navigation at larger screen size
// function removeLinebreak() {
//   const nav = document.querySelectorAll('[data-i18n-key="nav1"]')
  
// }

// switch and save lang choice to local
function switchLanguage(lang) {
  const elements = document.querySelectorAll("[data-i18n]");
  elements.forEach((element) => {
    const key = element.getAttribute("data-i18n");
    // If the translation exists, update the text content
    if (translations[lang] && translations[lang][key]) {
      element.textContent = translations[lang][key];
    }
  });
  document.documentElement.lang = lang;
  localStorage.setItem("preferredLang", lang);

  document.querySelectorAll(".language-selector button").forEach((button) => {
    if (button.getAttribute("data-lang") === lang) {
      button.classList.add("active");
    } else {
      button.classList.remove("active");
    }
  });
    showOnlyLang(lang);
}

// eventlistener for language-selector buttons
document.querySelectorAll(".language-selector button").forEach((button) => {
  button.addEventListener("click", (event) => {
    const selectedLang = event.target.getAttribute("data-lang");
    switchLanguage(selectedLang);
  });
});

// check saved lang choice
document.addEventListener("DOMContentLoaded", () => {
  const savedLang = localStorage.getItem("preferredLang") || "zh";
  switchLanguage(savedLang);
});

// auto-detect browser's language
function getInitialLanguage() {
  // check if there is saved choice
  const savedLang = localStorage.getItem("preferredLang");
  if (savedLang && translations[savedLang]) {
    return savedLang;
  }

  // detect
  const browserLang = navigator.language
    ? navigator.language.slice(0, 2)
    : "zh";
  if (translations[browserLang]) {
    return browserLang;
  }

  return "zh";
}

// show only paragraph and header in current selected lang
function showOnlyLang(selectedLang) {
    document.querySelectorAll("p[lang], h4[lang]").forEach(el => {
        el.style.display = el.getAttribute("lang") === selectedLang ? "" : "none";
    });
}
