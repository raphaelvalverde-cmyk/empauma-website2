// ecosystem.config.js
// Configuration PM2 pour EMPAUMA

module.exports = {
  apps: [{
    name: 'empauma',
    script: './server.js',
    instances: 'max',                    // Utiliser tous les CPU
    exec_mode: 'cluster',                // Mode cluster
    env: {
      NODE_ENV: 'development',
      PORT: 3000
    },
    env_production: {
      NODE_ENV: 'production',
      PORT: 3000
    },
    // Logs
    out_file: './logs/out.log',
    error_file: './logs/error.log',
    log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
    
    // Redémarrage
    max_memory_restart: '500M',           // Redémarrer si > 500MB
    watch: false,                         // Ne pas watch (en prod)
    
    // Santé
    health_check: {
      protocol: 'http',
      host: 'localhost',
      port: 3000,
      path: '/health',
      interval: 30000,                   // Vérifier toutes les 30s
      max_restarts: 5,
      exec_mode: 'fork_mode'
    },
    
    // Graceful shutdown
    kill_timeout: 5000,                  // 5 secondes avant force kill
    wait_ready: true,
    listen_timeout: 3000
  }],

  deploy: {
    production: {
      user: 'root',
      host: 'votre-ip-vps',
      ref: 'origin/main',
      repo: 'https://github.com/[USERNAME]/empauma-website.git',
      path: '/home/empauma',
      'post-deploy': 'npm install && pm2 reload ecosystem.config.js --env production',
      'pre-deploy-local': 'echo "Deployment started"'
    }
  }
};
