# HealthWatch Nigeria

A role-based web app for reporting, verifying and tracking disease outbreaks across Nigeria's 36 states and the FCT. Health workers submit case reports, admins verify them and publish alerts, and the public sees verified outbreak information on an interactive map.

**Live demo:** https://health-surveillance-syst-38d5f.web.app
Click **Try a demo** on the login page to explore each role. No sign-up needed.

> Demo data is synthetic. Do not enter real patient information.

![Surveillance map](docs/surveillance-map.png)

## Features

**Public users**
- Live outbreak overview, health tips and emergency contacts
- Interactive Nigeria map colored by outbreak risk per state

**Health workers** (invite-code registration)
- Submit disease case reports with validation
- Track the verification status of their own cases
- Generate filtered reports for their own cases and export them to PDF

**Admins**
- Verify or flag submitted cases
- Create and resolve outbreak alerts
- Manage users (suspend, activate, remove) and generate invite codes
- System-wide analytics and reports

## Screenshots

| Admin dashboard | Case reporting | Reports |
|---|---|---|
| ![](docs/admin.png) | ![](docs/data-entry.png) | ![](docs/reports.png) |

## Tech stack

React 19, Vite, Tailwind CSS, React Router, Firebase (Authentication, Cloud Firestore, Hosting), d3-geo for map projection, Lucide icons.

## Architecture

```mermaid
flowchart LR
  Browser[React SPA] -->|Auth| FA[Firebase Auth]
  Browser -->|Reads / writes| FS[(Cloud Firestore)]
  FS --- Rules{Security rules}
  Rules -->|role + status + demo checks| FS
```

There is no custom server. All access control is enforced by Firestore security rules, and the frontend route guards only improve the user experience.

## Data model

| Collection | Purpose |
|---|---|
| `users` | Profile, role (`public`, `health_worker`, `admin`), status |
| `cases` | Reported cases, owned by the reporting health worker |
| `alerts` | Admin-published outbreaks that drive the public map and stats |
| `settings` | Health worker invite code (admin-only) |
| `contacts` | Contact form submissions (admin-only read) |

## Security model

- Users can never change their own `role`; Firestore rules reject it.
- Health worker sign-up requires an invite code that the rules verify server-side.
- Suspended users are signed out and blocked at the rules level.
- Public users can't read patient-level case data; they only see admin-published alerts.
- Demo accounts are flagged and cannot delete data or change settings.

## Run locally

```bash
git clone https://github.com/EnabzPraize/digital-health-surveillance-system
cd digital-health-surveillance-system
npm install
cp .env.example .env     # fill in your Firebase web config
npm run dev
```

1. Create a Firebase project and enable Email/Password auth and Firestore.
2. Publish the rules from `firestore.rules`.
3. Create your own admin by setting `role: "admin"` on a `users` document in the console.
4. Optional: add a service account key as `serviceAccountKey.json` (gitignored) and run `npm run seed` for sample data.

## Known limitations

- Removing a user deletes their Firestore profile but not their Firebase Auth account (that needs a Cloud Function).
- The contact form has no spam protection (App Check would be the next step).
- Data is simulated; the app is a portfolio project and not a certified health system.
- No end-to-end tests yet.

## Roadmap

- Cloud Function for full account deletion and invite-code rotation
- Case-level geographic drill-down to LGA
- Offline-friendly case entry

## Credits

State boundaries from [geoBoundaries](https://www.geoboundaries.org) (CC BY 4.0), Runfola et al. (2020).

## License

MIT