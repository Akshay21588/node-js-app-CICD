const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;

// Exact filenames of your two uploaded images
const IMG1_NAME = 'server.js/WhatsApp Image 2026-12-29 at 5.57.01 PM.jpeg';
const IMG2_NAME = 'server.js/WhatsApp Image 2026-12-29 at 5.57.25 PM.jpeg';

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>AETHER // Next-Gen Cloud Infrastructure</title>
  <style>
    :root {
      --bg: #050507;
      --surface: rgba(255, 255, 255, 0.03);
      --border: rgba(255, 255, 255, 0.08);
      --border-hover: rgba(255, 255, 255, 0.25);
      --text: #f4f4f5;
      --muted: #a1a1aa;
      --accent: #6366f1;
      --accent-2: #06b6d4;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
    html { scroll-behavior: smooth; }

    body {
      background-color: var(--bg);
      color: var(--text);
      font-family: -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Roboto, sans-serif;
      overflow-x: hidden;
      min-height: 100vh;
    }

    .grid-bg {
      position: fixed;
      inset: 0;
      background-image:
        linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
      background-size: 64px 64px;
      mask-image: radial-gradient(ellipse 80% 60% at 50% 0%, #000 40%, transparent 100%);
      pointer-events: none;
      z-index: 0;
    }

    .spotlight {
      position: fixed;
      width: 600px;
      height: 600px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(99, 102, 241, 0.14), rgba(6, 182, 212, 0.05) 40%, transparent 70%);
      transform: translate(-50%, -50%);
      pointer-events: none;
      z-index: 1;
    }

    nav {
      position: fixed;
      top: 0;
      width: 100%;
      z-index: 50;
      backdrop-filter: blur(16px);
      background: rgba(5, 5, 7, 0.7);
      border-bottom: 1px solid var(--border);
    }

    .nav-inner {
      max-width: 1152px;
      margin: 0 auto;
      padding: 16px 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .logo {
      font-weight: 700;
      letter-spacing: -0.03em;
      font-size: 1.1rem;
      display: flex;
      align-items: center;
      gap: 10px;
      cursor: pointer;
    }

    .logo-dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: linear-gradient(135deg, var(--accent), var(--accent-2));
      box-shadow: 0 0 12px var(--accent);
    }

    .nav-links {
      display: flex;
      gap: 28px;
      font-size: 0.9rem;
      color: var(--muted);
    }

    .nav-links a, .nav-links button {
      color: inherit;
      background: none;
      border: none;
      font: inherit;
      text-decoration: none;
      cursor: pointer;
      transition: color 0.2s;
    }

    .nav-links a:hover, .nav-links button:hover { color: var(--text); }

    .btn-sm {
      background: var(--text);
      color: #000;
      padding: 8px 16px;
      border-radius: 999px;
      font-size: 0.85rem;
      font-weight: 600;
      border: none;
      cursor: pointer;
    }

    main {
      position: relative;
      z-index: 10;
      max-width: 1152px;
      margin: 0 auto;
      padding: 140px 24px 80px;
    }

    .hero {
      text-align: center;
      max-width: 820px;
      margin: 0 auto 80px;
    }

    .badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 14px;
      border-radius: 999px;
      background: var(--surface);
      border: 1px solid var(--border);
      font-size: 0.82rem;
      color: var(--muted);
      margin-bottom: 28px;
      cursor: pointer;
    }

    .pulse {
      width: 7px;
      height: 7px;
      background: #10b981;
      border-radius: 50%;
      box-shadow: 0 0 8px #10b981;
      animation: pulse 2s infinite;
    }

    @keyframes pulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.4; transform: scale(1.25); }
    }

    h1 {
      font-size: clamp(2.8rem, 6vw, 5rem);
      font-weight: 800;
      letter-spacing: -0.04em;
      line-height: 1.05;
      margin-bottom: 24px;
      background: linear-gradient(180deg, #ffffff 30%, #71717a 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .hero p {
      font-size: 1.15rem;
      color: var(--muted);
      line-height: 1.65;
      max-width: 600px;
      margin: 0 auto 36px;
    }

    .cta-group {
      display: flex;
      justify-content: center;
      gap: 14px;
      flex-wrap: wrap;
    }

    .btn-primary {
      background: linear-gradient(135deg, var(--accent), #4f46e5);
      color: #fff;
      padding: 14px 28px;
      border-radius: 12px;
      font-weight: 600;
      border: 1px solid rgba(255,255,255,0.15);
      box-shadow: 0 0 30px rgba(99, 102, 241, 0.3);
      cursor: pointer;
    }

    .btn-secondary {
      background: var(--surface);
      color: var(--text);
      padding: 14px 28px;
      border-radius: 12px;
      font-weight: 600;
      border: 1px solid var(--border);
      cursor: pointer;
    }

    /* Gallery Section */
    .section-title {
      font-size: 1.6rem;
      letter-spacing: -0.03em;
      margin-bottom: 20px;
      text-align: center;
    }

    .gallery {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 20px;
      margin-bottom: 60px;
    }

    .media-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 20px;
      overflow: hidden;
      cursor: pointer;
      transition: border-color 0.25s, transform 0.2s;
    }

    .media-card:hover {
      border-color: var(--border-hover);
      transform: translateY(-4px);
    }

    .media-card:active { transform: scale(0.98); }

    .media-card img {
      width: 100%;
      height: 360px;
      object-fit: cover;
      object-position: top;
      display: block;
    }

    .media-caption {
      padding: 16px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.9rem;
      color: var(--muted);
    }

    .media-caption strong { color: var(--text); }

    .bento {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 20px;
    }

    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 20px;
      padding: 28px;
      backdrop-filter: blur(12px);
      transition: border-color 0.25s, transform 0.15s;
      cursor: pointer;
    }

    .card:hover { border-color: var(--border-hover); transform: translateY(-3px); }
    .card:active { transform: scale(0.98); }
    .card.wide { grid-column: span 2; }
    .card h3 { font-size: 1.25rem; margin-bottom: 10px; }
    .card p { color: var(--muted); font-size: 0.95rem; line-height: 1.55; }
    .card-hint { display: inline-block; margin-top: 14px; font-size: 0.78rem; color: var(--accent-2); }

    .stat {
      font-size: 2.8rem;
      font-weight: 800;
      margin-top: 16px;
      background: linear-gradient(90deg, #fff, var(--accent-2));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .terminal {
      margin-top: 20px;
      background: #0a0a0f;
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 16px;
      font-family: "SF Mono", "Fira Code", monospace;
      font-size: 0.85rem;
      color: #a5b4fc;
      line-height: 1.6;
      min-height: 122px;
    }

    .term-dim { color: #52525b; }
    .term-ok { color: #34d399; }

    /* Lightbox / Modal */
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.85);
      backdrop-filter: blur(10px);
      display: none;
      align-items: center;
      justify-content: center;
      z-index: 100;
      padding: 20px;
    }

    .modal-backdrop.open { display: flex; }

    .lightbox-img {
      max-width: 92vw;
      max-height: 85vh;
      border-radius: 16px;
      border: 1px solid var(--border-hover);
      box-shadow: 0 24px 80px rgba(0,0,0,0.8);
    }

    .toast {
      position: fixed;
      bottom: 24px;
      left: 50%;
      transform: translateX(-50%) translateY(80px);
      background: #18181b;
      border: 1px solid var(--border-hover);
      color: var(--text);
      padding: 12px 20px;
      border-radius: 999px;
      font-size: 0.88rem;
      z-index: 200;
      opacity: 0;
      transition: transform 0.25s ease, opacity 0.25s ease;
    }

    .toast.show { transform: translateX(-50%) translateY(0); opacity: 1; }

    footer {
      text-align: center;
      color: #52525b;
      font-size: 0.85rem;
      margin-top: 90px;
      padding-top: 24px;
      border-top: 1px solid var(--border);
    }

    @media (max-width: 768px) {
      .gallery, .bento { grid-template-columns: 1fr; }
      .card.wide { grid-column: span 1; }
      .nav-links { display: none; }
    }
  </style>
</head>
<body>
  <div class="grid-bg"></div>
  <div class="spotlight" id="spotlight"></div>

  <nav>
    <div class="nav-inner">
      <div class="logo" onclick="window.scrollTo({top: 0, behavior: 'smooth'})">
        <span class="logo-dot"></span> AETHER
      </div>
      <div class="nav-links">
        <a href="#showcase">Showcase</a>
        <a href="#platform">Platform</a>
        <a href="#edge">Edge Network</a>
      </div>
      <button class="btn-sm" onclick="showToast('Console ready!')">Launch Console</button>
    </div>
  </nav>

  <main>
    <section class="hero">
      <button class="badge" onclick="showToast('v4.2 Edge Engine is online across 42 regions')">
        <span class="pulse"></span> v4.2 Edge Engine is now live
      </button>
      <h1>Build faster.<br/>Scale without limits.</h1>
      <p>The intelligent compute platform engineered for modern teams. Deploy globally in milliseconds with zero-config observability.</p>
      <div class="cta-group">
        <a href="#showcase"><button class="btn-primary">View Showcase</button></a>
        <a href="#platform"><button class="btn-secondary">Explore Platform</button></a>
      </div>
    </section>

    <h2 class="section-title" id="showcase">Featured Showcase</h2>
    <section class="gallery">
      <div class="media-card" onclick="openLightbox('/img1.jpg')">
        <img src="/img1.jpg" alt="SpaceX Handshake" />
        <div class="media-caption">
          <strong>Orbital Launch</strong>
          <span>Tap to expand →</span>
        </div>
      </div>

      <div class="media-card" onclick="openLightbox('/img2.jpg')">
        <img src="/img2.jpg" alt="Custom Suit Portrait" />
        <div class="media-caption">
          <strong>Bio-Armor Edition</strong>
          <span>Tap to expand →</span>
        </div>
      </div>
    </section>

    <section class="bento" id="platform">
      <div class="card wide" onclick="runDeploy()">
        <h3>Instant Global Deployment</h3>
        <p>Push code once and replicate across 40+ edge regions automatically with atomic rollbacks.</p>
        <div class="terminal" id="terminal">
          <div><span class="term-dim">$</span> aether deploy --prod</div>
          <div><span class="term-dim">›</span> Bundling edge workers... <span class="term-ok">done (140ms)</span></div>
          <div><span class="term-dim">›</span> Distributing to global nodes... <span class="term-ok">42/42 online</span></div>
          <div><span class="term-ok">✓ Deployed to https://app.aether.dev</span></div>
        </div>
        <span class="card-hint">Tap to simulate a live deploy →</span>
      </div>

      <div class="card" id="edge" onclick="pingLatency()">
        <h3>Sub-20ms Latency</h3>
        <p>Traffic is routed to the nearest active node using real-time telemetry.</p>
        <div class="stat" id="latency">14ms</div>
        <span class="card-hint">Tap to re-ping edge node →</span>
      </div>
    </section>

    <footer>
      Served natively via Node.js • Tap any image or card to interact
    </footer>
  </main>

  <div class="modal-backdrop" id="lightbox" onclick="closeLightbox()">
    <img class="lightbox-img" id="lightboxImg" src="" alt="Expanded view" />
  </div>

  <div class="toast" id="toast"></div>

  <script>
    const spotlight = document.getElementById('spotlight');
    window.addEventListener('mousemove', (e) => {
      spotlight.style.left = e.clientX + 'px';
      spotlight.style.top = e.clientY + 'px';
    });

    let toastTimer;
    function showToast(msg) {
      const t = document.getElementById('toast');
      t.textContent = msg;
      t.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => t.classList.remove('show'), 2500);
    }

    function openLightbox(src) {
      document.getElementById('lightboxImg').src = src;
      document.getElementById('lightbox').classList.add('open');
    }

    function closeLightbox() {
      document.getElementById('lightbox').classList.remove('open');
    }

    function pingLatency() {
      const ms = Math.floor(Math.random() * 8) + 9;
      document.getElementById('latency').textContent = ms + 'ms';
      showToast('Pinged nearest edge node: ' + ms + 'ms');
    }

    let deploying = false;
    function runDeploy() {
      if (deploying) return;
      deploying = true;
      const term = document.getElementById('terminal');
      term.innerHTML = '<div><span class="term-dim">$</span> aether deploy --prod</div>';
      const steps = [
        '<div><span class="term-dim">›</span> Bundling edge workers... <span class="term-ok">done</span></div>',
        '<div><span class="term-dim">›</span> Distributing to global nodes... <span class="term-ok">42/42 online</span></div>',
        '<div><span class="term-ok">✓ Deployed to https://app.aether.dev</span></div>'
      ];
      steps.forEach((line, i) => {
        setTimeout(() => {
          term.innerHTML += line;
          if (i === steps.length - 1) {
            deploying = false;
            showToast('Deployment succeeded!');
          }
        }, (i + 1) * 450);
      });
    }
  </script>
</body>
</html>`;

const server = http.createServer((req, res) => {
  if (req.url === '/img1.jpg') {
    const filePath = path.join(__dirname, IMG1_NAME);
    return serveImage(filePath, res);
  }
  if (req.url === '/img2.jpg') {
    const filePath = path.join(__dirname, IMG2_NAME);
    return serveImage(filePath, res);
  }

  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(html);
});

function serveImage(filePath, res) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Image not found: ' + path.basename(filePath));
      return;
    }
    res.writeHead(200, { 'Content-Type': 'image/jpeg' });
    res.end(data);
  });
}

server.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});