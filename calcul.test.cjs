const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const source = html.split('<script id="math">')[1].split('</script>')[0];
const calculate = vm.runInNewContext(source + '\ncalculate');
test('TVA, commission et marge sur le HT', () => {
  const x = calculate([60,20,15,4,1,2,25,2]);
  assert.equal(x.taxAmount,10);
  assert.equal(x.zero,28.80);
  assert.equal(x.max,16.30);
  assert.equal(x.click,0.32);
  assert.equal(x.roas,3.69);
});
test('aucune TVA et aucun coût', () => {
  const x = calculate([30,0,0,0,0,0,0,0]);
  assert.equal(x.max,30);
  assert.equal(x.click,0);
  assert.equal(x.roas,1);
});
test('perte avant publicité', () => {
  const x = calculate([10,0,15,0,0,0,0,1]);
  assert.equal(x.zero,-5);
  assert.equal(x.roas,null);
});
test('marge inaccessible malgré un résultat positif', () => {
  const x = calculate([10,0,9,0,0,0,20,2]);
  assert.equal(x.zero,1);
  assert.equal(x.max,-1);
});
test('plafond nul sans division par zéro', () => {
  const x = calculate([100,0,75,0,0,0,25,2]);
  assert.equal(x.max,0);
  assert.equal(x.roas,null);
});
test('plafond arrondi par défaut au centime', () => {
  assert.equal(calculate([10,20,0,0,0,0,0,1]).max,8.33);
});
