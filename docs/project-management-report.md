## Executive summary

Campus Care Desk gives students one local place to report facility faults and check progress, while a facilities administrator reviews and updates the queue. It is deliberately bounded to three functional modules, two roles, one MariaDB database and one application table. It has no cloud dependency, external API, payment flow, AI feature, or preloaded complaint data. The browser interface is served on loopback by Node.js; persistent records live in the XAMPP MariaDB server on the same computer.

### Acceptance criteria

| ID | Acceptance criterion | Evidence / result |
|---|---|---|
| AC-1 | A student can submit a valid facilities report and receive a unique reference | Submission API plus receipt screen |
| AC-2 | A student can look up a report using its reference without seeing the reporter's email | Tracking API returns only report-facing fields |
| AC-3 | Staff authentication protects queue and summary routes | Session-gated administrator routes |
| AC-4 | Staff can filter reports and update status and a student-facing note | Administrator queue |
| AC-5 | Status and facility summaries reflect stored database records | Live aggregate queries |
| AC-6 | Invalid values are rejected on the server | Unit tests and field-level validation |
| AC-7 | The UI can be used on narrow and wide displays with keyboard-accessible controls | Responsive CSS, semantic form labels, visible focus styles |
| AC-8 | The application connects only to a persistent local XAMPP MariaDB instance | `DB_HOST` loopback check and XAMPP setup script |

## 1. Project introduction and initiation

### Background and problem statement

Students notice broken classroom equipment, laboratory faults, furniture damage, electrical issues, and connectivity problems. Informal messages can lack the exact location, reach the wrong staff member, or leave the student uncertain about progress. Campus Care Desk provides a small, traceable intake and update workflow for those facility reports.

### Objectives and justification

1. Capture the reporter, facility, location, urgency, title, and a useful description in one validated form.
2. Give each saved report a private reference code that a student can use to check its current status.
3. Give the facilities administrator a filtered queue, status updates, resolution notes, and basic counts.
4. Run without paid or cloud services, using persistent data on the local XAMPP database server.
5. Fit the three-day course exercise and the stated module, role, database, and table caps.

![Campus Care homepage](screenshots/home.jpg)

### Project manager responsibilities

The student project manager should confirm scope with the instructor, define the work packages, assign and coordinate tasks, maintain the schedule and issue/risk logs, review change requests, communicate status, confirm acceptance criteria, arrange a demonstration, and prepare closure evidence. For an individual team, one person may perform more than one function, but the roles and decisions should still be recorded.

### Project charter

| Charter item | Definition |
|---|---|
| Sponsor / requester | Course instructor and campus facility stakeholders |
| Project manager | Student team lead (enter actual name) |
| Purpose | Make campus facility complaints traceable from intake to staff update |
| Product | Local web application, one MariaDB schema, source, tests, report, demonstration |
| Time constraint | Three calendar days per examination brief; the schedule below is a baseline plan |
| Cost constraint | Minimize cash expense by using existing computer, open-source tools, and local server |
| Scope boundary | Three functional modules, two roles, one database type, at most five tables |
| Assumptions | Windows computer, Node.js installed, XAMPP MariaDB available locally, staff password provisioned locally |
| Constraints | No AI feature or API, no cloud, external API, payment, or third-party automation; student demonstration required |
| Success measure | Acceptance criteria AC-1 to AC-8 pass and the team can explain and demonstrate the work |

### Organization and project environment

The work is a small, timeboxed student project. The student team reports to the instructor; the campus facilities administrator is the operational user; students are report submitters. Development and runtime components remain on one Windows computer. The app binds to `127.0.0.1`; its data server is XAMPP's bundled MariaDB and does not require an internet connection after setup.

### Team composition and responsibilities

