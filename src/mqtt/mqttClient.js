const mqtt = require('mqtt');
const db = require('../config/db');

// Mets ici la même adresse que ton broker Mosquitto
// Si Mosquitto tourne sur le même PC que le backend :
const client = mqtt.connect('mqtt://192.168.0.160:1883');

// Si tu préfères utiliser l'IP du PC, tu peux mettre à la place :
// const client = mqtt.connect('mqtt://192.168.0.160:1883');

client.on('connect', () => {
  console.log('✅ Connecté au broker MQTT');

  client.subscribe('bracelet/health', (err) => {
    if (err) {
      console.error('❌ Erreur abonnement bracelet/health :', err.message);
    } else {
      console.log('📡 Abonné au topic bracelet/health');
    }
  });

  client.subscribe('bracelet/location', (err) => {
    if (err) {
      console.error('❌ Erreur abonnement bracelet/location :', err.message);
    } else {
      console.log('📡 Abonné au topic bracelet/location');
    }
  });
});

client.on('message', (topic, message) => {
  const messageString = message.toString();

  console.log('==============================');
  console.log('📩 Message reçu sur topic :', topic);
  console.log('📦 Contenu brut :', messageString);

  let data;
  try {
    data = JSON.parse(messageString);
  } catch (error) {
    console.error('❌ Erreur JSON MQTT :', error.message);
    return;
  }

  if (topic === 'bracelet/health') {
    const {
      patient_id,
      heart_rate,
      spo2,
      temperature,
      movement_status
    } = data;

    console.log('➡ Insertion santé en base...');
    console.log({
      patient_id,
      heart_rate,
      spo2,
      temperature,
      movement_status
    });

    const sql = `
      INSERT INTO health_data (patient_id, heart_rate, spo2, temperature, movement_status)
      VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
      sql,
      [
        patient_id ?? 1,
        heart_rate ?? 0,
        spo2 ?? 0,
        temperature ?? 0,
        movement_status ?? 'unknown'
      ],
      (err, result) => {
        if (err) {
          console.error('❌ Erreur insertion MySQL health_data :', err.message);
        } else {
          console.log('✅ Données de santé enregistrées, ID :', result.insertId);
        }
      }
    );
  }

  if (topic === 'bracelet/location') {
    const {
      patient_id,
      latitude,
      longitude,
      address,
      zone_status
    } = data;

    console.log('➡ Insertion localisation en base...');
    console.log({
      patient_id,
      latitude,
      longitude,
      address,
      zone_status
    });

    const sql = `
      INSERT INTO locations (patient_id, latitude, longitude, address, zone_status)
      VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
      sql,
      [
        patient_id ?? 1,
        latitude ?? 0,
        longitude ?? 0,
        address || 'Position GPS reçue',
        zone_status || 'Zone inconnue'
      ],
      (err, result) => {
        if (err) {
          console.error('❌ Erreur insertion MySQL locations :', err.message);
        } else {
          console.log('✅ Localisation enregistrée, ID :', result.insertId);
        }
      }
    );
  }
});

client.on('error', (err) => {
  console.error('❌ Erreur MQTT :', err.message);
});

client.on('reconnect', () => {
  console.log('🔄 Reconnexion MQTT...');
});

client.on('close', () => {
  console.log('⚠️ Connexion MQTT fermée');
});

module.exports = client;