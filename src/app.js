require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');

const batteryRoutes = require('./routes/battery');
const requireAuth = require('./middleware/auth');
const { morganMiddleware } = require('./middleware/logger');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(cors());
app.use(bodyParser.json({ limit: '1mb' }));
app.use(morganMiddleware);

const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 500
});
app.use(limiter);

app.get('/health', (req, res) => res.json({ status: 'ok' }));

// Mount routes (auth middleware checks ENABLE_AUTH env var)
app.use('/api/battery', requireAuth, batteryRoutes);

// Minimal UI
app.use('/', express.static(__dirname + '/ui'));

app.listen(PORT, () => {
  console.log(`BMS backend listening on port ${PORT}`);
});