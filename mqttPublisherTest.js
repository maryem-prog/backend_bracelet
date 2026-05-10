const mqtt = require('mqtt');

const client = mqtt.connect('mqtt://localhost:1883');

client.on('connect', () => {
  console.log('✅ Publisher connecté à Mosquitto');

  const payload = {
    patient_id: 1,
    heart_rate: 80,
    spo2: 98,
    temperature: 36.7,
    movement_status: 'normal'
  };

  client.publish('bracelet/health', JSON.stringify(payload), () => {
    console.log('📤 Données envoyées :', payload);
    client.end();
  });
});

client.on('error', (err) => {
  console.error('❌ Erreur MQTT :', err.message);
});