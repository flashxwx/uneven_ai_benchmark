(function () {
  "use strict";

  var LANG_KEY = "uab-lang";
  var translations = {
    zh: {
      metaTitle: "Uneven AI Benchmark · 本地录入",
      brandSub: "本地录入工具 · 只在你的电脑上运行",
      notConnected: "未连接",
      connected: "已连接 public/data",
      changeFolder: "更换文件夹",
      chooseFolder: "选择 public/data 文件夹",
      welcomeTitle: "先连接资料文件夹",
      welcomeLead:
        '这里填写和修改测试记录，内容会直接写进仓库里的 <code>public/data</code> 文件夹。写完之后用 Git 提交并推送，网站就会更新。',
      welcomeStep1: '在仓库根目录运行 <code>python3 -m http.server 8000</code>',
      welcomeStep2:
        '用 <strong>Chrome</strong> 或 <strong>Edge</strong> 打开 <code>http://localhost:8000/admin/</code>',
      welcomeStep3: '点击下面的按钮，选择仓库里的 <code>public/data</code> 文件夹',
      welcomeNote: "数据只保存在你的本地仓库里，这个页面不会被发布到网站。",
      themeToDark: "切换到深色模式",
      themeToLight: "切换到浅色模式",
      langSwitchLabel: "切换到英文",
      langToggleText: "English",
      testsHeading: "测试列表",
      newTestBtn: "＋ 新建测试",
      noTests: '还没有测试记录<br>点「新建测试」开始吧',
      untitledTest: "（未命名测试）",
      runsMeta: "{n} 个模型测试",
      runsMetaOne: "{n} 个模型测试",
      unsavedTitle: "有未保存的修改",
      sidebarHint:
        '修改后记得点「保存」，再到终端里 <code>git add / commit / push</code>。',
      confirmDiscard: "当前修改还没有保存，确定要放弃吗？",
      verdictPassed: "达成",
      verdictPartial: "部分达成",
      verdictFailed: "未达成",
      verdictUnset: "未选择",
      outcomeWithRound: "{verdict}（第 {n} 轮）",
      chooseOption: "请选择…",
      roundN: "第 {n} 轮",
      promptFirstShort: "第一轮提示词",
      promptFollowShort: "后续提示词（告诉 AI 还差什么）",
      remove: "移除",
      labelPrompt: "提示词",
      labelNote: "人类备注",
      labelVerdict: "验证结果",
      labelInputTokens: "Input tokens",
      labelOutputTokens: "Output tokens",
      roundTotal: "本轮合计",
      promptPlaceholderFirst: "给 AI 的第一轮任务提示词……",
      promptPlaceholderFollow: "第二轮及之后的补充提示词……",
      notePlaceholder: "验证时的观察、没达成的部分、其他想记的……",
      modelTestTitle: "模型测试",
      removeRunBtn: "删除这次测试",
      labelModel: "AI 模型",
      modelPlaceholder: "例如：DeepSeek 4.1 Flash",
      labelAgent: "智能体软件",
      agentPlaceholder: "例如：OpenCode",
      labelConfig: "配置描述",
      configPlaceholder: "使用的工具、权限、推理强度、模型参数、其他环境说明……",
      labelEvidence: "证据链接（每个模型测试一个，可选）",
      evidencePlaceholder: "https://… 录屏或截图的链接",
      endsAt: "结束于",
      finalResult: "最终结果",
      totalTokens: "总 Token",
      tokensSplit: "输入 {input} · 输出 {output}",
      roundsHeading: "轮次",
      addRoundBtn: "＋ 添加一轮",
      editorEmpty: "从左边选一项测试，或者新建一项。",
      editTestTitle: "编辑测试",
      newTestTitle: "新建测试",
      dirtyHint: "有未保存的修改",
      deleteTestBtn: "删除测试",
      discardTestBtn: "放弃这项测试",
      saveBtn: "保存",
      basicInfoTitle: "基本信息",
      labelTitle: "标题",
      titlePlaceholder: "例如：从零构建一个 Todo 应用",
      labelId: "ID（用于链接）",
      idPlaceholder: "build-a-todo-app",
      idHelp: "小写字母、数字和连字符；会作为 test.html?id=… 的链接",
      labelDescription: "描述",
      descriptionPlaceholder: "这个测试想考察什么、任务背景、完成标准……",
      modelRunsTitle: "模型测试",
      addRunBtn: "＋ 添加模型 / 智能体",
      saveTestBtn: "保存测试",
      saveBarHint:
        '保存后会写入 <code>public/data/tests/&lt;id&gt;.json</code>，并更新 <code>public/data/index.json</code>。之后别忘了在终端里 commit + push。',
      savedToast: "已保存到 public/data/tests/{id}.json",
      saveFailed: "保存失败：{msg}",
      deleteConfirmNamed:
        "确定删除「{name}」吗？\n这会删除本地 JSON 文件，无法撤销。",
      deleteConfirmUnsaved: "确定放弃这项还没保存的测试吗？",
      deletedToast: "已删除「{name}」",
      deleteFailed: "删除失败：{msg}",
      removeRunConfirm: "确定删除这次模型测试（包括它的所有轮次）吗？",
      errTitle: "请填写测试标题",
      errId: "请填写测试 ID",
      errIdFormat: "测试 ID 只能用小写字母、数字和连字符，并且要以字母或数字开头",
      errIdDuplicate: "这个测试 ID 已经被另一项测试使用了，换一个吧",
      errDesc: "请填写测试描述",
      errNoRuns: "至少需要添加一个模型 / 智能体测试",
      runLabel: "第 {n} 个模型测试",
      roundLabel: "第 {n} 个模型测试 · 第 {m} 轮",
      errNoModel: "{label}：请填写 AI 模型",
      errNoAgent: "{label}：请填写智能体软件",
      errNoConfig: "{label}：请填写配置描述",
      errEvidenceUrl: "{label}：证据链接需要以 http:// 或 https:// 开头",
      errNoRounds: "{label}：至少需要一轮",
      errNoPrompt: "{rlabel}：请填写提示词",
      errNoVerdict: "{rlabel}：请选择验证结果",
      errOutcomeRange: "{label}：结束轮次超出了范围",
      errFileProtocol:
        "看起来你是直接双击打开了 admin/index.html（地址以 file:// 开头）。浏览器只在 http://localhost 或 HTTPS 页面里才允许写入文件夹。请在仓库根目录运行 python3 -m http.server 8000，然后打开 http://localhost:8000/admin/ 再试一次。",
      errInsecure:
        "当前地址不是安全上下文，浏览器不允许直接写入文件夹。请通过 http://localhost:8000/admin/ 打开本页面。",
      errNoApi:
        "当前浏览器没有提供 File System Access API。请使用电脑版 Chrome 或 Edge，并通过 http://localhost:8000/admin/ 打开本页面。",
      errConnectFailed: "连接文件夹失败，请再试一次。",
      errFolderStructure:
        "这个文件夹里没有 tests/ 和 index.json。请选择仓库里的 public/data 文件夹。",
      errPermission:
        "浏览器没有给这个文件夹读写权限。请再点一次按钮，重新选择 public/data 文件夹并允许访问。",
      warnMissingFile: "找不到测试文件：{id}.json"
    },
    en: {
      metaTitle: "Uneven AI Benchmark · Local Admin",
      brandSub: "Local data entry · runs only on your computer",
      notConnected: "Not connected",
      connected: "Connected to public/data",
      changeFolder: "Change folder",
      chooseFolder: "Choose public/data folder",
      welcomeTitle: "Connect your data folder first",
      welcomeLead:
        "Write and edit test records here. Changes are saved straight into the repo's <code>public/data</code> folder. Commit and push with Git afterwards and the website updates.",
      welcomeStep1: "In the repo root, run <code>python3 -m http.server 8000</code>",
      welcomeStep2:
        'Open <code>http://localhost:8000/admin/</code> in <strong>Chrome</strong> or <strong>Edge</strong>',
      welcomeStep3:
        "Click the button below and pick the repo's <code>public/data</code> folder",
      welcomeNote:
        "Data stays in your local repo only. This page is never published to the website.",
      themeToDark: "Switch to dark mode",
      themeToLight: "Switch to light mode",
      langSwitchLabel: "Switch to Chinese",
      langToggleText: "中文",
      testsHeading: "Tests",
      newTestBtn: "＋ New test",
      noTests: 'No tests yet<br>Click "New test" to get started',
      untitledTest: "(Untitled test)",
      runsMeta: "{n} model runs",
      runsMetaOne: "{n} model run",
      unsavedTitle: "Unsaved changes",
      sidebarHint:
        'Remember to click "Save", then run <code>git add / commit / push</code> in your terminal.',
      confirmDiscard: "You have unsaved changes. Discard them?",
      verdictPassed: "Passed",
      verdictPartial: "Partial",
      verdictFailed: "Failed",
      verdictUnset: "Not selected",
      outcomeWithRound: "{verdict} (round {n})",
      chooseOption: "Choose…",
      roundN: "Round {n}",
      promptFirstShort: "First prompt",
      promptFollowShort: "Follow-up prompt (tell the AI what's missing)",
      remove: "Remove",
      labelPrompt: "Prompt",
      labelNote: "Human note",
      labelVerdict: "Verdict",
      labelInputTokens: "Input tokens",
      labelOutputTokens: "Output tokens",
      roundTotal: "Round total",
      promptPlaceholderFirst: "The first task prompt for the AI…",
      promptPlaceholderFollow: "Follow-up prompt for round two and beyond…",
      notePlaceholder: "What you observed, what was missing, anything worth noting…",
      modelTestTitle: "Model run",
      removeRunBtn: "Delete this run",
      labelModel: "AI model",
      modelPlaceholder: "e.g. DeepSeek 4.1 Flash",
      labelAgent: "Agent software",
      agentPlaceholder: "e.g. OpenCode",
      labelConfig: "Configuration",
      configPlaceholder: "Tools, permissions, reasoning effort, model settings, other environment notes…",
      labelEvidence: "Evidence link (one per run, optional)",
      evidencePlaceholder: "https://… link to the recording or screenshots",
      endsAt: "Ends at",
      finalResult: "Final result",
      totalTokens: "Total tokens",
      tokensSplit: "in {input} · out {output}",
      roundsHeading: "Rounds",
      addRoundBtn: "＋ Add round",
      editorEmpty: "Pick a test on the left, or create a new one.",
      editTestTitle: "Edit test",
      newTestTitle: "New test",
      dirtyHint: "Unsaved changes",
      deleteTestBtn: "Delete test",
      discardTestBtn: "Discard this test",
      saveBtn: "Save",
      basicInfoTitle: "Basic info",
      labelTitle: "Title",
      titlePlaceholder: "e.g. Build a Todo app from scratch",
      labelId: "ID (used in the URL)",
      idPlaceholder: "build-a-todo-app",
      idHelp: "Lowercase letters, numbers and hyphens; used as test.html?id=…",
      labelDescription: "Description",
      descriptionPlaceholder: "What this test measures, the background, what counts as done…",
      modelRunsTitle: "Model runs",
      addRunBtn: "＋ Add model / agent",
      saveTestBtn: "Save test",
      saveBarHint:
        "Saving writes <code>public/data/tests/&lt;id&gt;.json</code> and updates <code>public/data/index.json</code>. After that, remember to commit and push in your terminal.",
      savedToast: "Saved to public/data/tests/{id}.json",
      saveFailed: "Save failed: {msg}",
      deleteConfirmNamed:
        'Delete "{name}"?\nThis removes the local JSON file and cannot be undone.',
      deleteConfirmUnsaved: "Discard this unsaved test?",
      deletedToast: 'Deleted "{name}"',
      deleteFailed: "Delete failed: {msg}",
      removeRunConfirm: "Delete this model run (including all its rounds)?",
      errTitle: "Please enter a test title",
      errId: "Please enter a test ID",
      errIdFormat:
        "Test ID can only use lowercase letters, numbers and hyphens, and must start with a letter or number",
      errIdDuplicate: "That test ID is already used by another test — pick another one",
      errDesc: "Please enter a test description",
      errNoRuns: "Add at least one model / agent run",
      runLabel: "Model run {n}",
      roundLabel: "Model run {n} · round {m}",
      errNoModel: "{label}: please enter the AI model",
      errNoAgent: "{label}: please enter the agent software",
      errNoConfig: "{label}: please enter the configuration",
      errEvidenceUrl: "{label}: evidence link must start with http:// or https://",
      errNoRounds: "{label}: at least one round is required",
      errNoPrompt: "{rlabel}: please enter the prompt",
      errNoVerdict: "{rlabel}: please choose a verdict",
      errOutcomeRange: "{label}: ending round is out of range",
      errFileProtocol:
        "It looks like you opened admin/index.html directly (the address starts with file://). Browsers only allow folder access on http://localhost or HTTPS pages. Run python3 -m http.server 8000 in the repo root, then open http://localhost:8000/admin/ and try again.",
      errInsecure:
        "This address is not a secure context, so the browser won't allow folder access. Open this page via http://localhost:8000/admin/.",
      errNoApi:
        "This browser doesn't provide the File System Access API. Use desktop Chrome or Edge and open http://localhost:8000/admin/.",
      errConnectFailed: "Couldn't connect the folder. Please try again.",
      errFolderStructure:
        "This folder doesn't contain tests/ and index.json. Please choose the repo's public/data folder.",
      errPermission:
        "The browser didn't grant read/write access to this folder. Click the button again, re-select public/data and allow access.",
      warnMissingFile: "Test file not found: {id}.json"
    }
  };

  var currentLang = getSavedLang() === "en" ? "en" : "zh";

  function getSavedLang() {
    try {
      return localStorage.getItem(LANG_KEY);
    } catch (e) {
      return null;
    }
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch (e) {
      /* storage unavailable — language just won't persist */
    }
  }

  function t(key, vars) {
    var dict = translations[currentLang] || translations.zh;
    var text = dict[key] !== undefined ? dict[key] : translations.zh[key];
    if (text === undefined) return "";
    if (vars) {
      Object.keys(vars).forEach(function (name) {
        text = text.replace(new RegExp("\\{" + name + "\\}", "g"), vars[name]);
      });
    }
    return text;
  }

  var state = {
    dirHandle: null,
    testsDir: null,
    tests: [],
    current: null,
    originalId: null,
    dirty: false,
    idTouched: true
  };

  var els = {
    welcome: document.getElementById("welcome"),
    welcomeBtn: document.getElementById("connect-btn-welcome"),
    welcomeMsg: document.getElementById("welcome-msg"),
    welcomeNote: document.querySelector(".welcome-note"),
    workspace: document.getElementById("workspace"),
    connectBtn: document.getElementById("connect-btn"),
    connStatus: document.getElementById("conn-status"),
    newBtn: document.getElementById("new-btn"),
    testList: document.getElementById("test-list"),
    editor: document.getElementById("editor"),
    toast: document.getElementById("toast"),
    langToggle: document.getElementById("lang-toggle"),
    themeToggle: document.getElementById("theme-toggle"),
    themeColorMeta: document.querySelector('meta[name="theme-color"]')
  };

  /* ---------- Helpers ---------- */
  function esc(value) {
    return String(value === null || value === undefined ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function today() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + m + "-" + day;
  }

  function slugify(str) {
    return String(str || "")
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 70)
      .replace(/-+$/g, "");
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function formatNum(value) {
    return (Number(value) || 0).toLocaleString("en-US");
  }

  function toInt(value) {
    var n = parseInt(value, 10);
    return isNaN(n) || n < 0 ? 0 : n;
  }

  function verdictZh(v) {
    if (v === "passed") return t("verdictPassed");
    if (v === "partial") return t("verdictPartial");
    if (v === "failed") return t("verdictFailed");
    return t("verdictUnset");
  }

  var toastTimer = null;
  function toast(message, type) {
    els.toast.textContent = message;
    els.toast.className = "toast" + (type === "error" ? " toast-error" : "");
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      els.toast.hidden = true;
    }, type === "error" ? 4200 : 2600);
  }

  function showWelcomeMsg(message) {
    els.welcomeMsg.textContent = message;
    els.welcomeMsg.hidden = false;
  }

  function hideWelcomeMsg() {
    els.welcomeMsg.hidden = true;
  }

  /* ---------- File access ---------- */
  function readJson(dirHandle, name) {
    return dirHandle
      .getFileHandle(name)
      .then(function (fh) {
        return fh.getFile();
      })
      .then(function (file) {
        return file.text();
      })
      .then(function (text) {
        return JSON.parse(text);
      });
  }

  function writeJson(dirHandle, name, data) {
    return dirHandle
      .getFileHandle(name, { create: true })
      .then(function (fh) {
        return fh.createWritable();
      })
      .then(function (writable) {
        return writable
          .write(JSON.stringify(data, null, 2) + "\n")
          .then(function () {
            return writable.close();
          });
      });
  }

  function pickerSupportMessage() {
    if (window.showDirectoryPicker) return "";
    if (location.protocol === "file:") return t("errFileProtocol");
    if (!window.isSecureContext) return t("errInsecure");
    return t("errNoApi");
  }

  function connectClick() {
    hideWelcomeMsg();

    if (!window.showDirectoryPicker) {
      showWelcomeMsg(pickerSupportMessage());
      return;
    }

    window
      .showDirectoryPicker({
        id: "uab-data",
        mode: "readwrite"
      })
      .then(function (dir) {
        return connectToDir(dir);
      })
      .catch(function (err) {
        if (err && err.name === "AbortError") return;
        showWelcomeMsg((err && err.message) || t("errConnectFailed"));
      });
  }

  function connectToDir(dir) {
    var testsDir;
    return dir
      .getDirectoryHandle("tests")
      .then(function (td) {
        testsDir = td;
        return dir.getFileHandle("index.json");
      })
      .catch(function () {
        throw new Error(t("errFolderStructure"));
      })
      .then(function () {
        return dir.queryPermission({ mode: "readwrite" });
      })
      .then(function (perm) {
        if (perm === "granted") return perm;
        if (perm === "denied") return perm;
        return dir.requestPermission({ mode: "readwrite" });
      })
      .then(function (perm) {
        if (perm !== "granted") {
          throw new Error(t("errPermission"));
        }
        state.dirHandle = dir;
        state.testsDir = testsDir;
      })
      .then(loadAll)
      .then(function () {
        els.welcome.hidden = true;
        els.workspace.hidden = false;
        els.connectBtn.hidden = false;
        els.connectBtn.textContent = t("changeFolder");
        els.connStatus.textContent = t("connected");
        els.connStatus.className = "status-pill status-on";
        renderSidebar();
        renderEditor();
      });
  }

  function loadAll() {
    return readJson(state.dirHandle, "index.json")
      .then(function (index) {
        var entries = Array.isArray(index && index.tests) ? index.tests : [];
        return Promise.all(
          entries.map(function (entry) {
            return readJson(state.testsDir, entry.id + ".json").catch(function () {
              console.warn(t("warnMissingFile", { id: entry.id }));
              return null;
            });
          })
        );
      })
      .then(function (list) {
        state.tests = list.filter(Boolean);
      });
  }

  /* ---------- Model defaults ---------- */
  function newRound() {
    return {
      prompt: "",
      tokens: { input: 0, output: 0 },
      verdict: "",
      note: ""
    };
  }

  function newRun(index) {
    return {
      id: "run-" + (index + 1),
      model: "",
      agent: "",
      config: "",
      evidenceUrl: "",
      outcome: "",
      outcomeRound: 1,
      rounds: [newRound()]
    };
  }

  function newTest() {
    return {
      id: "",
      title: "",
      description: "",
      runs: [newRun(1)],
      updatedAt: ""
    };
  }

  /* ---------- Sidebar ---------- */
  function sortedTests() {
    return state.tests.slice().sort(function (a, b) {
      return String(b.updatedAt || "").localeCompare(String(a.updatedAt || ""));
    });
  }

  function renderSidebar() {
    var items = sortedTests();
    if (state.current && state.originalId === null) {
      items = [state.current].concat(items);
    }

    if (!items.length) {
      els.testList.innerHTML =
        '<li class="test-list-empty">' + t("noTests") + "</li>";
      return;
    }

    els.testList.innerHTML = items
      .map(function (test) {
        var isNew = test === state.current && state.originalId === null;
        var active =
          test === state.current ||
          (!isNew && state.current && test.id === state.originalId);
        var title = (test.title || "").trim() || t("untitledTest");
        var runCount = test.runs ? test.runs.length : 0;
        var meta =
          t(runCount === 1 ? "runsMetaOne" : "runsMeta", { n: runCount }) +
          (test.updatedAt ? " · " + String(test.updatedAt).slice(0, 10) : "");
        var dot =
          active && state.dirty
            ? '<span class="unsaved-dot" title="' + esc(t("unsavedTitle")) + '"></span>'
            : "";
        return (
          '<li><button type="button" class="test-item' +
          (active ? " active" : "") +
          '" data-select-id="' +
          (isNew ? "__new__" : esc(test.id)) +
          '">' +
          '<span class="test-item-title">' +
          dot +
          esc(title) +
          "</span>" +
          '<span class="test-item-meta">' +
          esc(meta) +
          "</span></button></li>"
        );
      })
      .join("");
  }

  function confirmDiscard() {
    if (!state.dirty) return true;
    return window.confirm(t("confirmDiscard"));
  }

  function selectSaved(id) {
    var test = state.tests.find(function (t) {
      return t.id === id;
    });
    if (!test) return;
    if (test === state.current) return;
    if (!confirmDiscard()) return;
    state.current = test;
    state.originalId = test.id;
    state.dirty = false;
    state.idTouched = true;
    renderSidebar();
    renderEditor();
  }

  function startNew() {
    if (!confirmDiscard()) return;
    state.current = newTest();
    state.originalId = null;
    state.dirty = true;
    state.idTouched = false;
    renderSidebar();
    renderEditor();
    var titleInput = els.editor.querySelector('[data-test-field="title"]');
    if (titleInput) titleInput.focus();
  }

  function markDirty() {
    if (!state.dirty) {
      state.dirty = true;
      var hint = document.getElementById("dirty-hint");
      if (hint) hint.hidden = false;
    }
    renderSidebar();
  }

  /* ---------- Computed values ---------- */
  function outcomeInfo(run) {
    var rounds = run.rounds || [];
    var idx = toInt(run.outcomeRound) || rounds.length || 1;
    idx = Math.max(1, Math.min(idx, rounds.length || 1));
    var verdict = rounds[idx - 1] ? rounds[idx - 1].verdict : "";
    return { verdict: verdict, idx: idx };
  }

  function outcomeLabel(run) {
    var info = outcomeInfo(run);
    return t("outcomeWithRound", { verdict: verdictZh(info.verdict), n: info.idx });
  }

  function renderOutcomePill(run, runIndex) {
    var info = outcomeInfo(run);
    var cls = info.verdict ? "pill-" + info.verdict : "pill-empty";
    return '<span class="pill ' + cls + '" data-calc="run-outcome" data-run="' + runIndex + '">' +
      esc(outcomeLabel(run)) + "</span>";
  }

  function refreshComputed() {
    var tst = state.current;
    if (!tst) return;

    document.querySelectorAll('[data-calc="round-total"]').forEach(function (el) {
      var run = tst.runs[Number(el.dataset.run)];
      var round = run && run.rounds[Number(el.dataset.round)];
      if (!round) return;
      el.textContent =
        formatNum(round.tokens.input) + " + " + formatNum(round.tokens.output) +
        " = " + formatNum(toInt(round.tokens.input) + toInt(round.tokens.output));
    });

    document.querySelectorAll('[data-calc="run-total"]').forEach(function (el) {
      var run = tst.runs[Number(el.dataset.run)];
      if (!run) return;
      var inSum = 0;
      var outSum = 0;
      run.rounds.forEach(function (r) {
        inSum += toInt(r.tokens.input);
        outSum += toInt(r.tokens.output);
      });
      var target = el.closest(".summary-item");
      if (!target) return;
      var totalEl = target.querySelector('[data-calc="run-total"]');
      var splitEl = target.querySelector('[data-calc="run-split"]');
      if (totalEl) totalEl.textContent = formatNum(inSum + outSum);
      if (splitEl) {
        splitEl.textContent = t("tokensSplit", {
          input: formatNum(inSum),
          output: formatNum(outSum)
        });
      }
    });

    document.querySelectorAll('[data-calc="run-outcome"]').forEach(function (el) {
      var run = tst.runs[Number(el.dataset.run)];
      if (!run) return;
      var info = outcomeInfo(run);
      el.className = "pill " + (info.verdict ? "pill-" + info.verdict : "pill-empty");
      el.textContent = outcomeLabel(run);
    });
  }

  /* ---------- Editor rendering ---------- */
  function renderRoundEditor(runIndex, round, roundIndex, roundsCount) {
    var input = toInt(round.tokens && round.tokens.input);
    var output = toInt(round.tokens && round.tokens.output);
    var options = [
      { value: "", label: t("chooseOption") },
      { value: "passed", label: t("verdictPassed") },
      { value: "partial", label: t("verdictPartial") },
      { value: "failed", label: t("verdictFailed") }
    ]
      .map(function (o) {
        return (
          '<option value="' +
          o.value +
          '"' +
          (round.verdict === o.value ? " selected" : "") +
          ">" +
          esc(o.label) +
          "</option>"
        );
      })
      .join("");

    return (
      '<div class="round-editor" data-round-card="' +
      roundIndex +
      '">' +
      '<div class="round-editor-head">' +
      '<span class="round-tag">' + esc(t("roundN", { n: roundIndex + 1 })) + "</span>" +
      '<span class="round-kind">' +
      esc(t(roundIndex === 0 ? "promptFirstShort" : "promptFollowShort")) +
      "</span>" +
      '<button type="button" class="icon-btn" data-action="remove-round" data-run="' +
      runIndex +
      '" data-round="' +
      roundIndex +
      '"' +
      (roundsCount <= 1 ? " disabled" : "") +
      ">" + esc(t("remove")) + "</button>" +
      "</div>" +
      '<label class="field"><span>' + esc(t("labelPrompt")) + " <em>*</em></span>" +
      '<textarea rows="4" data-run="' + runIndex + '" data-round="' + roundIndex +
      '" data-round-field="prompt" placeholder="' +
      esc(t(roundIndex === 0 ? "promptPlaceholderFirst" : "promptPlaceholderFollow")) +
      '">' + esc(round.prompt) + "</textarea></label>" +
      '<div class="field-grid">' +
      '<label class="field"><span>' + esc(t("labelInputTokens")) + "</span>" +
      '<input type="number" min="0" step="1" data-run="' + runIndex +
      '" data-round="' + roundIndex + '" data-round-field="tokens.input" value="' +
      input + '"></label>' +
      '<label class="field"><span>' + esc(t("labelOutputTokens")) + "</span>" +
      '<input type="number" min="0" step="1" data-run="' + runIndex +
      '" data-round="' + roundIndex + '" data-round-field="tokens.output" value="' +
      output + '"></label>' +
      '<label class="field"><span>' + esc(t("roundTotal")) + "</span>" +
      '<output data-calc="round-total" data-run="' + runIndex +
      '" data-round="' + roundIndex + '">' +
      formatNum(input) + " + " + formatNum(output) + " = " + formatNum(input + output) +
      "</output></label>" +
      '<label class="field"><span>' + esc(t("labelVerdict")) + " <em>*</em></span>" +
      '<select data-run="' + runIndex + '" data-round="' + roundIndex +
      '" data-round-field="verdict">' + options + "</select></label>" +
      '<label class="field span-2"><span>' + esc(t("labelNote")) + "</span>" +
      '<textarea rows="2" data-run="' + runIndex + '" data-round="' + roundIndex +
      '" data-round-field="note" placeholder="' + esc(t("notePlaceholder")) + '">' +
      esc(round.note) + "</textarea></label>" +
      "</div>" +
      "</div>"
    );
  }

  function renderRunEditor(run, runIndex) {
    var rounds = Array.isArray(run.rounds) ? run.rounds : [];
    var outRound = Math.max(1, Math.min(toInt(run.outcomeRound) || rounds.length || 1, rounds.length || 1));
    var roundOptions = rounds
      .map(function (_, i) {
        return (
          '<option value="' + (i + 1) + '"' + (i + 1 === outRound ? " selected" : "") +
          ">" + esc(t("roundN", { n: i + 1 })) + "</option>"
        );
      })
      .join("");

    var inSum = 0;
    var outSum = 0;
    rounds.forEach(function (r) {
      inSum += toInt(r.tokens && r.tokens.input);
      outSum += toInt(r.tokens && r.tokens.output);
    });

    var roundsHtml = rounds
      .map(function (round, j) {
        return renderRoundEditor(runIndex, round, j, rounds.length);
      })
      .join("");

    return (
      '<article class="run-editor">' +
      '<header class="run-editor-head">' +
      '<h3><span class="run-tag">' + (runIndex + 1) + "</span>" + esc(t("modelTestTitle")) + "</h3>" +
      '<button type="button" class="icon-btn" data-action="remove-run" data-run="' +
      runIndex + '"' + (state.current.runs.length <= 1 ? " disabled" : "") +
      ">" + esc(t("removeRunBtn")) + "</button>" +
      "</header>" +
      '<div class="field-grid">' +
      '<label class="field"><span>' + esc(t("labelModel")) + " <em>*</em></span>" +
      '<input type="text" data-run="' + runIndex +
      '" data-run-field="model" value="' + esc(run.model) +
      '" placeholder="' + esc(t("modelPlaceholder")) + '"></label>' +
      '<label class="field"><span>' + esc(t("labelAgent")) + " <em>*</em></span>" +
      '<input type="text" data-run="' + runIndex +
      '" data-run-field="agent" value="' + esc(run.agent) +
      '" placeholder="' + esc(t("agentPlaceholder")) + '"></label>' +
      '<label class="field span-3"><span>' + esc(t("labelConfig")) + " <em>*</em></span>" +
      '<textarea rows="2" data-run="' + runIndex +
      '" data-run-field="config" placeholder="' + esc(t("configPlaceholder")) + '">' +
      esc(run.config) + "</textarea></label>" +
      '<label class="field span-3"><span>' + esc(t("labelEvidence")) + "</span>" +
      '<input type="text" inputmode="url" data-run="' + runIndex +
      '" data-run-field="evidenceUrl" value="' + esc(run.evidenceUrl) +
      '" placeholder="' + esc(t("evidencePlaceholder")) + '"></label>' +
      "</div>" +
      '<div class="run-summary">' +
      '<label class="field"><span>' + esc(t("endsAt")) + "</span>" +
      '<select data-run="' + runIndex + '" data-run-field="outcomeRound">' +
      roundOptions + "</select></label>" +
      '<div class="summary-item"><span>' + esc(t("finalResult")) + "</span>" +
      renderOutcomePill(run, runIndex) + "</div>" +
      '<div class="summary-item"><span>' + esc(t("totalTokens")) + "</span>" +
      '<strong data-calc="run-total">' + formatNum(inSum + outSum) + "</strong>" +
      '<span class="summary-split" data-calc="run-split">' +
      esc(t("tokensSplit", { input: formatNum(inSum), output: formatNum(outSum) })) +
      "</span></div>" +
      "</div>" +
      '<div class="rounds-editor-head">' +
      "<h4>" + esc(t("roundsHeading")) + ' <span class="count-badge">' + rounds.length + "</span></h4>" +
      '<button type="button" class="btn btn-soft btn-sm" data-action="add-round" data-run="' +
      runIndex + '">' + esc(t("addRoundBtn")) + "</button>" +
      "</div>" +
      roundsHtml +
      "</article>"
    );
  }

  function renderEditor() {
    var tst = state.current;
    if (!tst) {
      els.editor.innerHTML =
        '<div class="editor-empty"><span class="big-emoji" aria-hidden="true">📝</span>' +
        esc(t("editorEmpty")) + "</div>";
      return;
    }

    var runsHtml = (tst.runs || [])
      .map(function (run, i) {
        return renderRunEditor(run, i);
      })
      .join("");

    els.editor.innerHTML =
      '<form id="test-form" novalidate>' +
      '<div class="editor-top">' +
      "<h1>" + esc(t(state.originalId ? "editTestTitle" : "newTestTitle")) + "</h1>" +
      '<span id="dirty-hint" class="dirty-hint"' + (state.dirty ? "" : " hidden") + ">" +
      esc(t("dirtyHint")) + "</span>" +
      '<div class="editor-actions">' +
      '<button type="button" class="btn btn-danger btn-sm" data-action="delete-test">' +
      esc(t(state.originalId ? "deleteTestBtn" : "discardTestBtn")) + "</button>" +
      '<button type="submit" class="btn btn-primary btn-sm">' + esc(t("saveBtn")) + "</button>" +
      "</div></div>" +
      '<section class="panel">' +
      '<h2 class="panel-title">' + esc(t("basicInfoTitle")) + "</h2>" +
      '<div class="field-row">' +
      '<label class="field"><span>' + esc(t("labelTitle")) + " <em>*</em></span>" +
      '<input type="text" data-test-field="title" value="' + esc(tst.title) +
      '" placeholder="' + esc(t("titlePlaceholder")) + '"></label>' +
      '<label class="field"><span>' + esc(t("labelId")) + " <em>*</em></span>" +
      '<input type="text" data-test-field="id" value="' + esc(tst.id) +
      '" placeholder="' + esc(t("idPlaceholder")) + '" spellcheck="false" autocomplete="off">' +
      "<small>" + esc(t("idHelp")) + "</small></label>" +
      "</div>" +
      '<div class="field-row" style="margin-top:14px">' +
      '<label class="field" style="grid-column:1/-1"><span>' + esc(t("labelDescription")) + " <em>*</em></span>" +
      '<textarea rows="4" data-test-field="description" placeholder="' +
      esc(t("descriptionPlaceholder")) + '">' + esc(tst.description) + "</textarea></label>" +
      "</div>" +
      "</section>" +
      '<section class="panel">' +
      '<div class="panel-head"><h2 class="panel-title">' + esc(t("modelRunsTitle")) +
      ' <span class="count-badge">' + tst.runs.length + "</span></h2>" +
      '<button type="button" class="btn btn-soft btn-sm" data-action="add-run">' +
      esc(t("addRunBtn")) + "</button>" +
      "</div>" +
      runsHtml +
      "</section>" +
      '<div class="save-bar">' +
      '<button type="submit" class="btn btn-primary">' + esc(t("saveTestBtn")) + "</button>" +
      "<span>" + t("saveBarHint") + "</span>" +
      "</div>" +
      "</form>";
  }

  /* ---------- Validation & normalization ---------- */
  function validateTest(tst) {
    var title = (tst.title || "").trim();
    var id = (tst.id || "").trim();
    var desc = (tst.description || "").trim();

    if (!title) return t("errTitle");
    if (!id) return t("errId");
    if (!/^[a-z0-9][a-z0-9-]*$/.test(id)) return t("errIdFormat");
    var duplicate = state.tests.some(function (other) {
      return other !== tst && other.id === id;
    });
    if (duplicate) return t("errIdDuplicate");
    if (!desc) return t("errDesc");
    if (!tst.runs || !tst.runs.length) return t("errNoRuns");

    for (var i = 0; i < tst.runs.length; i++) {
      var run = tst.runs[i];
      var label = t("runLabel", { n: i + 1 });
      if (!(run.model || "").trim()) return t("errNoModel", { label: label });
      if (!(run.agent || "").trim()) return t("errNoAgent", { label: label });
      if (!(run.config || "").trim()) return t("errNoConfig", { label: label });
      if ((run.evidenceUrl || "").trim() && !/^https?:\/\//i.test(run.evidenceUrl.trim())) {
        return t("errEvidenceUrl", { label: label });
      }
      if (!run.rounds || !run.rounds.length) return t("errNoRounds", { label: label });

      for (var j = 0; j < run.rounds.length; j++) {
        var round = run.rounds[j];
        var rlabel = t("roundLabel", { n: i + 1, m: j + 1 });
        if (!(round.prompt || "").trim()) return t("errNoPrompt", { rlabel: rlabel });
        if (["passed", "partial", "failed"].indexOf(round.verdict) === -1) {
          return t("errNoVerdict", { rlabel: rlabel });
        }
      }

      var outRound = toInt(run.outcomeRound) || run.rounds.length;
      if (outRound < 1 || outRound > run.rounds.length) {
        return t("errOutcomeRange", { label: label });
      }
    }
    return null;
  }

  function normalizeTest(t) {
    t.title = (t.title || "").trim();
    t.id = (t.id || "").trim();
    t.description = (t.description || "").trim();

    var used = {};
    t.runs.forEach(function (run, i) {
      run.model = (run.model || "").trim();
      run.agent = (run.agent || "").trim();
      run.config = (run.config || "").trim();
      run.evidenceUrl = (run.evidenceUrl || "").trim();
      run.rounds.forEach(function (round) {
        round.prompt = (round.prompt || "").trim();
        round.note = (round.note || "").trim();
        round.tokens = {
          input: toInt(round.tokens && round.tokens.input),
          output: toInt(round.tokens && round.tokens.output)
        };
      });
      run.outcomeRound = Math.max(
        1,
        Math.min(toInt(run.outcomeRound) || run.rounds.length, run.rounds.length)
      );
      run.outcome = run.rounds[run.outcomeRound - 1].verdict;

      var base = slugify(run.model + "-" + run.agent) || "run-" + (i + 1);
      var id = base;
      var n = 2;
      while (used[id]) {
        id = base + "-" + n;
        n++;
      }
      used[id] = true;
      run.id = id;
    });
  }

  function writeIndex() {
    var sorted = state.tests.slice().sort(function (a, b) {
      return String(b.updatedAt || "").localeCompare(String(a.updatedAt || ""));
    });
    return writeJson(state.dirHandle, "index.json", {
      tests: sorted.map(function (t) {
        return {
          id: t.id,
          title: t.title,
          description: t.description,
          runCount: (t.runs || []).length,
          updatedAt: t.updatedAt || ""
        };
      })
    });
  }

  /* ---------- Save / delete ---------- */
  function saveCurrent() {
    if (!state.dirHandle || !state.current) return;
    var tst = state.current;
    var error = validateTest(tst);
    if (error) {
      toast(error, "error");
      return;
    }

    normalizeTest(tst);
    tst.updatedAt = new Date().toISOString();

    var oldId = state.originalId;
    var rename = oldId && oldId !== tst.id;

    var chain = Promise.resolve();
    if (rename) {
      chain = chain.then(function () {
        return state.testsDir.removeEntry(oldId + ".json");
      });
    }

    chain
      .then(function () {
        return writeJson(state.testsDir, tst.id + ".json", tst);
      })
      .then(function () {
        var exists = state.tests.indexOf(tst) !== -1;
        if (!exists) state.tests.push(tst);
        state.originalId = tst.id;
        state.dirty = false;
        state.idTouched = true;
        return writeIndex();
      })
      .then(function () {
        renderSidebar();
        renderEditor();
        toast(t("savedToast", { id: tst.id }));
      })
      .catch(function (err) {
        toast(t("saveFailed", { msg: (err && err.message) || err }), "error");
      });
  }

  function deleteCurrent() {
    var tst = state.current;
    if (!tst) return;
    var name = (tst.title || "").trim() || t("untitledTest");
    var msg = state.originalId
      ? t("deleteConfirmNamed", { name: name })
      : t("deleteConfirmUnsaved");
    if (!window.confirm(msg)) return;

    if (!state.originalId) {
      state.current = null;
      state.dirty = false;
      renderSidebar();
      renderEditor();
      return;
    }

    var id = state.originalId;
    state.testsDir
      .removeEntry(id + ".json")
      .then(function () {
        state.tests = state.tests.filter(function (x) {
          return x.id !== id;
        });
        state.current = null;
        state.originalId = null;
        state.dirty = false;
        return writeIndex();
      })
      .then(function () {
        renderSidebar();
        renderEditor();
        toast(t("deletedToast", { name: name }));
      })
      .catch(function (err) {
        toast(t("deleteFailed", { msg: (err && err.message) || err }), "error");
      });
  }

  /* ---------- Editor events ---------- */
  function onEditorInput(e) {
    var el = e.target;
    var t = state.current;
    if (!t) return;
    var value = el.value;

    if (el.dataset.testField) {
      var tf = el.dataset.testField;
      if (tf === "id") {
        state.idTouched = true;
        t.id = value;
      } else if (tf === "title") {
        t.title = value;
        if (!state.idTouched) {
          var slug = slugify(value);
          if (slug) {
            t.id = slug;
            var idInput = els.editor.querySelector('[data-test-field="id"]');
            if (idInput) idInput.value = slug;
          }
        }
      } else {
        t[tf] = value;
      }
      markDirty();
      return;
    }

    if (el.dataset.round !== undefined && el.dataset.roundField) {
      var run = t.runs[Number(el.dataset.run)];
      var round = run && run.rounds[Number(el.dataset.round)];
      if (!round) return;
      var rf = el.dataset.roundField;
      if (rf === "tokens.input" || rf === "tokens.output") {
        var key = rf.split(".")[1];
        round.tokens[key] = toInt(value);
      } else {
        round[rf] = value;
      }
      markDirty();
      refreshComputed();
      return;
    }

    if (el.dataset.run !== undefined && el.dataset.runField) {
      var r = t.runs[Number(el.dataset.run)];
      if (!r) return;
      var f = el.dataset.runField;
      if (f === "outcomeRound") {
        r.outcomeRound = toInt(value) || 1;
      } else {
        r[f] = value;
      }
      markDirty();
      refreshComputed();
    }
  }

  function addRound(runIndex) {
    var t = state.current;
    var run = t.runs[runIndex];
    if (!run) return;
    var wasLast = (toInt(run.outcomeRound) || run.rounds.length) === run.rounds.length;
    run.rounds.push(newRound());
    if (wasLast) run.outcomeRound = run.rounds.length;
    markDirty();
    renderEditor();
    var textareas = els.editor.querySelectorAll(
      'textarea[data-run="' + runIndex + '"][data-round="' + (run.rounds.length - 1) + '"][data-round-field="prompt"]'
    );
    if (textareas.length) {
      textareas[0].focus();
      textareas[0].scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }

  function removeRound(runIndex, roundIndex) {
    var t = state.current;
    var run = t.runs[runIndex];
    if (!run || run.rounds.length <= 1) return;
    var wasLast = (toInt(run.outcomeRound) || run.rounds.length) === run.rounds.length;
    run.rounds.splice(roundIndex, 1);
    if (wasLast) {
      run.outcomeRound = run.rounds.length;
    } else {
      run.outcomeRound = Math.max(1, Math.min(toInt(run.outcomeRound) || 1, run.rounds.length));
    }
    markDirty();
    renderEditor();
  }

  function removeRun(runIndex) {
    var tst = state.current;
    if (!tst || tst.runs.length <= 1) return;
    if (!window.confirm(t("removeRunConfirm"))) return;
    tst.runs.splice(runIndex, 1);
    markDirty();
    renderEditor();
  }

  els.editor.addEventListener("input", onEditorInput);
  els.editor.addEventListener("change", onEditorInput);

  els.editor.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-action]");
    if (!btn) return;
    var action = btn.dataset.action;

    if (action === "add-run") {
      var t = state.current;
      if (!t) return;
      t.runs.push(newRun(t.runs.length + 1));
      markDirty();
      renderEditor();
      var inputs = els.editor.querySelectorAll(
        '[data-run="' + (t.runs.length - 1) + '"][data-run-field="model"]'
      );
      if (inputs.length) {
        inputs[0].focus();
        inputs[0].scrollIntoView({ block: "center", behavior: "smooth" });
      }
    } else if (action === "remove-run") {
      removeRun(Number(btn.dataset.run));
    } else if (action === "add-round") {
      addRound(Number(btn.dataset.run));
    } else if (action === "remove-round") {
      removeRound(Number(btn.dataset.run), Number(btn.dataset.round));
    } else if (action === "delete-test") {
      deleteCurrent();
    }
  });

  els.editor.addEventListener("submit", function (e) {
    e.preventDefault();
    saveCurrent();
  });

  els.testList.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-select-id]");
    if (!btn) return;
    var id = btn.dataset.selectId;
    if (id === "__new__") return;
    selectSaved(id);
  });

  function bindConnectButtons(btn) {
    if (btn) btn.addEventListener("click", connectClick);
  }

  bindConnectButtons(els.welcomeBtn);
  bindConnectButtons(els.connectBtn);
  if (els.newBtn) els.newBtn.addEventListener("click", startNew);

  window.addEventListener("beforeunload", function (e) {
    if (state.dirty) {
      e.preventDefault();
      e.returnValue = "";
    }
  });

  /* ---------- Theme ---------- */
  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark"
      ? "dark"
      : "light";
  }

  function updateThemeUi() {
    var isDark = currentTheme() === "dark";
    if (els.themeToggle) {
      var label = isDark ? t("themeToLight") : t("themeToDark");
      els.themeToggle.setAttribute("aria-label", label);
      els.themeToggle.setAttribute("title", label);
      els.themeToggle.setAttribute("aria-pressed", isDark ? "true" : "false");
    }
    if (els.themeColorMeta) {
      els.themeColorMeta.setAttribute("content", isDark ? "#17151f" : "#fff8ef");
    }
  }

  if (els.themeToggle) {
    els.themeToggle.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      updateThemeUi();
      try {
        localStorage.setItem("uab-theme", next);
      } catch (e) {
        /* ignore */
      }
    });
  }

  /* ---------- Language ---------- */
  function applyStaticLang() {
    var dict = translations[currentLang] || translations.zh;
    document.documentElement.lang = currentLang === "en" ? "en" : "zh-CN";
    document.title = t("metaTitle");

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    if (els.langToggle) {
      els.langToggle.textContent = t("langToggleText");
      els.langToggle.setAttribute("aria-label", t("langSwitchLabel"));
    }
  }

  function refreshLangUi() {
    applyStaticLang();
    if (state.dirHandle) {
      els.connStatus.textContent = t("connected");
      els.connectBtn.textContent = t("changeFolder");
    }
    els.welcomeMsg.hidden = true;
    if (!window.showDirectoryPicker) {
      showWelcomeMsg(pickerSupportMessage());
    }
    renderSidebar();
    renderEditor();
    updateThemeUi();
  }

  if (els.langToggle) {
    els.langToggle.addEventListener("click", function () {
      currentLang = currentLang === "zh" ? "en" : "zh";
      saveLang(currentLang);
      refreshLangUi();
    });
  }

  /* ---------- Startup ---------- */
  updateThemeUi();
  refreshLangUi();
  if (!window.showDirectoryPicker) {
    showWelcomeMsg(pickerSupportMessage());
  }
})();
