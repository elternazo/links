// Worker do El Ternazo: serve os arquivos de public/ e responde /api/local
// com a localização aproximada do visitante (pelo IP, sem pedir permissão).
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/local') {
      const cf = request.cf || {};
      return Response.json(
        { cidade: cf.city || null, estado: cf.region || null,
          lat: cf.latitude ? Number(cf.latitude) : null, lon: cf.longitude ? Number(cf.longitude) : null },
        { headers: { 'cache-control': 'no-store' } }
      );
    }
    return env.ASSETS.fetch(request);
  }
};
