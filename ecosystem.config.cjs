module.exports = {
  apps: [{
    name: 'aniversario-web',
    cwd: __dirname,
    script: 'servidor.js',
    env: { NODE_ENV: 'production', HOST: '127.0.0.1', PUERTO: 3200 },
    instances: 1,
    exec_mode: 'fork',
    max_memory_restart: '150M',
    time: true,
  }],
};
