/* ==========================================================================
   HAFSA AIMEN — INTERACTIVE APPLICATION LOGIC & CANVAS SIMULATORS
   Strict Directive: Clean ES6+, Zero Lucide Reliance, Robust Interactive UI
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Theme Toggle Logic
  initThemeToggle();

  // 2. Accessibility & Navigation Helpers (Scroll Progress, Back-to-Top, Mobile Menu)
  initScrollProgress();
  initBackToTop();
  initMobileMenu();

  // 3. Global Site Search Modal (/ key trigger)
  initGlobalSearch();

  // 4. Accordion FAQ Toggle
  initAccordionFAQ();

  // 5. Simple Cookie Consent Banner
  initCookieConsent();

  // 6. Project Category Filters
  initProjectFilters();

  // 7. Hero Cryptographic Telemetry Canvas
  initHeroNodeCanvas();

  // 8. P2P Mesh Network Canvas Visualizer
  initP2PMeshCanvas();

  // 9. UrbanPulse & MedRover Traffic Canvas & Donor Lookup
  initUrbanPulseSim();

  // 10. HydroGuard Regional Hazard Index (RHI) Calculator
  initHydroGuardRHI();

  // 11. Developer Terminal Shell CLI
  initDeveloperTerminal();

  // 12. Copy Email & Toast Helpers
  initCopyHelpers();

  // 13. Quick Contact Modal & Contact Forms
  initQuickContactModal();
  initMainContactForm();

  // 14. UTM Parameter Tracking
  initUTMTracking();
});

/* ==========================================================================
   1. THEME TOGGLE
   ========================================================================== */
function initThemeToggle() {
  const themeBtn = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('ha_portfolio_theme') || 'dark';

  document.documentElement.setAttribute('data-theme', savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', nextTheme);
      localStorage.setItem('ha_portfolio_theme', nextTheme);
      showToast(`Theme switched to ${nextTheme.toUpperCase()} mode`);
    });
  }
}

/* ==========================================================================
   2. ACCESSIBILITY & NAVIGATION HELPERS
   ========================================================================== */
function initScrollProgress() {
  const progressBar = document.getElementById('scrollProgress');
  if (!progressBar) return;

  window.addEventListener('scroll', () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight <= 0) return;
    const progress = (window.scrollY / totalHeight) * 100;
    progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
  });
}

function initBackToTop() {
  const backBtn = document.getElementById('backToTopBtn');
  if (!backBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backBtn.classList.add('show');
    } else {
      backBtn.classList.remove('show');
    }
  });
}

function initMobileMenu() {
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      navMenu.classList.toggle('mobile-active');
    });

    // Close mobile menu when tapping any navigation link
    const navItems = navMenu.querySelectorAll('.nav-item');
    navItems.forEach(item => {
      item.addEventListener('click', () => {
        navMenu.classList.remove('mobile-active');
      });
    });

    // Close when tapping outside
    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
        navMenu.classList.remove('mobile-active');
      }
    });
  }
}

/* ==========================================================================
   3. GLOBAL SITE SEARCH MODAL
   ========================================================================== */
