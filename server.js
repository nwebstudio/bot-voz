const express = require('express');
const app = express();

app.all('/voz/inicio', (req, res) => {
  const mensaje =
    'Buenos días. Le saludamos de APDAYC. ' +
    'Tiene pendiente el pago de las facturas de noviembre y diciembre. ' +
    'Gracias por su atención.';
  res.type('text/xml').send(
    '<?xml version="1.0" encoding="UTF-8"?>' +
    '<Response><Say language="es-MX" voice="Polly.Mia">' + mensaje + '</Say></Response>'
  );
});

app.get('/', (req, res) => res.send('Servidor activo'));

app.listen(process.env.PORT || 3000, () => console.log('Servidor listo'));
