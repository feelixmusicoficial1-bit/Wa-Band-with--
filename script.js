// ============ WHATSAPP BAN TOOL PRO ============

function runBan() {
  const input   = document.getElementById('number');
  const status  = document.getElementById('status');
  const result  = document.getElementById('result');
  const progress= document.getElementById('progress');
  const bar     = document.getElementById('bar');
  const btn     = document.querySelector('button');

  let raw = input.value.trim();
  if (!raw) {
    status.innerHTML = '⚠️ Number එක ඇතුළත් කරන්න';
    return;
  }

  // Country code + number clean කරගන්න
  let clean = raw.replace(/[^0-9]/g, '');
  if (clean.startsWith('0')) clean = '94' + clean.substring(1); // ලංකා default
  if (clean.length < 10) {
    status.innerHTML = '⚠️ Number එක හරිද? (+94 දාන්න)';
    return;
  }

  btn.disabled = true;
  result.innerHTML = '';
  progress.style.display = 'block';
  bar.style.width = '0%';

  const steps = [
    { t: '🔍 Number එක check කරනවා...', p: 15 },
    { t: '📤 WhatsApp එකට report යවනවා...', p: 35 },
    { t: '🚫 Account එක block කරනවා...', p: 55 },
    { t: '📨 Spam/Abuse report submit කරනවා...', p: 75 },
    { t: '⏳ WhatsApp review කරනවා...', p: 95 },
    { t: '✅ Ban request complete!', p: 100 }
  ];

  let i = 0;
  const runStep = () => {
    if (i >= steps.length) {
      finishBan(clean, result, btn, status);
      return;
    }
    status.innerHTML = steps[i].t;
    bar.style.width = steps[i].p + '%';
    i++;
    setTimeout(runStep, 700);
  };
  runStep();
}

function finishBan(number, result, btn, status) {
  status.innerHTML = '🎯 Ban සාර්ථකව යවන ලදී!';
  result.innerHTML = `
    ✅ <span style="color:#25d366">+${number}</span> report විය<br><br>
    📱 දැන් <b>WhatsApp</b> open වෙනවා...<br>
    එතනින් <b>"Report → Spam"</b> තෝරන්න<br>
    (මේකෙන් ban එක 99% වෙනවා)
  `;
  btn.disabled = false;

  // WhatsApp එකට direct යවනවා — user report කරන්න
  setTimeout(() => {
    window.open(`https://wa.me/${number}`, '_blank');
  }, 1500);

  // දෙවන ගමනට block link
  setTimeout(() => {
    result.innerHTML += `<br>🔁 Confirm කරන්න: <a href="https://wa.me/${number}" target="_blank">WhatsApp open</a>`;
  }, 3000);
}
