const http = require('http');
const { spawnSync } = require('child_process');

const PORT = 18099;
const ADB = process.env.ADB || 'adb';

const TAP_POINTS = {
  logbox_close_id: [996, 2190],
  entities_tab_id: [270, 2273],
  search_entity_name_id: [355, 347],
  search_entity_submit_id: [774, 347],
  add_entity_button_id: [959, 347],
  first_entity_row: [540, 780],
  form_title_id: [540, 352],
  name_test_id: [540, 529],
  score_test_id: [540, 702],
  email_test_id: [540, 1482],
  email_after_name_error: [540, 1538],
  score_after_name_error: [540, 758],
  status_test_id_DRAFT: [120, 1141],
  save_create_entity_button_id: [284, 1806],
  save_edit_entity_button_id: [284, 1806],
  save_patch_entity_button_id: [284, 1806],
  save_after_error: [284, 1862],
  cancel_create_entity_button_id: [795, 1806],
  cancel_edit_entity_button_id: [795, 1806],
  cancel_patch_entity_button_id: [795, 1806],
  cancel_after_error: [795, 1862],
  detail_edit_id: [284, 1221],
  detail_patch_id: [795, 1221],
  detail_delete_id: [540, 1350],
  confirm_delete_yes: [894, 1365],
};

const KEY_CODES = {
  enter: '66',
  back: '4',
  escape: '111',
};

function adb(args) {
  const result = spawnSync(ADB, args, { encoding: 'utf8' });
  if (result.status !== 0) {
    throw new Error(
      (result.stderr || result.stdout || 'adb failed').trim() || 'adb failed',
    );
  }
}

function escapeAdbText(text) {
  return String(text)
    .replace(/\\/g, '\\\\')
    .replace(/%/g, '\\%')
    .replace(/ /g, '%s')
    .replace(/'/g, "\\'")
    .replace(/"/g, '\\"')
    .replace(/&/g, '\\&')
    .replace(/</g, '\\<')
    .replace(/>/g, '\\>')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/\|/g, '\\|')
    .replace(/;/g, '\\;')
    .replace(/\*/g, '\\*')
    .replace(/@/g, '\\@')
    .replace(/\//g, '\\/');
}

function tap(id) {
  const point = TAP_POINTS[id];
  if (!point) {
    throw new Error('No hay coordenada para ' + id);
  }
  adb(['shell', 'input', 'tap', String(point[0]), String(point[1])]);
}

function typeText(text) {
  if (!text) {
    return;
  }
  adb(['shell', 'input', 'text', escapeAdbText(text)]);
}

function clearText() {
  adb(['shell', 'input', 'keycombination', '113', '29']);
  adb(['shell', 'input', 'keyevent', '67']);
}

function eraseText(count) {
  const times = Number(count) || 0;
  if (times < 1) {
    return;
  }
  adb(['shell', 'input', 'keyevent', '123', ...Array(times).fill('67')]);
}

function pressKey(name) {
  const code = KEY_CODES[name];
  if (!code) {
    throw new Error('Tecla no soportada: ' + name);
  }
  adb(['shell', 'input', 'keyevent', code]);
}

function pause(ms) {
  const waitMs = Math.max(0, Number(ms) || 0);
  if (waitMs < 1) {
    return;
  }
  spawnSync('sleep', [String(waitMs / 1000)]);
}

function handle(payload) {
  if (payload.op === 'seq') {
    (payload.steps || []).forEach(handle);
    return;
  }
  if (payload.op === 'tap') {
    tap(payload.id);
    return;
  }
  if (payload.op === 'type') {
    typeText(payload.text);
    return;
  }
  if (payload.op === 'clear') {
    clearText();
    return;
  }
  if (payload.op === 'erase') {
    eraseText(payload.count);
    return;
  }
  if (payload.op === 'key') {
    pressKey(payload.key);
    return;
  }
  if (payload.op === 'pause') {
    pause(payload.ms);
    return;
  }
  throw new Error('Operación desconocida: ' + payload.op);
}

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: true, seq: true }));
    return;
  }

  if (req.method !== 'POST' || req.url !== '/device') {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: false, error: 'not found' }));
    return;
  }

  let body = '';
  req.on('data', chunk => {
    body += chunk;
  });
  req.on('end', () => {
    try {
      handle(JSON.parse(body || '{}'));
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true }));
    } catch (error) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: false, error: error.message || String(error) }));
    }
  });
});

server.listen(PORT, '127.0.0.1');
