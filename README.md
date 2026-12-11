# GameHub.Net
A game discovery app built with React, TypeScript, and Chakra UI, using the RAWG API to browse, search, and filter video games.

This project was built while completing Code with Mosh's **React 18 for Beginners** and **React 18: Intermediate Topics** courses, with independent improvements and adaptations to React 19 and Chakra UI 3. It uses the Visual Studio React + ASP.NET Core template.

The React frontend is deployed on **Vercel**.

**[Live Demo](https://game-hub-net.vercel.app/)**


## Tech Stack
| Technology | Version | Purpose |
| --- | --- | --- |
| React | 19 | Frontend |
| TypeScript | 6 | Static typing |
| Vite | 8 | Development server and production builds |
| Chakra UI | 3 | Responsive UI and styling |
| TanStack Query (React Query) | 5 | API caching, loading and error states, infinite queries |
| Zustand | 5 | Shared client state |
| React Router | 7 | Client-side routing |
| Axios | 1 | HTTP requests to RAWG |
| next-themes | 0.4 | Theme persistence |
| ASP.NET Core | .NET 10 | Server project |
| Vercel | — | Frontend hosting |

Game data is fetched through a reusable, typed API client and custom query hooks. React Query manages server data, while Zustand manages search and filter state. Genre and platform queries use local initial data with a 24-hour stale time.

The frontend calls RAWG directly and works independently of the ASP.NET Core server. The server currently retains the template endpoint and development OpenAPI configuration.

## Getting Started


### Prerequisites
- Node.js `20.19+` in the 20.x series, or `22.12+`, with npm (as required by the installed Vite version).
- .NET 10 SDK. The current Vite development configuration also uses `dotnet dev-certs` for local HTTPS when running the frontend on its own.
- A RAWG API key from [RAWG](https://rawg.io/apidocs).
- Visual Studio 2026 with ASP.NET and web development support, if using the Visual Studio workflow.


### 1. Clone the Repository
```bash
git clone https://github.com/MohSamiee/GameHub.Net.git
cd GameHub.Net
```

### 2. Install Frontend Dependencies
```bash
cd gamehub.net.client
npm ci
```

### 3. Configure RAWG
Create `.env.local` inside `gamehub.net.client`:

```dotenv
VITE_RAWG_API_KEY=your_rawg_api_key
```

Restart the development server after changing environment variables. Local environment files are excluded by the repository's `.gitignore`.

Vite embeds `VITE_` variables in the browser bundle. This API key is therefore visible to users of the frontend; this setup does not keep it private on the server.


### 4. Run Locally
Trust the development certificate, then start the frontend from `gamehub.net.client`:

```bash
dotnet dev-certs https --trust
npm run dev
```

Open `https://localhost:49336`, or the URL printed by Vite.

**Visual Studio:** Open `GameHub.Net.slnx`, set `GameHub.Net.Server` as the startup project, and run the HTTPS profile. The SPA proxy starts the frontend automatically.

To start the server from the repository root using the terminal:

```bash
dotnet run --project GameHub.Net.Server --launch-profile https
```

The server uses `https://localhost:7190`.

### Frontend Commands
Run from `gamehub.net.client`:


| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the HTTPS development server |
| `npm run build` | Check TypeScript and build to `dist/` |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build locally |


## Vercel Deployment
The live app runs as a Vite frontend on Vercel, calling RAWG directly. The ASP.NET Core server is not part of this deployment.


| Setting | Value |
| --- | --- |
| Root directory | `gamehub.net.client` |
| Framework preset | Vite |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output directory | `dist` |
| Environment variable | `VITE_RAWG_API_KEY` |

Set the API key before building and redeploy after changing it. Production builds require Node.js only; the HTTPS certificate setup applies to local development.

For direct visits and refreshes on nested routes, the host must serve `/index.html` as an SPA fallback.


## Development Status
Both React courses are complete, with additional independent improvements implemented. The frontend is live on Vercel. The ASP.NET Core project remains a template foundation for future backend development; a custom API, database, and authentication have not been implemented.

## Credits
- Courses: [Code with Mosh](https://codewithmosh.com/).
- Game data and artwork: [RAWG](https://rawg.io/).
