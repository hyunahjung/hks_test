/* 구글 앱스크립트 주소를 여기에 넣으면 기록이 시작돼요. 비어 있으면 아무것도 보내지 않아요. */
const HKS_LOG_URL = '';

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
