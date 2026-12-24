(function () {
  "use strict";

  var translations = {
    en: {
      pageTitles: {
        home: "Uneven AI Benchmark",
        tests: "Tests · Uneven AI Benchmark"
      },
      pageDescriptions: {
        home: "An open record of how AI models perform on real tasks — and how that changes across model versions.",
        tests:
          "Individual test records from Uneven AI Benchmark — what the AI was asked to do, how it went, and what it took."
      },
      skip: "Skip to content",
      switchLabel: "Switch to Chinese",
      toggleText: "中文",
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
      testsTitle:
        'Every test, <span class="highlight">neatly filed.</span>',
      testsLede:
        "This is where individual test runs will live: what the AI was asked to do, how it went, and how much it took. The shelf is empty for now — the record format is still being shaped.",
      emptyTitle: "Nothing on the shelf yet",
      emptyText:
        "Once the first tests are done, their records will show up here.",
      emptyBack: "Back to homepage"
    },
    zh: {
      pageTitles: {
        home: "Uneven AI Benchmark",
        tests: "测试记录 · Uneven AI Benchmark"
      },
      pageDescriptions: {
        home: "一个公开记录：AI 模型在真实任务中的表现如何，以及它们随版本迭代的变化趋势。",
        tests:
          "Uneven AI Benchmark 的单次测试记录——AI 被要求做什么、做得如何、花了多少。"
      },
      skip: "跳到正文",
      switchLabel: "切换到英文",
      toggleText: "English",
      navTests: "测试记录",
      eyebrow: "一个公开的 AI 表现记录",
      artTitle: "同一个 AI · 不同的任务",
      heroTitle:
        'AI 很厉害，<br><span class="highlight">只是不太均匀。</span>',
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
      testsTitle:
        '每一次测试，<br><span class="highlight">都好好记下来。</span>',
      testsLede:
        "这里会放每一次测试的记录：AI 被要求做什么、做得怎么样、花了多少。架子现在还是空的——一条记录里该放些什么，还在慢慢想。",
      emptyTitle: "架子上还空空如也",
      emptyText: "等第一批测试完成后，它们的记录就会出现在这里。",
      emptyBack: "回到主页"
    }
  };

  var STORAGE_KEY = "uab-lang";
  var toggle = document.getElementById("lang-toggle");
  var root = document.documentElement;
  var descriptionMeta = document.querySelector('meta[name="description"]');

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

  function applyLang(lang) {
    var dict = translations[lang];
    if (!dict) {
      return;
    }

    var page = document.body.getAttribute("data-page") || "home";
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
  }

  var initial = getSavedLang() === "zh" ? "zh" : "en";
  applyLang(initial);

  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = root.lang === "zh-CN" ? "en" : "zh";
      applyLang(next);
      saveLang(next);
    });
  }
})();