| Function | Main responsibilities | Assigned member |
|---|---|---|
| Project manager / analyst | Charter, scope, schedule, stakeholder communication, change control | Enter actual name |
| UI / frontend developer | Responsive screens, form behavior, accessible navigation | Enter actual name |
| Backend / database developer | Validation, session protection, SQL schema, local connectivity | Enter actual name |
| QA / documentation lead | Test cases, evidence, management report, closure and demonstration | Enter actual name |

For a smaller team, combine functions and mark the actual assignments. Do not invent membership.

## 2. Project scope management

### Scope statement

The product accepts campus facility reports, issues a tracking reference, shows the report's public-facing progress fields to the reference holder, and lets one administrator manage statuses and see a simple summary. It is a local instructional application rather than a production university service.

### Functional requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-1 | Accept a student report with validated contact, category, location, priority, title, and description | Must |
| FR-2 | Persist each report and return a unique 10-character reference | Must |
| FR-3 | Look up the status and resolution note by reference; omit student email/name from public response | Must |
| FR-4 | Authenticate the single administrator role using a locally configured secret and session cookie | Must |
| FR-5 | List, filter, and update complaint status and resolution note | Must |
| FR-6 | Summarize total, submitted, in-progress, resolved, and category counts from the database | Must |

![Student report form](screenshots/report.jpg)

### Non-functional requirements

- **Security:** server-side validation, parameterized SQL, output inserted with safe DOM text APIs, HttpOnly/SameSite session cookie, admin-gated routes, environment-based secrets, local-only DB host.
- **Usability:** clear labels, validation messages, receipt feedback, helpful empty/error states, keyboard focus, meaningful status words.
- **Compatibility:** modern desktop and mobile browsers; layout adapts below 760 px and 560 px.
- **Reliability:** persistent InnoDB storage; clear local database outage message; no reliance on memory-only complaint data.
- **Maintainability:** separation of validation, database setup, API, assets, tests, and management documents.
- **Performance:** small local application; administrator list capped at 250 rows per query.

### In scope / out of scope

| In scope | Out of scope |
|---|---|
| Submit campus facility complaint | Student accounts, role registration, SSO |
| Track by private receipt code | Email, SMS, or push notifications |
| Admin queue, filters, status and update note | Multiple staff accounts, assignment workflow |
| Counts by status and facility | GIS maps, public analytics dashboard, export/report builder |
| Local XAMPP MariaDB persistence | Cloud hosting, external services, integrations, payment |

No optional feature beyond approved scope is included. Future ideas in the closure section are not part of this build.

### Work breakdown structure

1. **Initiation and control** — 1.1 identify users; 1.2 charter and acceptance criteria; 1.3 risk and communication logs.
2. **Scope and design** — 2.1 requirements; 2.2 data model; 2.3 interaction and visual design; 2.4 review scope caps.
3. **Foundation** — 3.1 XAMPP local database setup; 3.2 Node server; 3.3 environment configuration; 3.4 shared validation and security.
4. **Core product** — 4.1 student report intake; 4.2 reference tracking; 4.3 staff sign-in; 4.4 queue, status update and summary.
5. **Quality and evidence** — 5.1 unit/negative tests; 5.2 local end-to-end scenarios; 5.3 responsive/accessibility review; 5.4 screenshots and results.
6. **Close** — 6.1 documentation; 6.2 demo rehearsal; 6.3 lessons learned and handover.

### Deliverables and scope control

Deliverables are the running application, source code, XAMPP database setup/schema, at least three test cases including a negative case, this report in editable and PDF formats, screenshots, and a demonstration. Scope is validated against the acceptance table and hard caps. Any request is written into a change log with impact to schedule, cost, quality, and caps. The project manager and instructor decide whether to accept, defer, or reject it; accepted changes require an updated baseline before implementation.

### Explicit limitation compliance

