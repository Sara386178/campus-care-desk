## GitHub Repository

[https://github.com/Sara386178/campus-care-desk](https://github.com/Sara386178/campus-care-desk)

Private repository. Access is required to view the source and report.

## Executive summary

| Area | Summary |
|---|---|
| Product | Local student support directory, request tracking and staff workspace |
| Data | XAMPP MariaDB, with complaints and case notes tables |
| Delivery | Three-day baseline; actual results require a dated team record |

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

<div data-page-break="true"></div>

## Chapter 1. Project introduction and initiation

Project initiation establishes the problem, the intended users and the limits of the proposed solution. The charter provides a shared basis for reviewing the work before implementation begins.

### 1.1 Initiation decisions

The initiation decisions establish what the team will demonstrate and which decisions need instructor review. The charter should name the intended users and describe the evidence that will show the workflow is complete.

| Focus | Review point |
|---|---|
| Problem | Students can struggle to identify the right support pathway and follow up on requests. |
| Product | A local prototype connects the directory, request tracking and staff workspace. |
| Boundary | University procedures remain with the relevant offices. The prototype does not change institutional records. |
| Success | Demonstrate intake, reference lookup, staff updates and stored summaries. |
| Constraint | Three-day exercise using one local MariaDB database through XAMPP. |

<div data-flow="1"></div>

### 1.2 Background and problem statement

Students may need help with registration, academic guidance, financial questions or a campus facility. Informal messages can reach the wrong office or leave the student uncertain about progress.

| Review item | Evidence to prepare | Decision to record |
|---|---|---|
| Problem and users | Short description of student and staff journeys | Confirm the intended users |
| Delivery boundary | Charter, module list and local runtime diagram | Accept or revise the scope |
| Constraints | Course brief and environment assumptions | Record unresolved constraints |
| Acceptance | Requirement identifiers and demonstration plan | Agree what counts as completion |

### 1.3 Objectives and justification

The objectives connect the proposed service to observable actions. During the demonstration, the team can follow one request from the homepage through submission, staff review and the student-facing update.

| Objective | Demonstration |
|---|---|
| Discover support | Open a relevant pathway from the homepage. |
| Submit and follow up | Save a request and use its reference to view progress. |
| Coordinate staff work | Review the request and record a student-facing update. |

![Student Support homepage and campus pathways](screenshots/website/home-full.png)

<div data-page-break="true"></div>

### 1.4 Responsibility and approval

The project manager coordinates the plan and keeps decisions visible. Other functions may be shared by students, provided each deliverable has an identified owner and a reviewer.

| Focus | Review point |
|---|---|
| Project manager | Confirm the charter, assign work and maintain the decision log. |
| Analyst | Map user needs to requirements and review the directory labels. |
| Developers | Build the interface and local data workflow within the agreed modules. |
| Reviewer | Check acceptance evidence and record unresolved decisions. |
| Approval record | Enter the actual reviewer, review date and agreed scope in the team log. |

### 1.5 Project charter

The charter summarizes the purpose, constraints and expected outcome in one place. It provides a reference when the team considers a change to the agreed delivery boundary.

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

### 1.6 Team composition and responsibilities

The team should assign these functions to actual members before work starts. A small team may combine responsibilities while keeping review and handover activities explicit.

| Function | Main responsibilities | Assigned member |
|---|---|---|
| Project manager / analyst | Charter, scope, schedule, stakeholder communication, change control | Enter actual name |
| UI / frontend developer | Responsive screens, form behavior, accessible navigation | Enter actual name |
| Backend / database developer | Validation, session protection, SQL schema, local connectivity | Enter actual name |
| QA / documentation lead | Test cases, evidence, management report, closure and demonstration | Enter actual name |

<div data-page-break="true"></div>

## Chapter 2. Project scope management

Scope management defines the deliverables and the boundaries of the three-day exercise. Requirements connect the student and staff journeys to observable acceptance evidence.

### 2.1 Scope decisions

The scope is grouped into three modules so the team can estimate and review work consistently. The two roles share a local database and interact with different views of each request.

| Focus | Review point |
|---|---|
| Module 1 | Support directory and links to published university information. |
| Module 2 | Request submission, receipt and reference-based tracking. |
| Module 3 | Staff queue, routing, updates, notes and summaries. |
| Roles | Student and administrator are the two application roles. |
| Storage | One MariaDB database contains complaints and case notes. |

<div data-flow="2"></div>

### 2.2 Scope statement

The product offers a support directory, accepts student requests across the listed categories, issues a tracking reference, shows student-facing progress to the reference holder, and lets authorized staff review, route and update requests. It is a local instructional application with no institutional integration.

| Requirement | Review location | Evidence to collect |
|---|---|---|
| Find a pathway | Directory and official links | Screenshot and destination review |
| Submit a request | Request form and receipt | Dated example and reference record |
| Follow progress | Tracking page | Status before and after an update |
| Review the queue | Staff workspace | Filter and routing demonstration |
| Retain case context | Staff notes | Recorded review of the intended audience |

### 2.3 Functional requirements

The functional requirements describe the behavior expected from the application. Each requirement can be checked through a visible screen, a saved record or a documented test.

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

<div data-page-break="true"></div>

### 2.4 Change impact review

A change can affect several parts of the workflow. Before approval, review the interface, stored information, testing effort and schedule, then record the decision.

| Focus | Review point |
|---|---|
| Category label | Review directory text, form choices and summary labels. |
| New workflow | Estimate interface, stored data, tests and documentation. |
| New role | Check the role cap and refer the request to the instructor. |
| New integration | Review the local-only constraint before approval. |
| Decision | Record the request, impact, decision maker and date. |

### 2.5 In scope / out of scope

The current build includes a support directory and staff routing and notes. Compare these additions with the original facility-report baseline during the scope review.

| In scope | Out of scope |
|---|---|
| Submit campus facility complaint | Student accounts, role registration, SSO |
| Track by private receipt code | Email, SMS, or push notifications |
| Staff queue, filters, team routing, status and notes | Individual staff accounts and institutional sign-in |
| Counts by status and facility | GIS maps, public analytics dashboard, export/report builder |
| Local XAMPP MariaDB persistence | Cloud hosting, external services, integrations, payment |

### 2.6 Explicit limitation compliance

The examination brief sets limits on modules, roles, storage and delivery time. The mapping below records how the proposed design addresses each constraint and where the team must provide evidence.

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

<div data-page-break="true"></div>

## Chapter 3. Project time management

Time management organizes the work into a three-day baseline. Dependencies determine when integration can begin, and the team should record actual progress as work is completed.

### 3.1 Schedule control points

The control points give the team a daily review rhythm. The first persistent submission is an important dependency for tracking and staff integration.

| Focus | Review point |
|---|---|
| Day 1 | Confirm scope, prepare the local foundation and build submission. |
| Day 2 | Integrate tracking and staff functions, then run checks. |
| Day 3 | Review evidence, correct defects and rehearse the demonstration. |
| Dependency | Database preparation precedes persistent request and staff workflows. |
| Buffer | Protect the final review window for corrections. |

<div data-flow="3"></div>

### 3.2 Three-day schedule baseline

A unlocks planning and setup; C must precede database/UI work; D unlocks all live data workflows; I depends on all implementation; J and K close the timebox. Estimated focused effort is about 20 hours across a three-day elapsed window.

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

| Schedule record | Planned | Illustrative outcome |
|---|---|---|
| Database preparation | Day 1, before integration | One hour late |
| Student request flow | After database preparation | Start visual review while waiting |
| Tracking and staff work | Day 2 | Confirm revised dependency time |
| Integrated review | Day 2 afternoon | Retain enough time for corrections |
| Final demonstration | Day 3 | Confirm readiness with the instructor |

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

<div data-page-break="true"></div>

### 3.3 Schedule response guide

When a dependency slips, the team should inspect the remaining work and identify tasks that can proceed independently. Record the owner and revised forecast before communicating the change.

| Focus | Review point |
|---|---|
| Late foundation | Review ready interface work while the database dependency is resolved. |
| Blocked task | Record the owner, cause and expected resolution time. |
| Replanning | Check downstream tasks before changing the planned window. |
| Progress | Compare accepted outputs with the baseline at each daily review. |
| Evidence | Use dated task records and commits for actual completion times. |

### 3.4 Planned vs. actual progress record

This is a proposed course schedule, not proof that this implementation was developed across three full calendar days. Enter actual dates, durations, blockers, and evidence from the team's own work before claiming schedule compliance.

| Day / work package | Planned result | Actual result to verify | Evidence to attach |
|---|---|---|---|
| Day 1: A–E | Scope baseline, design, schema, submission flow | Working code exists in this repository; task timestamps were not maintained as a three-day student log | Team's dated commit/log; submission test record |
| Day 2: F–I | Track, admin queue, summary, QA | Code includes these workflows; local end-to-end results must be captured after demonstration setup | Screenshot, HTTP/database result, tester initials |
| Day 3: J–K | Report, screenshots, demo, acceptance | Report and source are prepared; student team must personalize, rehearse, and sign off | Dated rehearsal checklist and instructor/demo notes |

<div data-page-break="true"></div>

## Chapter 4. Project cost management

Cost management estimates the effort and resources required for the project. The figures below are illustrative planning values in Pakistani rupees and should be replaced with actual records where available.

### 4.1 Budget assumptions

The budget combines estimated labour and a small equipment allocation. The figures represent an illustrative value of resources and should be reviewed against the team’s actual costs.

| Focus | Review point |
|---|---|
| Labour | Estimated hours and rates are planning assumptions in PKR. |
| Equipment | Use an existing computer and allocate a modest electricity cost. |
| Software | Local open-source tools avoid a hosting subscription. |
| Contingency | Track the identified-risk allowance separately from the base estimate in this example. |
| Management reserve | Separate funding for unplanned work requires approval. |

<div data-flow="4"></div>

### 4.2 Budget estimate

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

| Measure | Interpretation | Management response |
|---|---|---|
| Actual cost above plan | More effort or spending than planned | Identify the cause and update the forecast |
| Earned value below planned value | Less accepted work than scheduled | Review dependencies and remaining time |
| Contingency requested | An identified risk has affected work | Record the trigger and approved use |
| Management reserve requested | An unplanned event needs a decision | Refer the request to the sponsor or instructor |

| Measure | Calculation | Illustrative value |
|---|---|---:|
| Estimate at completion | BAC divided by CPI using unrounded values | PKR 32,500 |
| Estimate to complete | Forecast total less assumed actual cost | PKR 13,000 |
| Variance at completion | BAC less forecast total | PKR -7,300 |
| Cost performance index | Earned value divided by actual cost | 0.78 |
| Schedule performance index | Earned value divided by planned value | 0.86 |

<div data-page-break="true"></div>

### 4.3 Interpreting the forecast

Forecast indicators help the project manager interpret differences between planned and accepted work. Any response should consider the cause of the variance and the time remaining.

| Focus | Review point |
|---|---|
| CPI below 1 | The illustrative example earns less value per rupee spent. |
| SPI below 1 | Accepted work is behind the planned value. |
| Forecast | Recalculate with unrounded values and current assumptions. |
| Response | Review remaining effort and identify the cause of variance. |
| Approval | Record reserve use and the person authorizing it. |

### 4.4 Earned Value Management example

Illustrative check at the end of Day 2: planned work is 70% complete and actual accepted scope is 60% complete. Actual effort cost is estimated at PKR 19,500.

| Measure | Calculation | Value |
|---|---|---:|
| BAC | Approved cost baseline | PKR 25,200 |
| PV | 70% × BAC | PKR 17,640 |
| EV | 60% × BAC | PKR 15,120 |
| AC | Assumed actual cost to date | PKR 19,500 |
| CPI | EV ÷ AC = 15,120 ÷ 19,500 | 0.78 |
| SPI | EV ÷ PV = 15,120 ÷ 17,640 | 0.86 |

<div data-page-break="true"></div>

## Chapter 5. Project quality management

Quality management connects the acceptance criteria to checks of the interface and stored records. Each test should record the expected result, the observed result and any follow-up work.

### 5.1 Quality expectations

Quality expectations cover the student journey, the staff workflow and the consistency of stored information. Reviewers should agree on the evidence required for each acceptance criterion.

| Focus | Review point |
|---|---|
| Correctness | A valid request is stored and its reference can be used for tracking. |
| Usability | Labels, feedback and navigation remain understandable at narrow widths. |
| Consistency | Staff updates and summary counts reflect stored records. |
| Privacy | Public tracking displays the intended student-facing fields. |
| Evidence | Record expected and observed results with the test date. |

<div data-flow="5"></div>

### 5.2 Quality standards and assurance

Quality goals are: every accepted report is persisted once; invalid input is rejected server-side with a useful explanation; an unauthorized request cannot read or change staff data; public tracking never returns reporter contact details; summary counts agree with the database; responsive layouts do not hide actions; and the app starts only against local XAMPP MariaDB.

![Website tracking page](screenshots/website/tracking-full.png)

| Check | Expected evidence | Result field |
|---|---|---|
| Directory selection | Selected pathway opens the relevant request form | Enter observed result |
| Valid request | Receipt reference is displayed | Enter observed result |
| Invalid request | Field feedback identifies the correction | Enter observed result |
| Staff update | Saved status appears in the student view | Enter observed result |
| Summary | Counts correspond to stored requests | Enter observed result |

| Evidence record | What to capture | What to compare |
|---|---|---|
| Valid request | Date, category and masked reference | Receipt and stored request |
| Invalid request | Field condition and message | Expected validation response |
| Staff review | Selected status and update | Saved student-facing update |
| Tracking | Reference lookup result | Current saved status |
| Internal note | Staff view after saving | Student view contains the intended public update |

<div data-page-break="true"></div>

### 5.3 Review outcomes

A review result should identify what was observed and whether it met the expected outcome. Failed checks remain open until the correction has been reviewed.

| Focus | Review point |
|---|---|
| Pass | Record the observed result and link the relevant evidence. |
| Fail | Log the discrepancy, owner and reproduction steps. |
| Retest | Repeat the affected case after a correction. |
| Regression | Review related submission, tracking and staff paths. |
| Sign-off | Leave unexecuted cases pending until the team runs them. |

### 5.4 Quality control and test cases

The test cases cover valid requests, invalid input, staff access, summaries and local database availability. Record the actual result and date when each case is executed.

`tests/validation.test.js` contains automated tests for valid trimming, negative field validation, and the allowed workflow statuses. A full local HTTP/database demonstration should also be run on the handoff machine.

| ID | Type | Steps / input | Expected result |
|---|---|---|---|
| TC-01 | Positive: submit + track | Submit valid classroom report, save returned code, request tracking | HTTP 201, one persistent record, valid code; tracking returns current status and no student email/name |
| TC-02 | Negative: invalid report | Submit malformed email, unknown category, and description below 20 characters | HTTP 400; field errors returned; database row count unchanged |
| TC-03 | Authorization / positive status | Request admin queue without a session, then sign in and update a report to In review | First request HTTP 401; correct admin session can update; tracking shows saved status and note |
| TC-04 | Summary consistency | Submit a report and compare summary counters by status/category with database query | Counts match stored rows |
| TC-05 | Resilience | Stop XAMPP MySQL and request health endpoint | HTTP 503 with local-server guidance; no crash or stack trace exposed |

### 5.5 Prioritization matrix

The highest item is scope growth: freeze nonessential changes and preserve the fix window. Database startup is the highest technical severity and should be checked before UI integration.

| Risk / quality issue | Prob. | Impact | Score | Action |
|---|---:|---:|---:|---|
| XAMPP database does not start | 3 | 5 | 15 | Verify port and health before integration; keep setup guide ready |
| Submission validation permits bad data | 2 | 4 | 8 | Server-side rule tests and negative case |
| Staff route exposed to student role | 2 | 5 | 10 | Require session on every staff endpoint; test unauthorized access |
| Small-screen layout hides action | 3 | 3 | 9 | Test at 360 px and tablet width; keyboard tab through form |
| Scope grows near deadline | 4 | 4 | 16 | Change control; freeze scope after Day 1 |

<div data-page-break="true"></div>

## Chapter 6. Project risk management

Risk management identifies uncertain events that could affect delivery. The register gives each risk an owner, a response and a trigger for review.

### 6.1 Risk handling guide

Risk identification begins with events that could affect the three-day plan. Probability and impact scores give the team a consistent way to decide which responses need attention first.

| Focus | Review point |
|---|---|
| Identify | Describe the event, cause and potential effect. |
| Assess | Score probability and impact on the same five-point scale. |
| Prioritize | Review higher exposure and time-critical dependencies first. |
| Respond | Name an owner, response and observable trigger. |
| Monitor | Review the register at daily check-ins and after a trigger. |

<div data-flow="6"></div>

<div data-page-break="true"></div>

### 6.2 Risk and issue decisions

A risk may occur in the future, while an issue requires action because it has already occurred. The response guide identifies triggers and follow-up decisions for both situations.

| Focus | Review point |
|---|---|
| Risk | A possible event belongs in the risk register. |
| Issue | An event that has occurred needs an owner and action. |
| Exposure | Multiply probability by impact for the qualitative score. |
| Expected cost | Multiply likelihood by estimated cost for the example scenario. |
| Escalation | Refer changes to the baseline to the project manager. |

### 6.3 Risk register

The register should distinguish a risk from an issue. A risk is an uncertain event that may affect the work.

| ID | Risk | Probability | Impact | Exposure | Response / owner | Trigger and monitoring |
|---|---|---:|---:|---:|---|---|
| R1 | XAMPP port conflict or server startup issue | 3 | 5 | 15 | Mitigate: check port 3306 and XAMPP log early; backend lead | Health endpoint fails; check at start and integration |
| R2 | Requirement expansion breaks three-day plan | 4 | 4 | 16 | Avoid: freeze scope, use instructor-approved change log; PM | New module or role request; review daily |
| R3 | Student enters insufficient or misleading detail | 3 | 3 | 9 | Mitigate: required fields, limits, examples; analyst | Repeated incomplete reports; inspect test cases |
| R4 | Reference code is lost or shared | 3 | 3 | 9 | Mitigate: explain privacy, display receipt, no email in lookup; UX lead | Student cannot track or reports code leak; ask during demo |
| R5 | Admin password is weak or leaked | 2 | 5 | 10 | Mitigate: generated local secret, `.env` excluded from Git, no default account; PM | Secret appears in source/history; rotate immediately |
| R6 | A status update is saved incorrectly | 2 | 4 | 8 | Mitigate: enumerated server-side statuses, visible confirmation, regression test; QA | DB and UI state disagree; compare after each update |
| R7 | Three-day work overlaps with class/team availability | 3 | 4 | 12 | Mitigate: named owner, short daily sync, backup pairing; PM | Critical path owner unavailable; reassign within same day |

| Trigger | Immediate action | Follow-up |
|---|---|---|
| Local database unavailable | Record issue and identify owner | Repeat connection and workflow review |
| Request category unclear | Review the label with a student reader | Record the wording decision |
| Review time reduced | Reorder ready work and identify dependencies | Update the forecast |
| Reference lost in demonstration | Return to the receipt example | Explain reference retention |
| New feature requested | Record expected value and impact | Refer scope decision to instructor |

| Scenario | Likelihood assumption | Effort impact | Expected cost at PKR 900 per hour |
|---|---:|---:|---:|
| Short delay | 20 percent | 1 hour | PKR 180 |
| Baseline illustration | 30 percent | 2 hours | PKR 540 |
| Longer delay | 40 percent | 3 hours | PKR 1,080 |

<div data-page-break="true"></div>

## Chapter 7. Project human resource management

Human resource management clarifies responsibility for each deliverable. The roles below describe functions that may be shared across the actual student team.

### 7.1 Role coordination

Clear ownership helps the team coordinate work across interface, data and review activities. Each function should have an actual assigned student before the schedule is baselined.

| Focus | Review point |
|---|---|
| Responsible | The person doing the work records completion evidence. |
| Accountable | One owner accepts the deliverable or decision. |
| Consulted | Reviewers provide input before the work is finalized. |
| Informed | Share the outcome with affected team members. |
| Coverage | A student may hold multiple functions; record the actual assignments. |

<div data-flow="7"></div>

<div data-page-break="true"></div>

### 7.2 Handover checks

Handover materials should allow the next reviewer to understand the deliverable and repeat the relevant checks. Record outstanding questions alongside the materials.

| Focus | Review point |
|---|---|
| Interface | Share the page list, navigation map and current screenshots. |
| Data | Provide local setup instructions and table descriptions. |
| Workflow | Document inputs, outputs and expected status changes. |
| Testing | Transfer cases, observed results and unresolved issues. |
| Review | Confirm that the receiving owner can explain the deliverable. |

### 7.3 RACI matrix

The matrix assigns one accountable owner to each work package. A student may perform more than one function, but the team should still identify who accepts the output and who provides review.

| Work package | PM / analyst | UI developer | Backend developer | QA / docs |
|---|---|---|---|---|
| Charter, requirements, scope | A/R | C | C | I |
| Student UI and interaction | C | A/R | C | C |
| API, schema, local DB | C | C | A/R | C |
| Test plan and execution | A | C | C | R |
| Report, evidence and demo | A | C | C | R |
| Change approval | A/R | C | C | I |

![Staff workspace sign-in](screenshots/website/staff-signin-full.png)

| Deliverable | Owner function | Handover material |
|---|---|---|
| Interface | UI developer | Page list, navigation map and screenshots |
| Request workflow | Backend developer | Input and response description |
| Local database | Backend developer | Setup instructions and table description |
| Acceptance review | QA lead | Case list, observed results and open issues |
| Final report | PM and documentation lead | Versioned PDF and editable source |

<div data-page-break="true"></div>

## Chapter 8. Project communications management

Communication planning identifies who needs information, when it should be shared and how decisions will be recorded. Short updates help the team resolve blockers during the timebox.

### 8.1 Communication rules

A communication routine keeps the team aware of progress and decisions. Short updates can link to detailed evidence when a reviewer needs to investigate further.

| Focus | Review point |
|---|---|
| Daily update | Share completed work, next tasks and blockers. |
| Decision | Record the decision maker, date and affected baseline. |
| Audience | Match detail to the instructor, team or operational reviewer. |
| Evidence | Link the relevant commit, screenshot or test record. |
| Storage | Keep durable decisions in the project record. |

<div data-flow="8"></div>

<div data-page-break="true"></div>

### 8.2 Escalation guide

Escalation is appropriate when a blocker threatens the schedule or a decision exceeds the team’s authority. The request should state the impact, owner and decision deadline.

| Focus | Review point |
|---|---|
| Scope question | Send the requested change and its impact to the instructor. |
| Schedule risk | Tell the team which dependency is affected and when. |
| Environment issue | Assign a local setup owner and record the next check. |
| Review request | Specify the decision needed and its deadline. |
| Follow-up | Record the response and communicate revised actions. |

### 8.3 Stakeholders and communication plan

The communication plan should identify the audience, decision needed and evidence to share. A daily team update can name completed work, the next dependency and any blocker.

| Audience | Information | Channel / format | Frequency | Owner |
|---|---|---|---|---|
| Student team | Progress, blockers, dependencies | In-person or team-approved chat; three-line daily update | Start/end of each day | PM |
| Instructor | Scope, major blocker, requested approval | Course channel or in-person; concise issue/change note | At baseline and when needed | PM |
| Support staff | Workflow assumptions and status meaning | Short requirements review/demo | Day 1 and demo | Analyst |
| Student users | How to submit and protect tracking code | App copy and live demo | At demonstration | UX lead |
| Evaluator | Acceptance evidence, test results, closure | Demonstration and report | Final review | PM / QA |

![GitHub repository overview and project folders](screenshots/github/overview-full.png)

| Field | Example entry |
|---|---|
| Audience | Instructor reviewing the scope |
| Subject | Directory and staff routing additions |
| Evidence | Requirement mapping and current screens |
| Decision needed | Confirm classification against the brief |
| Follow-up | Record decision and update the scope log |

<div data-page-break="true"></div>

## Chapter 9. Project stakeholder management

Stakeholder management considers the needs and influence of the people involved in the project. Engagement should support timely decisions and useful feedback on the demonstration.

### 9.1 Engagement choices

Stakeholders have different expectations of the prototype. Engagement should focus on the decisions or feedback each person can provide during the exercise.

| Focus | Review point |
|---|---|
| Instructor | Confirm course constraints and acceptance expectations early. |
| Student team | Use daily coordination and clear task ownership. |
| Support staff | Review queue labels, routing and status wording. |
| Student users | Check that the pathway and receipt are understandable. |
| Campus IT | Consult on local environment availability when needed. |

<div data-flow="9"></div>

### 9.2 Stakeholder register

The instructor evaluates the relationship between the brief, the working product and the management evidence. Students need a clear route to the relevant support information and a way to understand the progress of a request.

| Stakeholder | Interest / need | Influence | Engagement approach |
|---|---|---|---|
| Course instructor / evaluator | Scope compliance, concepts, evidence | High | Manage closely; confirm constraints and report format |
| Student team | Feasible plan, clear ownership, successful demo | High | Manage closely; task board and daily check-in |
| Support staff | Accurate queue and useful status updates | Medium-high | Consult on categories and workflow; invite to review |
| Student complainants | Simple, respectful intake and visible progress | Medium | Keep informed through screen copy and demonstration |
| Campus IT / lab support | Safe use of local server and port | Medium | Consult on XAMPP setup if port or permission issue occurs |

| Feedback source | Question | Follow-up |
|---|---|---|
| Student reader | Can the correct pathway be found? | Record confusing labels |
| Staff reviewer | Is the next action clear? | Review routing and update wording |
| Instructor | Does the scope match the brief? | Record the decision and any conditions |
| Lab support | Can the local setup be demonstrated? | Record environment constraints |

<div data-page-break="true"></div>

### 9.3 Feedback handling

Feedback should be recorded with its source and the affected deliverable. The team can then assess the impact and communicate the decision to the person who raised it.

| Focus | Review point |
|---|---|
| Collect | Ask a focused question during the relevant review. |
| Record | Capture the source, date and specific observation. |
| Assess | Check the effect on scope, time and acceptance. |
| Decide | Assign an owner to an approved change or record the reason for deferral. |
| Close | Share the outcome with the stakeholder who raised it. |

### 9.4 Power / interest analysis

Engagement is monitored by checking whether requirements are clear, decisions are timely, and demo feedback maps to a logged change. A new request is not automatically in scope; it follows integrated change control.

|  | Low interest | High interest |
|---|---|---|
| **High power** | Keep satisfied: lab/IT support unless a server issue occurs | Manage closely: instructor, PM/team lead |
| **Low power** | Monitor: campus observers not involved in this prototype | Keep informed: students and facilities staff |

<div data-page-break="true"></div>

## Chapter 10. Project procurement management

Procurement planning checks whether existing resources can support the local demonstration. The current plan uses available equipment and software, with any new purchase subject to review.

### 10.1 Resource selection

Resource selection begins with the equipment and software already available. Confirm that the chosen computer can run the application and the local database during the demonstration.

| Focus | Review point |
|---|---|
| Computer | Confirm access to an existing Windows machine. |
| Runtime | Use a compatible Node.js installation for the local application. |
| Database | Use the local XAMPP MariaDB service for persistent records. |
| Assets | Keep bundled images and icons with their attribution information. |
| Cost | Record any new expense before making a purchase decision. |

<div data-flow="10"></div>

### 10.2 Local database evidence

The database screenshots show the local XAMPP environment and the project schema. The team should verify availability on the computer selected for the demonstration.

![XAMPP MariaDB server overview](screenshots/xampp/server-overview.png)

![campus_care database structure in phpMyAdmin](screenshots/xampp/campus-care-structure.png)

### 10.3 Procurement decision

No purchase is planned. The team uses an existing Windows computer, Node.js, an editor, and XAMPP.

| Item | Decision basis | Evidence |
|---|---|---|
| Computer | Existing machine available for local work | Rehearsal on the selected machine |
| Runtime | Node.js supports the application process | Recorded installed version |
| Database | XAMPP MariaDB stores local records | Local database view and connection result |
| Assets | Bundled campus images and SVG icons | Attribution file and asset inventory |

<div data-page-break="true"></div>

### 10.4 Procurement decision guide

A procurement decision should consider the required capability, availability and cost. Record the responsible person and approval for any proposed purchase.

| Focus | Review point |
|---|---|
| Need | Identify the resource and the required availability date. |
| Inventory | Check existing team or lab resources first. |
| Gap | Document the missing capability and available options. |
| Selection | Compare suitability, local compatibility, cost and usage rights. |
| Approval | Record the decision and responsible person. |

### 10.5 Procurement plan and selection criteria if a gap arises

No vendor is engaged and there is no purchase order. Any future procurement needs instructor approval and an evaluation of cost, license, compatibility, support, and lead time.

| Item | Current source | Buy? | If unavailable, selection criteria |
|---|---|---|---|
| Development computer | Existing team/lab device | No | Campus-approved device, Windows support, enough memory/storage |
| MariaDB server | XAMPP distribution | No | Must run locally, persist data, support current driver and backups |
| Node.js runtime | Official Node.js distribution | No | Maintained LTS, Windows support, reproducible install |
| Icons / illustrations | Original SVG assets in repository | No | Consistent style, local files, clear usage rights |

<div data-page-break="true"></div>

## Chapter 11. Agile project management

The team uses a Kanban board to make work visible and review small deliverables. The three-day baseline sets the delivery boundary while the board helps the team adjust task order.

### 11.1 Board policies

The board makes the state of each work item visible. Movement between columns should reflect an agreed review condition and a clear owner.

| Focus | Review point |
|---|---|
| Backlog | List small deliverables with an observable outcome. |
| Ready | Confirm dependencies and acceptance criteria. |
| In progress | Assign an owner and limit simultaneous work. |
| Review | Check evidence against the acceptance criteria. |
| Done | Record the accepted result and any follow-up. |

<div data-flow="11"></div>

### 11.2 Chosen approach: Kanban

Kanban is suitable because the work is small, urgent, and split across a few dependent work items rather than a long product backlog. The board uses Backlog → Ready → In progress → Review/Test → Done.

| Item | Current state | Next action |
|---|---|---|
| Directory labels | Review | Compare labels with published sources |
| Request receipt | In progress | Record a complete demonstration result |
| Staff update | Blocked | Confirm the shared request is available |
| Report figures | Ready | Place current captures beside the relevant topic |
| Closure evidence | Backlog | Collect reviewer notes after the demonstration |

<div data-page-break="true"></div>

### 11.3 Three-day adaptation

The team can adapt the order of ready tasks as dependencies change. Protect the final review window and record any decision that changes the baseline.

| Focus | Review point |
|---|---|
| Day 1 | Baseline the scope and prepare the local foundation. |
| Day 2 | Prioritize integrated request, tracking and staff workflows. |
| Day 3 | Review defects, capture evidence and prepare closure. |
| Uncertainty | Split unclear work into a short investigation and a deliverable. |
| Change | Reorder ready work within the agreed scope and timebox. |

### 11.4 Three-day task board

The task board maps the main deliverables to the three-day plan. Its entries are proposed work items and should be updated with actual progress during the exercise.

| Backlog | Day 1 | Day 2 | Day 3 |
|---|---|---|---|
| Requirements / charter | Baseline scope and plan | — | Reconfirm acceptance |
| Schema / local DB | Setup, schema, health check | Integrate and verify persistence | Final handover |
| Student report | Build form and API | Validate with test cases | Demo |
| Tracking | — | Lookup and privacy check | Demo |
| Admin queue / summary | — | Build, integrate, filter, update | Demo |
| QA / report / screenshots | Define cases | Run early tests | Capture evidence, fix, close |

<div data-page-break="true"></div>

## Chapter 12. Execution, monitoring, and closing

Execution and monitoring compare completed work with the approved plan. Closure brings together the reviewed version, test evidence, open actions and handover materials.

### 12.1 Integrated review

Integrated review considers how a change affects the complete delivery plan. Record the request, assess its impact and communicate the decision to the affected owners.

| Focus | Review point |
|---|---|
| Request | Log the reason, proposed change and affected deliverables. |
| Impact | Review scope, schedule, cost, data and test implications. |
| Decision | Record approval, rejection or deferral with the decision maker. |
| Implementation | Update the plan and notify affected owners. |
| Verification | Check the changed output and preserve the evidence. |

<div data-flow="12"></div>

### 12.2 Execution and integrated change control

The team sets up local MariaDB and environment configuration first, then builds each user path against the same schema and acceptance criteria. Changes are logged with requestor, reason, options, scope-cap impact, time/cost/quality effect, decision maker, and approval.

![GitHub documentation folder showing the report](screenshots/github/report-folder-full.png)

![Website research and sources page](screenshots/website/research-full.png)

| Request | Impact to review | Decision field |
|---|---|---|
| Clarify a category label | Directory, form and report wording | Enter decision and date |
| Add a new workflow | Scope, schedule, data and review effort | Enter decision and date |
| Revise a figure | Caption and report layout | Enter decision and date |

| Closure item | Evidence to record | Decision |
|---|---|---|
| Source version | Commit identifier and review date | Confirm version reviewed |
| Local startup | Application and database availability | Record environment result |
| Student journey | Request receipt and tracking observation | Accept or record issue |
| Staff journey | Queue, update and summary observation | Accept or record issue |
| Documentation | Report, figures and repository link | Confirm handover materials |

<div data-page-break="true"></div>

### 12.3 Handover checklist

The closure checklist identifies the materials and observations needed for handover. Record the reviewed version and assign owners to any remaining actions.

| Focus | Review point |
|---|---|
| Version | Record the reviewed commit and report version. |
| Environment | Demonstrate local application and XAMPP database availability. |
| Workflow | Record the student and staff journey results. |
| Documents | Confirm the editable source, PDF, setup guide and screenshots. |
| Open items | Assign remaining actions and obtain the actual review decision. |

### 12.4 Actual progress and test evidence

Do not mark a planned activity complete solely because its code exists. During the handoff demonstration, record the actual date/time, tester, commit or source version, test result, and screenshot.

| Evidence ID | Workflow | Actual result | Record before submission |
|---|---|---|---|
| E-01 | Student submits a valid issue and gets a reference | Pending team-run evidence | Date, tester, reference partially masked, screenshot |
| E-02 | Reference lookup returns current state | Pending team-run evidence | Date, status, screenshot |
| E-03 | Wrong admin password and unauthenticated queue are refused | Pending team-run evidence | HTTP result, screenshot or test log |
| E-04 | Admin updates a report and summary changes | Pending team-run evidence | Before/after status, count, screenshot |
| E-05 | Invalid fields rejected | Automated validation tests are included; run and record `npm test` | Console output, date |

### 12.5 Student progress record template

The progress record provides space for dated work entries, actual durations and decisions. Complete it from the team’s own activities and retain links to supporting evidence.

| Date/time | Owner | Task | Planned duration | Actual duration | Blocker / decision | Evidence link / initials |
|---|---|---|---:|---:|---|---|
| [enter] | [enter] | [enter] | [h] | [h] | [enter] | [enter] |
| [enter] | [enter] | [enter] | [h] | [h] | [enter] | [enter] |
| [enter] | [enter] | [enter] | [h] | [h] | [enter] | [enter] |
