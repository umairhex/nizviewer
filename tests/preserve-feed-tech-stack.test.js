/* global require, __dirname */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const content = fs.readFileSync(path.join(__dirname, '..', 'content.js'), 'utf8');
const assignment = 'techStack: techStack ?? existing.techStack';

assert.equal(content.split(assignment).length - 1, 2);

const existing = 'React, TypeScript';
const parsedMissing = undefined;
const parsedTech = 'Python';
assert.equal(parsedMissing ?? existing, existing);
assert.equal(parsedTech ?? existing, 'Python');
