const LATAM_COUNTRIES = new Set([
  'AR', 'BO', 'BR', 'CL', 'CR', 'CU', 'DO', 'EC', 'GT',
  'HN', 'MX', 'NI', 'PA', 'PE', 'PR', 'PY', 'SV', 'UY', 'VE',
]);

export default function handler(req, res) {
  const rawCountry = req.headers['x-vercel-ip-country'] || '';
  const country = String(rawCountry).trim().toUpperCase();

  let region = 'latam';
  if (country === 'CO') {
    region = 'co';
  } else if (country && !LATAM_COUNTRIES.has(country)) {
    region = 'global';
  }

  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({
    country: country || null,
    region,
  });
}
