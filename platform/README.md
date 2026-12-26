# Stopped experiment: Payload CMS

Scaffold only: pinned dependencies (Payload 3.97, Next 16.5, Postgres adapter) and the Payload blank template files. It was stopped before any collection, page or importer was written, and it has never been built or run. The site stays static; GitHub is the content store.

Findings worth keeping if this is picked up again:
- Payload 3.97 requires Node ^22.23.5, ^24.22.3 or >=26.13.1. Bun can install; keep Node as the runtime (Payload does not guarantee other runtimes, and Bun 1.3.14 corrupts Hebrew in String.raw).
- `POST /api/users/first-register` is open to anyone while the users table is empty. Block it in production or seed the first admin from env.
- Render (checked 2026-12-26): free web service sleeps after 15 minutes; free Postgres expires after 30 days and has no backups; smallest paid pair is $7 + $6 per month plus storage ($0.30/GB). Pre-deploy commands and disks need a paid service.
