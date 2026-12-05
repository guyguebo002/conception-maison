exports.handler = async (ev) => {
  const id = (ev.queryStringParameters || {}).id;
  if (!id) return { statusCode: 400, body: '{}' };
  const r = await fetch('https://api.wave.com/v1/checkout/sessions/' + encodeURIComponent(id), {
    headers: { Authorization: 'Bearer ' + process.env.WAVE_API_KEY }
  });
  if (!r.ok) return { statusCode: 200, body: JSON.stringify({ paid: false, failed: r.status === 404 }) };
  const j = await r.json();
  return { statusCode: 200, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ paid: j.payment_status === 'succeeded', failed: j.checkout_status === 'expired' }) };
};