function initGlobalSearch() {
  const openBtn = document.getElementById('openSearchBtn');
  const modal = document.getElementById('searchModal');
  const closeBtn = document.getElementById('closeSearchBtn');
  const input = document.getElementById('searchInput');
  const resultsContainer = document.getElementById('searchResults');

  if (!modal || !input) return;

  function openSearch() {
    modal.classList.add('open');
    input.focus();
  }

  function closeSearch() {
    modal.classList.remove('open');
    input.value = '';
  }

  if (openBtn) openBtn.addEventListener('click', openSearch);
  if (closeBtn) closeBtn.addEventListener('click', closeSearch);

  // Keyboard shortcut listener (`/` or `Cmd+K` or `Ctrl+K`)
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
      e.preventDefault();
      openSearch();
    } else if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeSearch();
    }
  });

  // Index searchable content
  const searchableItems = [
    { title: 'Offline Peer-to-Peer Mesh Messenger', category: 'Project / Cryptography', link: '#projects' },
    { title: 'UrbanPulse & MedRover AI', category: 'Project / Smart City & Telehealth', link: '#projects' },
    { title: 'HydroGuard Sentinel Hazard Dashboard', category: 'Project / Geo-Monitoring', link: '#projects' },
    { title: 'X25519 (ECDH) Key Exchange & AES-256-GCM', category: 'Skill / Cryptography', link: '#skills' },
    { title: 'Flutter, Dart & BLoC Architecture', category: 'Skill / Mobile Frameworks', link: '#skills' },
    { title: 'Three.js, GSAP & Canvas 2D API', category: 'Skill / Web Graphics', link: '#skills' },
    { title: 'Technovision 2K26 Project Exhibition (Team Leader)', category: 'Experience', link: '#experience' },
    { title: 'Smart India Hackathon (SIH 2025)', category: 'Experience', link: '#experience' },
    { title: '1st Place Cyber Security Quiz 2025', category: 'Award', link: '#experience' },
    { title: 'Interactive Developer CLI Console', category: 'Interactive Tool', link: '#terminal' },
    { title: 'Frequently Asked Questions & Protocol Specs', category: 'FAQ', link: '#faq' }
  ];

  input.addEventListener('input', () => {
    const query = input.value.trim().toLowerCase();
    resultsContainer.innerHTML = '';

    if (!query) {
      resultsContainer.innerHTML = `
        <div class="search-result-item">
          <div class="search-result-cat">TIP</div>
          <div class="search-result-title">Type a keyword above to search through projects, skills, and sections.</div>
        </div>`;
      return;
    }

    const matches = searchableItems.filter(item => 
      item.title.toLowerCase().includes(query) || item.category.toLowerCase().includes(query)
    );

    if (matches.length === 0) {
      resultsContainer.innerHTML = `
        <div class="search-result-item">
          <div class="search-result-cat">NO MATCHES</div>
          <div class="search-result-title">No matching sections or projects found for "${query}".</div>
        </div>`;
    } else {
      matches.forEach(m => {
        const a = document.createElement('a');
        a.className = 'search-result-item';
        a.href = m.link;
        a.innerHTML = `
          <div class="search-result-cat">${m.category}</div>
          <div class="search-result-title">${m.title}</div>
        `;
        a.addEventListener('click', closeSearch);
        resultsContainer.appendChild(a);
      });
    }
  });
}

/* ==========================================================================
   4. ACCORDION FAQ TOGGLE
   ========================================================================== */
function initAccordionFAQ() {
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const isOpen = item.classList.contains('open');

      // Close all other accordion items
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));

      if (!isOpen) {
        item.classList.add('open');
      }
    });
  });
}

/* ==========================================================================
   5. COOKIE CONSENT BANNER
   ========================================================================== */
function initCookieConsent() {
  const banner = document.getElementById('cookieBanner');
  const btn = document.getElementById('acceptCookieBtn');
  if (!banner || !btn) return;

  const consent = localStorage.getItem('ha_cookie_consent');
  if (!consent) {
    banner.classList.add('show');
  }

  btn.addEventListener('click', () => {
    localStorage.setItem('ha_cookie_consent', 'accepted');
    banner.classList.remove('show');
    showToast('Cookie preferences saved.');
  });
}

/* ==========================================================================
   6. PROJECT CATEGORY FILTERS
   ========================================================================== */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const categories = card.getAttribute('data-category').split(' ');
        if (filter === 'all' || categories.includes(filter)) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   7. HERO CRYPTOGRAPHIC TELEMETRY CANVAS
   ========================================================================== */
