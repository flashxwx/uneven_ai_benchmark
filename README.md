# Uneven AI Benchmark

**English** | [中文](README.zh-CN.md)

AI systems built on the Transformer architecture are uneven in their capabilities — they perform differently across different tasks. **Uneven AI Benchmark** aims to record how these AIs perform on various task tests, and how their performance trends across model versions.

> This is an end-user website project, planned to be published via **GitHub Pages**.

---

## How AI Performance Is Tested

0. Select an AI agent application and an AI model, then record the entire test process as evidence of reasonable reliability.
1. Give the AI a clear and well-defined task goal, and let it work continuously until the AI considers the goal achieved.
2. Once the AI stops working, record the token usage. A human then verifies the extent to which the goal was achieved and records the result.
3. If the goal was not fully achieved, tell the AI which aspects were not met, and let it continue working until the AI considers the goal achieved.
4. Return to step 2.
5. If the goal is still not achieved, note this down and end the test.

---

## Disclaimer

- This is not a particularly professional or mature project.
- Some data relies on human subjective judgment. While it has a certain degree of reliability, it is not absolute — please interpret it with reason.
- The website is developed by AI; all recording and verification work is done entirely by humans.

---

## Project Status

🚧 Early stage: the homepage, tests pages, dark mode, and the local admin tool are in place. Test records are just starting to be collected.

## Local Development

Serve the repository root so both the public site and the admin tool are available:

```bash
python3 -m http.server 8000
```

- Website: <http://localhost:8000/public/>
- Admin tool: <http://localhost:8000/admin/>

## Admin Tool (Local Only)

`admin/` is a data-entry page for adding and updating tests. It runs only on your own machine and is **not** deployed to GitHub Pages.

1. Run the local server above.
2. Open <http://localhost:8000/admin/> in Chrome or Edge (File System Access API is required).
3. Click **选择 public/data 文件夹** and pick the repo's `public/data` folder. The browser will ask for read/write permission.
4. Create or edit a test, add runs (model + agent) and rounds, then click **保存**.
5. Commit and push the changes; the GitHub Actions workflow deploys the updated `public/`.

Saving writes `public/data/tests/<test-id>.json` and updates `public/data/index.json`.

## Project Structure

```text
public/              Public end-user website (deployed to GitHub Pages)
  data/              Test records and index.json, written by the admin tool
admin/               Local-only data entry tool (not deployed)
.github/workflows/   GitHub Actions deployment workflow
```

## License

[MIT](LICENSE) © Flash
