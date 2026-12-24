(function () {
  "use strict";

  var translations = {
    en: {
      pageTitles: {
        home: "Uneven AI Benchmark",
        tests: "Tests · Uneven AI Benchmark",
        test: "Test record · Uneven AI Benchmark"
      },
      pageDescriptions: {
        home: "An open record of how AI models perform on real tasks — and how that changes across model versions.",
        tests:
          "Individual test records from Uneven AI Benchmark — what the AI was asked to do, how it went, and what it took.",
        test: "A single test record from Uneven AI Benchmark."
      },
      skip: "Skip to content",
      switchLabel: "Switch to Chinese",
      toggleText: "中文",
      themeToDark: "Switch to dark mode",
      themeToLight: "Switch to light mode",
      navTests: "Tests",
      eyebrow: "An open record of AI performance",
      artTitle: "same AI · different tasks",
      heroTitle:
        'AI is impressive. <span class="highlight">Just not evenly.</span>',
      heroLede:
        "AI models are uneven — great at some tasks, surprisingly shaky at others. Uneven AI Benchmark records how they actually perform, task by task, and how that changes as new model versions come out.",
      ctaTests: "Browse tests",
      ctaHow: "How it's tested",
      heroNote: "Tests are in progress — data is coming soon.",
      recordTitle: "What we record",
      recordSub: "Just the things that matter, kept simple.",
      card1Title: "Task results",
      card1Text:
        "Whether a real goal was actually reached — checked by a human, not just claimed by the AI.",
      card2Title: "Token usage",
      card2Text: "How many tokens each attempt took, from start to goal.",
      card3Title: "Version trends",
      card3Text: "How the same model changes from one version to the next.",
      howTitle: "How a test works",
      howSub: "One clear goal, repeated attempts, and a human keeping score.",
      step1:
        "Pick an AI agent and model, then record the whole session as evidence.",
      step2: "Give it a clear goal and let it work until it says it's done.",
      step3:
        "Record the token usage, and have a human check how much of the goal was really met.",
      step4:
        "Not fully there yet? Tell the AI what's missing and let it keep going.",
      step5: "Repeat the check until the goal is met or the test ends.",
      noteTitle: "A friendly heads-up",
      noteText:
        "This is an early, not-so-formal project. Some judgments rely on human opinion — reliable, but not absolute. Please read the results with a little reason. The website is built by AI; all records and checks are done by humans.",
      footerText: "Built by AI, tested by humans.",
      testsEyebrow: "Test records",
      testsTitle: 'Every test, <span class="highlight">neatly filed.</span>',
      testsLede:
        "This is where individual test runs live: what the AI was asked to do, how it went, and how much it took.",
      emptyTitle: "Nothing on the shelf yet",
      emptyText:
        "Once the first tests are done, their records will show up here.",
      emptyBack: "Back to homepage",
      loading: "Fetching the records…",
      loadErrorTitle: "Couldn't load the records",
      loadErrorText: "Something went wrong while fetching the test list. Try reloading the page.",
      reload: "Reload",
      runsOne: "{n} run",
      runsMany: "{n} runs",
      viewTest: "View test",
      noDescription: "No description yet.",
      backToTests: "All tests",
      notFoundTitle: "Test not found",
      notFoundText:
        "This test record doesn't exist, or the link has gone a little off.",
      backToTestsBtn: "Back to tests",
      agentWith: "with {agent}",
      labelConfig: "Configuration",
      labelEvidence: "Evidence",
      viewEvidence: "View evidence ↗",
      labelDate: "Date",
      labelTotalTokens: "Total tokens",
      tokensSplit: "{input} in · {output} out",
      labelRounds: "Rounds",
      roundN: "Round {n}",
      firstPrompt: "First prompt",
      followUpPrompt: "Follow-up prompt",
      labelTokens: "Token usage",
      labelNote: "Human note",
      atRound: "at round {n}",
      verdictPassed: "Passed",
      verdictPartial: "Partial",
      verdictFailed: "Failed",
      noRuns: "No runs recorded yet."
    },
    zh: {
      pageTitles: {
        home: "Uneven AI Benchmark",
        tests: "测试记录 · Uneven AI Benchmark",
        test: "测试详情 · Uneven AI Benchmark"
      },
      pageDescriptions: {
        home: "一个公开记录：AI 模型在真实任务中的表现如何，以及它们随版本迭代的变化趋势。",
        tests:
          "Uneven AI Benchmark 的单次测试记录——AI 被要求做什么、做得如何、花了多少。",
        test: "Uneven AI Benchmark 的一项测试详情。"
      },
      skip: "跳到正文",
      switchLabel: "切换到英文",
      toggleText: "English",
      themeToDark: "切换到深色模式",
      themeToLight: "切换到浅色模式",
      navTests: "测试记录",
      eyebrow: "一个公开的 AI 表现记录",
      artTitle: "同一个 AI · 不同的任务",
      heroTitle: 'AI 很厉害，<br><span class="highlight">只是不太均匀。</span>',
      heroLede:
        "AI 模型的能力是参差不齐的——有些任务游刃有余，有些却意外地不太行。Uneven AI Benchmark 记录它们在不同任务上的真实表现，以及随着新版本发布发生的变化。",
      ctaTests: "看看测试记录",
      ctaHow: "测试怎么进行",
      heroNote: "测试正在进行中——数据马上就来。",
      recordTitle: "我们记录什么",
      recordSub: "只记重要的，保持简单。",
      card1Title: "任务结果",
      card1Text:
        "目标是否真的达成了——由人来验证，而不是只听 AI 说自己完成了。",
      card2Title: "Token 用量",
      card2Text: "每次尝试从开始到结束用了多少 token。",
      card3Title: "版本趋势",
      card3Text: "同一个模型从一个版本到下一个版本，表现如何变化。",
      howTitle: "测试怎么进行",
      howSub: "一个清晰的目标，反复尝试，由人来把关。",
      step1: "选定一个 AI 智能体软件和 AI 模型，并录下全过程作为证据。",
      step2: "给它一个清晰的目标，让它一直工作到它认为已经完成。",
      step3: "记录 token 用量，再由人来验证目标实际达成了多少。",
      step4: "还没完全达成？告诉 AI 还差在哪里，让它继续工作。",
      step5: "重复验证，直到目标达成或测试结束。",
      noteTitle: "先说几句",
      noteText:
        "这是一个还不太专业、也不太成熟的早期项目。部分判断依赖人的主观感受——有一定可靠性，但并非绝对，请理性参考。网站由 AI 开发，所有记录与验证均由人类完成。",
      footerText: "AI 打造，人类测试。",
      testsEyebrow: "测试记录",
      testsTitle: '每一次测试，<br><span class="highlight">都好好记下来。</span>',
      testsLede:
        "这里放着每一次测试的记录：AI 被要求做什么、做得怎么样、花了多少。",
      emptyTitle: "架子上还空空如也",
      emptyText: "等第一批测试完成后，它们的记录就会出现在这里。",
      emptyBack: "回到主页",
      loading: "正在取记录……",
      loadErrorTitle: "记录加载失败",
      loadErrorText: "获取测试列表时出了点问题，刷新页面试试吧。",
      reload: "重新加载",
      runsOne: "{n} 次模型测试",
      runsMany: "{n} 次模型测试",
      viewTest: "查看测试",
      noDescription: "还没有描述。",
      backToTests: "全部测试",
      notFoundTitle: "没找到这项测试",
      notFoundText: "这项测试记录不存在，或者链接有点小问题。",
      backToTestsBtn: "返回测试列表",
      agentWith: "使用 {agent}",
      labelConfig: "配置说明",
      labelEvidence: "测试证据",
      viewEvidence: "查看证据 ↗",
      labelDate: "测试日期",
      labelTotalTokens: "Token 总量",
      tokensSplit: "输入 {input} · 输出 {output}",
      labelRounds: "轮次",
      roundN: "第 {n} 轮",
      firstPrompt: "第一轮提示词",
      followUpPrompt: "后续提示词",
      labelTokens: "Token 用量",
      labelNote: "人类备注",
      atRound: "第 {n} 轮",
      verdictPassed: "达成",
      verdictPartial: "部分达成",
      verdictFailed: "未达成",
      noRuns: "还没有模型测试记录。"
    }
  };

  var STORAGE_KEY = "uab-lang";
  var THEME_KEY = "uab-theme";
  var toggle = document.getElementById("lang-toggle");
  var themeToggle = document.getElementById("theme-toggle");
  var root = document.documentElement;
  var descriptionMeta = document.querySelector('meta[name="description"]');
  var themeColorMeta = document.querySelector('meta[name="theme-color"]');
  var currentLang = "en";
  var page = document.body.getAttribute("data-page") || "home";

  var testsState = { status: "idle", tests: null };
  var detailState = { status: "idle", test: null };

  function getSavedLang() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* storage unavailable — language just won't persist */
    }
  }

  function t(key, vars) {
    var dict = translations[currentLang] || translations.en;
    var text = dict[key] !== undefined ? dict[key] : translations.en[key];
    if (text === undefined) {
      return "";
    }
    if (vars) {
      Object.keys(vars).forEach(function (name) {
        text = text.replace(new RegExp("\\{" + name + "\\}", "g"), vars[name]);
      });
    }
    return text;
  }

  function escapeHtml(value) {
    return String(value === null || value === undefined ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatNumber(value) {
    var num = Number(value) || 0;
    return num.toLocaleString(currentLang === "zh" ? "zh-CN" : "en-US");
  }

  function runsText(count) {
    return t(count === 1 ? "runsOne" : "runsMany", { n: count });
  }

  function verdictLabel(verdict) {
    if (verdict === "passed") {
      return t("verdictPassed");
    }
    if (verdict === "partial") {
      return t("verdictPartial");
    }
    return t("verdictFailed");
  }

  function safeVerdict(verdict) {
    return verdict === "passed" || verdict === "partial" || verdict === "failed"
      ? verdict
      : "failed";
  }

  function safeUrl(url) {
    return /^https?:\/\//i.test(String(url || "").trim());
  }

  /* ---------- Static translations ---------- */
  function applyStaticLang(lang) {
    var dict = translations[lang] || translations.en;
    var titles = dict.pageTitles || {};
    var descriptions = dict.pageDescriptions || {};

    root.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = titles[page] || titles.home || "Uneven AI Benchmark";
    if (descriptionMeta) {
      descriptionMeta.setAttribute(
        "content",
        descriptions[page] || descriptions.home || ""
      );
    }

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    if (toggle) {
      toggle.textContent = dict.toggleText;
      toggle.setAttribute("aria-label", dict.switchLabel);
    }
    updateThemeButton();
  }

  /* ---------- Theme ---------- */
  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function updateThemeButton() {
    if (!themeToggle) return;
    var isDark = currentTheme() === "dark";
    var dict = translations[currentLang] || translations.en;
    var label = isDark ? dict.themeToLight : dict.themeToDark;
    themeToggle.setAttribute("aria-label", label);
    themeToggle.setAttribute("title", label);
    themeToggle.setAttribute("aria-pressed", isDark ? "true" : "false");
    if (themeColorMeta) {
      themeColorMeta.setAttribute("content", isDark ? "#17151f" : "#fff8ef");
    }
  }

  function setTheme(theme) {
    root.setAttribute("data-theme", theme === "dark" ? "dark" : "light");
    updateThemeButton();
  }

  function applyLang(lang) {
    currentLang = lang;
    applyStaticLang(lang);
    if (page === "tests") {
      renderTestsList();
    } else if (page === "test") {
      renderTestDetail();
    }
  }

  /* ---------- Tests list page ---------- */
  function loadTestsIndex() {
    testsState.status = "loading";
    renderTestsList();

    fetch("data/index.json", { cache: "no-store" })
      .then(function (res) {
        if (!res.ok) {
          throw new Error("HTTP " + res.status);
        }
        return res.json();
      })
      .then(function (data) {
        testsState.tests = Array.isArray(data && data.tests) ? data.tests : [];
        testsState.status = "ready";
        renderTestsList();
      })
      .catch(function () {
        testsState.status = "error";
        renderTestsList();
      });
  }

  function renderTestsList() {
    var container = document.getElementById("tests-content");
    if (!container) {
      return;
    }

    if (testsState.status === "idle" || testsState.status === "loading") {
      container.innerHTML =
        '<p class="loading-note">' + escapeHtml(t("loading")) + "</p>";
      return;
    }

    if (testsState.status === "error") {
      container.innerHTML =
        '<div class="empty-card">' +
        '<div class="empty-icon" aria-hidden="true">🫧</div>' +
        "<h2>" + escapeHtml(t("loadErrorTitle")) + "</h2>" +
        "<p>" + escapeHtml(t("loadErrorText")) + "</p>" +
        '<button class="btn btn-primary" type="button" id="tests-reload">' +
        escapeHtml(t("reload")) +
        "</button>" +
        "</div>";
      var reloadBtn = document.getElementById("tests-reload");
      if (reloadBtn) {
        reloadBtn.addEventListener("click", loadTestsIndex);
      }
      return;
    }

    if (!testsState.tests.length) {
      container.innerHTML =
        '<div class="empty-card">' +
        '<span class="empty-sparkle es1" aria-hidden="true">✦</span>' +
        '<span class="empty-sparkle es2" aria-hidden="true">✦</span>' +
        '<div class="empty-icon" aria-hidden="true">📋</div>' +
        "<h2>" + escapeHtml(t("emptyTitle")) + "</h2>" +
        "<p>" + escapeHtml(t("emptyText")) + "</p>" +
        '<a class="btn btn-primary" href="./" data-i18n="emptyBack">' +
        escapeHtml(t("emptyBack")) +
        "</a>" +
        "</div>";
      return;
    }

    var cards = testsState.tests
      .map(function (item) {
        var runCount = Number(item.runCount) || 0;
        var title = item.title || item.id || "Untitled";
        var desc = item.description || t("noDescription");
        return (
          '<a class="test-card" href="test.html?id=' +
          encodeURIComponent(item.id) +
          '">' +
          '<div class="test-card-top">' +
          '<span class="test-badge" aria-hidden="true">🧪</span>' +
          (item.updatedAt
            ? '<span class="test-date">' + escapeHtml(String(item.updatedAt).slice(0, 10)) + "</span>"
            : "") +
          "</div>" +
          '<h2 class="test-card-title">' + escapeHtml(title) + "</h2>" +
          '<p class="test-card-desc">' + escapeHtml(desc) + "</p>" +
          '<div class="test-card-foot">' +
          '<span class="test-runs">' + escapeHtml(runsText(runCount)) + "</span>" +
          '<span class="test-view">' + escapeHtml(t("viewTest")) + " →</span>" +
          "</div>" +
          "</a>"
        );
      })
      .join("");

    container.innerHTML = '<div class="tests-grid">' + cards + "</div>";
  }

  /* ---------- Test detail page ---------- */
  function loadTestDetail() {
    var params = new URLSearchParams(window.location.search);
    var id = params.get("id");

    detailState.status = "loading";
    detailState.test = null;
    renderTestDetail();

    if (!id) {
      detailState.status = "error";
      renderTestDetail();
      return;
    }

    fetch("data/tests/" + encodeURIComponent(id) + ".json", {
      cache: "no-store"
    })
      .then(function (res) {
        if (!res.ok) {
          throw new Error("HTTP " + res.status);
        }
        return res.json();
      })
      .then(function (data) {
        detailState.test = data;
        detailState.status = "ready";
        renderTestDetail();
      })
      .catch(function () {
        detailState.status = "error";
        renderTestDetail();
      });
  }

  function renderTokens(tokens) {
    tokens = tokens || {};
    return {
      input: Number(tokens.input) || 0,
      output: Number(tokens.output) || 0
    };
  }

  function renderRound(round, index) {
    var verdict = safeVerdict(round.verdict);
    var tokens = renderTokens(round.tokens);
    var total = tokens.input + tokens.output;
    var prompt = round.prompt || "";
    var note = round.note || "";

    return (
      '<li class="round-card">' +
      '<div class="round-head">' +
      '<span class="round-num" aria-hidden="true">' + (index + 1) + "</span>" +
      '<span class="round-name">' + escapeHtml(t("roundN", { n: index + 1 })) + "</span>" +
      '<span class="round-kind">' +
      escapeHtml(t(index === 0 ? "firstPrompt" : "followUpPrompt")) +
      "</span>" +
      '<span class="pill pill-' + verdict + '">' + escapeHtml(verdictLabel(verdict)) + "</span>" +
      "</div>" +
      '<pre class="round-prompt">' + escapeHtml(prompt) + "</pre>" +
      '<div class="round-meta">' +
      '<div class="round-tokens">' +
      '<span class="meta-label">' + escapeHtml(t("labelTokens")) + "</span>" +
      "<strong>" + formatNumber(total) + "</strong>" +
      '<span class="tokens-split">' +
      escapeHtml(
        t("tokensSplit", {
          input: formatNumber(tokens.input),
          output: formatNumber(tokens.output)
        })
      ) +
      "</span>" +
      "</div>" +
      (note
        ? '<div class="round-note"><span class="meta-label">' +
          escapeHtml(t("labelNote")) +
          "</span><p>" +
          escapeHtml(note) +
          "</p></div>"
        : "") +
      "</div>" +
      "</li>"
    );
  }

  function renderRun(run, index) {
    var rounds = Array.isArray(run.rounds) ? run.rounds : [];
    var outcome = safeVerdict(run.outcome);
    var outcomeRound = Number(run.outcomeRound) || rounds.length || 1;
    var totalInput = 0;
    var totalOutput = 0;

    rounds.forEach(function (round) {
      var tokens = renderTokens(round.tokens);
      totalInput += tokens.input;
      totalOutput += tokens.output;
    });

    var hasEvidence = safeUrl(run.evidenceUrl);
    var evidence = hasEvidence
      ? '<a class="inline-link" href="' +
        escapeHtml(run.evidenceUrl.trim()) +
        '" target="_blank" rel="noopener">' +
        escapeHtml(t("viewEvidence")) +
        "</a>"
      : '<span class="muted">—</span>';

    var roundsHtml = rounds.length
      ? '<ol class="round-list">' +
        rounds.map(renderRound).join("") +
        "</ol>"
      : '<p class="muted">' + escapeHtml(t("noRuns")) + "</p>";

    return (
      '<article class="run-card">' +
      '<header class="run-head">' +
      "<div>" +
      '<h2 class="run-model">' + escapeHtml(run.model || "—") + "</h2>" +
      '<p class="run-agent">' +
      escapeHtml(t("agentWith", { agent: run.agent || "—" })) +
      "</p>" +
      "</div>" +
      '<span class="pill pill-lg pill-' + outcome + '">' +
      escapeHtml(verdictLabel(outcome)) +
      (rounds.length ? " · " + escapeHtml(t("atRound", { n: outcomeRound })) : "") +
      "</span>" +
      "</header>" +
      '<dl class="run-meta">' +
      '<div class="run-meta-item">' +
      '<dt>' + escapeHtml(t("labelDate")) + "</dt>" +
      "<dd>" + escapeHtml(run.date || "—") + "</dd>" +
      "</div>" +
      '<div class="run-meta-item">' +
      '<dt>' + escapeHtml(t("labelTotalTokens")) + "</dt>" +
      "<dd><strong>" + formatNumber(totalInput + totalOutput) + "</strong>" +
      '<small>' +
      escapeHtml(
        t("tokensSplit", {
          input: formatNumber(totalInput),
          output: formatNumber(totalOutput)
        })
      ) +
      "</small></dd>" +
      "</div>" +
      '<div class="run-meta-item">' +
      "<dt>" + escapeHtml(t("labelEvidence")) + "</dt>" +
      "<dd>" + evidence + "</dd>" +
      "</div>" +
      "</dl>" +
      (run.config
        ? '<div class="run-config"><span class="meta-label">' +
          escapeHtml(t("labelConfig")) +
          '</span><p>' + escapeHtml(run.config) + "</p></div>"
        : "") +
      '<div class="rounds-head">' +
      '<h3>' + escapeHtml(t("labelRounds")) + " <span>" + rounds.length + "</span></h3>" +
      "</div>" +
      roundsHtml +
      "</article>"
    );
  }

  function renderTestDetail() {
    var container = document.getElementById("test-content");
    if (!container) {
      return;
    }

    if (detailState.status === "idle" || detailState.status === "loading") {
      container.innerHTML =
        '<p class="loading-note">' + escapeHtml(t("loading")) + "</p>";
      return;
    }

    if (detailState.status === "error" || !detailState.test) {
      container.innerHTML =
        '<div class="empty-card">' +
        '<div class="empty-icon" aria-hidden="true">🔍</div>' +
        "<h2>" + escapeHtml(t("notFoundTitle")) + "</h2>" +
        "<p>" + escapeHtml(t("notFoundText")) + "</p>" +
        '<a class="btn btn-primary" href="tests.html">' +
        escapeHtml(t("backToTestsBtn")) +
        "</a>" +
        "</div>";
      return;
    }

    var test = detailState.test;
    var runs = Array.isArray(test.runs) ? test.runs : [];
    var runsHtml = runs.length
      ? runs.map(renderRun).join("")
      : '<p class="muted">' + escapeHtml(t("noRuns")) + "</p>";

    container.innerHTML =
      '<a class="back-link" href="tests.html">← ' +
      escapeHtml(t("backToTests")) +
      "</a>" +
      '<header class="test-head">' +
      '<p class="eyebrow">' + escapeHtml(runsText(runs.length)) + "</p>" +
      "<h1>" + escapeHtml(test.title || test.id || "Untitled") + "</h1>" +
      (test.description
        ? '<p class="lede test-desc">' + escapeHtml(test.description) + "</p>"
        : "") +
      "</header>" +
      '<div class="runs">' + runsHtml + "</div>";
  }

  /* ---------- Boot ---------- */
  var initial = getSavedLang() === "zh" ? "zh" : "en";
  if (initial === "en") {
    applyLang("en");
  } else {
    currentLang = "zh";
    applyStaticLang("zh");
  }

  if (page === "tests") {
    if (initial === "zh") {
      renderTestsList();
    }
    loadTestsIndex();
  } else if (page === "test") {
    if (initial === "zh") {
      renderTestDetail();
    }
    loadTestDetail();
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = root.lang === "zh-CN" ? "en" : "zh";
      applyLang(next);
      saveLang(next);
    });
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      setTheme(next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (e) {
        /* storage unavailable — theme just won't persist */
      }
    });
  }
})();
