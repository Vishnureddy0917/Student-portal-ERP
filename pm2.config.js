module.exports = {
  apps: [
    {
      name: "srm-erp-backend",
      script: "./server/dist/server.js",
      instances: "max",
      exec_mode: "cluster",
      env: {
        NODE_ENV: "production",
        PORT: 5000,
        DATABASE_URL: "file:../prisma/dev.db",
        JWT_SECRET: "srm-erp-secret-key-1092"
      }
    },
    {
      name: "srm-erp-frontend",
      script: "npx",
      args: "vite preview --port 80 --host",
      instances: 1,
      env: {
        NODE_ENV: "production"
      }
    }
  ]
};
