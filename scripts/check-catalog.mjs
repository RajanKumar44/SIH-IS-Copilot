// Run from the repository root with Node 24: node --test scripts/check-catalog.mjs
// No npm install, API keys or database required.
import assert from 'node:assert/strict';
import test from 'node:test';
import catalog from '../data/demo/standards.json' with { type: 'json' };
import graph from '../data/demo/relationships.json' with { type: 'json' };
import mappings from '../data/demo/certifications.json' with { type: 'json' };
import { normalizeDataset } from '../src/engine/repository/normalize.ts';

const input = {
  ...catalog,
  relationships: graph.relationships,
  certifications: mappings.certifications,
  standardCertifications: mappings.standardCertifications,
};

function checkCatalog(data) {
  const { dataset, report } = normalizeDataset(data, data.meta.generatedAt);
  assert.deepEqual(report.duplicateStandards, [], 'Duplicate standard IDs after normalization');
  assert.deepEqual(report.droppedRelationships, [], 'Dangling or self-referencing links');
  assert.deepEqual(report.droppedCertifications, [], 'Dangling certification mappings');
  assert.equal(dataset.relationships.length, data.relationships.length, 'Duplicate relationship');
  assert.ok(dataset.standards.length && dataset.relationships.length && dataset.standardCertifications.length,
    'The demo requires standards, relationships and certification mappings');
  for (const standard of dataset.standards) {
    assert.ok(standard.id && standard.number && standard.title, 'Blank standard field in ' + standard.id);
  }
  const ids = new Set();
  for (const { id } of data.certifications) {
    assert.ok(id?.trim() && !ids.has(id), 'Missing or duplicate certification ID: ' + id);
    ids.add(id);
  }
  const pairs = new Set();
  for (const link of data.standardCertifications) {
    const pair = JSON.stringify([link.standardId, link.certificationId]);
    assert.ok(!pairs.has(pair), 'Duplicate certification mapping: ' + pair);
    pairs.add(pair);
  }
  return dataset;
}

test('the demo catalog loads without losing records', () => {
  const result = checkCatalog(input);
  console.log(result.standards.length, 'standards,', result.relationships.length,
    'relationships,', result.standardCertifications.length, 'certification mappings');
});

test('duplicate IDs cannot silently overwrite a standard', () => {
  const copy = { ...input.standards[0], id: input.standards[0].id.toUpperCase() };
  assert.throws(() => checkCatalog({ ...input, standards: [...input.standards, copy] }), /Duplicate standard/);
});

test('a missing target cannot silently remove a relationship', () => {
  const broken = { ...input.relationships[0], to: 'missing-fixture-id' };
  assert.throws(() => checkCatalog({ ...input, relationships: [broken] }), /Dangling or self/);
});

test('a missing certification cannot silently remove a mapping', () => {
  const broken = { ...input.standardCertifications[0], certificationId: 'missing-fixture-id' };
  assert.throws(() => checkCatalog({ ...input, standardCertifications: [broken] }), /Dangling certification/);
});
