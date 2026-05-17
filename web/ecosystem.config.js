module.exports = {
  apps: [
    {
      name: "beasiswa88-web",
      script: "server.js",
      cwd: "/home/git/apps/web/beasiswa88.5mb.app",
      env_production: {
        NODE_ENV: "production",
        PORT: 3032,
        HOSTNAME: "127.0.0.1",
        APP_PUBLIC_URL: "https://beasiswa88.5mb.app",
      },
    },
  ],
};
