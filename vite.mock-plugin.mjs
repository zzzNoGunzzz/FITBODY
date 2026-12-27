// Temporary dev-only mock API plugin (remove after visual QA).
// Intercepts /api/* so the UI can be visually verified without PostgreSQL.
export default function mockApiPlugin() {
  return {
    name: 'mock-api',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (!req.url?.startsWith('/api/')) return next();
        res.setHeader('Content-Type', 'application/json');
        const url = req.url.split('?')[0];
        if (url === '/api/health') return res.end(JSON.stringify({ status: 'ok' }));
        if (url === '/api/auth/me') return res.end(JSON.stringify({ user: { id: 'dev-user', name: 'TestPlayer', email: 'dev@fitworld.local' } }));
        if (url === '/api/fitworld/meta') return res.end(JSON.stringify({ zones: [], games: [], shopItems: [] }));
        if (url === '/api/fitworld/profile') return res.end(JSON.stringify({ profile: { userId: 'dev-user', displayName: 'TestPlayer', avatar: {}, xp: 120, level: 2 } }));
        if (url === '/api/fitworld/friends') return res.end(JSON.stringify({ relations: [] }));
        if (url === '/api/fitworld/leaderboard') return res.end(JSON.stringify({ leaderboard: [] }));
        if (url === '/api/fitworld/rooms') return res.end(JSON.stringify({ rooms: [] }));
        if (url.startsWith('/api/account-data')) return res.end(JSON.stringify({ data: {} }));
        return res.end(JSON.stringify({}));
      });
    },
  };
}