| Brief limitation | Project choice |
|---|---|
| Exactly three-day project | Three-day schedule baseline below; actual elapsed work must be recorded by the student team and is not fabricated here |
| Maximum three main modules | Three modules: submit; track; admin queue and summary |
| One database type | MariaDB only |
| Maximum two roles | Student and Administrator |
| Maximum five database tables | One table: `complaints` |
| No AI / ML / ChatGPT API / automation | The product has no such runtime features or API; implementation assistance is disclosed above |
| No payment / external API / cloud | None used by the running app |
| At least three working functions | Submit, track, status update, filters, and summary |
| Students develop and demonstrate | Student must review, personalize, maintain evidence, and demonstrate personally; confirm assistance policy with instructor |
| At most two extra features | No out-of-scope extra feature implemented |
| Progress record and evidence | Team should maintain dated log; evidence template in section 12 |
| At least three test cases incl. negative | Three documented cases in section 5 plus executable tests |

## 3. Project time management

### Three-day schedule baseline

| ID | Activity | Dependency | Primary resource | Duration | Planned window |
|---|---|---|---|---:|---|
| A | Confirm brief, roles, acceptance criteria | — | PM, team | 1.0 h | Day 1, 08:00–09:00 |
| B | Scope, WBS, risks, stakeholder and communication plan | A | PM, analyst | 1.0 h | Day 1, 09:00–10:00 |
| C | UI flow, schema, local environment foundation | A | UI, backend | 2.0 h | Day 1, 10:00–12:00 |
| D | Local database and validated report endpoint | C | Backend, QA | 2.0 h | Day 1, 13:00–15:00 |
| E | Student form and receipt UI | C, D | Frontend | 2.0 h | Day 1, 15:00–17:00 |
| F | Tracking lookup and privacy review | D | Backend, frontend | 1.5 h | Day 2, 08:00–09:30 |
| G | Admin session, queue, filter and status update | D | Backend, frontend | 3.0 h | Day 2, 09:30–12:30 |
| H | Live summary and responsive refinements | G | Frontend, QA | 1.5 h | Day 2, 13:30–15:00 |
| I | Unit tests, negative tests, end-to-end database checks | E, F, G, H | QA, team | 2.0 h | Day 2, 15:00–17:00 |
| J | Report, evidence capture, demo rehearsal, closure | I | PM, team | 3.0 h | Day 3, 09:00–12:00 |
| K | Final fix window and acceptance review | J | Whole team | 2.0 h | Day 3, 13:00–15:00 |

**Sequencing:** A unlocks planning and setup; C must precede database/UI work; D unlocks all live data workflows; I depends on all implementation; J and K close the timebox. Estimated focused effort is about 20 hours across a three-day elapsed window. Team availability and XAMPP setup are the critical assumptions.

### Planned vs. actual progress record

| Day / work package | Planned result | Actual result to verify | Evidence to attach |
|---|---|---|---|
| Day 1: A–E | Scope baseline, design, schema, submission flow | Working code exists in this repository; task timestamps were not maintained as a three-day student log | Team's dated commit/log; submission test record |
| Day 2: F–I | Track, admin queue, summary, QA | Code includes these workflows; local end-to-end results must be captured after demonstration setup | Screenshot, HTTP/database result, tester initials |
| Day 3: J–K | Report, screenshots, demo, acceptance | Report and source are prepared; student team must personalize, rehearse, and sign off | Dated rehearsal checklist and instructor/demo notes |

This is a proposed course schedule, not proof that this implementation was developed across three full calendar days. Enter actual dates, durations, blockers, and evidence from the team's own work before claiming schedule compliance.

### Resource and duration estimates

The estimate assumes four students sharing work, one existing Windows computer, Node.js, XAMPP, an editor, and local testing. No procurement lead time is included. The critical path is environment/schema → report API → tracking and administration → integrated QA → demo. A one-hour daily synchronization and short work-in-progress limit reduce waiting and integration risk.

### Schedule control

