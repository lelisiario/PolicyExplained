# 🏛️ Policy Explained [In Active Development]

A comprehensive, full-stack civic technology platform designed to bridge the gap between complex federal data systems and everyday citizens. Policy Explained aggregates, simplifies, and tracks federal legislative data, executive actions, judicial updates, and voting records into a secure, accessible, single-source dashboard.

---

## 🗺️ Project Status

Policy Explained is live at [policyexplained.org](https://policyexplained.org). Its mission: expand civic access to everyone, by making legislation and policy easy to find and understand, so more people feel informed enough to take part.

| Phase | Component | Status |
| :--- | :--- | :--- |
| **Phase 1** | Project scope, UI framework and layout (navy and gold design, hamburger menu, mobile layout) | **Complete** |
| **Phase 2** | Bill and member imports, sign-in, tracking and Dashboard | **Complete** |
| **Phase 3** | Data pipelines: hourly bill refresh, three Congresses kept, policy areas, search and filters | **Complete** |
| **Phase 4** | Translation (19 languages), trust pages, educational resources | **Complete** |
| **Phase 5** | AI question assistant | **Live (first version)** |
| **Phase 6** | New-Congress update and official news | **Live** |
| **Phase 7** | President/VP/SCOTUS data, interactive map, voting records, alerts, accessibility settings | **Planned** |

### ✅ Live now
*   **Bills:** the 119th, 118th and 117th Congresses, with the 120th added automatically when it begins on January 3, 2027, from the official Congress.gov API, refreshed every hour, with a page for each bill and a sources box.
*   **Search:** whole-word keyword search, common abbreviations (like EPA), bill numbers typed any way (`HR 1234`, `hr1234`), and policy areas.
*   **Filters and sorting:** chamber, status, Congress, topic, sponsor and committee; sort by latest action and more.
*   **Members of Congress:** House and Senate lists and a page for each member, refreshed daily.
*   **Find My Representatives:** address search (U.S. Census geocoder) that shows a reader's members of Congress; signed-in readers see them on the Dashboard under "My Representatives".
*   **Accounts:** sign-in with email or Google (Firebase); track bills and officials and see them on the Dashboard.
*   **19 languages:** English plus Brazilian Portuguese, Spanish, Simplified and Traditional Chinese, Vietnamese, Tagalog, Arabic, French, Korean, Russian, Haitian Creole, German, Hindi, Japanese, Italian, Polish, Farsi and Punjabi. Bills are translated the first time someone opens them and saved, using Cloudflare Workers AI, with English as the fallback.
*   **Educational resources:** how Congress works, how a bill becomes law, media literacy, trusted sources (.gov and the Library of Congress), FAQ and glossary.
*   **Trust:** About page (an independent, nonpartisan project), Report a problem page, Privacy page, and the official source linked on every bill.
*   **Sitemap:** `/sitemap.xml` lists the public pages, the Issues guides once they're live, current members of Congress, and the bills that have moved furthest or already have a plain-words version; `/robots.txt` points search engines to it. Search engines see only saved plain-words versions and translations, so they never use the daily AI allowance.
*   **Bills in plain words:** each bill page shows a short plain-words version of the official summary, written once by Workers AI from the Congressional Research Service summary and saved, with the official summary always shown under it. When a committee report has both, a "What each side says" box sums up the committee majority's and the minority's views, each credited, with a link to the report.
*   **Question assistant:** a chat button on every page answers questions about bills and how government works in the reader's language, with a numbered official source for every sentence and no opinions or voting advice. It explains topics like "Medicare for All" through the bills on them, uses each bill's official summary, gives both sides only as committee reports or an issue guide's credited arguments state them, and lists matching bills when it can't answer. Details in [`assistant/README.md`](assistant/README.md).
*   **News:** a News page in the menu with headlines from six official, public-domain sources (Congress.gov, GovInfo, the Federal Register, the Congressional Budget Office, the Government Accountability Office and the Congressional Research Service), checked about once an hour, plus an "In the news" box on bill pages that have related headlines. Only the headline, date, source and link are saved; each opens on the official site. Headlines stay in English.
*   **Issues:** a page for each big topic (Medicare for All and the minimum wage first) with a short version, how things are today (so a new cost or wait is never shown alone), how it would work, the bills, what studies found, why they disagree, each side's credited arguments, common questions, and a source library that shows who paid for each study and who checked it. Every study is treated the same way, whatever its politics: no industry, big personal donor or advocacy group paid for it, it shows its data and method, the guide says what is known about who checked it (we look for outside experts), and the guide says when other good studies reached a different result. The text is one plain file, [`public/data/issues.json`](public/data/issues.json), so reading it uses no database and no AI. The menus are in all 19 languages and the guides are in English for now. The assistant uses the same file: it cites the studies next to the bills and links the guide.
*   **Design rule:** no party-coded colors (no Democrat blue or Republican red) anywhere on the site.

### 🔜 Planned (each its own change)
1.  **New Congress in January:** built. The 120th Congress is added on January 3, 2027, and members refresh every 6 hours for the first two weeks while new legislators are sworn in.
2.  **President, Vice President and current Supreme Court:** import who holds each office (the pages now explain the offices and link to the official sites).
3.  **Interactive map** of districts and their elected officials (the page is a placeholder today).
4.  **Voting records** on each member's page.
5.  **News on the homepage:** a few of the newest official headlines on the home page.
6.  **News for the assistant:** let the assistant quote the official headlines from the News page, for questions that bill data alone can't answer.
7.  **Alerts:** email notifications for tracked bills and officials.
8.  **Accessibility settings:** larger text and high contrast.
9.  **Speed and scale:** cached list counts and full-text (FTS5) search.

### 💰 Free-plan limits we design around
*   Cloudflare Workers Free; the $5/month Workers Paid plan only if the site outgrows the free limits.
*   D1: 5 million rows read and 100,000 rows written a day. The site counts its own writes and pauses background work at 80,000 (`DAILY_WRITE_STOP` in `worker/index.ts`), so tracking bills, saving a district and reporting mistakes keep working. Paused work carries on where it stopped after midnight UTC (4 PM Pacific in winter, 5 PM in summer).
*   Workers AI: 10,000 free units a day (resets at midnight UTC), split 6,000 for translations and 4,000 for the assistant. Plain-words versions come out of the translation share, up to 1,500 a day.
*   Today's usage is on the owner-only page at `/usage`.

---

## 🛠️ Technical Stack & Infrastructure

*   **Frontend UI:** React 19, TypeScript, MUI 7, Vite
*   **Backend:** Cloudflare Worker in TypeScript (`worker/index.ts`) for the site and `/api/*` routes; a second Cloudflare Worker in Python (`assistant/`) for the question assistant, connected by a service binding
*   **Database:** Cloudflare D1 (SQLite)
*   **AI:** Cloudflare Workers AI (translation and the assistant); the assistant can switch to the Claude API with a key and a daily spending cap
*   **Security & Identity:** Firebase Authentication, HTTPS, Cloudflare Rate Limiting on everything under `/api/*`
*   **Data sources:** Congress.gov API, U.S. Census geocoder
*   **Analytics:** Google Analytics (described on the Privacy page)

---

## 📋 Comprehensive Functional Specifications (User Stories & Acceptance Criteria)

This section serves as the master blueprint for application logic and feature execution.

### 🔐 1. Identity & Security
*   **User Login (Authentication):** *(Live, Firebase)*
    *   *WHEN* I use the secure login interface,
    *   *THEN* the system authenticates my identity via OAuth and establishes a secure user session.
*   **Data Tracking (Persistence):** *(Live)*
    *   *WHEN* I am successfully logged into my session and click "Track,"
    *   *THEN* the application writes that specific legislative ID to my database profile so I can track it over time.
*   **Personalized Dashboard:** *(Live)*
    *   *WHEN* I navigate to my dashboard while logged in, 
    *   *THEN* the system reads my unique user profile from the database and displays my tracked legislation at a glance.
*   **Security Guardrails:** 
    *   *WHEN* I use the website, 
    *   *THEN* my data is protected with strong security measures including HTTPS, secure login mechanisms, and regular security audits.
*   *Developer Note (Support Parallel):* Setting up the initial OAuth workflow establishes secure user authentication and token exchange. The subsequent engineering milestone involves bridging authentication to persistence—specifically building server-side database endpoints and schema architecture to map authenticated unique session IDs to persistent user data-tracking states.

### 🔍 2. Search, Filtering, & Data Consumption
*   **Legislation Search:** *(Live)*
    *   *WHEN* I use the search bar for keywords, 
    *   *THEN* legislation matching my keywords appears on a search results screen.
*   **Filtering and Sorting:** *(Live for legislation)*
    *   *WHEN* I view legislation or elected officials, 
    *   *THEN* I can filter and sort them by various criteria such as date, topic, committee, policy area, chamber, sponsor/cosponsor, status, and congressional session (e.g., 118th Congress).
*   **District Search:** *(Live: address search shows your members of Congress)*
    *   *WHEN* I search for my district using my address, 
    *   *THEN* I can see the relevant district information.

### 👥 3. Public Official Tracking & Voting Records
*   **Elected Officials Information:** *(Congress live; President, VP and SCOTUS planned)*
    *   *WHEN* I am able to see all current elected officials serving in the offices of President, Vice President, Congress, and SCOTUS, 
    *   *THEN* I am able to save these officials to my profile so that I can easily track their votes and bill introductions.
*   **Voting Records:** *(Planned)*
    *   *WHEN* I view an official’s profile, 
    *   *THEN* I can see their voting records.

### 📰 4. Content Delivery & Interface Navigation
*   **Homepage News Articles:** *(News page live; homepage cards planned)*
    *   *WHEN* I visit/click on the homepage, 
    *   *THEN* there will be boxes/cards inside each containing a current news article related to news on the federal level.
*   **Hamburger Menu Navigation:** *(Live)*
    *   *WHEN* I click on the hamburger menu on the top left of the page, 
    *   *THEN* I am able to see a menu with options to go to pages for House of Representatives Members, Senators, Office of the President, Office of the Vice President, SCOTUS, Current Legislation, Previous Legislation, and Congressional News.

### 📊 5. Advanced UI Components & Pipelines
*   **Data Visualization:** *(Planned)*
    *   *WHEN* I view legislative data, 
    *   *THEN* I can see visual summaries such as pie charts or bar graphs.
*   **Interactive Maps:** *(Planned)*
    *   *WHEN* I view the district information, 
    *   *THEN* I can see an interactive map showing the districts of the elected officials.
*   **Notification Pipelines:** *(Planned)*
    *   *WHEN* I track legislation or saved officials, 
    *   *THEN* I can opt to receive email or SMS notifications for updates.
*   **Historical Data:** *(Partly live: the 117th Congress onward)*
    *   *WHEN* I visit the historical data section, 
    *   *THEN* I can access past legislation and elected officials’ information.

### 🌐 6. Accessibility & Learning Resources
*   **Educational Resources:** *(Live)*
    *   *WHEN* I visit the educational resources section, 
    *   *THEN* I can access explanations of how legislation is made and the roles of different government branches, along with FAQs and a glossary.
*   **Accessibility Options:** *(Planned; translation into 19 languages is live)*
    *   *WHEN* I need accessibility options, 
    *   *THEN* I can choose larger text, high contrast, and screen reader compatibility settings.
*   **Mobile Compatibility:** *(Live)*
    *   *WHEN* I access the website on a mobile device, 
    *   *THEN* the site is fully responsive and functions well.

### 🤖 7. Intelligent Assistance
*   **AI Chatbot System:** *(Live for bills and how government works; officials and trusted news planned)*
    *   *WHEN* I visit the website, 
    *   *THEN* I can interact with an AI chatbot that can answer questions about legislation, elected officials, and general information about the federal government.
    *   *WHEN* I ask the AI chatbot a question, 
    *   *THEN* it provides accurate and relevant information or directs me to the appropriate section of the website.
*   **Trusted Sources Only:**
    *   *WHEN* the AI chatbot answers,
    *   *THEN* every statement is backed by a linked official or trusted source, with no opinions, predictions or voting advice.

---

## 🔧 Current Development Setup

The site is a React + TypeScript app built with Vite, served by a Cloudflare Worker (`worker/index.ts`) that also handles the `/api/*` routes and reads bills from a Cloudflare D1 database.

1. **Clone the project and install packages:**
   ```bash
   git clone https://github.com/lelisiario/PolicyExplained.git
   cd PolicyExplained
   npm install
   ```
2. **Run the front end locally:** `npm run dev`
3. **Build for production:** `npm run build` (outputs to `dist/`, which is not committed)

### Cloudflare settings
Add these in Workers & Pages > policyexplained > Settings > Variables and Secrets, as type **Secret**:
* `CONGRESS_API_KEY`: your Congress.gov API key (required for bills to load)
* `SYNC_TOKEN`: optional; lets you refresh bills by hand with `POST /api/sync` and the header `Authorization: Bearer <token>`. Bills refresh on their own every hour, and the list of members of Congress once a day. The site keeps bills from the current Congress and the three before it, but none older than the 117th (`CONGRESSES_TO_KEEP` and `FIRST_KEPT_CONGRESS` in `worker/index.ts`, matched in `assistant/src/policy_assistant/retrieval.py`). A new Congress is picked up on its own at noon Eastern on January 3 of odd years. Older bills load 250 an hour until every kept Congress is in, and a Congress that ages out is removed 1,000 bills an hour, and both stop for the day once 30,000 rows have been written, leaving room for new and changed bills. Every 5 minutes it also looks up the policy area of 25 bills (newest first), so search can match topics like "Environmental Protection" that aren't in a bill's title.

### Accounts (Firebase)
Sign-in uses Firebase Authentication (project `policy-explained`). The Worker checks each signed-in request itself, so no extra secret is needed. Two things to check in the Firebase console:
* Authentication > Sign-in method: Email/Password and Google are turned on.
* Authentication > Settings > Authorized domains: `policyexplained.org` is listed, or sign-in will fail on the live site.

Tracked bills and officials are saved in the D1 table `tracked_items`, which the Worker creates the first time it's needed.

### Owner settings
* `OWNER_EMAIL` (Secret): the sign-in email allowed to open the `/usage` page.

### Question assistant
The assistant is its own Worker, `policyexplained-assistant`, in the `assistant/` folder. Setup steps are in [`assistant/README.md`](assistant/README.md). The main site reaches it through the `ASSISTANT` service binding in `wrangler.json`; until that Worker exists, the chat button stays hidden.

### Daily limits
The free plan allows 5 million database rows read a day for the whole account, and stops every read after that until midnight UTC. Reading or searching every bill costs more than 57,000 of them, so:
* The number of bills of each Congress, chamber and status is counted once every 6 hours and saved in `sync_state` (`bill_counts`). Bill lists and the list of members are kept at Cloudflare's edge for 10 minutes.
* Searches and other lists that read many bills stop for the day at 3 million rows (`DAILY_LIST_READS` in `worker/index.ts`), about 50 new word searches. Bill pages, the plain list, tracking and searches by bill number keep working.
* Each visitor can make 300 requests a minute, of which 20 of each kind of work that uses a daily allowance: new AI texts, Congress.gov lookups, lists that aren't saved yet, address lookups and saves (`worker/limits.ts` and `ratelimits` in `wrangler.json`). A bill page over the limit shows the saved details. Visitors are told apart only inside Cloudflare's rate limiter; nothing about them is saved.
* Half of each day's AI allowance is open at midnight UTC, and the rest opens little by little over the day.

### Sitemap
New public pages go in `PAGES` in `worker/sitemap.ts`; Issues guides, members and bills are added on their own. The bill and member list is worked out once a day and saved as one row in `sync_state`, so search engines asking for the file don't use up the free daily database reads. `public/robots.txt` holds the address of the sitemap, and Cloudflare adds its AI-crawler rules above it.

### Deploy tip
If a build of `policyexplained` fails at the last step with Cloudflare error 10013, the new version was still uploaded. Open Workers & Pages > policyexplained > Deployments and deploy that version from there.
