## Executive summary

Campus Care Desk gives students one local place to explore support pathways, submit a request and check progress. Staff review the queue, route requests and record updates. The application uses one MariaDB database with two tables, complaints and case notes. The browser interface is served on loopback by Node.js and persistent records live in the XAMPP MariaDB server on the same computer. The running application has no hosted database, payment flow or AI feature.

The private [GitHub repository](https://github.com/Sara386178/campus-care-desk) contains the source and [the project management report](https://github.com/Sara386178/campus-care-desk/blob/main/docs/project-management-report.pdf). Access to the repository is required to open the report link.

![XAMPP MariaDB server overview](screenshots/xampp/server-overview.png)

![campus_care database structure in phpMyAdmin](screenshots/xampp/campus-care-structure.png)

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

Students may need help with registration, academic guidance, financial questions or a campus facility. Informal messages can reach the wrong office or leave the student uncertain about progress. Campus Care Desk demonstrates a traceable intake and update workflow across the listed support areas.

The broader student support context includes academic guidance, examinations, financial questions, student affairs, wellbeing, accessibility, technology, library access, transport and facilities. These areas have different owners and procedures. A single starting page helps a student identify the appropriate published information before deciding whether to send a follow-up request. The directory links to university material where available and asks students to confirm current arrangements with the relevant office.

The project treats the website as a navigation and request management prototype. It does not establish that COMSATS has adopted the proposed workflow. A student may already know the correct office and use its official channel directly. The local application demonstrates how a request can move from a selected support area to a staff queue and how a reference can be used to read a student-facing update.

The distinction matters to the project charter. The product can demonstrate a usable process on one computer without requiring changes to university records or institutional systems. The project manager should describe the intended users, the limits of the prototype and the evidence needed for acceptance before inviting stakeholders to evaluate it.

Consider a student who has a question about registration and does not know which office to contact. The directory offers a registration pathway and a link to published university contacts. The student can read the official information first. If a follow-up is still needed, the request page can carry the selected category forward so the student does not have to choose it again.

For project initiation, the team should record the problem, intended users and demonstration boundary in the charter. The sponsor or instructor can then review whether the proposed experience matches the course brief. A useful acceptance discussion asks what the reviewer should be able to observe on the local machine and which claims require evidence from a real run.

**Problem definition and evidence.** The initial discussion should identify where a student currently begins when a question crosses office boundaries. A student may know the topic of a request but have no clear understanding of the responsible office. Published contact pages provide an authoritative starting point, while the prototype groups related pathways for easier discovery. The team should verify the labels and destinations with the instructor before treating the directory as a formal representation of campus services.

The charter can describe three observable outcomes. A student can identify a relevant pathway, submit a concise request and retain a reference for follow-up. A staff reviewer can identify the request, record a next step and communicate an update. The project succeeds at the prototype level when the team can demonstrate these outcomes using the local application and explain the evidence for each one.

**Example initiation decision.** Suppose the instructor asks whether every university office must have a separate workflow. The PM should compare that request with the agreed module boundary. A directory entry can point to official information without creating a separate processing system. A new workflow with its own approval rules would require more requirements, screens and acceptance cases. The decision record should name the requested outcome, the options considered and the person who accepted the chosen boundary.

The charter is also the place to record assumptions about the demonstration environment. The planned computer must be able to run Node.js and the local XAMPP database. The team needs access to the project files and the locally configured staff account. The PM should identify a person responsible for confirming these assumptions before the demonstration and record any change in the environment.

**Initiation review checklist**

| Review item | Evidence to prepare | Decision to record |
|---|---|---|
| Problem and users | Short description of student and staff journeys | Confirm the intended users |
| Delivery boundary | Charter, module list and local runtime diagram | Accept or revise the scope |
| Constraints | Course brief and environment assumptions | Record unresolved constraints |
| Acceptance | Requirement identifiers and demonstration plan | Agree what counts as completion |

The checklist is a planning aid. The student team should enter the actual review date and decision maker in its own work log when the review takes place.

### Objectives and justification

1. Capture the reporter, facility, location, urgency, title, and a useful description in one validated form.
2. Give each saved report a private reference code that a student can use to check its current status.
3. Give staff a filtered queue, routing, status updates, student-facing notes, internal notes and basic counts.
4. Run without paid or cloud services, using persistent data on the local XAMPP database server.
5. Fit the three-day course exercise and the stated module, role, database, and table caps.

![Student Support homepage and campus pathways](screenshots/website/home-full.png)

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

The work is a small, timeboxed student project. The student team reports to the instructor; the campus support staff member is the operational user; students are report submitters. Development and runtime components remain on one Windows computer. The app binds to `127.0.0.1`; its data server is XAMPP's bundled MariaDB and does not require an internet connection after setup.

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

The product offers a support directory, accepts student requests across the listed categories, issues a tracking reference, shows student-facing progress to the reference holder, and lets authorized staff review, route and update requests. It is a local instructional application with no institutional integration.

The directory, request form, tracking page and staff desk form a connected experience. The directory explains available pathways and links to official information. A request carries a selected category, contact details, a short subject, urgency and a description. The tracking page uses the receipt reference to show progress. The staff desk supports review, routing, status changes and separate internal notes.

Scope validation should follow a complete example through these screens. Begin with a student who is unsure which office handles a classroom issue, locate the facilities pathway, enter an appropriate location and submit the request. The receipt provides the reference used for later lookup. Staff can then review the item and enter a student-facing update. Each step has a visible result that can be compared with the requirements.

The prototype deliberately leaves official eligibility decisions and formal university processes with the responsible offices. Adding institutional sign-in, notifications or integration with student records would require separate decisions about ownership, cost and delivery time. Such requests belong in the change log with an assessment of their effect on the three-day baseline.

The request journey has several observable states. Before submission, the form presents the fields and explains what information to avoid entering. After a successful submission, the receipt supplies the reference used for tracking. If a field is invalid, the user should receive a message that identifies the field to correct. A staff reviewer can use the queue to identify the request, select a status and add an update.

The team can trace each requirement to a screen, a server operation and a stored result. For example, the tracking requirement is accepted when a reference returns the current student-facing status and update. The corresponding review should confirm that the returned information is sufficient for the student and excludes staff-only notes. This trace helps identify which components need review when a requirement changes.

**Requirements traceability.** A requirement is easier to review when the team can identify its interface, stored information and acceptance evidence. The directory is primarily a navigation surface. The request form collects the information needed to create a record. Tracking reads the student-facing fields associated with the reference. The staff workspace supports triage and updates. A change to one field may affect several of these surfaces, so the team should trace the change before estimating it.

For example, a location field is useful for facilities requests because a staff reviewer needs to know where the issue occurred. The same field may be optional for a general enquiry. The form should make that expectation understandable. The acceptance review can inspect both a facilities example and a general enquiry, recording whether the displayed category and saved location match the intended input.

**Boundary decisions.** The application groups support discovery, request and tracking, and the staff workspace into three modules. The student and staff roles provide the main interaction boundaries. The database stores requests and related case notes. These choices should be compared with the precise limits in the examination brief. Any disagreement about how to count a feature should be resolved with the instructor and recorded in the scope log.

| Requirement | Review location | Evidence to collect |
|---|---|---|
| Find a pathway | Directory and official links | Screenshot and destination review |
| Submit a request | Request form and receipt | Dated example and reference record |
| Follow progress | Tracking page | Status before and after an update |
| Review the queue | Staff workspace | Filter and routing demonstration |
| Retain case context | Staff notes | Recorded review of the intended audience |

**Change impact.** If the team proposes a new category, it should identify where the category appears in the directory, form choices, validation and summary. The estimate should include review of the labels and the demonstration material. A category change can be small when the existing workflow applies. A category with a unique approval process may require a scope decision because it changes the work being delivered.

Acceptance should be based on a complete path. A screenshot of an empty form shows the layout, while a recorded submission and subsequent lookup show the workflow. Both are useful when their purpose is stated. The team should keep a traceability record linking the requirement to the observed result and any remaining issue.

**Worked request example.** Consider a student who notices that a classroom projector cannot display the lecture. The student opens the support directory, selects facilities and maintenance, and follows the request link. The form presents the chosen category. The student can add the room location, a short subject and a description of the observed problem. The description should explain the effect on the class and any relevant timing without including unrelated personal information.

The student reviews the request before submitting it. If the description is too short or another required field is missing, the expected result is a message that identifies the correction. The student can edit the field and try again. When the request is accepted, the receipt provides a reference. The student should retain that reference for later use.

The staff reviewer can locate the request in the queue and consider the appropriate team and status. A student-facing update can explain that the request is under review or has been referred. An internal note can retain context needed by staff. The reviewer should check the saved result before closing the item in the demonstration.

The student can return to the tracking page and enter the reference. The expected result is the current student-facing status and update. The review record should identify the category, the status selected and whether the displayed update matched the saved wording. The team should use a clearly identified demonstration request and avoid presenting the example as an actual campus incident.

**Alternative path.** A student with a registration question may first follow the official contact information in the directory. If a follow-up request is needed, the same request workflow can capture the category and a short description. The directory does not decide eligibility, change registration records or replace the university's published procedures. This distinction should appear in the acceptance discussion because it determines the boundary of the delivered product.

### Functional requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-1 | Accept a student report with validated contact, category, location, priority, title, and description | Must |
| FR-2 | Persist each report and return a unique 10-character reference | Must |
| FR-3 | Look up the status and resolution note by reference; omit student email/name from public response | Must |
| FR-4 | Authenticate the staff role using a locally configured secret and session cookie | Must |
| FR-5 | List, filter, route and update requests, including student-facing updates and separate staff notes | Must |
| FR-6 | Summarize stored requests by status and category for the staff workspace | Must |

![Campus support directory and office pathways](screenshots/website/directory-full.png)

![Student support request form](screenshots/website/request-full.png)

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
| Staff queue, filters, team routing, status and notes | Individual staff accounts and institutional sign-in |
| Counts by status and facility | GIS maps, public analytics dashboard, export/report builder |
| Local XAMPP MariaDB persistence | Cloud hosting, external services, integrations, payment |

The current build includes a support directory and staff routing and notes. Compare these additions with the original facility-report baseline during the scope review. Record the instructor's decision and any effect on the course limits.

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
| Maximum three main modules | Three grouped modules: support directory, request and tracking, staff workspace |
| One database type | MariaDB only |
| Maximum two roles | Student and Administrator |
| Maximum five database tables | Two tables: `complaints` and `case_notes` |
| No AI / ML / ChatGPT API / automation | The product has no such runtime features or API |
| No payment / external API / cloud | None used by the running app |
| At least three working functions | Submit, track, status update, filters, and summary |
| Students develop and demonstrate | Student must review, personalize, maintain evidence, and demonstrate personally; confirm assistance policy with instructor |
| At most two extra features | Directory and staff notes are included; review their classification against the brief |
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

The dependency order gives the team an early opportunity to demonstrate value. Environment preparation and the database schema precede the first persistent submission. Once that path works, tracking and staff review can be developed against the same record structure. A blocked database connection therefore affects several later activities and deserves immediate attention.

For schedule control, the PM can record each activity's planned start, actual start, expected finish and current blocker on the task board. A task moves to review when its output is available to another team member. It moves to done after the relevant acceptance evidence is recorded. This makes the schedule visible even when several functions are handled by the same student.

The three-day schedule is a planning baseline. A calendar date, duration and responsible person must be recorded from actual work before comparing performance with the baseline. Where a delay occurs, the team should identify the affected dependency, estimate the remaining work and decide whether to use the reserved correction window. A revised forecast should preserve the original plan for comparison.

The schedule can be read as a dependency chain. Activities A and C establish the agreed scope and environment, D creates the first persistent workflow, and F and G rely on the stored request. Activity I checks the integrated result. If D slips, the team should update the forecast for F and G before promising the original completion time.

The planned windows contain time for review and correction. A useful daily record names the activity, planned hours, actual hours and the reason for any difference. If an activity finishes early, the team can bring forward a ready task after checking its dependencies. If work remains open at the end of the day, the owner should identify the next concrete action and any decision needed from the instructor.

**Dependency review.** The baseline places environment preparation before the first persistent workflow. The team can review the static directory and form layout while the database is being prepared. The first saved request provides the common input for tracking and staff review. This dependency should appear on the board so the team understands why an unavailable database affects the demonstration.

The planned windows are estimates of focused work. A schedule review should distinguish elapsed time from effort. Two people working for one hour consume two person-hours, while the elapsed window remains one hour. The team should use the same convention in the budget and progress log to avoid comparing incompatible measures.

**Illustrative delay scenario.** Suppose the local database setup takes one hour longer than planned. The backend owner records the issue and provides a revised completion estimate. The interface owner can continue reviewing labels and navigation. The PM checks whether tracking and staff integration can still start on Day 2. If the delay consumes the available buffer, the PM identifies a smaller correction window or requests a revised demonstration plan.

| Schedule record | Planned | Illustrative outcome |
|---|---|---|
| Database preparation | Day 1, before integration | One hour late |
| Student request flow | After database preparation | Start visual review while waiting |
| Tracking and staff work | Day 2 | Confirm revised dependency time |
| Integrated review | Day 2 afternoon | Retain enough time for corrections |
| Final demonstration | Day 3 | Confirm readiness with the instructor |

This scenario illustrates a decision process and does not describe measured project performance. A real progress report should include actual dates, the affected work package, the owner and the approved forecast. If the delay is resolved, retain the original issue record so the team can explain how the schedule recovered.

**Daily review.** At the start of a work period, each owner should identify the next reviewable result. At the end, the team should compare that result with the planned window and record the reason for any variance. The PM should pay particular attention to tasks that unlock other work. A task that is nearly complete can still block the next activity if its evidence is missing.

**Worked dependency analysis.** The activity identifiers in the baseline can be used to calculate an illustrative longest dependency chain. Taking the listed durations as elapsed work hours and ignoring breaks, resource limits and calendar gaps, the chain A, C, D, G, H, I, J and K totals 16.5 hours. Activity B can proceed after A, and the student form and tracking activities can progress when their prerequisites are available.

| Activity | Duration in hours | Earliest finish on this chain |
|---|---:|---:|
| A | 1.0 | 1.0 |
| C | 2.0 | 3.0 |
| D | 2.0 | 5.0 |
| G | 3.0 | 8.0 |
| H | 1.5 | 9.5 |
| I | 2.0 | 11.5 |
| J | 3.0 | 14.5 |
| K | 2.0 | 16.5 |

The calculation is a planning illustration. The actual calendar schedule includes separate work windows, breaks and people who may have other commitments. The PM should check the full dependency network and resource availability before using the total as a completion forecast. The table makes the sensitivity of the integration chain visible.

If activity D takes an additional hour, its earliest finish moves from hour 5 to hour 6 in this simplified example. Unless the team can use available slack or change the sequence, the dependent chain also moves by one hour. The team can review the static pages and prepare test cases during the delay. The PM should update the forecast after confirming when the database is ready.

**Resource decision.** A reviewer may be available only during the final day. In that case, the team should prepare the evidence before the review window and identify which checks require that person. A task can be technically complete while waiting for acceptance. The progress log should distinguish work completion, review completion and final acceptance so the schedule remains useful.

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

The estimates represent the value of effort and a small allocation for existing equipment. They should be interpreted as a planning exercise in Pakistani rupees. An existing computer and freely available software reduce direct purchases, while analysis, development and review still consume time. Keeping these categories separate helps the team explain why the budget has a value even when no equipment is purchased.

The base estimate combines the planned hours for coordination, design, development and quality work. The contingency covers identified uncertainty such as a local database startup delay. Management reserve is shown separately because its use requires a decision about an unplanned event. Before spending either reserve, the PM should record the reason, expected benefit and effect on the remaining budget.

An estimate should be revised when the team learns that a task is larger than expected. For example, adding a staff routing field affects the form, stored data, the staff view and the demonstration. The team can estimate those changes individually and compare them with the available hours. The revised forecast should identify its assumptions and retain the original estimate for later review.

The estimate can also be examined by work package. The development allocation of 16 hours at PKR 900 per hour accounts for PKR 14,400 of the base estimate. A two-hour delay at that rate would consume PKR 1,800 of effort if the team actually incurred the delay. The team can compare that exposure with the contingency while keeping the original budget visible.

For a classroom project, opportunity cost is useful even when students receive no payment. It allows the team to compare a change that consumes several hours with an existing task that can be completed inside the timebox. The PM should label any rate, estimate or forecast with its basis and distinguish planned effort from hours recorded during execution.

**Cost basis and assumptions.** The budget uses effort rates to make the relative cost of work visible. These rates are illustrative planning assumptions. The team should record whether a rate represents a classroom estimate, a quoted service or an actual payment. Existing equipment has no new purchase price in the plan, although the baseline includes an allocation for its use.

The development allocation is the largest component of the base estimate. If a proposed change adds three hours of development and one hour of review, the team can estimate the incremental effort using the corresponding rates. At the baseline rates, the illustrative change would add PKR 2,700 in development and PKR 700 in review. The total of PKR 3,400 should be compared with the remaining reserve and the effect on the schedule.

**Cost reporting example.** The PM can maintain a simple record for each work package. The record should show the baseline amount, actual hours when available, the rate used and the forecast to complete. A variance should include an explanation, such as a dependency delay or a change in the estimated review effort. A variance without a reason gives the reviewer little information for a decision.

| Measure | Interpretation | Management response |
|---|---|---|
| Actual cost above plan | More effort or spending than planned | Identify the cause and update the forecast |
| Earned value below planned value | Less accepted work than scheduled | Review dependencies and remaining time |
| Contingency requested | An identified risk has affected work | Record the trigger and approved use |
| Management reserve requested | An unplanned event needs a decision | Refer the request to the sponsor or instructor |

The earned value example in this report uses assumed percentages. A measured analysis requires a defined way to count accepted work. One approach is to assign each work package a baseline value and credit it when its acceptance evidence is reviewed. The team should document the method before reporting performance so a percentage cannot be increased simply because a task looks nearly finished.

**Worked forecast.** The illustrative earned value example uses a budget at completion of PKR 25,200, earned value of PKR 15,120 and assumed actual cost of PKR 19,500. The cost performance index is approximately 0.78. If the same cost efficiency continued for the remaining work, the estimate at completion would be PKR 32,500. The resulting forecast exceeds the base budget by PKR 7,300.

| Measure | Calculation | Illustrative value |
|---|---|---:|
| Estimate at completion | BAC divided by CPI using unrounded values | PKR 32,500 |
| Estimate to complete | Forecast total less assumed actual cost | PKR 13,000 |
| Variance at completion | BAC less forecast total | PKR -7,300 |
| Cost performance index | Earned value divided by actual cost | 0.78 |
| Schedule performance index | Earned value divided by planned value | 0.86 |

These values describe a possible forecast under a stated assumption. They do not establish actual spending. If the delay was a one-time setup issue, the remaining work may perform differently. The PM can compare a forecast based on the original rates with the forecast based on continuing cost efficiency, then explain which assumption better matches the available evidence.

The base budget and reserves serve different purposes. The contingency addresses identified uncertainty and the management reserve requires a separate decision. A forecast above the base should prompt a review of remaining work, reserve availability and the effect on the course constraints. The team should record the decision and the updated estimate while retaining the original baseline.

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

Quality begins with a clear definition of the result a user should see. A valid request should receive a reference and be available for later lookup. An incomplete request should display useful field messages. A staff update should appear in the appropriate student-facing status view after it has been saved. These observations connect the acceptance criteria to the actual experience.

The review plan separates interface checks from stored-data checks. A screen can look correct while a record has not been saved, and a stored record can exist while the user receives an unclear response. The reviewer should record both the visible outcome and the corresponding database result where appropriate. Screenshots can show the interface state, while a dated test record captures the steps and expected result.

For accessibility review, use the keyboard to move through navigation, form fields and actions. Check that labels remain associated with inputs and that the selected status is understandable from its text. Review a narrow display for clipped controls and horizontal scrolling. Any problem should be recorded with the page, viewport, steps to reproduce and the outcome expected after correction.

![Website tracking page](screenshots/website/tracking-full.png)

The quality review should cover the directory links and the request categories as well as the stored workflow. A reviewer can select a support area from the directory, confirm that the request page reflects the selection and check that the student can revise it before submitting. The reviewer can then compare the receipt reference with the tracking result.

For staff review, the demonstration can use a clearly identified example request created for the session. Check the selected status, assigned team and student-facing update after saving. If an internal note is added, confirm that the note appears in the staff workspace and that the student tracking page contains only the intended update. Record the observed result and retain the relevant evidence with the test case.

**Acceptance evidence.** Each acceptance criterion needs a visible or recorded result. For the request workflow, the reviewer should record the input category, the receipt outcome and the status returned by tracking. The reference can be partially masked in the written report. For a negative case, the reviewer should record which field was invalid and whether the application explained the correction.

The quality plan should distinguish a page review from a completed transaction. A screenshot can establish that a form or status label was present when captured. It cannot establish that a record was saved or that a later lookup returned the same record. A complete demonstration should therefore include the sequence of actions and the corresponding observed results.

**Review record**

| Check | Expected evidence | Result field |
|---|---|---|
| Directory selection | Selected pathway opens the relevant request form | Enter observed result |
| Valid request | Receipt reference is displayed | Enter observed result |
| Invalid request | Field feedback identifies the correction | Enter observed result |
| Staff update | Saved status appears in the student view | Enter observed result |
| Summary | Counts correspond to stored requests | Enter observed result |

When a review fails, record the page, steps, expected result and observed result. Assign an owner and a target review time. After a correction, repeat the original steps and record the new outcome. Keep the earlier result so the team can explain what changed during the project.

The team should also review the language used in the interface. Labels should help students choose a category and understand the next action. Instructions about urgent concerns should direct users to appropriate official channels. Any uncertainty about an office description should be recorded for confirmation with the university.

**Worked acceptance review.** A reviewer can prepare one example request with a clear category, a short subject and a description that meets the form's stated requirements. The reviewer records the starting page, the action taken and the receipt outcome. The reference is retained privately for the tracking step. The reviewer then compares the status shown on the tracking page with the current staff view.

For a negative case, the reviewer can leave a required field empty or enter an invalid email format. The expected result is a clear correction message and no new accepted request. The reviewer should record the exact field condition and the visible response. If the result differs from the expectation, the case remains open until the same steps have been repeated after a correction.

| Evidence record | What to capture | What to compare |
|---|---|---|
| Valid request | Date, category and masked reference | Receipt and stored request |
| Invalid request | Field condition and message | Expected validation response |
| Staff review | Selected status and update | Saved student-facing update |
| Tracking | Reference lookup result | Current saved status |
| Internal note | Staff view after saving | Student view contains the intended public update |

The acceptance record should name the reviewer and the source version. A screenshot can support an observation, while the written steps establish what was done. If the reviewer only inspected a page, record that narrower result. The team can then plan the remaining workflow checks without treating a visual review as a completed transaction.

**Correction review.** When a case fails, identify whether the problem concerns wording, navigation, a stored value or the expected workflow. The owner should record the change and the cases that need another review. The final report should retain the result of the repeat review and identify any open issue that affects acceptance.

### Quality control and test cases

| ID | Type | Steps / input | Expected result |
|---|---|---|---|
| TC-01 | Positive: submit + track | Submit valid classroom report, save returned code, request tracking | HTTP 201, one persistent record, valid code; tracking returns current status and no student email/name |
| TC-02 | Negative: invalid report | Submit malformed email, unknown category, and description below 20 characters | HTTP 400; field errors returned; database row count unchanged |
| TC-03 | Authorization / positive status | Request admin queue without a session, then sign in and update a report to In review | First request HTTP 401; correct admin session can update; tracking shows saved status and note |
| TC-04 | Summary consistency | Submit a report and compare summary counters by status/category with database query | Counts match stored rows |
| TC-05 | Resilience | Stop XAMPP MySQL and request health endpoint | HTTP 503 with local-server guidance; no crash or stack trace exposed |

`tests/validation.test.js` contains automated tests for valid trimming, negative field validation, and the allowed workflow statuses. A full local HTTP/database demonstration should also be run on the handoff machine. Record actual results rather than copying expected results as if observed.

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

The register should distinguish a risk from an issue. A risk is an uncertain event that may affect the work. Once the database fails to start or a dependency is unavailable, the team records the event as an issue with an owner and a resolution time. The original risk remains useful for reviewing whether the planned response reduced the impact.

For each high-priority entry, the owner should define a trigger that can be observed during the daily review. A failed health response is a practical trigger for the local database risk. A proposed additional module is a trigger for scope review. The PM should record the decision and the remaining exposure after the response, especially when a workaround leaves follow-up work for the next day.

The probability and impact scores are estimates for prioritization. They support discussion about which problems deserve attention first. Scores should be revisited when evidence changes, such as a successful local startup or a newly identified dependency. The team should avoid treating a low numerical score as proof that an issue cannot occur.

Risk ownership should be explicit during the demonstration. If the application cannot connect to the local database, the backend owner checks the documented setup and reports the expected recovery time. The PM can continue the interface walkthrough while the dependency is restored, then repeat the persistence check before marking the workflow accepted.

A lost reference creates a different problem. The user cannot retrieve the request through the reference form without the code. The receipt should make the code easy to retain, and the demonstration should explain how to keep it private. The team should record the limitation and refer any proposed recovery process for scope review.

**Risk response planning.** A risk entry becomes useful when its trigger, owner and response can be understood by another team member. For the database dependency, the trigger may be a failed local health response. The response is to review the documented setup and restore the local service before repeating the workflow check. The PM should record how much of the planned review window remains.

For scope growth, the trigger is a request that changes a module, role, table count or delivery constraint. The response begins with an impact estimate. The team can identify affected screens, stored fields, review cases and documentation. The instructor can then decide whether to accept, defer or reject the change within the course limits.

**Risk review example**

| Trigger | Immediate action | Follow-up |
|---|---|---|
| Local database unavailable | Record issue and identify owner | Repeat connection and workflow review |
| Request category unclear | Review the label with a student reader | Record the wording decision |
| Review time reduced | Reorder ready work and identify dependencies | Update the forecast |
| Reference lost in demonstration | Return to the receipt example | Explain reference retention |
| New feature requested | Record expected value and impact | Refer scope decision to instructor |

The risk register should retain the original probability and impact estimates alongside later reviews. A change in the score should have a reason. For example, a successful setup rehearsal may reduce the likelihood of a startup delay on the same machine. Moving the demonstration to another machine introduces a new uncertainty that should be reviewed.

An issue record can include the date found, affected task, owner, next action and resolution evidence. When an issue closes, the team should check whether any related work remains open. This prevents a recovered service from being treated as proof that all dependent workflows have been reviewed.

**Worked risk decision.** Suppose the demonstration computer cannot start the local database on the morning of the review. The risk has become an issue. The PM records the time, the affected workflows and the owner responsible for restoring the environment. The team can continue reviewing the static pages while the issue is investigated, but the persistent request and tracking checks remain open.

The owner should provide a recovery estimate. If the estimate fits the reserved correction window, the PM can retain the planned demonstration time and schedule a repeat workflow review. If the estimate exceeds that window, the PM should inform the instructor and record a revised plan. The decision should account for the time required to confirm the stored result after the service becomes available.

**Sensitivity of the estimate.** The register gives the database startup risk a probability score of 3 and an impact score of 5. The resulting exposure score is 15 on the chosen scale. The score helps prioritize attention. It does not directly represent a probability percentage or a monetary amount. The separate expected monetary value example uses a stated 30 percent assumption and a two-hour delay.

| Scenario | Likelihood assumption | Effort impact | Expected cost at PKR 900 per hour |
|---|---:|---:|---:|
| Short delay | 20 percent | 1 hour | PKR 180 |
| Baseline illustration | 30 percent | 2 hours | PKR 540 |
| Longer delay | 40 percent | 3 hours | PKR 1,080 |

The values are illustrative. If the team has evidence from a rehearsal, it can revise the likelihood and duration assumptions. The PM should record the basis for each revision and compare the remaining contingency with the expected exposure. The team can then decide whether another rehearsal or a clearer setup record would reduce uncertainty.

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

![Staff workspace sign-in](screenshots/website/staff-signin-full.png)

The matrix assigns one accountable owner to each work package. A student may perform more than one function, but the team should still identify who accepts the output and who provides review. For the request workflow, the interface and backend owners agree on field names, expected responses and the point at which the receipt is displayed. The QA owner can then prepare cases against that shared agreement.

At handoff, the person receiving a task should be able to find its source files, the related requirement and the evidence of completion. A short walkthrough can cover the directory, request form, tracking page and staff sign-in. The walkthrough also reveals gaps in documentation that may be difficult to notice while working on a single component.

The local demonstration uses a shared computer. The team should agree who starts the database, who starts the application and who narrates the student and staff journeys. If the machine is unavailable, the team can use the documented setup steps on another authorized local computer and record any differences in the environment.

The RACI assignments should be checked when a task crosses component boundaries. The UI owner can prepare the request form while the backend owner defines the stored fields. The QA owner needs the agreed field names and expected responses to prepare a useful review. The PM resolves a disagreement about ownership before either component is marked complete.

For a small team, pairing can reduce delays. One person can navigate the student pages while another observes the staff queue and records the result. The team should keep a short handover note for each component covering how to start it, what it depends on and where its evidence is stored.

**Capacity and handover.** The role matrix is a planning tool for the student team. It should be adapted to the actual number of participants. A single student may own several functions, while another may review the result. The important point is that each deliverable has a clear owner and a person responsible for accepting it.

The interface owner can prepare the visual flow and labels. The backend owner can prepare the data handling and local database integration. The QA owner can define the steps needed to demonstrate each acceptance criterion. The PM should bring these activities together when a field name, status or category affects more than one component.

**Handover record**

| Deliverable | Owner function | Handover material |
|---|---|---|
| Interface | UI developer | Page list, navigation map and screenshots |
| Request workflow | Backend developer | Input and response description |
| Local database | Backend developer | Setup instructions and table description |
| Acceptance review | QA lead | Case list, observed results and open issues |
| Final report | PM and documentation lead | Versioned PDF and editable source |

The team should replace these role labels with actual names in its working record. The report does not establish who performed each activity. A handover discussion should verify that the receiving person can locate the files and explain the next step.

When availability changes, the PM can reassign a task after checking the new owner's capacity. Record the reason and any effect on the schedule. Pairing is particularly useful for a demonstration because the person navigating the application can focus on the user journey while another person records the evidence and open questions.

### Resource acquisition and team management

Use the existing student team and lab/personal computer; install no paid services. Confirm XAMPP and Node.js availability on Day 1. The PM allocates owners based on familiarity, pairs the UI and API work at integration points, and limits parallel work to tasks with stable interfaces. Daily check-ins cover done/next/blockers and update the task board. Conflicts are handled by restating the shared acceptance criteria, hearing each view, comparing evidence and schedule/cap effects, and escalating unresolved scope questions to the instructor. Servant leadership means removing setup blockers and supporting ownership while keeping decisions visible.

## 8. Project communications management

### Stakeholders and communication plan

| Audience | Information | Channel / format | Frequency | Owner |
|---|---|---|---|---|
| Student team | Progress, blockers, dependencies | In-person or team-approved chat; three-line daily update | Start/end of each day | PM |
| Instructor | Scope, major blocker, requested approval | Course channel or in-person; concise issue/change note | At baseline and when needed | PM |
| Support staff | Workflow assumptions and status meaning | Short requirements review/demo | Day 1 and demo | Analyst |
| Student users | How to submit and protect tracking code | App copy and live demo | At demonstration | UX lead |
| Evaluator | Acceptance evidence, test results, closure | Demonstration and report | Final review | PM / QA |

The communication plan should identify the audience, decision needed and evidence to share. A daily team update can name completed work, the next dependency and any blocker. An instructor update can summarize the effect of a proposed change on the schedule and scope. A student demonstration should focus on the steps visible to the user and explain where official university procedures still apply.

The private GitHub repository provides a versioned location for source files and the report. Its code view shows the project folders, while the documentation folder contains the report and supporting material. A commit message should explain the purpose of a change so a reviewer can connect it to the task board. The figures show the repository before this report revision. Repository access is required to open the links below.

[Project repository on GitHub](https://github.com/Sara386178/campus-care-desk) · [Project management report on GitHub](https://github.com/Sara386178/campus-care-desk/blob/main/docs/project-management-report.pdf)

![GitHub repository overview and project folders](screenshots/github/overview-full.png)

For a review meeting, the PM can send the repository link and identify the exact report version to read. The evaluator can use the documentation folder to locate the PDF and editable source. Any requested change should be recorded with its reason and impact, so the team can distinguish a correction to the report from a change to the application.

The local website address is useful only on the machine running the application. A remote reviewer can read the repository documentation if they have access, while the live demonstration needs the local runtime and database. The team should communicate this distinction in advance and confirm that the demonstration computer is available.

**Communication record.** The team should decide where decisions and evidence will be stored. The repository can retain source versions and the report. A course-approved communication channel can carry short updates and meeting arrangements. The PM should record decisions that change scope or timing in a durable project log so they can be reviewed later.

An effective update states the result, the next dependency and any decision required. A reviewer who needs to approve a change also needs the reason and impact. An audience reviewing the final demonstration needs the current version, the local setup instructions and the acceptance evidence. Tailoring the level of detail reduces confusion between an informal update and a formal decision.

**Illustrative communication entry**

| Field | Example entry |
|---|---|
| Audience | Instructor reviewing the scope |
| Subject | Directory and staff routing additions |
| Evidence | Requirement mapping and current screens |
| Decision needed | Confirm classification against the brief |
| Follow-up | Record decision and update the scope log |

The private repository link requires access. The team should confirm that the intended evaluator can open it before relying on the link during a demonstration. The local application address resolves on the computer running the service. A remote reviewer can inspect the repository documentation when authorized and can review the live application during a local demonstration.

The repository screenshots document the initial published state. The current report link points to the main branch, where the latest committed version can be found. The team should record the commit identifier used for a formal review because the contents of the main branch can change over time.

### Sample progress report (format; replace with observed values)

**Date/time:** [enter actual date/time] · **Overall:** [Green / Amber / Red] · **Completed:** [verified work] · **Next:** [next tasks] · **Blocker:** [owner and resolution time] · **Schedule:** [planned vs actual] · **Decision needed:** [none or decision + deadline] · **Evidence:** [commit, screenshot, test log].

## 9. Project stakeholder management

### Stakeholder register

| Stakeholder | Interest / need | Influence | Engagement approach |
|---|---|---|---|
| Course instructor / evaluator | Scope compliance, concepts, evidence | High | Manage closely; confirm constraints and report format |
| Student team | Feasible plan, clear ownership, successful demo | High | Manage closely; task board and daily check-in |
| Support staff | Accurate queue and useful status updates | Medium-high | Consult on categories and workflow; invite to review |
| Student complainants | Simple, respectful intake and visible progress | Medium | Keep informed through screen copy and demonstration |
| Campus IT / lab support | Safe use of local server and port | Medium | Consult on XAMPP setup if port or permission issue occurs |

The instructor evaluates the relationship between the brief, the working product and the management evidence. Students need a clear route to the relevant support information and a way to understand the progress of a request. Staff need enough context to route a request and communicate the next step. These interests can differ when a proposed feature requires more data or creates extra work for an office.

Stakeholder feedback should be recorded with the source, date, requested outcome and decision. A useful review question is whether the change helps a student find the right service, helps staff act on a request, or helps the team demonstrate an existing requirement. The PM can then compare the benefit with the remaining time and the approved scope.

The local prototype does not establish official office ownership or response times. Before any institutional adoption, the responsible university offices would need to confirm the service descriptions, escalation arrangements and reporting expectations. Those decisions are outside the current demonstration.

The stakeholder register can be used to plan review conversations. A student representative can walk through the directory and describe whether the categories are understandable. A staff reviewer can examine the queue and explain whether the status choices support a useful response. The instructor can assess whether the evidence supports the stated course objectives.

When stakeholders disagree, record the competing needs and the decision owner. For example, a request for more form fields may improve routing while increasing the effort required from students. The team can compare the proposed field with the information needed for the next action and document the decision.

**Stakeholder engagement.** The register identifies people who can influence acceptance or experience the outcome. The instructor has authority over the course requirements. Students experience the request journey, and staff need a usable queue and clear ownership of follow-up. Campus IT may be consulted when the demonstration environment needs assistance.

For each stakeholder, the team should record the current level of involvement and the desired level for the next review. A student reader may be informed through a walkthrough. A staff reviewer may be consulted about category labels and the usefulness of updates. The instructor should be consulted when a decision changes the interpretation of the brief.

**Feedback record**

| Feedback source | Question | Follow-up |
|---|---|---|
| Student reader | Can the correct pathway be found? | Record confusing labels |
| Staff reviewer | Is the next action clear? | Review routing and update wording |
| Instructor | Does the scope match the brief? | Record the decision and any conditions |
| Lab support | Can the local setup be demonstrated? | Record environment constraints |

The team should distinguish feedback from approval. A suggestion can be useful without becoming an approved change. Record the suggestion, its benefit and the effect on the baseline. The decision maker should be identified before the team changes the agreed deliverable.

During the final review, the PM can compare the engagement plan with the actual conversations recorded by the team. Missing conversations should be listed as open items. The report should avoid naming people or claiming consultation that did not occur.

### Power / interest analysis

|  | Low interest | High interest |
|---|---|---|
| **High power** | Keep satisfied: lab/IT support unless a server issue occurs | Manage closely: instructor, PM/team lead |
| **Low power** | Monitor: campus observers not involved in this prototype | Keep informed: students and facilities staff |

Engagement is monitored by checking whether requirements are clear, decisions are timely, and demo feedback maps to a logged change. A new request is not automatically in scope; it follows integrated change control.

## 10. Project procurement management

### Procurement decision

No purchase is planned. The team uses an existing Windows computer, Node.js, an editor, and XAMPP. XAMPP supplies the local Apache/MariaDB stack; this application uses MariaDB only and does not require Apache for its Node-served screens. Software is free/open source; confirm each component's license and campus installation rules before distribution.

The team should inventory the existing computer, runtime and database installation before requesting a purchase. A missing local dependency can often be addressed by using the documented installation source and the project's setup instructions. The PM should record any installation delay and assess its effect on the planned demonstration.

The repository includes locally bundled campus imagery and attribution information. Before reusing an image in another context, the team should check the recorded source and the applicable usage terms. Keeping an inventory of assets helps the team explain what was included and where it came from.

If a lab machine lacks a required component, the team should compare available options against the course deadline, compatibility and support. The decision record should identify the selected option, its owner and any cost. A new purchase or external service requires a separate review of the project's constraints.

The asset inventory should distinguish software dependencies from project content. Node.js and the XAMPP database are runtime dependencies. Campus photographs, the emblem and icons are bundled content used in the interface. The repository attribution file provides a starting point for reviewing the origin and permitted use of those assets.

If another computer is selected for the demonstration, the team should confirm that it can run the same project version and local database setup. Record the runtime versions and any installation differences. A short rehearsal on that computer helps identify missing assets or setup steps before the scheduled review.

**Procurement comparison.** Existing resources should be checked against the demonstration needs. The computer must run the local application and database together. The available storage should accommodate project files, dependencies and the report. The team should record who can arrange access to the machine and when it is available.

If a required component is missing, compare the options using the course constraints. A locally available installation may be suitable when it supports the required runtime. A replacement machine may require setup time and a new demonstration rehearsal. A paid service would introduce cost and approval questions that the current plan does not include.

**Decision record**

| Item | Decision basis | Evidence |
|---|---|---|
| Computer | Existing machine available for local work | Rehearsal on the selected machine |
| Runtime | Node.js supports the application process | Recorded installed version |
| Database | XAMPP MariaDB stores local records | Local database view and connection result |
| Assets | Bundled campus images and SVG icons | Attribution file and asset inventory |

The team should record any acquisition delay in the schedule and identify the owner who will resolve it. If a substitute is selected, the review should include compatibility, cost, availability and the impact on the report and demonstration.

The project uses published campus information as a reference for the directory. Links may change after the report is prepared. The team should review the destinations before a demonstration and record the date of that review. A source link does not establish that a university office has adopted the prototype workflow.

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

The board should describe work in terms of a reviewable outcome. Examples include a directory page that links to a request form, a saved request that returns a reference, and a tracking view that displays the saved status. Each item should have an owner and an acceptance check before it enters work in progress.

When an item is blocked, move the discussion to the dependency that is preventing completion. For example, a form can be reviewed visually while the database is being prepared, but persistence cannot be accepted until the connection and schema are available. The team should identify which work can proceed independently and which needs a shared review.

At the end of each day, compare the board with the baseline and record any changes to the remaining forecast. Work that is visually complete but lacks its required evidence stays in review. This makes the board useful for the final demonstration and for explaining why a task moved between states.

The board can make work in progress visible by placing each item in a single column and recording its owner. A directory item reaches review when its links and category choices can be inspected. A request item reaches review when the form and stored result can be demonstrated together. A blocked item should state the dependency and the next action.

Feedback from a short review can be converted into a small, specific task. For example, a confusing tracking instruction can be revised and reviewed independently of the stored workflow. A larger request such as institutional sign-in needs a scope decision because it introduces a new dependency and changes the delivery estimate.

**Work item acceptance.** Each board item should describe a small result that can be reviewed. For example, a directory item can be accepted when the category label, official information link and request route are visible. A tracking item can be accepted when a saved reference returns the intended student-facing state.

The team should keep work in progress within its capacity. If the database task is blocked, the team can review static pages and prepare acceptance cases while the dependency is resolved. Starting several dependent tasks at once can create a large review queue when the dependency becomes available.

**Illustrative board review**

| Item | Current state | Next action |
|---|---|---|
| Directory labels | Review | Compare labels with published sources |
| Request receipt | In progress | Record a complete demonstration result |
| Staff update | Blocked | Confirm the shared request is available |
| Report figures | Ready | Place current captures beside the relevant topic |
| Closure evidence | Backlog | Collect reviewer notes after the demonstration |

The board states above are examples. The team should replace them with the actual state and date of each item. When a review finds a problem, move the item back to work in progress with a short explanation of what needs correction.

A daily review should identify work completed, work waiting and decisions needed. If an item changes scope, the team should record the change and its effect on the baseline. This preserves a clear connection between agile feedback and the project management plan.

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

The execution review follows the request from the directory to the stored record, then through the staff update and student lookup. The demonstration should identify the relevant screen and the expected result at each point. The reviewer can compare the visible outcome with the acceptance criterion and record any discrepancy for correction.

The documentation folder in GitHub contains the editable report, PDF and screenshots. The repository history can identify the version used for a demonstration. A useful handover records the commit, local environment, date and person conducting the review. The repository remains private, so the evaluator needs authorized access to view its contents.

The current database contains a complaints table and a case notes table. The first stores the request and its current student-facing fields. The second stores staff notes linked to a request. A review should check that the displayed report and the stored fields correspond, and that a note intended for staff is kept out of the student tracking view.

![GitHub documentation folder showing the report](screenshots/github/report-folder-full.png)

![Website research and sources page](screenshots/website/research-full.png)

The handover review should follow the same sequence as the demonstration. First confirm that the local database and application are available. Then open the directory, choose a pathway and complete a clearly identified demonstration request. Record the receipt reference privately and use it to check the tracking view.

Next, the authorized staff reviewer can open the workspace, locate the demonstration request and save an appropriate status and student-facing update. Where an internal note is included, confirm its intended audience in the staff view. Return to the tracking page and compare the displayed update with the saved result.

The closure record should identify the version reviewed, the date, the reviewer and any remaining work. Screenshots in this report illustrate the available screens and repository structure. They do not by themselves prove that every acceptance test passed. The team should attach dated observations for the cases that require a completed workflow.

**Integrated review.** A change request should identify the current baseline, the requested change, the reason and the expected benefit. The team should estimate the effects on the interface, stored information, acceptance cases and documentation. The PM records the decision and communicates the revised work to the responsible owners.

For example, a proposal to add a new support category may require a directory label, a form choice and an update to the report. A proposal for a separate approval workflow could change the module boundary and delivery estimate. The second proposal should be referred for a scope decision before work begins.

**Illustrative change log**

| Request | Impact to review | Decision field |
|---|---|---|
| Clarify a category label | Directory, form and report wording | Enter decision and date |
| Add a new workflow | Scope, schedule, data and review effort | Enter decision and date |
| Revise a figure | Caption and report layout | Enter decision and date |

**Closure evidence.** The final review should connect each acceptance criterion to its evidence. The report includes screen captures and database views that show the available interfaces and stored table structure. A complete workflow record should also include the actions performed, observed results and any remaining limitations.

The team should identify the exact project version used in the demonstration. A GitHub commit can identify the source revision, while a dated local record can identify the environment and reviewer. If the demonstration uses a different version, record the difference and repeat any affected checks.

The closure decision should identify accepted deliverables, open issues and the person responsible for each remaining action. The student team should complete its own dated progress record and confirm the course requirements with the instructor. Any future expansion should be recorded as a separate proposal with its own scope and estimate.

**Worked closure review.** The team can use a single demonstration request to connect the directory, form, receipt, staff workspace and tracking page. Before the session, identify the project revision and the local environment. During the session, record the category and the sequence of actions. Keep the reference in the working record and mask it in material shared with a wider audience.

The reviewer should confirm that the request appears in the staff queue and that a status update is reflected in the student view. If the staff reviewer adds an internal note, record whether the note is visible in the intended workspace. The evidence log should identify the observation and the person who reviewed it. Any failed step remains an open issue with an owner and a planned follow-up.

| Closure item | Evidence to record | Decision |
|---|---|---|
| Source version | Commit identifier and review date | Confirm version reviewed |
| Local startup | Application and database availability | Record environment result |
| Student journey | Request receipt and tracking observation | Accept or record issue |
| Staff journey | Queue, update and summary observation | Accept or record issue |
| Documentation | Report, figures and repository link | Confirm handover materials |

After the walkthrough, the PM compares the results with the acceptance criteria. A criterion can be accepted, deferred for review or left open with a reason. The instructor's decision and any conditions should be recorded in the team's own log. The report's screenshots illustrate the interface and repository at capture time. They cannot establish the date or duration of student work.

**Handover package.** The repository contains the application source, local setup instructions, editable report, PDF and figures. The handover should identify the current branch and commit, the report location and the steps needed to run the application on the demonstration computer. Local credentials remain with the authorized operator. The team should confirm that the evaluator has access to the private repository if the link is part of the review.

The closure record should list remaining tasks and their owners. Examples include confirming the course's scope interpretation, recording actual test results and completing the dated progress log. Once the instructor has reviewed the deliverables, the team can record the acceptance decision and retain the agreed version of the report.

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

**Product delivered:** local web app source, XAMPP/MariaDB setup, two-table schema, tests, editable project report, PDF report, CUI logo and locally bundled campus images.

**Scope status:** three modules, two roles, one database type and two tables. Review the directory and staff notes against the brief.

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

