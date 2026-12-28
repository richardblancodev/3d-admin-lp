const LATAM_COUNTRIES = new Set([
  'AR', 'BO', 'BR', 'CL', 'CO', 'CR', 'CU', 'DO', 'EC', 'GT',
  'HN', 'MX', 'NI', 'PA', 'PE', 'PR', 'PY', 'SV', 'UY', 'VE',
]);

export default function handler(req, res) {
  const rawCountry = req.headers['x-vercel-ip-country'] || '';
  const country = String(rawCountry).trim().toUpperCase();
  const region = country && !LATAM_COUNTRIES.has(country) ? 'global' : 'latam';

  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({
    country: country || null,
    region,
  });
}
