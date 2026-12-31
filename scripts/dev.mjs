import { spawn } from 'node:child_process';

const isProd = process.argv.includes('--prod');
const isWin = process.platform === 'win32';

const services = [
  {
    name: 'server',
    color: '\x1b[36m', // cyan
    args: ['--prefix', 'server', 'run', isProd ? 'start' : 'dev'],
  },
  {
    name: 'client',
    color: '\x1b[35m', // magenta
    args: ['--prefix', 'client', 'run', isProd ? 'preview' : 'dev'],
  },
];

const reset = '\x1b[0m';
const children = [];
let shuttingDown = false;

function prefixStream(stream, label, color, target) {
  let buffer = '';
  stream.on('data', (chunk) => {
    buffer += chunk.toString();
    const lines = buffer.split(/\r?\n/);
    buffer = lines.pop() ?? '';
    for (const line of lines) {
      target.write(`${color}[${label}]${reset} ${line}\n`);
    }
  });
  stream.on('end', () => {
    if (buffer.length > 0) {
      target.write(`${color}[${label}]${reset} ${buffer}\n`);
    }
  });
}

function killChild(child) {
  if (!child || child.exitCode !== null || !child.pid) return;
  if (isWin) {
    spawn('taskkill', ['/pid', String(child.pid), '/T', '/F'], {
      stdio: 'ignore',
    });
  } else {
    child.kill('SIGTERM');
  }
}

function shutdown(exitCode = 0) {
  if (shuttingDown) return;
  shuttingDown = true;
  for (const child of children) {
    killChild(child);
  }
  setTimeout(() => process.exit(exitCode), 300);
}

process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));

for (const svc of services) {
  const child = spawn('npm', svc.args, {
    shell: isWin,
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  prefixStream(child.stdout, svc.name, svc.color, process.stdout);
  prefixStream(child.stderr, svc.name, svc.color, process.stderr);

  child.on('exit', (code) => {
    if (!shuttingDown) {
      console.log(`${svc.color}[${svc.name}]${reset} exited with code ${code ?? 0}`);
      if (code && code !== 0) {
        shutdown(code);
      }
    }
  });

  children.push(child);
}
