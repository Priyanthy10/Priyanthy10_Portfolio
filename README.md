# Priyanthy Sithamparanathan — Portfolio

Personal full-stack developer portfolio featuring responsive desktop and mobile layouts, project showcase cards linked to source repositories, technical skills, and an integrated contact form.

## Tech Stack

- **Framework**: [React](https://react.dev) + [TanStack Start](https://tanstack.com/start) & [TanStack Router](https://tanstack.com/router)
- **Language**: [TypeScript](https://www.typescriptlang.org)
- **Styling**: [Tailwind CSS](https://tailwindcss.com)
- **Icons**: [Lucide React](https://lucide.dev)
- **Email**: [Nodemailer](https://nodemailer.com) (Gmail SMTP)
- **Testing & Tooling**: [Vite](https://vite.dev), [Vitest](https://vitest.dev), [ESLint](https://eslint.org), [Prettier](https://prettier.io)

## Getting Started

### Prerequisites

- Node.js and npm installed locally

### Local Setup

1. Clone the repository and install dependencies:

   ```sh
   git clone <this-repository-url>
   cd <repository-name>
   npm install
   ```

2. Configure environment variables for the contact form by copying `.env.example` to `.env.local` and adding your Gmail App Password:

   ```env
   GMAIL_USER=your-email@gmail.com
   GMAIL_APP_PASSWORD=your-16-char-app-password
   CONTACT_TO_EMAIL=your-email@gmail.com
   ```

3. Start the development server:
   ```sh
   npm run dev
   ```

## Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Build client and server bundles for production
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run ESLint checks
- `npm run format` — Format source files with Prettier
- `npm test` — Run the Vitest test suite

## Deployment (Vercel)

1. Import this repository in Vercel with `npm run build` as the build command and `npm install` as the install command.
2. Add the following environment variables in Vercel Project Settings:
   - `NITRO_PRESET=vercel`
   - `GMAIL_USER`
   - `GMAIL_APP_PASSWORD`
   - `CONTACT_TO_EMAIL`
3. Deploy to publish and auto-deploy on subsequent pushes to `main`.
