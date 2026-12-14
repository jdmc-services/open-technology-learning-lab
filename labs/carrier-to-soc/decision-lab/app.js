'use strict';
const el = id => document.getElementById(id);
let events, questions, step, score, report;

async function read(path) {
  const response = await fetch(path);
  if (!response.ok) throw Error('Missing resource');
  return response.text();
}

// The two source files use six simple fields and one quoted observation.
function parseCase(csv, prefix) {
  const [header, ...rows] = csv.trim().split(/\r?\n/);
  if (header !== 'event_id,time_local,source,subject,session_id,outcome,observation' ||
      rows.length !== 5) throw Error('Unexpected schema');
  const outcomes = ['primary_down','backup_active','risk_flagged','blocked','fault_confirmed'];
  return rows.map((row, i) => {
    const fields = row.match(/^([^,]+),([^,]+),([^,]+),([^,]+),([^,]*),([^,]+),"([^"]+)"$/);
    if (!fields || fields[1] !== prefix + '-0' + (i+1) || fields[6] !== outcomes[i])
      throw Error('Unexpected event');
    return fields.slice(1).filter(Boolean).join(' · ');
  });
}

el('start').onclick = async () => {
  const name = el('scenario').value;
  el('scenario').disabled = el('start').disabled = true;
  el('status').textContent = 'Loading evidence…';
  try {
    questions = JSON.parse(await read('data/questions.json'));
    events = parseCase(await read('../events/' + name + '.csv'), name === 'financial' ? 'FIN' : 'HLT');
    step = score = 0;
    report = ['Carrier to SOC | Fictional ' + name + ' exercise'];
    el('lab').hidden = false;
    showStage();
  } catch {
    el('lab').hidden = true;
    el('status').textContent = 'Cannot load the exercise. Check the source files and HTTP connection, then retry.';
    el('scenario').disabled = el('start').disabled = false;
  }
};

function showStage() {
  const q = questions[step];
  el('status').textContent = 'Decision ' + (step+1) + ' of 3 · Review the evidence log before answering.';
  el('log').replaceChildren();
  for (const line of events.slice(0,q.count)) {
    const item = document.createElement('li');
    item.textContent = line;
    el('log').append(item);
  }
  el('stage').textContent = q.level;
  el('feedback').textContent = el('note').value = '';
  el('prompt').textContent = q.prompt;
  el('next').disabled = true;
  el('next').textContent = step === 2 ? 'Finish exercise' : 'Continue';
  const ask = document.createElement('strong');
  ask.textContent = q.ask;
  el('choices').replaceChildren(ask);
  q.options.forEach((answer,i) => {
    const button = document.createElement('button');
    button.textContent = answer;
    button.onclick = () => {
      for (const option of el('choices').querySelectorAll('button')) option.disabled = true;
      button.className = 'selected';
      const correct = i === q.correct;
      if (correct) score++;
      const feedback = (correct ? 'Correct. ' : 'Review the evidence. ') + q.reason;
      el('feedback').textContent = feedback;
      report.push('',q.level,q.ask,answer,feedback);
      el('next').disabled = false;
      el('feedback').tabIndex = -1;
      el('feedback').focus();
    };
    el('choices').append(button);
  });
  el('log').tabIndex = -1;
  el('log').focus();
}

el('next').onclick = () => {
  if (step < questions.length) {
    report.push(questions[step].prompt, el('note').value.trim() || 'No response');
    if (++step < questions.length) return showStage();
    el('stage').textContent = 'Score · ' + score + ' / 3';
    report.push('',el('stage').textContent);
    el('choices').replaceChildren();
    el('feedback').textContent = 'Only decisions are scored. Review your written reasoning with a peer.';
    el('note').hidden = el('prompt').hidden = true;
    el('status').textContent = 'Exercise complete. Download your report before refreshing to try another case.';
    el('next').textContent = 'Download decision report (.txt)';
    el('stage').focus();
    return;
  }
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([report.join('\n')], {type:'text/plain;charset=utf-8'}));
  link.download = el('scenario').value + '-decisions.txt';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
};