At each check-in, compare completed work with the Kanban baseline and acceptance criteria. If a critical task is late by over 30 minutes, first remove nonessential visual refinement, swarm on the dependency, and use the reserved fix window. Do not add a new feature to recover schedule. Escalate a blocked database setup immediately; use the local setup checklist and record the blocker, owner, expected resolution, and revised forecast.

## 4. Project cost management

### Budget estimate

The following is an illustrative opportunity-cost estimate in Pakistani rupees, not an invoice or claim of actual spend. Existing devices and open-source software have no new cash purchase cost.

| Cost item | Basis | Estimate (PKR) |
|---|---|---:|
| Project coordination | 5 h × 700 | 3,500 |
| Analysis and design | 4 h × 700 | 2,800 |
| Development | 16 h × 900 | 14,400 |
| QA and documentation | 5 h × 700 | 3,500 |
| Existing computer / electricity allocation | Flat estimate | 1,000 |
| **Base estimate / BAC** |  | **25,200** |
| Contingency reserve (10% of base) | Known risks | 2,520 |
| Management reserve (approx. 10% of base, outside cost baseline) | Unplanned scope-threatening work; sponsor release | 2,520 |
| **Authorized funding estimate** | Base + both reserves | **30,240** |

### Cost control

The PM tracks committed and actual effort daily against the PKR 25,200 cost baseline. The contingency is controlled by the PM for identified risks; the management reserve requires sponsor/instructor approval and a documented change. Free/open-source licenses do not remove the effort cost. Actual receipts and hours should replace estimates in a real submission.

### Earned Value Management example

Illustrative check at the end of Day 2: planned work is 70% complete and actual accepted scope is 60% complete. Actual effort cost is estimated at PKR 19,500.

| Measure | Calculation | Value |
|---|---|---:|
| BAC | Approved cost baseline | PKR 25,200 |
| PV | 70% × BAC | PKR 17,640 |
| EV | 60% × BAC | PKR 15,120 |
| AC | Assumed actual cost to date | PKR 19,500 |
| CPI | EV ÷ AC = 15,120 ÷ 19,500 | 0.78 |
| SPI | EV ÷ PV = 15,120 ÷ 17,640 | 0.86 |

CPI below 1 means the illustrative work cost more than its earned value; SPI below 1 means it is behind the planned progress. These are teaching values, not measured project accounting. Replace them with the team's own dated percent-complete and effort data.

## 5. Project quality management

### Quality standards and assurance

Quality goals are: every accepted report is persisted once; invalid input is rejected server-side with a useful explanation; an unauthorized request cannot read or change staff data; public tracking never returns reporter contact details; summary counts agree with the database; responsive layouts do not hide actions; and the app starts only against local XAMPP MariaDB. Code review checks prepared statements, validation boundaries, secret handling, and scope caps. QA reviews the acceptance criteria before the UI is polished.

### Quality control and test cases

| ID | Type | Steps / input | Expected result |
|---|---|---|---|
| TC-01 | Positive: submit + track | Submit valid classroom report, save returned code, request tracking | HTTP 201, one persistent record, valid code; tracking returns current status and no student email/name |
| TC-02 | Negative: invalid report | Submit malformed email, unknown category, and description below 20 characters | HTTP 400; field errors returned; database row count unchanged |
| TC-03 | Authorization / positive status | Request admin queue without a session, then sign in and update a report to In progress | First request HTTP 401; correct admin session can update; tracking shows saved status and note |
| TC-04 | Summary consistency | Submit a report and compare summary counters by status/category with database query | Counts match stored rows |
| TC-05 | Resilience | Stop XAMPP MySQL and request health endpoint | HTTP 503 with local-server guidance; no crash or stack trace exposed |

`tests/validation.test.js` contains automated tests for valid trimming, negative field validation, and the allowed workflow statuses. A full local HTTP/database demonstration should also be run on the handoff machine. Record actual results rather than copying expected results as if observed.

![Private report tracking page](screenshots/track.jpg)

### Prioritization matrix

