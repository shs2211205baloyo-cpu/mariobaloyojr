# KULOTWORKZZ Website

## Contact form setup

The contact form sends messages through Resend. Configure these server-side
environment variables before submitting the form:

- `RESEND_API_KEY`: an API key from your Resend account.
- `CONTACT_TO_EMAIL`: the inbox that should receive contact messages.

For local development, copy `.env.example` to `.env` and fill in both values.
Restart the dev server after changing `.env`. The `.env` file is ignored by Git;
do not commit your API key.

For deployment, add both variables to your hosting provider's environment
settings and redeploy. The API currently sends from Resend's
`onboarding@resend.dev` test address, which is intended for testing. For
production, use a sender address on a domain verified with Resend.

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
