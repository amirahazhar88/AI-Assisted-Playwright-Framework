# AI-Assisted Playwright Framework

[![UI Tests](https://github.com/amirahazhar88/AI-Assisted-Playwright-Framework/actions/workflows/ui-test.yml/badge.svg)](https://github.com/amirahazhar88/AI-Assisted-Playwright-Framework/actions/workflows/ui-test.yml)
[![API Tests](https://github.com/amirahazhar88/AI-Assisted-Playwright-Framework/actions/workflows/api-test.yml/badge.svg)](https://github.com/amirahazhar88/AI-Assisted-Playwright-Framework/actions/workflows/api-test.yml)

My test automation portfolio. I took an open-source news app, ran it locally in Docker, and wrote UI tests in Playwright, API tests in pytest and a few SQL checks on the data. Every pull request runs the tests in GitHub Actions and publishes an Allure report.

I wrote the test plan and test cases myself. Claude Code helped with a lot of the code, and I reviewed every change before it went in. When a test failed, I worked out whether it was a real bug or a mistake in the test. The real bugs are written up in [docs/bugs](docs/bugs), and their tests are marked as expected failures so I'll know when they get fixed.

## What this project covers
- UI automation (Playwright)
- API testing (pytest + requests)
- SQL data integrity checks
- CI with GitHub Actions
- Allure test report

## Application under test
**newsclip**, a news/blogging app (articles, comments, favorites, follows, tags). It lives in this repo under [`app/`](app), adapted from the MIT-licensed [RealWorld](https://github.com/gothinkster/realworld) example apps:

| Part | Folder | Stack | Local URL |
|------|--------|-------|-----------|
| Frontend | [`app/web`](app/web) | Vue 3, Pinia, Vite | http://localhost:8080 |
| API | [`app/api`](app/api) | Node/Express, MySQL, Docker Compose | http://localhost:3100/api |

## Project structure
```
app/            newsclip, the application under test (api/ and web/), not modified
tests/
  api/          pytest + requests
  ui/           Playwright (TypeScript)
  sql/          data integrity queries
docs/           test plan, test cases, bug reports
scripts/        report and test-case generators
.github/        CI workflow
```

## How to run
1. **API** (needs Docker):
   ```sh
   cd app/api && docker compose up -d --build
   ```
2. **Frontend:**
   ```sh
   cd app/web
   cp .env.example .env.local   # points the app at http://localhost:3100/api
   npm install && npm run serve
   ```
3. **API tests** (pytest):
   ```sh
   cd tests/api
   python3 -m venv .venv && .venv/bin/pip install -r requirements.txt
   .venv/bin/python -m pytest
   ```
4. **UI tests** (Playwright):
   ```sh
   cd tests/ui
   npm ci && npx playwright install chromium
   npm test                                  # Chromium (the only configured browser)
   BASE_URL=http://localhost:8080 npm test
   npm run test:headed                       # watch the browser; also test:ui and report
   ```
5. **SQL checks** (needs the Docker stack):
   ```sh
   tests/sql/run_checks.sh
   ```

## Test report
One combined [Allure](https://allurereport.org/) report for the API and UI suites:

```sh
scripts/report.sh --open        # runs both suites, writes allure-report/index.html
```
In CI the report is attached to every run as the `allure-report` artifact, and published to GitHub Pages for pushes to `main` (run history and trends are kept between runs). Publishing needs *Settings > Pages > Source: GitHub Actions*.

## Documentation
| Document | What it is |
|---|---|
| [docs/test-plan.md](docs/test-plan.md) | Scope, approach, risks, exit criteria, feature coverage matrix |
| [docs/test-cases.md](docs/test-cases.md) | Every automated test case (generated from the code) |
| [docs/test-summary.md](docs/test-summary.md) | Results, defects, exit-criteria verdict |
| [docs/bugs/](docs/bugs) | Nine defect reports with evidence |
| [docs/ui-framework-roadmap.md](docs/ui-framework-roadmap.md) | How the UI framework was built, step by step |

## AI-assisted workflow
This project was built with Claude Code as a pairing partner, working like a senior colleague: I set the goals and made the decisions, and the assistant wrote code, explained the reasoning, and challenged results.

**What I decided:**
- The application to test, and its rebrand.
- The scope: UI, API and SQL tests, run in CI on every pull request.
- The tools: Playwright, pytest and Allure.
- What to cut, and why:
  - AI evaluation, accessibility and exploratory testing, to keep the portfolio focused on the three core layers.
  - Firefox and WebKit, to keep CI fast. They can be added back as extra projects in the Playwright config.

**What I did myself:** I reviewed every change before it was committed, and I decided whether each failure was an app bug or a test mistake before anything was fixed or logged.

**How the assistant was used:** drafting page objects, fixtures and specs; probing the API to learn real behaviour before writing assertions; investigating failures; drafting bug reports and documents; and reviewing diffs before they were committed.

**Rules that kept the output trustworthy:**
- Reproduce a failure below the UI (curl, API calls) before calling it an app bug or changing a test.
- Prove a check can fail (inject a bad row, or run the test without the fix) before trusting a pass.
- Known defects are written as strict expected failures, so the suite stays honest and notices when a bug is fixed.
- Nothing is committed, pushed or merged unless I ask for it.
- Verify counts and file lists after generated edits. A silent failure once left a whole test file uncreated; it was caught by checking the collected test count.

**Reusable workflows** are saved as project skills in [`.claude/skills/`](.claude/skills): `start-stack`, `log-bug` and `triage-failure`.

