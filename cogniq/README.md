# Cogniq AI — Full Website Clone (React + GSAP + Docker)

> Complete clone of cogniqai.ai — Hero, About, Services, Process, Our Lab, CTA, Footer
> Animations powered by GSAP ScrollTrigger. Deployed via Docker + nginx.

---

## 🚀 Deploy in 2 Commands

```bash
# 1. Enter folder
cd cogniq

# 2. Build and run
docker-compose up --build -d

# → Open http://localhost:3000
```

---

## 🛠 Local Development

```bash
npm install
npm start
# → http://localhost:3000
```

---

## 🐳 Manual Docker Commands

```bash
# Build image
docker build -t cogniq-ai .

# Run container
docker run -d -p 3000:80 --name cogniq-ai cogniq-ai

# Stop
docker stop cogniq-ai && docker rm cogniq-ai

# View logs
docker logs cogniq-ai
```

---

## 📁 Project Structure

```
cogniq/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js/css      ← Fixed nav, scroll behavior
│   │   ├── Hero.js/css        ← Grid bg, floating cards, GSAP entrance
│   │   ├── About.js/css       ← Why Us 6-card grid, scroll animation
│   │   ├── Services.js/css    ← 6 service cards with stats
│   │   ├── Process.js/css     ← 4-step process with timeline
│   │   ├── OurLab.js/css      ← PostGenius AI, JobMail AI, Stealth
│   │   ├── CTA.js/css         ← Dark CTA banner
│   │   └── Footer.js/css      ← Full multi-column footer
│   ├── App.js
│   └── index.css              ← CSS variables, global styles
├── Dockerfile                 ← Multi-stage: Node build → nginx serve
├── docker-compose.yml
├── nginx.conf                 ← SPA routing + gzip + caching
└── package.json               ← includes gsap ^3.12.5
```

---

## 🎨 Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React 18 |
| Animations | GSAP 3 + ScrollTrigger |
| Fonts | Syne (display) + DM Sans (body) |
| Server | nginx (alpine) |
| Container | Docker multi-stage |
| Orchestration | Docker Compose |

---

## 📝 Interview Notes

- Multi-stage Docker build keeps final image ~25MB (nginx:alpine)
- nginx handles React Router SPA via `try_files $uri /index.html`
- GSAP ScrollTrigger used for all scroll animations
- CSS custom properties (variables) for full theme consistency
- Mobile-responsive at 900px and 540px breakpoints
