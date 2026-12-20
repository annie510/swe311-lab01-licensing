// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Nasirudeen Aisha Annie
// Small Express app that uses express, lodash and mysql2 (the audited dependencies).

'use strict';

const express = require('express');
const _ = require('lodash');
const { getPool } = require('./src/db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', license: 'Apache-2.0' });
});

app.post('/summarise', (req, res) => {
  const items = _.get(req, 'body.items', []);
  if (!_.isArray(items)) {
    return res.status(400).json({ error: 'body.items must be an array' });
  }
  const unique = _.uniq(items);
  res.json({ received: items.length, unique: unique.length });
});

// Needs a running MySQL server.
app.get('/items', async (req, res) => {
  try {
    const [rows] = await getPool().query('SELECT id, title FROM items LIMIT 50');
    res.json({ items: rows });
  } catch (err) {
    res.status(503).json({ error: 'database unavailable' });
  }
});

if (require.main === module) {
  app.listen(PORT, () => console.log('listening on port ' + PORT));
}

module.exports = app;
