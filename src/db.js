// SPDX-License-Identifier: Apache-2.0
/**
 * MySQL access layer for swe311-lab01.
 *
 * Uses mysql2 (MIT licensed) and creates the pool lazily so that the Express
 * app can start, and be smoke-tested, even when no MySQL server is running.
 *
 * Copyright 2026 Nasirudeen Aisha Annie
 * Licensed under the Apache License, Version 2.0.
 */

'use strict';

const mysql = require('mysql2/promise');
const _ = require('lodash');

const DEFAULT_CONFIG = {
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'swe311',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

let pool = null;

function getPool() {
  if (!pool) {
    pool = mysql.createPool(DEFAULT_CONFIG);
  }
  return pool;
}

function describeConnectionConfig() {
  return _.omit(DEFAULT_CONFIG, ['password']);
}

async function closePool() {
  if (pool) {
    await pool.end();
    pool = null;
  }
}

module.exports = { getPool, describeConnectionConfig, closePool, DEFAULT_CONFIG };