Score: probability and impact each 1 (low) to 5 (high); priority score = probability × impact.

| Risk / quality issue | Prob. | Impact | Score | Action |
|---|---:|---:|---:|---|
| XAMPP database does not start | 3 | 5 | 15 | Verify port and health before integration; keep setup guide ready |
| Submission validation permits bad data | 2 | 4 | 8 | Server-side rule tests and negative case |
| Staff route exposed to student role | 2 | 5 | 10 | Require session on every staff endpoint; test unauthorized access |
| Small-screen layout hides action | 3 | 3 | 9 | Test at 360 px and tablet width; keyboard tab through form |
| Scope grows near deadline | 4 | 4 | 16 | Change control; freeze scope after Day 1 |

The highest item is scope growth: freeze nonessential changes and preserve the fix window. Database startup is the highest technical severity and should be checked before UI integration.

## 6. Project risk management

### Risk register

| ID | Risk | Probability | Impact | Exposure | Response / owner | Trigger and monitoring |
|---|---|---:|---:|---:|---|---|
| R1 | XAMPP port conflict or server startup issue | 3 | 5 | 15 | Mitigate: check port 3306 and XAMPP log early; backend lead | Health endpoint fails; check at start and integration |
| R2 | Requirement expansion breaks three-day plan | 4 | 4 | 16 | Avoid: freeze scope, use instructor-approved change log; PM | New module or role request; review daily |
| R3 | Student enters insufficient or misleading detail | 3 | 3 | 9 | Mitigate: required fields, limits, examples; analyst | Repeated incomplete reports; inspect test cases |
| R4 | Reference code is lost or shared | 3 | 3 | 9 | Mitigate: explain privacy, display receipt, no email in lookup; UX lead | Student cannot track or reports code leak; ask during demo |
| R5 | Admin password is weak or leaked | 2 | 5 | 10 | Mitigate: generated local secret, `.env` excluded from Git, no default account; PM | Secret appears in source/history; rotate immediately |
| R6 | A status update is saved incorrectly | 2 | 4 | 8 | Mitigate: enumerated server-side statuses, visible confirmation, regression test; QA | DB and UI state disagree; compare after each update |
| R7 | Three-day work overlaps with class/team availability | 3 | 4 | 12 | Mitigate: named owner, short daily sync, backup pairing; PM | Critical path owner unavailable; reassign within same day |

### Qualitative and quantitative response

R2 is high-high enough to prevent through a strict scope baseline and change control. R1 has moderate likelihood and very high impact; the early health check reduces probability of late discovery. A simple quantitative example for R1 uses an estimated 30% chance of a two-hour delay. Expected monetary value (EMV) using the backend effort rate of PKR 900/h is `0.30 × 2 × 900 = PKR 540`. The contingency reserve can absorb this expected effort; the PM still monitors actual likelihood and duration because the estimate is uncertain.

Risk monitoring occurs at the start and end of each day: review trigger, probability, impact, owner, next action, and residual exposure in the risk register. New risks are logged with a named owner. A risk that materializes becomes an issue with a resolution deadline and schedule impact.

## 7. Project human resource management

### RACI matrix

R = responsible, A = accountable, C = consulted, I = informed.

| Work package | PM / analyst | UI developer | Backend developer | QA / docs |
|---|---|---|---|---|
| Charter, requirements, scope | A/R | C | C | I |
| Student UI and interaction | C | A/R | C | C |
| API, schema, local DB | C | C | A/R | C |
| Test plan and execution | A | C | C | R |
| Report, evidence and demo | A | C | C | R |
| Change approval | A/R | C | C | I |

![Facilities staff sign-in](screenshots/staff-desk.jpg)

### Resource acquisition and team management