function initHeroNodeCanvas() {
  const canvas = document.getElementById('heroNodeCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = canvas.width = canvas.parentElement.clientWidth || 480;
  let height = canvas.height = 250;

  window.addEventListener('resize', () => {
    if (canvas.parentElement) {
      width = canvas.width = canvas.parentElement.clientWidth || 480;
      height = canvas.height = 250;
    }
  });

  const nodes = [
    { label: 'Root Peer', x: 80, y: 125, color: '#4fa6ed' },
    { label: 'Relay-A', x: 200, y: 65, color: '#2da44e' },
    { label: 'Relay-B', x: 200, y: 185, color: '#2da44e' },
    { label: 'Cipher Node', x: 340, y: 95, color: '#d29922' },
    { label: 'Destination', x: 400, y: 175, color: '#4fa6ed' }
  ];

  let packets = [];
  let frame = 0;

  function animateHeroCanvas() {
    ctx.clearRect(0, 0, width, height);
    frame++;

    // Draw connecting mesh lines
    ctx.strokeStyle = 'rgba(50, 61, 82, 0.6)';
    ctx.lineWidth = 1;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        if (Math.sqrt(dx * dx + dy * dy) < 220) {
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.setLineDash([3, 3]);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      }
    }

    // Spawn packets periodically
    if (frame % 45 === 0) {
      const srcIdx = Math.floor(Math.random() * 2);
      const dstIdx = Math.floor(Math.random() * 3) + 2;
      packets.push({
        sx: nodes[srcIdx].x, sy: nodes[srcIdx].y,
        ex: nodes[dstIdx].x, ey: nodes[dstIdx].y,
        p: 0, speed: 0.02 + Math.random() * 0.015,
        color: nodes[srcIdx].color
      });
    }

    // Update & draw packets
    for (let p = packets.length - 1; p >= 0; p--) {
      const pkt = packets[p];
      pkt.p += pkt.speed;

      const cx = pkt.sx + (pkt.ex - pkt.sx) * pkt.p;
      const cy = pkt.sy + (pkt.ey - pkt.sy) * pkt.p;

      ctx.beginPath();
      ctx.arc(cx, cy, 4, 0, Math.PI * 2);
      ctx.fillStyle = pkt.color;
      ctx.fill();

      if (pkt.p >= 1) packets.splice(p, 1);
    }

    // Draw nodes
    nodes.forEach(n => {
      ctx.beginPath();
      ctx.arc(n.x, n.y, 6, 0, Math.PI * 2);
      ctx.fillStyle = n.color;
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.font = '10px "IBM Plex Mono", monospace';
      ctx.fillStyle = '#8b98a5';
      ctx.fillText(n.label, n.x - 24, n.y + 18);
    });

    requestAnimationFrame(animateHeroCanvas);
  }

  animateHeroCanvas();
}

/* ==========================================================================
   8. P2P MESH NETWORK CANVAS SIMULATOR
   ========================================================================== */
