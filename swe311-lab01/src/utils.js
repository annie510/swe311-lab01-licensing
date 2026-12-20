// SPDX-License-Identifier: Apache-2.0
/**
 * Small lodash-based helpers for swe311-lab01.
 *
 * Copyright 2026 Nasirudeen Aisha Annie
 * Licensed under the Apache License, Version 2.0.
 */

'use strict';

const _ = require('lodash');

/**
 * Split rows into batches of `size` titles for display purposes.
 */
function chunkTitles(rows, size = 5) {
  return _.chunk(_.map(rows, 'title'), size);
}

/**
 * Keep only the packages that have a permissive license.
 */
function permissiveOnly(packages) {
  const permissive = ['MIT', 'ISC', 'Apache-2.0', 'BSD-2-Clause', 'BSD-3-Clause'];
  return _.filter(packages, (pkg) => _.includes(permissive, pkg.licenses));
}

module.exports = { chunkTitles, permissiveOnly };
