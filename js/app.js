// css must have [data-i18n] {white-space: pre-line;} for \n to work properly
const translations = {
  vi: {
    nav1: "PHƯƠNG\nPHÁP",
    nav2: "ĐỊNH\nNGHĨA",
    nav3: "MỞ\nRỘNG",
    prev: "↼ chủ đề trước",
    next: "chủ đề sau ⇁",
    tocbutton: "M\nỤ\nC\n\nL\nỤ\nC",
    toctitle: "Mục lục",
    chapter: "Đoạn",
    backtotop: "↑ về đầu trang",
    footer0: "@ thiết kế 2026. ",
    footer1: "",
    footer2: "khởi biên.",
    producertag: "lạc hy",
  },
  en: {
    nav1: "METHOD\nOLOGY",
    nav2: "REINTER\nPRETATION",
    nav3: "PERI\nPHERY",
    prev: "↼ prev. article",
    next: "next article ⇁",
    tocbutton: "M\nO\nR\nE",
    toctitle: "TABLE · of ",
    chapter: "Section",
    backtotop: "↑ back to top",
    footer0: "©2026 prototype. ",
    footer1: "written and designed by",
    footer2: ".",
    producertag: "luo hi",
  },
  zh: {
    nav1: "示例",
    nav2: "原型",
    nav3: "延伸",
    prev: "↼ 前一篇",
    next: "后一篇 ⇁",
    tocbutton: "目\n录",
    toctitle: "目录",
    chapter: "章",
    backtotop: "↑ 回到卷首",
    footer0: "©2026 prototype",
    footer1: "。这些文章由",
    footer2: "编写及编辑，并将定期更新。",
    producertag: "落熹",
  },
  ko: {
    nav1: "방법론",
    nav2: "재해석",
    nav3: "주변부",
    prev: "↼ 이전 글",
    next: "다음 글 ⇁",
    tocbutton: "차\n례",
    toctitle: "차례",
    chapter: "절",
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
