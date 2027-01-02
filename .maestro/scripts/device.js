function envOrOutput(envValue, outputValue) {
  if (typeof envValue !== 'undefined' && envValue !== null) {
    return envValue;
  }
  return outputValue;
}

const response = http.post('http://127.0.0.1:18099/device', {
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    op: envOrOutput(typeof DEVICE_OP === 'undefined' ? '' : DEVICE_OP, output.deviceOp),
    id: envOrOutput(typeof TAP_ID === 'undefined' ? '' : TAP_ID, output.tapId),
    text: envOrOutput(
      typeof TYPED_TEXT === 'undefined' ? '' : TYPED_TEXT,
      output.typedText || output.searchText,
    ),
    count: envOrOutput(
      typeof ERASE_COUNT === 'undefined' ? '' : ERASE_COUNT,
      output.eraseCount,
    ),
    key: envOrOutput(typeof KEY_NAME === 'undefined' ? '' : KEY_NAME, output.keyName),
  }),
});

if (!response.ok) {
  throw new Error('El helper del dispositivo falló: ' + response.body);
}
