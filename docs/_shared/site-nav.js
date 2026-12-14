/**
 * 文档站统一侧栏。各页只保留 <ul class="sidebar-nav" data-site-nav></ul>，
 * 由本脚本注入链接；5190 开发态走统一壳根路径，18888／Pages 走 dist/villa-app。
 */
(function () {
  function appBase() {
    if (location.port === "5190") return "/";
    // GitHub Pages／同级静态：docs 与应用根并列 → ../
    // 旧 18888：docs → ../dist/villa-app/
    if (/\/docs(\/|$)/.test(location.pathname) && location.pathname.indexOf("/dist/") < 0) return "../";
    return "../dist/villa-app/";
  }

  function appUrl(query) {
    var base = appBase();
    if (!query) return base;
    return base + (base.indexOf("?") >= 0 ? "&" : "?") + query;
  }

  var items = [
    { href: "index.html", icon: "🏠", label: "文档中心", match: ["index.html", "", "docs"] },
    { href: "villa-build-guide.html", icon: "📋", label: "建房前准备计划" },
    { href: "checklist.html", icon: "✅", label: "逐阶段待办清单" },
    { href: "construction-knowledge.html", icon: "📖", label: "建房基础知识手册" },
    { href: "construction-phases.html", icon: "🏗️", label: "施工阶段知识索引" },
    { href: "budget.html", icon: "💰", label: "建房预算总表" },
    { href: appUrl("scheme=villa-3bay&tab=model"), icon: "🏡", label: "别墅模型", external: true },
  ];

  function currentPage() {
    var parts = location.pathname.split("/").filter(Boolean);
    return parts[parts.length - 1] || "index.html";
  }

  function isActive(item, page) {
    if (item.external) return false;
    if (item.match) {
      return item.match.some(function (m) {
        return m === page || (m === "docs" && page === "docs");
      });
    }
    return item.href === page;
  }

  function render(nav) {
    var page = currentPage();
    nav.innerHTML = items
      .map(function (item) {
        var active = isActive(item, page) ? ' class="active"' : "";
        return (
          "<li><a href=\"" +
          item.href +
          "\"" +
          active +
          "><span class=\"nav-icon\">" +
          item.icon +
          "</span> " +
          item.label +
          "</a></li>"
        );
      })
      .join("");
  }

  function rewriteAppLinks() {
    document.querySelectorAll("[data-app-link]").forEach(function (el) {
      var q = el.getAttribute("data-app-link") || "";
      el.setAttribute("href", appUrl(q));
    });
  }

  function ensureFavicon() {
    if (document.querySelector('link[rel="icon"]')) return;
    var link = document.createElement("link");
    link.rel = "icon";
    link.type = "image/svg+xml";
    // 与本脚本同目录，兼容 /docs/ 与 docs/*.html
    link.href = new URL("favicon.svg", document.currentScript && document.currentScript.src
      ? document.currentScript.src
      : location.href.replace(/[^/]*$/, "_shared/")).href;
    document.head.appendChild(link);
  }

  function boot() {
    ensureFavicon();
    var nav = document.querySelector(".sidebar-nav[data-site-nav], .sidebar-nav");
    if (!nav) return;
    nav.setAttribute("data-site-nav", "");
    render(nav);
    rewriteAppLinks();
    document.querySelectorAll(".sidebar a").forEach(function (a) {
      a.addEventListener("click", function () {
        var s = document.querySelector(".sidebar");
        var o = document.querySelector(".sidebar-overlay");
        if (s) s.classList.remove("open");
        if (o) o.classList.remove("show");
      });
    });
  }

  // favicon 尽早挂上，不等侧栏；侧栏仍等 DOM
  ensureFavicon();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
