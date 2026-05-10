const mqtt = require('mqtt');
const db = require('../config/db');

const client = mqtt.connect('mqtt://localhost:1883');

client.on('connect', () => {
  console.log('✅ Connecté au broker MQTT');

  client.subscribe('bracelet/health', (err) => {
    if (err) {
      console.error('❌ Erreur abonnement bracelet/health :', err.message);
    } else {
      console.log('📡 Abonné au topic bracelet/health');
    }
  });
});

client.on('message', (topic, message) => {
  const messageString = message.toString();
  console.log(`📩 Message reçu sur ${topic} : ${messageString}`);

  if (topic === 'bracelet/health') {
    try {
      const data = JSON.parse(messageString);

      const { patient_id, heart_rate, spo2, temperature, movement_status } = data;

      const sql = `
        INSERT INTO health_data (patient_id, heart_rate, spo2, temperature, movement_status)
        VALUES (?, ?, ?, ?, ?)
      `;

      db.query(
        sql,
        [patient_id, heart_rate, spo2, temperature, movement_status],
        (err, result) => {
          if (err) {
            console.error('❌ Erreur insertion MySQL :', err.message);
          } else {
            console.log('✅ Données de santé enregistrées dans MySQL, ID :', result.insertId);
          }
        }
      );
    } catch (error) {
      console.error('❌ Erreur JSON MQTT :', error.message);
    }
  }
});

client.on('error', (err) => {
  console.error('❌ Erreur MQTT :', err.message);
});

module.exports = client;