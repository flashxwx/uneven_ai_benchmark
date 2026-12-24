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

🚧 Early stage: only the project idea and repository initialization are done; the website is still being planned.

## Local Development

The public website lives in `public/`. Preview it locally with any static file server:

```bash
cd public
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Project Structure

```text
public/              Public end-user website (deployed to GitHub Pages)
.github/workflows/   GitHub Actions deployment workflow
```

## License

[MIT](LICENSE) © Flash
