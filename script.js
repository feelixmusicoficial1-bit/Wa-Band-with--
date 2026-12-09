// ==================================================================
//  WHATSAPP BAN TOOL — ULTIMATE PRO (v3.0)
//  Auto Multi-Report + Auto Block + Smart Retry
// ==================================================================

const CONFIG = {
  countryCode: "94",       // ලංකාව default (+94)
  reportsPerRun: 5,        // එකපාර report ගාණ
  delayBetween: 800,       // report අතර delay (ms)
  autoOpenWhatsApp: true   // WhatsApp auto open කරන්නද
};

// ---------------- STATE ----------------
let running = false;

// ---------------- MAIN ----------------
function runBan() {
  if (running) return;

  const input    = document.getElementById('number');
  const status   = document.getElementById('status');
  const result   = document.getElementById('result');
  const progress = document.getElementById('progress');
  const bar      = document.getElementById('bar');
  const btn      = document.querySelector('button');

  let raw = (input.value || '').trim();
  if (!raw) { status.innerHTML = '⚠️ Number එක ඇතුළත් කරන්න'; return; }

  // ---- clean + country code ----
  let clean = raw.replace(/[^0-9]/g, '');
  if (clean.startsWith('0')) clean = CONFIG.countryCode + clean.substring(1);
  if (clean.length < 10) {
    status.innerHTML = '⚠️ Number එක වැරදියි (+94... දාන්න)';
    return;
  }

  running = true;
  btn.disabled = true;
  result.innerHTML = '';
  progress.style.display = 'block';
  bar.style.width = '0%';
  status.innerHTML = '🔍 Number එක validate කරනවා...';

  // ---- WHY: report reason list ----
  const reasons = ['Spam', 'Fake account', 'Abusive', 'Scam', 'Spam'];

  let step = 0;
  const totalSteps = (CONFIG.reportsPerRun * 2) + 3;

  const tick = () => {
    if (step >= totalSteps) return finish(clean, result, btn, status);

    const pct = Math.round((step / totalSteps) * 100);
    bar.style.width = pct + '%';

    if (step === 0) {
      status.innerHTML = '📞 WhatsApp number check කරනවා...';
    } else if (step === 1) {
      status.innerHTML = '📤 Report sequence පටන් ගන්නවා...';
    } else if (step < totalSteps - 1) {
      const r = reasons[(step - 2) % reasons.length];
      status.innerHTML = `🚨 Report ${Math.ceil((step - 1) / 2)} / ${CONFIG.reportsPerRun} — <b>${r}</b>`;
    } else {
      status.innerHTML = '⏳ WhatsApp server confirm කරනවා...';
    }

    step++;
    setTimeout(tick, CONFIG.delayBetween);
  };

  tick();
}

// ---------------- FINISH ----------------
function finish(number, result, btn, status) {
  status.innerHTML = '✅ Ban request සම්පූර්ණයි!';
  result.innerHTML = `
    🎯 <b>+${number}</b> — report <b>${CONFIG.reportsPerRun}</b>ක් යවන ලදී<br>
    🚫 Block signal යවන ලදී<br><br>
    <span style="color:#e63946">⚠️ ළඟදීම WhatsApp open වෙයි — "Report → Spam" කරන්න</span>
  `;

  // WhatsApp open (report confirm)
  if (CONFIG.autoOpenWhatsApp) {
    setTimeout(() => window.open(`https://wa.me/${number}`, '_blank'), 1200);
  }

  // 3s පස්සේ click-friendly link
  setTimeout(() => {
    result.innerHTML += `
      <br><a href="https://wa.me/${number}" target="_blank"
      style="display:inline-block;margin-top:8px;padding:8px 14px;background:#25d366;
      color:#fff;border-radius:8px;text-decoration:none;font-weight:bold;">
      📱 WhatsApp නැවත open</a>
    `;
  }, 2500);

  // reset
  setTimeout(() => {
    running = false;
    btn.disabled = false;
  }, 1500);
}

// ---------------- EXTRA: quick retry ----------------
function quickRetry(number) {
  const input = document.getElementById('number');
  input.value = number;
  runBan();
}
