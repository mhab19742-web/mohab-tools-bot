#!/usr/bin/env node
/* بيبني بنك أسئلة اليوم من نفس أسئلة المسار اللي في learn/.
   الاستخدام: node daily-question/build-bank.js [out.json]
   الافتراضي: daily-question/questions.json */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const here = __dirname;
const learn = path.join(here, '..', 'learn');
const out = process.argv[2] || path.join(here, 'questions.json');

const ctx = { window: {}, console: console };
vm.createContext(ctx);
for (const f of ['quiz-data.js', 'more-data.js']) {
  const p = path.join(learn, f);
  if (!fs.existsSync(p)) {
    console.error('مش لاقي الملف: ' + p);
    process.exit(1);
  }
  vm.runInContext(fs.readFileSync(p, 'utf8'), ctx);
}

const Q = ctx.window.LEARN_QUIZ || {};
const STAGES = ctx.window.LEARN_STAGES || Object.keys(Q);
const NAMES = ctx.window.LEARN_STAGE_NAMES || [];

const bank = [];
STAGES.forEach(function (id, i) {
  (Q[id] || []).forEach(function (q, qi) {
    bank.push({
      stage: i + 1,
      stage_name: (NAMES[i] && NAMES[i].ar) || ('مرحلة ' + (i + 1)),
      idx: qi,
      q: q.q.ar,
      options: q.o.map(function (o) { return o.ar; }),
      c: q.c,
      e: q.e.ar
    });
  });
});

/* ترتيب متبادل: سؤال رقم ١ من كل مرحلة، وبعده رقم ٢ من كل مرحلة...
   عشان كل يوم يبقى موضوع مختلف مش نفس المرحلة ١٠ أيام ورا بعض */
bank.sort(function (a, b) {
  return (a.idx - b.idx) || (a.stage - b.stage);
});

fs.writeFileSync(out, JSON.stringify(bank, null, 1));
console.log('كتبت ' + bank.length + ' سؤال في ' + out);
