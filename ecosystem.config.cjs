// Config de pm2 para el VPS. El workflow de deploy la copia a $DEPLOY_PATH y
// exporta DEPLOY_PATH, APP_NAME, APP_PORT y APP_HOSTS antes de recargar.
const deployPath = process.env.DEPLOY_PATH || '/var/www/boutiqueana.com.pe';
const current = `${deployPath}/current`;

module.exports = {
  apps: [
    {
      name: process.env.APP_NAME || 'tienda-ana',
      script: `${current}/dist/tienda-ana-frontend/server/server.mjs`,
      cwd: current,
      exec_mode: 'cluster',
      instances: 2,
      listen_timeout: 10000,
      kill_timeout: 5000,
      env: {
        NODE_ENV: 'production',
        PORT: process.env.APP_PORT || '4000',
        NG_ALLOWED_HOSTS: process.env.APP_HOSTS || 'boutiqueana.com.pe,www.boutiqueana.com.pe',
      },
    },
  ],
};
