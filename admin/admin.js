(function () {
  "use strict";

  var DB_NAME = "uab-admin";
  var STORE = "handles";
  var HANDLE_KEY = "dataDir";

  var state = {
    dirHandle: null,
    testsDir: null,
    tests: [],
    current: null,
    originalId: null,
    dirty: false,
    idTouched: true,
    pendingHandle: null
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
    toast: document.getElementById("toast")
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
    if (v === "passed") return "达成";
    if (v === "partial") return "部分达成";
    if (v === "failed") return "未达成";
    return "未选择";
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

  /* ---------- IndexedDB (remember folder handle) ---------- */
  function openDB() {
    return new Promise(function (resolve, reject) {
      if (!window.indexedDB) return reject(new Error("no indexedDB"));
      var req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = function () {
        if (!req.result.objectStoreNames.contains(STORE)) {
          req.result.createObjectStore(STORE);
        }
      };
      req.onsuccess = function () {
        resolve(req.result);
      };
      req.onerror = function () {
        reject(req.error);
      };
    });
  }

  function idbGet(key) {
    return openDB().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(STORE, "readonly");
        var req = tx.objectStore(STORE).get(key);
        req.onsuccess = function () {
          resolve(req.result || null);
        };
        req.onerror = function () {
          reject(req.error);
        };
      });
    });
  }

  function idbSet(key, value) {
    return openDB().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(STORE, "readwrite");
        tx.objectStore(STORE).put(value, key);
        tx.oncomplete = function () {
          resolve();
        };
        tx.onerror = function () {
          reject(tx.error);
        };
      });
    });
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
    if (location.protocol === "file:") {
      return (
        "看起来你是直接双击打开了 admin/index.html（地址以 file:// 开头）。" +
        "浏览器只在 http://localhost 或 HTTPS 页面里才允许写入文件夹。" +
        "请在仓库根目录运行 python3 -m http.server 8000，然后打开 " +
        "http://localhost:8000/admin/ 再试一次。"
      );
    }
    if (!window.isSecureContext) {
      return (
        "当前地址不是安全上下文，浏览器不允许直接写入文件夹。" +
        "请通过 http://localhost:8000/admin/ 打开本页面。"
      );
    }
    return (
      "当前浏览器没有提供 File System Access API。" +
      "请使用电脑版 Chrome 或 Edge，并通过 http://localhost:8000/admin/ 打开本页面。"
    );
  }

  function connectClick() {
    hideWelcomeMsg();
    var dirPromise;

    if (state.pendingHandle) {
      dirPromise = state.pendingHandle
        .queryPermission({ mode: "readwrite" })
        .then(function (perm) {
          if (perm === "granted") return state.pendingHandle;
          return state.pendingHandle.requestPermission({ mode: "readwrite" });
        })
        .then(function (perm) {
          if (perm !== "granted") {
            throw new Error("没有获得文件夹读写权限，请再点一次按钮并允许访问。");
          }
          return state.pendingHandle;
        });
    } else {
      if (!window.showDirectoryPicker) {
        showWelcomeMsg(pickerSupportMessage());
        return;
      }
      dirPromise = window.showDirectoryPicker({
        id: "uab-data",
        mode: "readwrite"
      });
    }

    dirPromise
      .then(function (dir) {
        return connectToDir(dir);
      })
      .catch(function (err) {
        if (err && err.name === "AbortError") return;
        showWelcomeMsg(
          (err && err.message) || "连接文件夹失败，请再试一次。"
        );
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
        throw new Error(
          "这个文件夹里没有 tests/ 和 index.json。请选择仓库里的 public/data 文件夹。"
        );
      })
      .then(function () {
        return dir.queryPermission({ mode: "readwrite" });
      })
      .then(function (perm) {
        if (perm === "granted") return perm;
        return dir.requestPermission({ mode: "readwrite" });
      })
      .then(function (perm) {
        if (perm !== "granted") {
          throw new Error("需要文件夹的读写权限才能保存记录。");
        }
        state.dirHandle = dir;
        state.testsDir = testsDir;
        state.pendingHandle = null;
        return idbSet(HANDLE_KEY, dir).catch(function () {});
      })
      .then(loadAll)
      .then(function () {
        els.welcome.hidden = true;
        els.workspace.hidden = false;
        els.connectBtn.hidden = false;
        els.connectBtn.textContent = "更换文件夹";
        els.connStatus.textContent = "已连接 public/data";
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
              console.warn("找不到测试文件：" + entry.id + ".json");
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
      date: today(),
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
        '<li class="test-list-empty">还没有测试记录<br>点「新建测试」开始吧</li>';
      return;
    }

    els.testList.innerHTML = items
      .map(function (test) {
        var isNew = test === state.current && state.originalId === null;
        var active =
          test === state.current ||
          (!isNew && state.current && test.id === state.originalId);
        var title = (test.title || "").trim() || "（未命名测试）";
        var runCount = test.runs ? test.runs.length : 0;
        var meta =
          runCount +
          " 个模型测试" +
          (test.updatedAt ? " · " + String(test.updatedAt).slice(0, 10) : "");
        var dot =
          active && state.dirty
            ? '<span class="unsaved-dot" title="有未保存的修改"></span>'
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
    return window.confirm("当前修改还没有保存，确定要放弃吗？");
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

  function renderOutcomePill(run, runIndex) {
    var info = outcomeInfo(run);
    var cls = info.verdict ? "pill-" + info.verdict : "pill-empty";
    return '<span class="pill ' + cls + '" data-calc="run-outcome" data-run="' + runIndex + '">' +
      esc(verdictZh(info.verdict)) + "（第 " + info.idx + " 轮）</span>";
  }

  function refreshComputed() {
    var t = state.current;
    if (!t) return;

    document.querySelectorAll('[data-calc="round-total"]').forEach(function (el) {
      var run = t.runs[Number(el.dataset.run)];
      var round = run && run.rounds[Number(el.dataset.round)];
      if (!round) return;
      el.textContent =
        formatNum(round.tokens.input) + " + " + formatNum(round.tokens.output) +
        " = " + formatNum(toInt(round.tokens.input) + toInt(round.tokens.output));
    });

    document.querySelectorAll('[data-calc="run-total"]').forEach(function (el) {
      var run = t.runs[Number(el.dataset.run)];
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
        splitEl.textContent =
          "输入 " + formatNum(inSum) + " · 输出 " + formatNum(outSum);
      }
    });

    document.querySelectorAll('[data-calc="run-outcome"]').forEach(function (el) {
      var run = t.runs[Number(el.dataset.run)];
      if (!run) return;
      var info = outcomeInfo(run);
      el.className = "pill " + (info.verdict ? "pill-" + info.verdict : "pill-empty");
      el.textContent = verdictZh(info.verdict) + "（第 " + info.idx + " 轮）";
    });
  }

  /* ---------- Editor rendering ---------- */
  function renderRoundEditor(runIndex, round, roundIndex, roundsCount) {
    var input = toInt(round.tokens && round.tokens.input);
    var output = toInt(round.tokens && round.tokens.output);
    var options = [
      { value: "", label: "请选择…" },
      { value: "passed", label: "达成" },
      { value: "partial", label: "部分达成" },
      { value: "failed", label: "未达成" }
    ]
      .map(function (o) {
        return (
          '<option value="' +
          o.value +
          '"' +
          (round.verdict === o.value ? " selected" : "") +
          ">" +
          o.label +
          "</option>"
        );
      })
      .join("");

    return (
      '<div class="round-editor" data-round-card="' +
      roundIndex +
      '">' +
      '<div class="round-editor-head">' +
      '<span class="round-tag">第 ' + (roundIndex + 1) + " 轮</span>" +
      '<span class="round-kind">' +
      (roundIndex === 0 ? "第一轮提示词" : "后续提示词（告诉 AI 还差什么）") +
      "</span>" +
      '<button type="button" class="icon-btn" data-action="remove-round" data-run="' +
      runIndex +
      '" data-round="' +
      roundIndex +
      '"' +
      (roundsCount <= 1 ? " disabled" : "") +
      ">移除</button>" +
      "</div>" +
      '<label class="field"><span>提示词 <em>*</em></span>' +
      '<textarea rows="4" data-run="' + runIndex + '" data-round="' + roundIndex +
      '" data-round-field="prompt" placeholder="' +
      (roundIndex === 0
        ? "给 AI 的第一轮任务提示词……"
        : "第二轮及之后的补充提示词……") +
      '">' + esc(round.prompt) + "</textarea></label>" +
      '<div class="field-grid">' +
      '<label class="field"><span>Input tokens</span>' +
      '<input type="number" min="0" step="1" data-run="' + runIndex +
      '" data-round="' + roundIndex + '" data-round-field="tokens.input" value="' +
      input + '"></label>' +
      '<label class="field"><span>Output tokens</span>' +
      '<input type="number" min="0" step="1" data-run="' + runIndex +
      '" data-round="' + roundIndex + '" data-round-field="tokens.output" value="' +
      output + '"></label>' +
      '<label class="field"><span>本轮合计</span>' +
      '<output data-calc="round-total" data-run="' + runIndex +
      '" data-round="' + roundIndex + '">' +
      formatNum(input) + " + " + formatNum(output) + " = " + formatNum(input + output) +
      "</output></label>" +
      '<label class="field"><span>验证结果 <em>*</em></span>' +
      '<select data-run="' + runIndex + '" data-round="' + roundIndex +
      '" data-round-field="verdict">' + options + "</select></label>" +
      '<label class="field span-2"><span>人类备注</span>' +
      '<textarea rows="2" data-run="' + runIndex + '" data-round="' + roundIndex +
      '" data-round-field="note" placeholder="验证时的观察、没达成的部分、其他想记的……">' +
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
          ">第 " + (i + 1) + " 轮</option>"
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
      '<h3><span class="run-tag">' + (runIndex + 1) + "</span>模型测试</h3>" +
      '<button type="button" class="icon-btn" data-action="remove-run" data-run="' +
      runIndex + '"' + (state.current.runs.length <= 1 ? " disabled" : "") +
      ">删除这次测试</button>" +
      "</header>" +
      '<div class="field-grid">' +
      '<label class="field"><span>AI 模型 <em>*</em></span>' +
      '<input type="text" data-run="' + runIndex +
      '" data-run-field="model" value="' + esc(run.model) +
      '" placeholder="例如：DeepSeek 4.1 Flash"></label>' +
      '<label class="field"><span>智能体软件 <em>*</em></span>' +
      '<input type="text" data-run="' + runIndex +
      '" data-run-field="agent" value="' + esc(run.agent) +
      '" placeholder="例如：OpenCode"></label>' +
      '<label class="field"><span>测试日期 <em>*</em></span>' +
      '<input type="date" data-run="' + runIndex +
      '" data-run-field="date" value="' + esc(run.date) + '"></label>' +
      '<label class="field span-3"><span>配置描述 <em>*</em></span>' +
      '<textarea rows="2" data-run="' + runIndex +
      '" data-run-field="config" placeholder="使用的工具、权限、推理强度、模型参数、其他环境说明……">' +
      esc(run.config) + "</textarea></label>" +
      '<label class="field span-3"><span>证据链接（每个模型测试一个，可选）</span>' +
      '<input type="text" inputmode="url" data-run="' + runIndex +
      '" data-run-field="evidenceUrl" value="' + esc(run.evidenceUrl) +
      '" placeholder="https://… 录屏或截图的链接"></label>' +
      "</div>" +
      '<div class="run-summary">' +
      '<label class="field"><span>结束于</span>' +
      '<select data-run="' + runIndex + '" data-run-field="outcomeRound">' +
      roundOptions + "</select></label>" +
      '<div class="summary-item"><span>最终结果</span>' +
      renderOutcomePill(run, runIndex) + "</div>" +
      '<div class="summary-item"><span>总 Token</span>' +
      '<strong data-calc="run-total">' + formatNum(inSum + outSum) + "</strong>" +
      '<span class="summary-split" data-calc="run-split">输入 ' +
      formatNum(inSum) + " · 输出 " + formatNum(outSum) + "</span></div>" +
      "</div>" +
      '<div class="rounds-editor-head">' +
      '<h4>轮次 <span class="count-badge">' + rounds.length + "</span></h4>" +
      '<button type="button" class="btn btn-soft btn-sm" data-action="add-round" data-run="' +
      runIndex + '">＋ 添加一轮</button>' +
      "</div>" +
      roundsHtml +
      "</article>"
    );
  }

  function renderEditor() {
    var t = state.current;
    if (!t) {
      els.editor.innerHTML =
        '<div class="editor-empty"><span class="big-emoji" aria-hidden="true">📝</span>' +
        "从左边选一项测试，或者新建一项。</div>";
      return;
    }

    var runsHtml = (t.runs || [])
      .map(function (run, i) {
        return renderRunEditor(run, i);
      })
      .join("");

    els.editor.innerHTML =
      '<form id="test-form" novalidate>' +
      '<div class="editor-top">' +
      "<h1>" + (state.originalId ? "编辑测试" : "新建测试") + "</h1>" +
      '<span id="dirty-hint" class="dirty-hint"' + (state.dirty ? "" : " hidden") + ">有未保存的修改</span>" +
      '<div class="editor-actions">' +
      '<button type="button" class="btn btn-danger btn-sm" data-action="delete-test">' +
      (state.originalId ? "删除测试" : "放弃这项测试") + "</button>" +
      '<button type="submit" class="btn btn-primary btn-sm">保存</button>' +
      "</div></div>" +
      '<section class="panel">' +
      '<h2 class="panel-title">基本信息</h2>' +
      '<div class="field-row">' +
      '<label class="field"><span>标题 <em>*</em></span>' +
      '<input type="text" data-test-field="title" value="' + esc(t.title) +
      '" placeholder="例如：从零构建一个 Todo 应用"></label>' +
      '<label class="field"><span>ID（用于链接）<em>*</em></span>' +
      '<input type="text" data-test-field="id" value="' + esc(t.id) +
      '" placeholder="build-a-todo-app" spellcheck="false" autocomplete="off">' +
      "<small>小写字母、数字和连字符；会作为 test.html?id=… 的链接</small></label>" +
      "</div>" +
      '<div class="field-row" style="margin-top:14px">' +
      '<label class="field" style="grid-column:1/-1"><span>描述 <em>*</em></span>' +
      '<textarea rows="4" data-test-field="description" placeholder="这个测试想考察什么、任务背景、完成标准……">' +
      esc(t.description) + "</textarea></label>" +
      "</div>" +
      "</section>" +
      '<section class="panel">' +
      '<div class="panel-head"><h2 class="panel-title">模型测试 <span class="count-badge">' +
      t.runs.length + "</span></h2>" +
      '<button type="button" class="btn btn-soft btn-sm" data-action="add-run">＋ 添加模型 / 智能体</button>' +
      "</div>" +
      runsHtml +
      "</section>" +
      '<div class="save-bar">' +
      '<button type="submit" class="btn btn-primary">保存测试</button>' +
      "<span>保存后会写入 <code>public/data/tests/&lt;id&gt;.json</code>，并更新 <code>public/data/index.json</code>。之后别忘了在终端里 commit + push。</span>" +
      "</div>" +
      "</form>";
  }

  /* ---------- Validation & normalization ---------- */
  function validateTest(t) {
    var title = (t.title || "").trim();
    var id = (t.id || "").trim();
    var desc = (t.description || "").trim();

    if (!title) return "请填写测试标题";
    if (!id) return "请填写测试 ID";
    if (!/^[a-z0-9][a-z0-9-]*$/.test(id)) {
      return "测试 ID 只能用小写字母、数字和连字符，并且要以字母或数字开头";
    }
    var duplicate = state.tests.some(function (other) {
      return other !== t && other.id === id;
    });
    if (duplicate) return "这个测试 ID 已经被另一项测试使用了，换一个吧";
    if (!desc) return "请填写测试描述";
    if (!t.runs || !t.runs.length) return "至少需要添加一个模型 / 智能体测试";

    for (var i = 0; i < t.runs.length; i++) {
      var run = t.runs[i];
      var label = "第 " + (i + 1) + " 个模型测试";
      if (!(run.model || "").trim()) return label + "：请填写 AI 模型";
      if (!(run.agent || "").trim()) return label + "：请填写智能体软件";
      if (!/^\d{4}-\d{2}-\d{2}$/.test(run.date || "")) {
        return label + "：请填写测试日期";
      }
      if (!(run.config || "").trim()) return label + "：请填写配置描述";
      if ((run.evidenceUrl || "").trim() && !/^https?:\/\//i.test(run.evidenceUrl.trim())) {
        return label + "：证据链接需要以 http:// 或 https:// 开头";
      }
      if (!run.rounds || !run.rounds.length) return label + "：至少需要一轮";

      for (var j = 0; j < run.rounds.length; j++) {
        var round = run.rounds[j];
        var rlabel = "第 " + (i + 1) + " 个模型测试 · 第 " + (j + 1) + " 轮";
        if (!(round.prompt || "").trim()) return rlabel + "：请填写提示词";
        if (["passed", "partial", "failed"].indexOf(round.verdict) === -1) {
          return rlabel + "：请选择验证结果";
        }
      }

      var outRound = toInt(run.outcomeRound) || run.rounds.length;
      if (outRound < 1 || outRound > run.rounds.length) {
        return label + "：结束轮次超出了范围";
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
      run.date = (run.date || "").trim();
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
    var t = state.current;
    var error = validateTest(t);
    if (error) {
      toast(error, "error");
      return;
    }

    normalizeTest(t);
    t.updatedAt = new Date().toISOString();

    var oldId = state.originalId;
    var rename = oldId && oldId !== t.id;

    var chain = Promise.resolve();
    if (rename) {
      chain = chain.then(function () {
        return state.testsDir.removeEntry(oldId + ".json");
      });
    }

    chain
      .then(function () {
        return writeJson(state.testsDir, t.id + ".json", t);
      })
      .then(function () {
        var exists = state.tests.indexOf(t) !== -1;
        if (!exists) state.tests.push(t);
        state.originalId = t.id;
        state.dirty = false;
        state.idTouched = true;
        return writeIndex();
      })
      .then(function () {
        renderSidebar();
        renderEditor();
        toast("已保存到 public/data/tests/" + t.id + ".json");
      })
      .catch(function (err) {
        toast("保存失败：" + (err && err.message ? err.message : err), "error");
      });
  }

  function deleteCurrent() {
    var t = state.current;
    if (!t) return;
    var name = (t.title || "").trim() || "（未命名测试）";
    var msg = state.originalId
      ? "确定删除「" + name + "」吗？\n这会删除本地 JSON 文件，无法撤销。"
      : "确定放弃这项还没保存的测试吗？";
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
        toast("已删除「" + name + "」");
      })
      .catch(function (err) {
        toast("删除失败：" + (err && err.message ? err.message : err), "error");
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
    var t = state.current;
    if (!t || t.runs.length <= 1) return;
    if (!window.confirm("确定删除这次模型测试（包括它的所有轮次）吗？")) return;
    t.runs.splice(runIndex, 1);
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

  /* ---------- Startup checks ---------- */
  if (!window.showDirectoryPicker) {
    showWelcomeMsg(pickerSupportMessage());
  }

  /* ---------- Restore remembered folder ---------- */
  idbGet(HANDLE_KEY)
    .then(function (handle) {
      if (!handle) return;
      state.pendingHandle = handle;
      els.welcomeBtn.textContent = "重新连接 public/data 文件夹";
      if (els.welcomeNote) {
        els.welcomeNote.textContent =
          "已记住上次使用的文件夹，点击按钮并允许访问即可继续。数据只保存在你的本地仓库里。";
      }
    })
    .catch(function () {});
})();
