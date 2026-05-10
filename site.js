const i18n = {
  zh: {
    navAbout: "关于", navWorks: "作品", navContact: "联系",
    eyebrow: "个人品牌网站",
    title: "你好，我是泽良。",
    subtitle: "一名专注于电气自动化与数据分析的工程学生，喜欢把复杂问题做成简洁好用的方案。",
    ctaWork: "查看作品", ctaContact: "联系我",
    aboutTitle: "关于我",
    aboutText: "我具备电力系统、控制算法和工程软件应用能力，擅长用 Python / MATLAB 将流程自动化，让项目更高效、更可复现。",
    work1Title: "负荷预测系统", work1Text: "结合时序模型与机器学习，实现多周期预测与可视化评估。",
    work2Title: "自动化报表平台", work2Text: "打通数据清洗、汇总、图表导出，支持一键生成日报/周报。",
    work3Title: "Fuzzy PID 控制实验", work3Text: "在多种输入与扰动场景下测试控制策略，并自动生成实验报告。",
    contactTitle: "保持联系", contactText: "如果你有实习、合作或项目机会，欢迎联系我。"
  },
  en: {
    navAbout: "About", navWorks: "Works", navContact: "Contact",
    eyebrow: "Personal Website",
    title: "Hi, I'm Zeliang.",
    subtitle: "An engineering student focused on electrical automation and data analytics, turning complex problems into simple and practical solutions.",
    ctaWork: "View Works", ctaContact: "Contact Me",
    aboutTitle: "About Me",
    aboutText: "I work with power systems, control methods, and engineering tools. I enjoy automating workflows with Python and MATLAB to improve efficiency and reproducibility.",
    work1Title: "Load Forecasting", work1Text: "Combines time-series modeling and ML for multi-horizon forecasting and visualization.",
    work2Title: "Auto Reporting", work2Text: "Automates data cleaning, aggregation, and chart exports for daily/weekly reports.",
    work3Title: "Fuzzy PID Lab", work3Text: "Tests control behavior under various inputs/disturbances and auto-generates reports.",
    contactTitle: "Let's Connect", contactText: "Feel free to reach out for internships, collaboration, or project opportunities."
  }
};

let lang = "zh";
const btn = document.getElementById("langToggle");
const applyLang = () => {
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = i18n[lang][el.dataset.i18n];
  });
  btn.textContent = lang === "zh" ? "EN" : "中";
};
btn.addEventListener("click", () => {
  lang = lang === "zh" ? "en" : "zh";
  applyLang();
});
applyLang();
