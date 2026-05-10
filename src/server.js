require('dotenv').config();
const app = require('./app');
require('./config/db');
require('./mqtt/mqttClient');
const PORT = process.env.PORT || 5000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Serveur démarré sur http://0.0.0.0:${PORT}`);
});