if (!output.entityId) {
  throw new Error('Falta el id de la entidad de prueba');
}

const response = http.delete(
  'http://127.0.0.1:8080/api/resource/' + output.entityId,
);

if (!response.ok) {
  throw new Error('No se pudo borrar la entidad de prueba: ' + response.body);
}
