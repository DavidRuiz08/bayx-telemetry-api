const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({ origin: '*' }));
app.use(express.json({ limit: '10mb' }));

let ultimaTelemetria = {
  deviceId: 'esp32-s3-bayx',
  heartRate: 0,
  bpm: 0,
  temperature: 0.0,
  tempCorp: 0.0,
  image: null,
  updatedAt: null
};

app.get('/', (req, res) => {
  res.send('API BAYX Telemetria activa. Usa POST /api/iot/telemetry o GET /api/iot/telemetry');
});

app.post('/api/iot/telemetry', (req, res) => {
  const { deviceId, heartRate, bpm, temperature, tempCorp, image } = req.body;

  ultimaTelemetria = {
    deviceId: deviceId || 'esp32-s3-bayx',
    heartRate: Number(heartRate ?? bpm ?? 0),
    bpm: Number(bpm ?? heartRate ?? 0),
    temperature: Number(temperature ?? tempCorp ?? 0),
    tempCorp: Number(tempCorp ?? temperature ?? 0),
    image: image || null,
    updatedAt: new Date().toISOString()
  };

  console.log(`[BAYX] ${ultimaTelemetria.updatedAt} -> Pulso: ${ultimaTelemetria.bpm} BPM | Temp: ${ultimaTelemetria.temperature} °C`);
  res.status(200).json({ ok: true, updatedAt: ultimaTelemetria.updatedAt });
});

app.get('/api/iot/telemetry', (req, res) => {
  res.status(200).json(ultimaTelemetria);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor BAYX escuchando en puerto ${PORT}`);
});
