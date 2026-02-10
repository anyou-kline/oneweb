// 公共脚本：导航、年份、简单表单行为

document.addEventListener("DOMContentLoaded", () => {
  // 自动设置页脚年份
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }

  // 移动端导航展开/收起
  const navToggle = document.querySelector(".nav-toggle");
  const navList = document.querySelector(".nav-list");

  if (navToggle && navList) {
    navToggle.addEventListener("click", () => {
      navList.classList.toggle("nav-open");
    });

    // 点击菜单后自动收起（移动端体验更好）
    navList.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navList.classList.remove("nav-open");
      });
    });
  }

  // 联系我们表单：阻止真实提交，给出提示
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("当前为演示表单，不会真实提交数据。\n如需对接后端，可在 main.js 中添加接口调用。");
    });
  }
});

