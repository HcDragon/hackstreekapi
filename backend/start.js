const { spawn } = require('child_process');

// Find available port starting from 3001
const findAvailablePort = (startPort) => {
  return new Promise((resolve) => {
    const net = require('net');
    const server = net.createServer();
    
    server.listen(startPort, () => {
      const port = server.address().port;
      server.close(() => resolve(port));
    });
    
    server.on('error', () => {
      findAvailablePort(startPort + 1).then(resolve);
    });
  });
};

findAvailablePort(3001).then(port => {
  console.log(`Starting backend on port ${port}`);
  
  const server = spawn('node', ['src/server.js'], {
    env: { ...process.env, PORT: port },
    stdio: 'inherit'
  });
  
  server.on('error', (err) => {
    console.error('Failed to start server:', err);
  });
});