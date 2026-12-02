# STAR KOLOR
Business catalogue and inquiry website built with Next.js, TypeScript, Tailwind CSS, Payload CMS and PostgreSQL.

## Local development
Use the Node.js and pnpm versions supported by package.json. Provide a dedicated PostgreSQL database, copy .env.example to .env and configure credentials privately. Generate a strong PAYLOAD_SECRET. Never commit .env.
Install project dependencies with pnpm install. Apply existing migrations only to the intended database using Payload's migration command with the local environment loaded. Create the first owner through the secure local setup flow, then run pnpm dev. The preview binds to 127.0.0.1:3000; admin is /admin.
Existing db:start/db:stop commands target the original Windows development service and will not create a service on another computer.
Historical Supabase helper scripts are optional and are not required for local startup.

## Content and uploads
This repository contains source code, schema migrations, local fonts and public brand assets. Database records, owner credentials, inquiries, private workbooks and uploaded CMS media are intentionally excluded. Restore private database/media backups separately when moving the complete site. An empty database will not contain the owner's existing content.
Email notifications require private SMTP configuration. No deployment is performed by uploading this repository.