Use the existing student team and lab/personal computer; install no paid services. Confirm XAMPP and Node.js availability on Day 1. The PM allocates owners based on familiarity, pairs the UI and API work at integration points, and limits parallel work to tasks with stable interfaces. Daily check-ins cover done/next/blockers and update the task board. Conflicts are handled by restating the shared acceptance criteria, hearing each view, comparing evidence and schedule/cap effects, and escalating unresolved scope questions to the instructor. Servant leadership means removing setup blockers and supporting ownership while keeping decisions visible.

## 8. Project communications management

### Stakeholders and communication plan

| Audience | Information | Channel / format | Frequency | Owner |
|---|---|---|---|---|
| Student team | Progress, blockers, dependencies | In-person or team-approved chat; three-line daily update | Start/end of each day | PM |
| Instructor | Scope, major blocker, requested approval | Course channel or in-person; concise issue/change note | At baseline and when needed | PM |
| Facilities administrator | Workflow assumptions and status meaning | Short requirements review/demo | Day 1 and demo | Analyst |
| Student users | How to submit and protect tracking code | App copy and live demo | At demonstration | UX lead |
| Evaluator | Acceptance evidence, test results, closure | Demonstration and report | Final review | PM / QA |

### Sample progress report (format; replace with observed values)

**Date/time:** [enter actual date/time] · **Overall:** [Green / Amber / Red] · **Completed:** [verified work] · **Next:** [next tasks] · **Blocker:** [owner and resolution time] · **Schedule:** [planned vs actual] · **Decision needed:** [none or decision + deadline] · **Evidence:** [commit, screenshot, test log].

## 9. Project stakeholder management

### Stakeholder register

| Stakeholder | Interest / need | Influence | Engagement approach |
|---|---|---|---|
| Course instructor / evaluator | Scope compliance, concepts, evidence | High | Manage closely; confirm constraints and report format |
| Student team | Feasible plan, clear ownership, successful demo | High | Manage closely; task board and daily check-in |
| Facilities administrator | Accurate queue and useful status updates | Medium-high | Consult on categories and workflow; invite to review |
| Student complainants | Simple, respectful intake and visible progress | Medium | Keep informed through screen copy and demonstration |
| Campus IT / lab support | Safe use of local server and port | Medium | Consult on XAMPP setup if port or permission issue occurs |

### Power / interest analysis

|  | Low interest | High interest |
|---|---|---|
| **High power** | Keep satisfied: lab/IT support unless a server issue occurs | Manage closely: instructor, PM/team lead |
| **Low power** | Monitor: campus observers not involved in this prototype | Keep informed: students and facilities staff |

Engagement is monitored by checking whether requirements are clear, decisions are timely, and demo feedback maps to a logged change. A new request is not automatically in scope; it follows integrated change control.

## 10. Project procurement management

### Procurement decision

No purchase is planned. The team uses an existing Windows computer, Node.js, an editor, and XAMPP. XAMPP supplies the local Apache/MariaDB stack; this application uses MariaDB only and does not require Apache for its Node-served screens. Software is free/open source; confirm each component's license and campus installation rules before distribution.

### Procurement plan and selection criteria if a gap arises

| Item | Current source | Buy? | If unavailable, selection criteria |
|---|---|---|---|
| Development computer | Existing team/lab device | No | Campus-approved device, Windows support, enough memory/storage |
| MariaDB server | XAMPP distribution | No | Must run locally, persist data, support current driver and backups |
| Node.js runtime | Official Node.js distribution | No | Maintained LTS, Windows support, reproducible install |
| Icons / illustrations | Original SVG assets in repository | No | Consistent style, local files, clear usage rights |

No vendor is engaged and there is no purchase order. Any future procurement needs instructor approval and an evaluation of cost, license, compatibility, support, and lead time.

## 11. Agile project management

### Chosen approach: Kanban

Kanban is suitable because the work is small, urgent, and split across a few dependent work items rather than a long product backlog. The board uses **Backlog → Ready → In progress → Review/Test → Done**. Limit work in progress to two tasks per person and swarm on the database integration dependency. A daily review checks the acceptance criteria and moves only tested work to Done.

