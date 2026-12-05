exports.handler = async (ev) => {
  if (ev.httpMethod !== 'POST') return { statusCode: 405, body: '' };
  const base = process.env.SITE_URL || 'https://' + ev.headers.host;
  const r = await fetch('https://api.wave.com/v1/checkout/sessions', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + process.env.WAVE_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({ amount: String(process.env.PRICE || 100000), currency: 'XOF', success_url: base + '/?paid=1', error_url: base + '/?paid=0' })
  });
  const j = await r.json();
  if (!r.ok) return { statusCode: 502, body: JSON.stringify({ error: 'wave' }) };
  return { statusCode: 200, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ url: j.wave_launch_url, id: j.id }) };
};
