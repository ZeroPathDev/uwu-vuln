const { execFile } = require('child_process');

const userArg = process.argv[2] || '';
const args = userArg ? ['--', userArg] : [];

console.log('[*] Listing files…');
execFile('ls', args, (err, stdout, stderr) => {
  if (err) {
    console.error('[!] Listing failed:', err);
    return;
  }
  console.log('[+] Listing succeeded. stdout:\\n', stdout);
});
