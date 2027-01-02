const LABELS = {
  create: 'M-Alta',
  edit: 'M-Edit',
  patch: 'M-Patch',
  crud: 'M-CRUD',
};

function pad(value) {
  return String(value).padStart(2, '0');
}

const now = new Date();
const day = pad(now.getDate()) + '/' + pad(now.getMonth() + 1);
const label = LABELS[output.flowName] || 'M-E2E';

output.entityName = label + ' ' + day;
output.updatedName = label + ' edit ' + day;
output.entityEmail = 'e2e@m.co';
