// SPDX-License-Identifier: Apache-2.0
/**
 * swe311-lab01 - SWE311 Lab Exercise 1.1
 * License Compliance Audit and SPDX Integration
 *
 * Express service that depends on lodash (MIT) and mysql2 (MIT), used as the
 * subject of the dependency license audit in LICENSE_AUDIT.md.
 *
 * Copyright 2026 Nasirudeen Aisha Annie
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 */

'use strict';

const express = require('express');
const _ = require('lodash');

const { getPool, describeConnectionConfig } = require('./src/db');
const { chunkTitles } = require('./src/utils');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Liveness probe. Deliberately does not touch the database so the service can
// boot and be smoke-tested without a live MySQL instance.
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'swe311-lab01',
    license: 'Apache-2.0',
    spdxHeader: true,
    dependencies: _.map(_.keys(require('./package.json').dependencies), (name) => name)
  });
});

// Demo endpoint: exercises lodash on the request payload.
app.post('/summarise', (req, res) => {
  const items = _.get(req, 'body.items', []);
  if (!_.isArray(items)) {
    return res.status(400).json({ error: 'body.items must be an array' });
  }
  const unique = _.uniq(items);
  const grouped = _.groupBy(unique, (item) => String(item).charAt(0).toUpperCase());
  return res.json({
    received: items.length,
    unique: unique.length,
    groups: _.mapValues(grouped, (group) => group.length)
  });
});

// Database-backed endpoint: only meaningful when MySQL is reachable.
app.get('/items', async (req, res) => {
  try {
    const pool = getPool();
    const [rows] = await pool.query('SELECT id, title FROM items ORDER BY id LIMIT 50');
    res.json({ items: rows, batches: chunkTitles(rows) });
  } catch (err) {
    res.status(503).json({
      error: 'database unavailable',
      detail: err.code || err.message,
      config: describeConnectionConfig()
    });
  }
});

if (require.main === module) {
  app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`swe311-lab01 listening on http://localhost:${PORT} (Apache-2.0)`);
  });
}

module.exports = app;
