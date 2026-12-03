const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const { test } = require('node:test');

function startDemo(html) {
  const match = html.match(/<script>([\s\S]+)<\/script>/);
  assert.ok(match, 'the demo includes a script');
  assert.doesNotMatch(html, /(?:\bfetch\(|XMLHttpRequest|<script src|<iframe|<link)/i);
  const ids = [...html.matchAll(/ id="([^"]+)"/g)].map((hit) => hit[1]);
  assert.equal(new Set(ids).size, ids.length, 'DOM IDs must be unique');
  function element() {
    return {
      children: [], disabled: false, attributes: new Map(),
      addEventListener(event, callback) { this[event] = callback; },
      setAttribute(key, value) { this.attributes.set(key, value); },
      replaceChildren(...children) { this.children = children; }
    };
  }
  const dom = Object.fromEntries(ids.map((id) => [id, element()]));
  const document = {
    getElementById(id) { assert.ok(dom[id], id); return dom[id]; },
    createElement() { return element(); }
  };
  vm.runInNewContext(match[1], { document }, { timeout: 500 });
  return { dom, click(id) { assert.equal(dom[id].disabled, false, id); dom[id].click(); } };
}

test('both roles can finish one task after one return with a comment', () => {
  const { dom, click } = startDemo(readFileSync(join(__dirname, 'index.html'), 'utf8'));
  assert.equal(dom.events.children.length, 1);
  click('submit');
  assert.equal(dom.status.textContent, 'На проверке');
  assert.equal(dom.reject.disabled, true);
  click('host');
  click('reject');
  assert.match(dom.events.children[2].textContent, /увеличьте/);
  assert.equal(dom.status.textContent, 'На доработке');
  click('creator');
  click('submit');
  assert.equal(dom.status.textContent, 'Повторная проверка');
  click('host');
  click('approve');
  assert.equal(dom.status.textContent, 'Принято');
  assert.equal(dom.events.children.length, 5);
  assert.equal(dom.approve.disabled, true);
  click('reset');
  assert.equal(dom.events.children.length, 1);
});
