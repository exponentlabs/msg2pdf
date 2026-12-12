if (process.platform === 'darwin' && process.arch !== 'arm64')
  throw new Error('macOS requires Apple Silicon and native arm64 Node.js. Disable Rosetta.');
