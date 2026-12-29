const http = require('http');

const PORT = process.env.PORT || 3000;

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
      --border-hover: rgba(255, 255, 255, 0.22);
      --text: #f4f4f5;
      --muted: #a1a1aa;
      --accent: #6366f1;
      --accent-2: #06b6d4;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      background-color: var(--bg);
      color: var(--text);
      font-family: -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Roboto, sans-serif;
      overflow-x: hidden;
      min-height: 100vh;
    }

    /* Subtle Tech Grid Background */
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

    /* Interactive Cursor Spotlight */
    .spotlight {
      position: fixed;
      width: 600px;
      height: 600px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(99, 102, 241, 0.14), rgba(6, 182, 212, 0.05) 40%, transparent 70%);
      transform: translate(-50%, -50%);
      pointer-events: none;
      z-index: 1;
      transition: opacity 0.3s ease;
    }

    /* Glass Navbar */
    nav {
      position: fixed;
      top: 0;
      width: 100%;
      z-index: 50;
      backdrop-filter: blur(16px);
      background: rgba(5, 5, 7, 0.65);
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

    .nav-links a {
      color: inherit;
      text-decoration: none;
      transition: color 0.2s;
    }

    .nav-links a:hover { color: var(--text); }

    .btn-sm {
      background: var(--text);
      color: #000;
      padding: 8px 16px;
      border-radius: 999px;
      font-size: 0.85rem;
      font-weight: 600;
      text-decoration: none;
      transition: transform 0.15s, opacity 0.15s;
    }

    .btn-sm:hover { opacity: 0.9; transform: translateY(-1px); }

    /* Main Container */
    main {
      position: relative;
      z-index: 10;
      max-width: 1152px;
      margin: 0 auto;
      padding: 140px 24px 80px;
    }

    /* Hero Section */
    .hero {
      text-align: center;
      max-width: 820px;
      margin: 0 auto 90px;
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
      text-decoration: none;
      border: 1px solid rgba(255,255,255,0.15);
      box-shadow: 0 0 30px rgba(99, 102, 241, 0.3);
      transition: transform 0.2s, box-shadow 0.2s;
    }

    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 0 40px rgba(99, 102, 241, 0.5);
    }

    .btn-secondary {
      background: var(--surface);
      color: var(--text);
      padding: 14px 28px;
      border-radius: 12px;
      font-weight: 600;
      text-decoration: none;
      border: 1px solid var(--border);
      transition: border-color 0.2s, background 0.2s;
    }

    .btn-secondary:hover {
      border-color: var(--border-hover);
      background: rgba(255, 255, 255, 0.06);
    }

    /* Bento Grid */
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
      transition: border-color 0.25s, transform 0.25s;
      position: relative;
      overflow: hidden;
    }

    .card:hover {
      border-color: var(--border-hover);
      transform: translateY(-3px);
    }

    .card.wide { grid-column: span 2; }

    .card h3 {
      font-size: 1.25rem;
      letter-spacing: -0.02em;
      margin-bottom: 10px;
    }

    .card p {
      color: var(--muted);
      font-size: 0.95rem;
      line-height: 1.55;
    }

    .stat {
      font-size: 2.8rem;
      font-weight: 800;
      letter-spacing: -0.04em;
      margin-top: 20px;
      background: linear-gradient(90deg, #fff, var(--accent-2));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    /* Mock Terminal */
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
    }

    .term-dim { color: #52525b; }
    .term-ok { color: #34d399; }

    footer {
      text-align: center;
      color: #52525b;
      font-size: 0.85rem;
      margin-top: 90px;
      padding-top: 24px;
      border-top: 1px solid var(--border);
    }

    @media (max-width: 768px) {
      .bento { grid-template-columns: 1fr; }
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
      <div class="logo"><span class="logo-dot"></span> AETHER</div>
      <div class="nav-links">
        <a href="#platform">Platform</a>
        <a href="#edge">Edge Network</a>
        <a href="#docs">Docs</a>
      </div>
      <a href="#deploy" class="btn-sm">Launch Console</a>
    </div>
  </nav>

  <main>
    <section class="hero">
      <div class="badge"><span class="pulse"></span> v4.2 Edge Engine is now live</div>
      <h1>Abhyas Kar Gandu Pavanya.<br/>Scale without limits.</h1>
      <p>The intelligent compute platform engineered for modern teams. Deploy globally in milliseconds with zero-config observability and built-in AI routing.</p>
      <div class="cta-group">
        <a href="#deploy" class="btn-primary">Start Building Free</a>
        <a href="#docs" class="btn-secondary">Read Documentation</a>
      </div>
    </section>

    <section class="bento" id="platform">
      <div class="card wide">
        <h3>Instant Global Deployment</h3>
        <p>Push code once and replicate across 40+ edge regions automatically with atomic rollbacks.</p>
        <div class="terminal" id="terminal">
          <div><span class="term-dim">$</span> aether deploy --prod</div>
          <div><span class="term-dim">›</span> Bundling edge workers... <span class="term-ok">done (140ms)</span></div>
          <div><span class="term-dim">›</span> Distributing to global nodes... <span class="term-ok">42/42 online</span></div>
          <div><span class="term-ok">✓ Deployed to https://app.aether.dev</span></div>
        </div>
      </div>

      <div class="card">
        <h3>Sub-20ms Latency</h3>
        <p>Traffic is routed to the nearest active node using real-time congestion telemetry.</p>
        <div class="stat" id="latency">14ms</div>
      </div>

      <div class="card">
        <h3>Zero-Trust Security</h3>
        <p>End-to-end mTLS, automated DDoS mitigation, and hardware-isolated sandboxes.</p>
        <div class="stat">99.99%</div>
      </div>

      <div class="card wide">
        <h3>Adaptive Auto-Scaling</h3>
        <p>From zero to millions of concurrent requests with no cold starts or manual cluster tuning. Pay strictly for active compute time.</p>
      </div>
    </section>

    <footer>
      Served natively via Node.js • Built for speed & clarity
    </footer>
  </main>

  <script>
    // Mouse-following spotlight effect
    const spotlight = document.getElementById('spotlight');
    window.addEventListener('mousemove', (e) => {
      spotlight.style.left = e.clientX + 'px';
      spotlight.style.top = e.clientY + 'px';
    });

    // Subtle live latency ticker
    const latencyEl = document.getElementById('latency');
    setInterval(() => {
      const ms = Math.floor(Math.random() * 6) + 11;
      latencyEl.textContent = ms + 'ms';
    }, 2400);
  </script>
</body>
</html>`;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(html);
});

server.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
}); 