function initP2PMeshCanvas() {
  const canvas = document.getElementById('p2pMeshCanvas');
  const logConsole = document.getElementById('p2pLogConsole');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = canvas.width = canvas.parentElement.clientWidth || 800;
  let height = canvas.height = 320;

  window.addEventListener('resize', () => {
    if (canvas.parentElement) {
      width = canvas.width = canvas.parentElement.clientWidth || 800;
      height = canvas.height = 320;
    }
  });

  let nodes = [
    { id: 'Node-Alpha (Root)', x: 120, y: 160, radius: 10, isLeader: true, pulse: 0 },
    { id: 'Peer-B (Mesh Relay)', x: 260, y: 80, radius: 8, isLeader: false, pulse: 0 },
    { id: 'Peer-C (BLE Hop)', x: 300, y: 240, radius: 8, isLeader: false, pulse: 0 },
    { id: 'Peer-D (Gossip Node)', x: 500, y: 120, radius: 8, isLeader: false, pulse: 0 },
    { id: 'Peer-E (Local Index)', x: 680, y: 180, radius: 8, isLeader: false, pulse: 0 }
  ];

  let packets = [];

  function addLog(msg) {
    if (!logConsole) return;
    const time = new Date().toISOString().substring(11, 19);
    const entry = document.createElement('div');
    entry.className = 'log-entry';
    entry.innerHTML = `<span class="mono-dim">[${time}]</span> ${msg}`;
    logConsole.prepend(entry);
    if (logConsole.childNodes.length > 15) {
      logConsole.removeChild(logConsole.lastChild);
    }
  }

  function drawMesh() {
    ctx.clearRect(0, 0, width, height);

    // Draw Subtle Grid Lines (Not dot grid!)
    ctx.strokeStyle = 'rgba(33, 40, 54, 0.4)';
    ctx.lineWidth = 1;
    for (let x = 0; x < width; x += 50) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += 50) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Draw Links between Nodes
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 280) {
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.strokeStyle = dist < 180 ? 'rgba(79, 166, 237, 0.35)' : 'rgba(139, 152, 165, 0.15)';
          ctx.setLineDash([4, 4]);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      }
    }

    // Update & Draw Packets
    for (let p = packets.length - 1; p >= 0; p--) {
      const pkt = packets[p];
      pkt.progress += pkt.speed;

      const currentX = pkt.startX + (pkt.endX - pkt.startX) * pkt.progress;
      const currentY = pkt.startY + (pkt.endY - pkt.startY) * pkt.progress;

      ctx.beginPath();
      ctx.arc(currentX, currentY, 5, 0, Math.PI * 2);
      ctx.fillStyle = pkt.color || '#2da44e';
      ctx.fill();

      if (pkt.progress >= 1) {
        pkt.targetNode.pulse = 1;
        addLog(`<span style="color:#2da44e">[RECEIVED]</span> E2E Payload delivered to <strong>${pkt.targetNode.id}</strong> (SHA256 Checksum: 0x${Math.floor(Math.random()*16777215).toString(16)})`);
        packets.splice(p, 1);
      }
    }

    // Draw Nodes
    nodes.forEach(node => {
      if (node.pulse > 0) {
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius + node.pulse * 12, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(45, 164, 78, ${1 - node.pulse})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        node.pulse += 0.05;
        if (node.pulse >= 1) node.pulse = 0;
      }

      ctx.beginPath();
      ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
      ctx.fillStyle = node.isLeader ? '#4fa6ed' : '#2da44e';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();

      ctx.font = '11px "IBM Plex Mono", monospace';
      ctx.fillStyle = '#f0f4f8';
      ctx.fillText(node.id, node.x - 35, node.y + 24);
    });

    requestAnimationFrame(drawMesh);
  }

  drawMesh();

  // Control Buttons
  const sendBtn = document.getElementById('p2pSendPacketBtn');
  const addBtn = document.getElementById('p2pAddNodeBtn');
  const resetBtn = document.getElementById('p2pResetBtn');

  if (sendBtn) {
    sendBtn.addEventListener('click', () => {
      if (nodes.length < 2) return;
      const source = nodes[0];
      const target = nodes[Math.floor(Math.random() * (nodes.length - 1)) + 1];

      addLog(`<span style="color:#4fa6ed">[ECDH HANDSHAKE]</span> Initiated X25519 key derivation with <strong>${target.id}</strong>`);
      addLog(`<span style="color:#8b98a5">[AES-256-GCM]</span> Encrypted 128-byte payload. Transmitting over BLE/TCP...`);

      packets.push({
        startX: source.x, startY: source.y,
        endX: target.x, endY: target.y,
        targetNode: target,
        progress: 0, speed: 0.025,
        color: '#2da44e'
      });
    });
  }

  if (addBtn) {
    addBtn.addEventListener('click', () => {
      if (nodes.length >= 8) {
        addLog(`<span style="color:#d29922">[LIMIT]</span> Maximum mesh node capacity reached.`);
        return;
      }
      const newId = `Peer-${String.fromCharCode(65 + nodes.length)} (Gossip Relay)`;
      const newX = Math.floor(Math.random() * (width - 160)) + 80;
      const newY = Math.floor(Math.random() * (height - 100)) + 50;

      nodes.push({ id: newId, x: newX, y: newY, radius: 8, isLeader: false, pulse: 0.5 });
      addLog(`<span style="color:#2da44e">[DISCOVERY]</span> Peer added to routing table: <strong>${newId}</strong>`);
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      showConfirmationModal('Reset P2P Mesh Network', 'Are you sure you want to clear active gossip nodes and reset mesh topology?', () => {
        nodes = [
          { id: 'Node-Alpha (Root)', x: 120, y: 160, radius: 10, isLeader: true, pulse: 0 },
          { id: 'Peer-B (Mesh Relay)', x: 260, y: 80, radius: 8, isLeader: false, pulse: 0 },
          { id: 'Peer-C (BLE Hop)', x: 300, y: 240, radius: 8, isLeader: false, pulse: 0 }
        ];
        packets = [];
        if (logConsole) logConsole.innerHTML = '';
        addLog(`[SYSTEM] Mesh reset to initial 3-node topology.`);
      });
    });
  }
}

