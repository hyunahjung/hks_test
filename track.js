/* 구글 시트로 기록을 보내는 주소예요. 비우면 기록이 멈춰요. */
const HKS_LOG_URL = 'https://script.google.com/macros/s/AKfycbysZdmpF4gpVTUr_r9KdVIKc_nxTDmYeGaeKJl4_y0ul5UFSSQ0_dqUsQt09JL2nS7h/exec';

window.hksTrack = (() => {
  const newId = () => 'v' + Array.from(crypto.getRandomValues(new Uint8Array(8)), n => n.toString(16).padStart(2, '0')).join('');
  let visitor, run = newId();
  try { visitor = localStorage.getItem('hks_visitor'); if (!visitor) localStorage.setItem('hks_visitor', visitor = newId()); }
  catch (e) { visitor = visitor || newId(); }
  return (action, data) => {
    if (!HKS_LOG_URL) return;
    if (action === 'start') run = newId();
    fetch(HKS_LOG_URL, { method: 'POST', mode: 'no-cors', keepalive: true, body: JSON.stringify({ action, visitor, run, ...data }) }).catch(() => {});
  };
})();
