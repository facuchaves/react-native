const { spawnSync } = require('child_process');
const { ensureDeviceServer } = require('./ensure-device-server');

const API = 'http://127.0.0.1:8080/api/resource';
const IMAGE_ENTITY_NAME = 'E2E imagen';
const LEFTOVER_NAME =
  /^(?:(?:create|edit|patch|crud)(?:-ed)?-\d+|M-(?:Alta|Edit|Patch|CRUD|E2E)(?: edit)? \d{2}\/\d{2}(?: \d{4})?)$/;
const PNG_1X1 = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  'base64',
);

async function listByName(name) {
  const response = await fetch(
    `${API}?q=${encodeURIComponent(name)}&limit=50`,
  );
  if (!response.ok) {
    throw new Error(`No se pudo listar ${name}: ${response.status}`);
  }
  const body = await response.json();
  return (body.items ?? body).filter((entity) => entity.name === name);
}

async function ensureNamedEntity(payload) {
  const existing = await listByName(payload.name);
  if (existing[0]) {
    return existing[0];
  }

  const response = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    throw new Error(
      `No se pudo crear ${payload.name}: ${response.status} ${await response.text()}`,
    );
  }
  return response.json();
}

async function ensureImage(entity) {
  if (entity.imageUrl) {
    return entity;
  }

  const form = new FormData();
  form.append('file', new Blob([PNG_1X1], { type: 'image/png' }), 'pixel.png');
  const response = await fetch(`${API}/${entity.id}/image`, {
    method: 'POST',
    body: form,
  });
  if (!response.ok) {
    throw new Error(
      `No se pudo subir la imagen de ${entity.name}: ${response.status} ${await response.text()}`,
    );
  }
  return response.json();
}

function adb(args) {
  spawnSync(process.env.ADB || 'adb', args, { stdio: 'ignore' });
}

function restoreApp() {
  adb(['shell', 'am', 'force-stop', 'com.google.android.calendar']);
  adb(['shell', 'am', 'force-stop', 'com.google.android.googlequicksearchbox']);
  adb(['shell', 'am', 'start', '-n', 'com.reactnative/.MainActivity']);
}

async function deleteLeftovers() {
  const response = await fetch(`${API}?limit=50`);
  if (!response.ok) {
    throw new Error(`No se pudieron listar entidades: ${response.status}`);
  }
  const body = await response.json();
  const leftovers = (body.items ?? body).filter(entity =>
    LEFTOVER_NAME.test(entity.name),
  );

  for (const entity of leftovers) {
    const deleted = await fetch(`${API}/${entity.id}`, { method: 'DELETE' });
    if (!deleted.ok) {
      throw new Error(`No se pudo borrar ${entity.name}: ${deleted.status}`);
    }
  }
}

async function main() {
  const health = await fetch(`${API}?limit=1`);
  if (!health.ok) {
    throw new Error(`La API no responde en ${API}`);
  }

  restoreApp();
  await deleteLeftovers();

  await ensureNamedEntity({
    name: 'Rebeca',
    score: 42,
    description: 'Demo local',
    active: true,
    status: 'ACTIVE',
    contact: { email: 'rebeca@example.com', phone: '111' },
  });

  const imageEntity = await ensureNamedEntity({
    name: IMAGE_ENTITY_NAME,
    score: 10,
    description: 'Entidad con imagen para e2e',
    active: true,
    status: 'DRAFT',
    contact: { email: 'e2e-imagen@example.com' },
  });
  await ensureImage(imageEntity);
  await ensureDeviceServer();
}

main().catch((error) => {
  console.error(error.message || error);
  process.exit(1);
});