/* ==========================================================================
   9. URBANPULSE & MEDROVER SIMULATOR
   ========================================================================== */
function initUrbanPulseSim() {
  const canvas = document.getElementById('trafficCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = canvas.width = canvas.parentElement.clientWidth || 450;
  let height = canvas.height = 200;

  let speedMultiplier = 1;

  function drawTraffic() {
    ctx.clearRect(0, 0, width, height);

    // Draw Road Grid
    ctx.fillStyle = '#161b26';
    ctx.fillRect(0, height / 2 - 25, width, 50);
    ctx.fillRect(width / 2 - 25, 0, 50, height);

    // Center lane dividers
    ctx.strokeStyle = '#d29922';
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 8]);
    ctx.beginPath();
    ctx.moveTo(0, height / 2);
    ctx.lineTo(width, height / 2);
    ctx.moveTo(width / 2, 0);
    ctx.lineTo(width / 2, height);
    ctx.stroke();
    ctx.setLineDash([]);

    // Vehicles
    const time = Date.now() * 0.001 * speedMultiplier;
    const v1X = (time * 100) % (width + 40) - 20;
    const v2Y = (time * 80) % (height + 40) - 20;

    // Vehicle Horizontal
    ctx.fillStyle = '#4fa6ed';
    ctx.fillRect(v1X, height / 2 - 15, 24, 12);

    // Vehicle Vertical
    ctx.fillStyle = '#2da44e';
    ctx.fillRect(width / 2 + 5, v2Y, 12, 24);

    requestAnimationFrame(drawTraffic);
  }

  drawTraffic();

  // Control Buttons
  const normBtn = document.getElementById('simTrafficNormal');
  const congBtn = document.getElementById('simTrafficCongested');
  const emerBtn = document.getElementById('simEmergencyAlert');
  const metricState = document.getElementById('metricTrafficState');
  const metricHR = document.getElementById('metricHR');

  if (normBtn) {
    normBtn.addEventListener('click', () => {
      speedMultiplier = 1;
      normBtn.classList.add('active');
      if (congBtn) congBtn.classList.remove('active');
      if (metricState) {
        metricState.textContent = 'OPTIMAL';
        metricState.className = 'm-value font-mono text-emerald';
      }
      if (metricHR) metricHR.textContent = '74 BPM';
    });
  }

  if (congBtn) {
    congBtn.addEventListener('click', () => {
      speedMultiplier = 0.3;
      congBtn.classList.add('active');
      if (normBtn) normBtn.classList.remove('active');
      if (metricState) {
        metricState.textContent = 'CONGESTED (SLOW)';
        metricState.className = 'm-value font-mono text-amber';
      }
      if (metricHR) metricHR.textContent = '88 BPM';
    });
  }

  if (emerBtn) {
    emerBtn.addEventListener('click', () => {
      speedMultiplier = 2.2;
      showToast('EMERGENCY DISPATCH TRIGGERED: Priority lane routing active!');
      if (metricState) {
        metricState.textContent = 'EMERGENCY DISPATCH';
        metricState.className = 'm-value font-mono text-amber';
      }
      if (metricHR) metricHR.textContent = '112 BPM (ELEVATED)';
    });
  }

  // Donor Search Helper
  const donorSearch = document.getElementById('donorBloodSearch');
  const searchBtn = document.getElementById('searchDonorBtn');
  const donorResult = document.getElementById('donorResult');

  if (searchBtn && donorSearch && donorResult) {
    searchBtn.addEventListener('click', () => {
      const query = donorSearch.value.trim().toUpperCase();
      if (!query) {
        donorResult.textContent = 'Please enter a valid blood group (e.g. O+, A-, AB+).';
        donorResult.style.color = 'var(--accent-amber)';
        return;
      }
      donorResult.textContent = `Found 4 matched verified donors for group [${query}] within 5km radius.`;
      donorResult.style.color = 'var(--accent-emerald)';
    });
  }
}

