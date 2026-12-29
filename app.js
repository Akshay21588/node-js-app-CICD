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
      transition: opacity 0.3s ease;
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
      user-select: none;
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
      transition: transform 0.15s, opacity 0.15s;
    }

    .btn-sm:hover { opacity: 0.9; transform: translateY(-1px); }
    .btn-sm:active { transform: scale(0.95); }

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
      cursor: pointer;
      transition: border-color 0.2s, transform 0.15s;
    }

    .badge:hover { border-color: var(--border-hover); color: var(--text); }
    .badge:active { transform: scale(0.96); }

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
      font-size: 0.98rem;
      border: 1px solid rgba(255,255,255,0.15);
      box-shadow: 0 0 30px rgba(99, 102, 241, 0.3);
      cursor: pointer;
      transition: transform 0.15s, box-shadow 0.2s;
    }

    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 0 40px rgba(99, 102, 241, 0.5);
    }

    .btn-primary:active { transform: scale(0.96); }

    .btn-secondary {
      background: var(--surface);
      color: var(--text);
      padding: 14px 28px;
      border-radius: 12px;
      font-weight: 600;
      font-size: 0.98rem;
      border: 1px solid var(--border);
      cursor: pointer;
      transition: border-color 0.2s, background 0.2s, transform 0.15s;
    }

    .btn-secondary:hover {
      border-color: var(--border-hover);
      background: rgba(255, 255, 255, 0.06);
    }

    .btn-secondary:active { transform: scale(0.96); }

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
      transition: border-color 0.25s, transform 0.15s, background 0.2s;
      position: relative;
      overflow: hidden;
      cursor: pointer;
      user-select: none;
    }

    .card:hover {
      border-color: var(--border-hover);
      transform: translateY(-3px);
      background: rgba(255, 255, 255, 0.045);
    }

    .card:active { transform: scale(0.98); }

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

    .card-hint {
      display: inline-block;
      margin-top: 14px;
      font-size: 0.78rem;
      color: var(--accent-2);
      opacity: 0.85;
    }

    .stat {
      font-size: 2.8rem;
      font-weight: 800;
      letter-spacing: -0.04em;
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

    /* Modal */
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.72);
      backdrop-filter: blur(8px);
      display: none;
      align-items: center;
      justify-content: center;
      z-index: 100;
      padding: 20px;
    }

    .modal-backdrop.open { display: flex; }

    .modal {
      background: #0c0c10;
      border: 1px solid var(--border-hover);
      border-radius: 20px;
      padding: 28px;
      max-width: 460px;
      width: 100%;
      box-shadow: 0 24px 60px rgba(0,0,0,0.6);
      animation: pop 0.18s ease-out;
    }

    @keyframes pop {
      from { opacity: 0; transform: scale(0.94); }
      to { opacity: 1; transform: scale(1); }
    }

    .modal h2 { font-size: 1.35rem; margin-bottom: 10px; }
    .modal p { color: var(--muted); font-size: 0.92rem; line-height: 1.55; margin-bottom: 20px; }

    .modal-input {
      width: 100%;
      background: rgba(255,255,255,0.04);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 12px 14px;
      color: var(--text);
      font-size: 0.95rem;
      margin-bottom: 16px;
      outline: none;
    }

    .modal-input:focus { border-color: var(--accent); }

    .modal-actions {
      display: flex;
      justify-content: flex-end;
      gap: 10px;
    }

    /* Toast */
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
      pointer-events: none;
    }

    .toast.show {
      transform: translateX(-50%) translateY(0);
      opacity: 1;
    }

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
      <div class="logo" onclick="window.scrollTo({top: 0, behavior: 'smooth'})">
        <span class="logo-dot"></span> AETHER
      </div>
      <div class="nav-links">
        <a href="#platform">Platform</a>
        <a href="#edge">Edge Network</a>
        <button onclick="openModal('docs')">Docs</button>
      </div>
      <button class="btn-sm" onclick="openModal('console')">Launch Console</button>
    </div>
  </nav>

  <main>
    <section class="hero">
      <button class="badge" onclick="showToast('v4.2 Edge Engine is online across 42 regions')">
        <span class="pulse"></span> v4.2 Edge Engine is now live
      </button>
      <h1>Pavan Mang kas kay.<br/>Scale without limits.</h1>
      <p>The intelligent compute platform engineered for modern teams. Deploy globally in milliseconds with zero-config observability and built-in AI routing.</p>
      <div class="cta-group">
        <button class="btn-primary" onclick="openModal('console')">Start Building Free</button>
        <button class="btn-secondary" onclick="openModal('docs')">Read Documentation</button>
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
        <p>Traffic is routed to the nearest active node using real-time congestion telemetry.</p>
        <div class="stat" id="latency">14ms</div>
        <span class="card-hint">Tap to re-ping edge node →</span>
      </div>

      <div class="card" onclick="showToast('mTLS & DDoS Shield: Active (99.99% SLA)')">
        <h3>Zero-Trust Security</h3>
        <p>End-to-end mTLS, automated DDoS mitigation, and hardware-isolated sandboxes.</p>
        <div class="stat">99.99%</div>
        <span class="card-hint">Tap to check security status →</span>
      </div>

      <div class="card wide" onclick="showToast('Auto-scaling ready: 0 → 10M+ concurrent reqs')">
        <h3>Adaptive Auto-Scaling</h3>
        <p>From zero to millions of concurrent requests with no cold starts or manual cluster tuning. Pay strictly for active compute time.</p>
        <span class="card-hint">Tap to inspect scaling mode →</span>
      </div>
    </section>

    <footer>
      Served natively via Node.js • Interactive touch & click enabled
    </footer>
  </main>

  <!-- Interactive Modal -->
  <div class="modal-backdrop" id="modalBackdrop" onclick="closeModal(event)">
    <div class="modal" onclick="event.stopPropagation()">
      <h2 id="modalTitle">Launch Console</h2>
      <p id="modalBody">Enter your project name to spin up a new edge environment.</p>
      <input type="text" class="modal-input" id="modalInput" placeholder="my-awesome-app" />
      <div class="modal-actions">
        <button class="btn-secondary" style="padding:10px 18px;font-size:0.88rem" onclick="closeModal()">Close</button>
        <button class="btn-primary" id="modalConfirm" style="padding:10px 18px;font-size:0.88rem" onclick="confirmModal()">Continue</button>
      </div>
    </div>
  </div>

  <div class="toast" id="toast"></div>

  <script>
    const spotlight = document.getElementById('spotlight');
    window.addEventListener('mousemove', (e) => {
      spotlight.style.left = e.clientX + 'px';
      spotlight.style.top = e.clientY + 'px';
    });

    // Toast helper
    let toastTimer;
    function showToast(msg) {
      const t = document.getElementById('toast');
      t.textContent = msg;
      t.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
    }

    // Latency ping
    const latencyEl = document.getElementById('latency');
    function pingLatency() {
      const ms = Math.floor(Math.random() * 8) + 9;
      latencyEl.textContent = ms + 'ms';
      showToast('Pinged nearest edge node: ' + ms + 'ms');
    }
    setInterval(() => {
      const ms = Math.floor(Math.random() * 6) + 11;
      latencyEl.textContent = ms + 'ms';
    }, 3200);

    // Simulated deploy terminal
    let deploying = false;
    function runDeploy() {
      if (deploying) return;
      deploying = true;
      const term = document.getElementById('terminal');
      term.innerHTML = '<div><span class="term-dim">$</span> aether deploy --prod</div>';
      const steps = [
        '<div><span class="term-dim">›</span> Bundling edge workers... <span class="term-ok">done (' + (90 + Math.floor(Math.random() * 60)) + 'ms)</span></div>',
        '<div><span class="term-dim">›</span> Distributing to global nodes... <span class="term-ok">42/42 online</span></div>',
        '<div><span class="term-ok">✓ Deployed to https://app-' + Math.floor(Math.random() * 900 + 100) + '.aether.dev</span></div>'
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

    // Modal logic
    let currentModal = '';
    function openModal(type) {
      currentModal = type;
      const title = document.getElementById('modalTitle');
      const body = document.getElementById('modalBody');
      const input = document.getElementById('modalInput');
      const confirm = document.getElementById('modalConfirm');

      if (type === 'console') {
        title.textContent = 'Launch Console';
        body.textContent = 'Enter a project name to create your new edge environment.';
        input.style.display = 'block';
        input.value = '';
        confirm.textContent = 'Create Project';
      } else {
        title.textContent = 'Quick Documentation';
        body.textContent = 'Install the CLI with "npm i -g aether-cli" and run "aether deploy" from any folder to publish globally.';
        input.style.display = 'none';
        confirm.textContent = 'Copy Command';
      }
      document.getElementById('modalBackdrop').classList.add('open');
    }

    function closeModal() {
      document.getElementById('modalBackdrop').classList.remove('open');
    }

    function confirmModal() {
      if (currentModal === 'console') {
        const name = document.getElementById('modalInput').value.trim() || 'new-app';
        closeModal();
        showToast('Created project "' + name + '"!');
      } else {
        navigator.clipboard?.writeText('npm i -g aether-cli');
        closeModal();
        showToast('Copied: npm i -g aether-cli');
      }
    }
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