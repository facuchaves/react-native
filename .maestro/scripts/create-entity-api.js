if (!output.entityName || !output.entityEmail) {
  throw new Error('Faltan el nombre o el email de la entidad de prueba');
}

const response = http.post('http://127.0.0.1:8080/api/resource', {
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: output.entityName,
    score: 10,
    description: 'temp',
    active: true,
    status: 'DRAFT',
    contact: { email: output.entityEmail },
  }),
});

if (!response.ok) {
  throw new Error('No se pudo crear la entidad de prueba: ' + response.body);
}

output.entityId = json(response.body).id;
output.searchText = output.entityName;
