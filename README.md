# Seltel Frontend

Standalone React SPA for the Seltel e-commerce platform. Deployable to any static host (Vercel, Netlify, Nginx, Caddy, etc.).

## Requirements

- Node.js 18+
- Backend API URL

## Setup

```bash
npm install
cp .env.example .env
```

## Configuration

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API URL | `""` (uses vite proxy) |
| `VITE_TOKEN_KEY` | localStorage token key | `seltel_token` |

### About `VITE_API_URL`

- **Development**: Leave empty. `vite.config.js` proxies to `localhost:8000`
- **Production**: Set to your full backend URL, e.g. `https://api.yourdomain.com`

## Run

```bash
npm run dev
```

Frontend runs at `http://localhost:5173`.

## Build

```bash
npm run build
```

Output goes to `dist/`. Deploy this directory to any static host.

## Deploy

### Nginx

```nginx
server {
    listen 80;
    root /var/www/seltel;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api/ {
        proxy_pass http://your-backend:8000;
    }

    location /auth/ {
        proxy_pass http://your-backend:8000;
    }
}
```

### Vercel / Netlify

Connect your Git repo. Build command: `npm run build`, output directory: `dist`.

## Docker

```bash
docker build -t seltel-frontend .
docker run -p 80:80 seltel-frontend
```

## Tests

```bash
npm test
```

## Lint & Format

```bash
npm run lint        # Check
npm run lint:fix    # Auto-fix
npm run format      # Prettier
```

## Project Structure

```
seltel-frontend/
├── src/
│   ├── main.jsx            # Entry point
│   ├── App.jsx             # Router setup
│   ├── components/         # Reusable UI
│   │   ├── Header/
│   │   ├── Footer/
│   │   ├── Layout/
│   │   ├── ProductCard/
│   │   ├── LoadingSpinner/
│   │   └── EmptyState/
│   ├── pages/              # Route pages
│   │   ├── Home/
│   │   ├── Login/
│   │   ├── Signup/
│   │   ├── ProductDetail/
│   │   └── NotFound/
│   ├── services/           # API request layer
│   ├── providers/          # Context providers
│   ├── hooks/              # Custom hooks
│   ├── lib/                # Utilities
│   └── styles/             # Styles
├── Dockerfile
├── package.json
├── vite.config.js
├── tailwind.config.js
├── .env.example
└── .gitignore
```
