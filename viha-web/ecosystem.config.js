module.exports = {
  apps: [
    {
      name: "viha-web",
      script: "node_modules/next/dist/bin/next",
      args: "start -p 3004",
      cwd: __dirname,
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: "1G",
      env: {
        NODE_ENV: "production",
        PORT: 3004,
      },
    },
  ],
};