### Three-day task board

| Backlog | Day 1 | Day 2 | Day 3 |
|---|---|---|---|
| Requirements / charter | Baseline scope and plan | — | Reconfirm acceptance |
| Schema / local DB | Setup, schema, health check | Integrate and verify persistence | Final handover |
| Student report | Build form and API | Validate with test cases | Demo |
| Tracking | — | Lookup and privacy check | Demo |
| Admin queue / summary | — | Build, integrate, filter, update | Demo |
| QA / report / screenshots | Define cases | Run early tests | Capture evidence, fix, close |

### Agile mindset, uncertainty, and hybrid suitability

Work in small increments, show a running workflow early, surface blockers, and accept feedback through the change log. Uncertainty is reduced with a thin vertical slice (submit → database → receipt) before broad visual refinement. Changing requirements are triaged by user value and the fixed caps; defer or reject those that threaten the deadline. A light hybrid is appropriate: predictive charter, three-day schedule, and cost baseline paired with Kanban execution and daily feedback. A full multi-sprint Scrum process would add overhead for this one short exercise.

## 12. Execution, monitoring, and closing

### Execution and integrated change control

The team sets up local MariaDB and environment configuration first, then builds each user path against the same schema and acceptance criteria. Changes are logged with requestor, reason, options, scope-cap impact, time/cost/quality effect, decision maker, and approval. The PM incorporates approved changes into the baseline and communicates them; the team tests affected workflows before closure. The project is executed only on the local computer and does not call cloud or external APIs.

### Actual progress and test evidence

Do not mark a planned activity complete solely because its code exists. During the handoff demonstration, record the actual date/time, tester, commit or source version, test result, and screenshot. The rows below are an evidence log to complete from the real run.

| Evidence ID | Workflow | Actual result | Record before submission |
|---|---|---|---|
| E-01 | Student submits a valid issue and gets a reference | Pending team-run evidence | Date, tester, reference partially masked, screenshot |
| E-02 | Reference lookup returns current state | Pending team-run evidence | Date, status, screenshot |
| E-03 | Wrong admin password and unauthenticated queue are refused | Pending team-run evidence | HTTP result, screenshot or test log |
| E-04 | Admin updates a report and summary changes | Pending team-run evidence | Before/after status, count, screenshot |
| E-05 | Invalid fields rejected | Automated validation tests are included; run and record `npm test` | Console output, date |

### Closure report

**Product delivered:** local web app source, XAMPP/MariaDB setup, one-table schema, tests, editable project report, PDF report, CUI logo and locally bundled campus images.  
**Scope status:** three modules, two roles, one DB type, one table, no payment/external APIs/cloud; no optional extra module.  
**Schedule status:** three-day baseline prepared; actual calendar-day compliance must be substantiated from the team's own dated work log.  
**Quality status:** automated validation tests are included; mark each case pass/fail only after executing on the target machine.  
**Open handoff tasks:** personalize names and assignments; run the setup and end-to-end demo; capture actual test/screen evidence; verify instructor expectations for coding assistance and timebox; make a backup of the local database.

### Lessons learned and future improvements

Validate local database startup before building dependent workflows. Keep public tracking responses separate from staff-only contact details. A fixed three-day deadline benefits from early scope freeze and an explicit contingency period. For a future instructor-approved version, consider staff assignment, audit history, exportable reports, student authentication, accessibility testing with real users, and managed backup procedures; none are part of this scope.

### Student progress record template

| Date/time | Owner | Task | Planned duration | Actual duration | Blocker / decision | Evidence link / initials |
|---|---|---|---:|---:|---|---|
| [enter] | [enter] | [enter] | [h] | [h] | [enter] | [enter] |
| [enter] | [enter] | [enter] | [h] | [h] | [enter] | [enter] |
| [enter] | [enter] | [enter] | [h] | [h] | [enter] | [enter] |