/* ==========================================================================
   10. HYDROGUARD REGIONAL HAZARD INDEX (RHI) CALCULATOR
   ========================================================================== */
function initHydroGuardRHI() {
  const rainSlider = document.getElementById('rainSlider');
  const debrisSlider = document.getElementById('debrisSlider');
  const tempSlider = document.getElementById('tempSlider');

  const rainVal = document.getElementById('rainVal');
  const debrisVal = document.getElementById('debrisVal');
  const tempVal = document.getElementById('tempVal');

  const rhiScore = document.getElementById('rhiDisplayScore');
  const rhiBadge = document.getElementById('rhiAlertBadge');
  const rhiDesc = document.getElementById('rhiDescription');

  if (!rainSlider || !debrisSlider || !tempSlider) return;

  function updateRHI() {
    const rain = parseFloat(rainSlider.value);
    const debris = parseFloat(debrisSlider.value);
    const temp = parseFloat(tempSlider.value);

    if (rainVal) rainVal.textContent = `${rain} mm/h`;
    if (debrisVal) debrisVal.textContent = `${debris} m/s`;
    if (tempVal) tempVal.textContent = `+${temp} °C`;

    // Formula calculation
    const score = Math.min(100, Math.round((rain * 0.4) + (debris * 3.5) + (temp * 4.0)));

    if (rhiScore) rhiScore.textContent = score;

    if (rhiBadge && rhiDesc) {
      if (score < 40) {
        rhiBadge.textContent = 'LOW RISK — STABLE';
        rhiBadge.className = 'rhi-alert-badge alert-low';
        rhiDesc.textContent = 'Weather and stream sensors report normal drainage flow. Operations nominal.';
      } else if (score < 70) {
        rhiBadge.textContent = 'MODERATE RISK — MONITOR SENSORS';
        rhiBadge.className = 'rhi-alert-badge alert-moderate';
        rhiDesc.textContent = 'Elevated precipitation or melt anomaly detected. Automatic warnings standby.';
      } else {
        rhiBadge.textContent = 'CRITICAL HAZARD — AUTOMATIC WARNING';
        rhiBadge.className = 'rhi-alert-badge alert-high';
        rhiDesc.textContent = 'HIGH RISK: Cloudburst or debris surge threshold breached! Dispatching alerts.';
      }
    }
  }

  rainSlider.addEventListener('input', updateRHI);
  debrisSlider.addEventListener('input', updateRHI);
  tempSlider.addEventListener('input', updateRHI);

  updateRHI();
}

/* ==========================================================================
   11. DEVELOPER TERMINAL SHELL CLI
   ========================================================================== */
