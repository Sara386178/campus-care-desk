# COMSATS Sahiwal Student Support Prototype

A research-informed, local-first student support and facilities request hub. Students can browse campus support pathways, submit a request, and track a public status update. Authorized staff can triage the queue, route requests, add student-facing updates, and keep private case notes separate.

## Technology boundary

- **Website and API:** Node.js + Express, bound to `127.0.0.1`.
- **Database only:** XAMPP MariaDB/MySQL at `127.0.0.1:3306`.
- **XAMPP Apache/PHP are not used to serve the website.**
- No hosted database, cloud service, external backend, or online API is required for application runtime.

## Run locally on Windows

1. Start **MySQL** in the XAMPP Control Panel. XAMPP labels its bundled MariaDB server “MySQL”.
2. From this project folder, run `npm install` once, then `./setup-local.ps1` in PowerShell if this is a fresh install. The script creates the local database and restricted app account and writes local credentials to `.env`.
3. Keep the generated staff password private; it is also in `.env` as `ADMIN_PASSWORD`.
4. Start the website with `npm start` and open <http://127.0.0.1:3000>.
5. Student-facing pages: `/`, `/services.html`, `/report.html`, `/track.html`. Staff sign-in: `/admin.html`.

For an existing setup, preserve `.env`; starting the app runs a local schema migration that preserves existing reports, maps earlier statuses to the new workflow, adds service routing and private-note storage, and seeds no fabricated requests.

## Product pathways

1. **Support directory:** academic guidance, exams and records, Student Affairs, financial guidance, wellbeing, accessibility, IT and library, transport, facilities, career development and general enquiries. The page links to official sources and marks local information that must be confirmed.
2. **Student request and tracking:** validates inputs, stores a request and issues a private 10-character reference. The public lookup excludes student name, email and staff-only notes.
3. **Staff case desk:** password-gated local session, queue filters, status transitions, team routing, student-facing update, private notes and high-level counts.

## Privacy and limits

This is a local educational prototype, not an official COMSATS support channel. It is not a crisis or emergency service and does not provide clinical support, automatic risk scoring, notifications, institutional SSO, or integration with student records. The form explicitly asks users not to submit passwords, bank information, identity documents, detailed medical information or urgent emergency reports. Confirm data handling, office ownership, confidentiality policy and service availability with CUI before operational use.

## Quality

Run `npm test` for server-side input validation and status workflow checks. XAMPP MariaDB must be running for database-backed flows. The site can be served locally by Node; it does not need XAMPP Apache.

## Project report

[Open the project management report (PDF)](docs/project-management-report.pdf) · [Editable report](docs/project-management-report.md)

To rebuild the PDF, install the packages in `docs/requirements-report.txt` and run `python docs/generate_report.py` from the project folder.

## Images and references

CUI campus photography and logo are bundled locally. See `public/assets/ATTRIBUTION.md` for the original official campus image locations and usage note. Research links and feature rationale are on `/sources.html`.
