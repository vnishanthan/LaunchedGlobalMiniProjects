import { chunk, flatten, groupBy, unique } from './lib/array.js';
import { slugify, truncate, capitalise, wordCount } from './lib/string.js';
import { clamp, formatCurrency, randomBetween } from './lib/number.js';
import { daysAgo, formatDate } from './lib/date.js';

// Define test cases — array of { fn, fnName, inputStr (display string), args (actual args array), expected }
const tests = [
  { fnName: 'chunk',         fn: chunk,         inputStr: '[1,2,3,4,5], 2',                           args: [[1,2,3,4,5], 2],                      expected: [[1,2],[3,4],[5]] },
  { fnName: 'flatten',       fn: flatten,       inputStr: '[[1,2],[3,[4]]]',                           args: [[[1,2],[3,[4]]]],                      expected: [1,2,3,[4]] },
  { fnName: 'groupBy',       fn: groupBy,       inputStr: "[{t:'a'},{t:'b'},{t:'a'}], 't'",            args: [[{t:'a'},{t:'b'},{t:'a'}], 't'],       expected: {a:[{t:'a'},{t:'a'}], b:[{t:'b'}]} },
  { fnName: 'unique',        fn: unique,        inputStr: '[1,1,2,3,2]',                               args: [[1,1,2,3,2]],                          expected: [1,2,3] },
  { fnName: 'slugify',       fn: slugify,       inputStr: "'Hello World!'",                            args: ['Hello World!'],                       expected: 'hello-world' },
  { fnName: 'truncate',      fn: truncate,      inputStr: "'Hello world', 7",                          args: ['Hello world', 7],                     expected: 'Hello w...' },
  { fnName: 'capitalise',    fn: capitalise,    inputStr: "'hELLO'",                                   args: ['hELLO'],                              expected: 'Hello' },
  { fnName: 'wordCount',     fn: wordCount,     inputStr: "'  hello   world  '",                       args: ['  hello   world  '],                  expected: 2 },
  { fnName: 'clamp',         fn: clamp,         inputStr: '15, 0, 10',                                 args: [15, 0, 10],                            expected: 10 },
  { fnName: 'formatCurrency',fn: formatCurrency,inputStr: "1234.5, 'en-IN', 'INR'",                   args: [1234.5, 'en-IN', 'INR'],               expected: '₹1,234.50' },
  { fnName: 'daysAgo',       fn: daysAgo,       inputStr: "'2020-01-01'",                              args: ['2020-01-01'],                         expected: null }, // expected null = skip exact match, just show actual
  { fnName: 'formatDate',    fn: formatDate,    inputStr: "'2026-07-26', 'MMM DD, YYYY'",              args: ['2026-07-26', 'MMM DD, YYYY'],         expected: 'Jul 26, 2026' },
  { fnName: 'randomBetween', fn: randomBetween, inputStr: '1, 6',                                      args: [1, 6],                                 expected: null }, // random — show range check
];

function deepEqual(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}

function runTests() {
  return tests.map(t => {
    const actual = t.fn(...t.args);
    let pass;
    if (t.expected === null) {
      // For random/dynamic — just show actual, mark as INFO
      pass = 'info';
    } else {
      pass = deepEqual(actual, t.expected);
    }
    // Console log each example
    console.log(`${t.fnName}(${t.inputStr}) =>`, actual);
    return { ...t, actual, pass };
  });
}

function renderTable(results) {
  const tbody = document.getElementById('results-body');
  tbody.innerHTML = results.map(r => {
    const passLabel = r.pass === 'info'
      ? '<span class="badge badge--info">INFO</span>'
      : r.pass
        ? '<span class="badge badge--pass">PASS</span>'
        : '<span class="badge badge--fail">FAIL</span>';
    const expectedStr = r.expected === null ? '(dynamic)' : JSON.stringify(r.expected);
    return `
      <tr>
        <td class="fn-name">${r.fnName}</td>
        <td class="input-col"><code>${r.inputStr}</code></td>
        <td><code>${expectedStr}</code></td>
        <td><code>${JSON.stringify(r.actual)}</code></td>
        <td>${passLabel}</td>
      </tr>
    `;
  }).join('');
}

const results = runTests();
renderTable(results);