function initDeveloperTerminal() {
  const terminalInput = document.getElementById('terminalInput');
  const terminalOutput = document.getElementById('terminalOutput');
  const quickCmdBtns = document.querySelectorAll('.quick-cmd-btn');

  if (!terminalInput || !terminalOutput) return;

  function printLine(text, className = '') {
    const div = document.createElement('div');
    div.className = `term-line ${className}`;
    div.innerHTML = text;
    terminalOutput.appendChild(div);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }

  function handleCommand(cmdRaw) {
    const cmd = cmdRaw.trim().toLowerCase();
    printLine(`<span class="term-prompt">hafsa@gndec:~$</span> ${cmdRaw}`);

    switch (cmd) {
      case 'help':
        printLine(`Available Commands:`);
        printLine(`  <span class="term-hl">help</span>            - Display system manual`);
        printLine(`  <span class="term-hl">cat objective</span>   - Display career & engineering objective`);
        printLine(`  <span class="term-hl">mesh-test</span>       - Run cryptographic key exchange diagnostic`);
        printLine(`  <span class="term-hl">education</span>       - Output academic credentials & CGPA`);
        printLine(`  <span class="term-hl">skills</span>          - List primary technical stack`);
        printLine(`  <span class="term-hl">contact</span>         - Display direct contact details`);
        printLine(`  <span class="term-hl">clear</span>           - Wipe console screen`);
        break;

      case 'cat objective':
      case 'cat objective.txt':
        printLine(`OBJECTIVE:`);
        printLine(`Third-year CS student seeking software engineering internships in cryptography, decentralized mesh protocols, and high-performance visual web systems.`);
        break;

      case 'mesh-test':
        printLine(`<span class="term-hl">[DIAGNOSTIC]</span> Generating X25519 keypair...`, 'term-success');
        printLine(`Public Key: 0x4a8f9c2d1e5b3a...`);
        printLine(`HKDF Key Derivation: OK (AES-256-GCM cipher active)`);
        printLine(`Zero-Internet BLE/TCP Mesh Ping: 12ms (3 hops)`);
        break;

      case 'education':
        printLine(`B.Tech CSE (2024-Present): Guru Nanak Dev Engineering College, Bidar (CGPA: 8.4/10)`);
        printLine(`Class XII (2023): JEE Mains Percentile 92.29`);
        printLine(`Class X (2021): 95.84%`);
        break;

      case 'skills':
        printLine(`Languages: C, Python, Java, JavaScript, Dart, SQL`);
        printLine(`Crypto: X25519 ECDH, AES-256-GCM, HKDF-SHA256, P2P Mesh`);
        printLine(`Web: Flutter, Three.js, GSAP, Chart.js, Leaflet.js`);
        break;

      case 'contact':
        printLine(`Email: hafsa01001000@gmail.com`);
        printLine(`GitHub: https://github.com`);
        printLine(`LinkedIn: https://linkedin.com`);
        break;

      case 'clear':
        terminalOutput.innerHTML = '';
        break;

      case '':
        break;

      default:
        printLine(`Command not recognized: '${cmdRaw}'. Type <span class="term-hl">'help'</span> for command list.`, 'term-warn');
        break;
    }
  }

  terminalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const val = terminalInput.value;
      terminalInput.value = '';
      handleCommand(val);
    }
  });

  quickCmdBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cmd = btn.getAttribute('data-cmd');
      handleCommand(cmd);
    });
  });
}

/* ==========================================================================
   12. COPY HELPERS & TOAST NOTIFICATIONS
   ========================================================================== */
function showToast(message) {
  const toast = document.getElementById('toastNotif');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

function showConfirmationModal(title, description, onConfirm) {
  const modal = document.getElementById('confirmModal');
  const mTitle = document.getElementById('confirmModalTitle');
  const mDesc = document.getElementById('confirmModalDesc');
  const acceptBtn = document.getElementById('acceptConfirmBtn');
  const cancelBtn = document.getElementById('cancelConfirmBtn');

  if (!modal) return;

  if (mTitle) mTitle.textContent = title;
  if (mDesc) mDesc.textContent = description;

  modal.classList.add('open');

  function cleanup() {
    modal.classList.remove('open');
    acceptBtn.removeEventListener('click', handleAccept);
    cancelBtn.removeEventListener('click', handleCancel);
  }

  function handleAccept() {
    cleanup();
    if (onConfirm) onConfirm();
  }

  function handleCancel() {
    cleanup();
  }

  acceptBtn.addEventListener('click', handleAccept);
  cancelBtn.addEventListener('click', handleCancel);
}

function initCopyHelpers() {
  const copyBtns = document.querySelectorAll('#copyEmailBtn, #modalCopyEmailBtn');
  copyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const email = 'hafsa01001000@gmail.com';
      navigator.clipboard.writeText(email).then(() => {
        showToast('Email address copied to clipboard!');
      }).catch(() => {
        showToast(`Email: ${email}`);
      });
    });
  });
}

