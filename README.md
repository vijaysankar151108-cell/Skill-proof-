# SkillProof: skill passports for skilled workers

Workers without degrees (electrician, plumber, mechanic, mobile repair, laptop repair, AC technician, carpenter, welder) answer practical questions. AI grades them and they get a verifiable certificate with a QR code. Employers verify it, and can endorse the worker.

Workers can also be found and hired by customers on the same site. Frontend and backend run on **one host and one port**: Express serves the API under `/api` and the website from `public/`.

## Run it on your computer

1. Install Node.js (LTS) from nodejs.org. Check with `node -v` (v18 or higher).
2. In this folder:
   ```bash
   npm install
   cp .env.example .env      # Windows: copy .env.example .env
   ```
3. Open `.env`, replace the `CERT_SECRET` placeholder with a long random secret, and paste ONE AI key:
   - `GEMINI_API_KEY` (free, from https://aistudio.google.com/apikey), or
   - `ANTHROPIC_API_KEY` (from the Anthropic Console API keys page; API usage needs credits. A Claude account/session credential is not an API key.)
4. Start:
   ```bash
   npm start
   ```
5. Open http://localhost:3000 . The home page and worker directory show profiles created by real test takers; they are empty until the first certificate is issued.
   Windows: if you see `Could not read package.json`, you are one folder too high. `cd` into the folder that contains `package.json` first.

No key yet and only want to click through the screens? Set `DEMO_MODE=1` in `.env`. Scores then come from answer length only (not AI) and the certificate says so. Never demo with it on.

Other devices on the same Wi-Fi can open `http://YOUR-COMPUTER-IP:3000`. For a public link use `ngrok http 3000` or deploy (below).

## What is built

- 8 trades, 7 or 8 questions each. Every person gets 5 random ones.
- English, Tamil and Hindi on screen. Questions and AI feedback are in the chosen language.
- AI follow-up question written from the worker's own answers (needs an AI key).
- Strict grading from the AI's own expertise. Cutoffs: Beginner 55%, Skilled 70%, Expert 85% (Expert also needs a good follow-up answer).
- Camera proctoring requires the test taker's consent and camera permission. A MediaPipe face-landmark model checks for a single face, continuity with a temporary in-browser reference, and sustained looking away; three or more total integrity flags prevent a certificate.
- Camera frames and temporary face landmarks remain in the browser and are not recorded or sent to the server. Only the monitoring-flag count is sent to the server and saved with an issued certificate. The face-analysis library and model are downloaded from jsDelivr and Google. This heuristic is not identity verification and cannot reliably prevent cheating; camera permissions require HTTPS or localhost.
- Paste and drop are blocked, implausibly fast typing is flagged, and each phone number gets 3 attempts a day.
- No answer key anywhere in the code or the browser, and no keyword fallback grader.
- Certificates are sealed with a hash. Editing a record makes Verify say it has changed.
- Employers can add endorsements on the Verify page. They show on the passport.
- Every certificate shows how it was checked: written test, practical proof (not yet), endorsements.

## Customers and workers

One website, one page (`public/index.html`), these screens:

| Screen | Address | Who |
|---|---|---|
| Home, with available certified workers from saved records | `/#/` | everyone |
| Skill test (5 questions + AI follow-up, voice typing where the browser supports it) | `/#/test` | workers |
| Find workers: filter by trade, level, city, name | `/#/find` | customers |
| Certificate check + employer endorsement | `/#/verify/<certificate-id>` | employers, customers |
| My requests: replies, worker phone, rating | `/#/requests` | customers |
| Worker inbox: accept, decline, complete, profile | `/#/inbox` | workers |

The whole site switches between English, Tamil and Hindi with the buttons in the header, and the test is taken in the language that is selected. The certificate states whether camera checks were enabled; it does not store a face template or video.

How a job works: the customer sends a request to a certified worker. The worker sees the customer's name and the job, and the customer's phone number is shown only after the worker accepts. When the worker marks the job completed, the customer rates it and the rating appears on the worker's card. Reviews, endorsements, city and availability are not part of the certificate seal, so they can change while the certificate stays valid. Only certificates whose seal is intact are listed.

Certificates, worker profiles, requests, endorsements, and reviews are saved in `data/db.json`. Only certificates issued after a successful assessment appear in the directory. Existing records marked as seeded demo certificates (and requests addressed to those demo workers) are removed once when the server next starts; other saved records are preserved. Workers log in with their own certificate ID and the phone number they used for the test.

The QR on a certificate opens its verify page. Set `PUBLIC_URL` in `.env` when deployed so the QR points to your real address.

## Files

```
server.js        Express server, API, sessions, certificates, attempts
ai.js            Gemini / Claude calls: translate, follow-up, grading
questions.js     Question pools per trade (edit to add questions or trades)
public/          Website: index.html, app.js (all screens), i18n.js (all text in 3 languages), style.css
                 customer.html and worker.html only redirect to the new screens
data/db.json     Created automatically (certificates and attempt counts)
```

The JSON database is suitable for local use. Render's free service does not preserve local files between redeploys, so use persistent storage before collecting production records there.

## API

| Route | What it does |
|---|---|
| `GET /api/trades` | list trades |
| `POST /api/start` | check attempts, pick 5 random questions, return a test session |
| `POST /api/followup` | AI follow-up question from the answers so far |
| `POST /api/assess` | grade, apply integrity checks, issue certificate |
| `GET /api/certificate/:id` | certificate and QR code |
| `GET /api/verify/:id` | valid, not found, or changed |
| `POST /api/endorse/:id` | add an employer endorsement |
| `GET /api/workers` | search certified workers (`trade`, `level`, `city`, `q`, `available=1`) |
| `GET /api/workers/:id` | one worker's public profile |
| `POST /api/requests` | customer sends a job request |
| `POST /api/requests/lookup` | customer lists own requests by phone |
| `POST /api/requests/:id/review` | customer rates a completed job |
| `POST /api/worker/inbox` | worker's requests (certificate ID + phone) |
| `POST /api/worker/profile` | worker sets city, bio, availability |
| `POST /api/requests/:id/respond` | worker accepts, declines or completes |

## Add a trade

1. Add it in `questions.js` (a key, an English name and a pool of questions with ids).
2. Add `tr_<key>` and `sub_<key>` lines in `public/i18n.js` in English, Tamil and Hindi.

## Deploy on Render (single host)

1. Push this folder to GitHub (`.env` and `data/db.json` are git-ignored).
2. In Render, choose New, Blueprint and connect the repo. Render reads `render.yaml`.
3. Enter `GEMINI_API_KEY` in Render. The Blueprint selects `gemini-2.5-flash` and generates `CERT_SECRET`.
4. Add persistent storage before collecting real records. Render's free service resets local files on redeploy, including `data/db.json`.

## Honest limits (say these in the pitch)

- Worker login uses certificate ID + phone number as a simple check. A real launch should send an OTP to the phone.
- Customers are identified by phone number only; there is no customer account yet.
- Worker login uses certificate ID + phone as a simple check. For production, use an OTP sent to the phone.
- An online test cannot stop someone else taking it for the worker. The passport shows what was checked, and employer endorsements and practical video proof are the next steps.
- This is a recognition certificate, not a government qualification.
- Have a native speaker review the Tamil and Hindi text, and people from each trade review the questions.
