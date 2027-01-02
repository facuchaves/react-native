const response = http.get(
  'http://127.0.0.1:8080/api/resource?q=' +
    encodeURIComponent('E2E imagen') +
    '&limit=20',
);

if (!response.ok) {
  throw new Error('No se pudo buscar la entidad con imagen: ' + response.body);
}

const items = json(response.body).items || [];
const match = items.find(entity => entity.name === 'E2E imagen');

if (!match) {
  throw new Error('No existe la entidad E2E imagen');
}

output.entityId = match.id;
output.entityName = match.name;
output.searchText = match.name;
