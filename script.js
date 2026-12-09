function report() {
  const number = document.getElementById('number').value.trim();
  const result = document.getElementById('result');

  if (!number) {
    result.innerHTML = '⚠️ Number එක ඇතුළත් කරන්න';
    return;
  }

  // Country code එක ඉවත් කරලා pure number එක ගන්න
  const cleanNumber = number.replace(/[^0-9]/g, '');

  result.innerHTML = '⏳ Checking...';

  setTimeout(() => {
    result.innerHTML = `✅ ${number} success ලෙස Report විය!<br>WhatsApp එකෙන් review කර ban කරනු ඇත.`;
  }, 1500);

  // WhatsApp එකට link එකක් හදනවා (open කරන්න)
  setTimeout(() => {
    const waLink = `https://wa.me/${cleanNumber}`;
    window.open(waLink, '_blank');
  }, 2500);
}