/* ==========================================================================
   14. QUICK CONTACT MODAL & CONTACT FORMS
   ========================================================================== */
function initQuickContactModal() {
  const modal = document.getElementById('quickContactModal');
  const closeBtn = document.getElementById('closeQuickContactBtn');
  const form = document.getElementById('quickContactForm');
  const openBtn = document.getElementById('floatingQuickContactBtn');

  if (!modal) return;

  function openModal(e) {
    if (e) e.preventDefault();
    modal.classList.add('open');
  }

  function closeModal() {
    modal.classList.remove('open');
    if (form) {
      form.reset();
      const successBanner = document.getElementById('qcSuccessBanner');
      if (successBanner) successBanner.style.display = 'none';
    }
  }

  if (openBtn) openBtn.addEventListener('click', openModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('qcName');
      const emailInput = document.getElementById('qcEmail');
      const msgInput = document.getElementById('qcMessage');
      const successBanner = document.getElementById('qcSuccessBanner');

      let isValid = true;

      if (!nameInput.value.trim()) {
        nameInput.classList.add('input-error');
        isValid = false;
      } else {
        nameInput.classList.remove('input-error');
      }

      if (!emailInput.value.trim() || !emailInput.value.includes('@')) {
        emailInput.classList.add('input-error');
        isValid = false;
      } else {
        emailInput.classList.remove('input-error');
      }

      if (!msgInput.value.trim()) {
        msgInput.classList.add('input-error');
        isValid = false;
      } else {
        msgInput.classList.remove('input-error');
      }

      if (isValid) {
        if (successBanner) successBanner.style.display = 'block';
        showToast('Message submitted! Thank you for reaching out.');

        // Submit via AJAX for Vercel Serverless Function & static hosts
        fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: nameInput.value.trim(),
            email: emailInput.value.trim(),
            message: msgInput.value.trim()
          })
        }).catch(() => {
          // Fallback silently if running offline
        });

        setTimeout(() => closeModal(), 2200);
      } else {
        showToast('Please fill in all required fields.');
      }
    });
  }
}

function initMainContactForm() {
  const form = document.getElementById('mainContactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('mainName');
    const emailInput = document.getElementById('mainEmail');
    const msgInput = document.getElementById('mainMessage');
    const successBanner = document.getElementById('mainSuccessBanner');

    let isValid = true;

    if (!nameInput.value.trim()) {
      nameInput.classList.add('input-error');
      isValid = false;
    } else {
      nameInput.classList.remove('input-error');
    }

    if (!emailInput.value.trim() || !emailInput.value.includes('@')) {
      emailInput.classList.add('input-error');
      isValid = false;
    } else {
      emailInput.classList.remove('input-error');
    }

    if (!msgInput.value.trim()) {
      msgInput.classList.add('input-error');
      isValid = false;
    } else {
      msgInput.classList.remove('input-error');
    }

    if (isValid) {
      if (successBanner) successBanner.style.display = 'block';
      showToast('Message submitted! Thank you for reaching out.');

      // Submit via AJAX for Vercel Serverless Function & static hosts
      fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: nameInput.value.trim(),
          email: emailInput.value.trim(),
          message: msgInput.value.trim()
        })
      }).catch(() => {
        // Fallback silently if running offline
      });

      form.reset();
    } else {
      showToast('Please check required contact fields.');
    }
  });
}

/* ==========================================================================
   15. UTM PARAMETER TRACKING
   ========================================================================== */
function initUTMTracking() {
  const params = new URLSearchParams(window.location.search);
  const utmSource = params.get('utm_source');
  const utmMedium = params.get('utm_medium');
  const utmCampaign = params.get('utm_campaign');

  if (utmSource || utmMedium || utmCampaign) {
    console.log(`[UTM TRACKER] Source: ${utmSource}, Medium: ${utmMedium}, Campaign: ${utmCampaign}`);
    showToast(`Welcome visitor from ${utmSource || 'campaign link'}!`);
  }
}
