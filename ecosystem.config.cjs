module.exports = {
  apps: [{
    name: 'apiscout-landing',
    cwd: '/home/blessing/api/frontend/apps/landing',
    script: 'node_modules/.bin/next',
    args: 'start -p 4000',
    env: {
      NODE_ENV: 'production',
    },
    autorestart: true,
    max_restarts: 10,
    restart_delay: 5000,
    exec_mode: 'fork',
    watch: false,
  }]
};
