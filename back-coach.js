(() => {
  const moves = {
    'gym-lat-pulldown': {
      title: '高位下拉', direction: '垂直拉', target: '背阔肌为主',
      cues: ['坐稳，双手略宽于肩握杆', '手肘向下，横杆拉至上胸', '控制重量，缓慢回到起点'],
      points: [
        ['156,109 139,82 119,52', '184,109 201,82 221,52'],
        ['156,109 141,141 119,112', '184,109 199,141 221,112']
      ],
      handle: ['119,52 221,52', '119,112 221,112'],
      machine: `<path d="M86 206V32h168v174M86 206h28m112 0h28M174 178v28"/>
        <path class="coach-svg-faint" d="M95 40v157M245 40v157"/>
        <rect x="150" y="172" width="47" height="8" rx="4" fill="#9aada3" stroke="none"/>
        <rect x="167" y="29" width="6" height="12" rx="3" fill="#82978b" stroke="none"/>`,
      body: `<path fill="#60736a" d="M155 160q16-5 30 0l8 14q1 6-6 8l-2 11-5 12-8-3 2-16-3-9-5 10-1 17-9 1-1-17-7-9q-4-7 7-19z"/>
        <path fill="#455952" d="M178 175q9-1 13 2l-6 15-5 13-8-3 2-16zM155 179q4 2 10 2v22l-9 2-1-17z"/>
        <path fill="#324c43" d="M155 201q5 3 10 0l3 4q2 5-4 6h-15q-4-1-1-4zM173 201q4 3 8 0l10 6q2 4-3 4h-16q-4-1-2-5z"/>
        <path fill="#b98361" d="M164 92h12l2 12-8 7-8-7z"/>
        <path fill="#30624e" d="M158 101q5 4 12 4t12-4q7 0 11 8l-4 13-5 9-2 30q-11 7-25 0l-2-29-6-11-3-11q4-8 12-9z"/>
        <path fill="#47806a" d="M154 109q7 8 16 10 10-2 17-10l-3 18q-5 8-14 12-8-4-13-12z"/>
        <path fill="none" stroke="#7ba28b" stroke-width="1.4" d="M158 126q4 10 9 13m15-13q-4 10-9 13M161 157q9 2 18 0"/>
        <path fill="#d9aa88" d="M160 80q3-10 13-8 8 2 9 13v6q-3 10-12 10t-11-9z"/>
        <path fill="#283d36" d="M158 85q-2-9 3-14 4-5 13-3 9 1 10 10l-2 9-4-2-3 5q-7-1-13-5l-2 4z"/>`
    },
    'gym-seated-row': {
      title: '坐姿划船机', direction: '水平拉', target: '中背与背阔肌参与',
      cues: ['坐稳，双臂向前伸，背部自然', '手肘向后，手柄拉向下肋', '躯干保持稳定，慢慢伸臂还原'],
      points: [
        ['126,105 164,121 206,133', '131,111 168,127 211,137'],
        ['126,105 103,142 141,136', '131,111 110,148 146,140']
      ],
      handle: ['206,133 211,137', '141,136 146,140'],
      machine: `<path d="M77 194h191m-128-11v11m108 0V84h-31m31 54h-10"/>
        <path class="coach-svg-faint" d="M93 201h161"/>
        <rect x="119" y="174" width="44" height="9" rx="4" fill="#9aada3" stroke="none"/>
        <path d="M221 176l13-25 5 2-12 24z" fill="#9aada3" stroke="none"/>`,
      body: `<path fill="#455952" d="M123 165l42 2 29 9 22-7 5 7q-12 11-26 14-5 1-12-1l-32-9-21 3q-10-2-7-18z"/>
        <path fill="#2f4840" d="M213 171l10-12q3-3 5 0l-1 13-10 8q-5 1-6-3z"/>
        <path fill="#687a71" d="M124 160q20-6 40-7 13-3 21 3l28 10 9-3 4 6q-7 8-15 8l-31-7-35 7q-16 4-23-4-4-6 2-13z"/>
        <path fill="#2c453b" d="M218 164l9-14q2-3 5-1l1 4-4 15q-2 5-8 4-5-1-3-8z"/>
        <path fill="none" stroke="#87958c" stroke-width="1.2" d="M153 164q19-6 28-4l28 10"/>
        <path fill="#bf8d6d" d="M119 90l13 3-1 11-11 4-5-5z"/>
        <path fill="#30624e" d="M118 101q8-3 15 1t10 12l-7 17-1 14 8 17q-12 8-24 3-6-17-8-33-4-18 7-31z"/>
        <path fill="#47806a" d="M116 107q5 2 10 13l-1 16-7 4-4-23z"/>
        <path fill="none" stroke="#7ba28b" stroke-width="1.4" d="M121 143q3 10 6 15"/>
        <path fill="#d9aa88" d="M116 75q7-8 16-4 7 3 7 10l4 6-4 2-1 5q-2 4-9 3l-8-4-5-8z"/>
        <path fill="#293f37" d="M113 80q0-12 10-14 9-2 15 6 2 3 1 5l-7 1-4 6-5 1-3 6q-6-4-7-11z"/>
        <path fill="none" stroke="#967359" stroke-width="1.1" d="M136 86h2"/>`
    }
  };
  const ids = Object.keys(moves);
  const restOptions = [30, 45, 60, 90, 120, 180];
  const preview = document.getElementById('backCoachStage');

  function motionAttribute(name, frames, animate) {
    if (!animate) return '';
    const [start, end] = frames;
    return `<animate attributeName="${name}" values="${start};${start};${end};${end};${start}" keyTimes="0;.16;.5;.64;1" dur="3.2s" calcMode="spline" keySplines="0 0 1 1;.32 0 .35 1;0 0 1 1;.32 0 .35 1" repeatCount="indefinite"/>`;
  }

  function polyline(kind, figure, points, animate) {
    const [start, end] = points;
    return `<polyline class="${kind}" points="${figure === 'pull' ? end : start}">${motionAttribute('points', points, animate)}</polyline>`;
  }

  function parsePoints(points) {
    return points.split(' ').map((point) => point.split(',').map(Number));
  }

  function unit(from, to) {
    const x = to[0] - from[0];
    const y = to[1] - from[1];
    const length = Math.hypot(x, y);
    return [x / length, y / length];
  }

  function shifted(point, direction, distance) {
    return [point[0] + direction[0] * distance, point[1] + direction[1] * distance];
  }

  function svgPoint(point) {
    return point.map((value) => value.toFixed(2)).join(' ');
  }

  // The same quadratic outline at both endpoints lets SVG interpolate a tapered arm.
  function armOutline(points, sleeve) {
    const [shoulder, elbow, wrist] = parsePoints(points);
    const upper = unit(shoulder, elbow);
    const lower = unit(elbow, wrist);
    const upperNormal = [-upper[1], upper[0]];
    const lowerNormal = [-lower[1], lower[0]];
    const middle = unit([0, 0], [upperNormal[0] + lowerNormal[0], upperNormal[1] + lowerNormal[1]]);
    const offset = (point, direction, distance) => svgPoint(shifted(point, direction, distance));
    const start = shifted(shoulder, upper, -4);
    if (sleeve) {
      const cuff = shifted(shoulder, upper, 9);
      const side = (point, amount) => offset(point, upperNormal, amount);
      return `M${side(start, 6)} Q${side(shoulder, 9)} ${side(cuff, 6)} L${side(cuff, -6)} Q${side(shoulder, -9)} ${side(start, -6)} Z`;
    }
    const bicep = shifted(shoulder, upper, 12);
    const forearm = shifted(elbow, lower, 8);
    return `M${offset(start, upperNormal, 6)}
      Q${offset(bicep, upperNormal, 8)} ${offset(elbow, middle, 5)}
      Q${offset(forearm, lowerNormal, 5)} ${offset(wrist, lowerNormal, 3.6)}
      Q${offset(wrist, lower, 5.6)} ${offset(wrist, lowerNormal, -3.6)}
      Q${offset(forearm, lowerNormal, -5)} ${offset(elbow, middle, -5)}
      Q${offset(bicep, upperNormal, -8)} ${offset(start, upperNormal, -6)} Z`.replace(/\s+/g, ' ');
  }

  function drawArm(frames, figure, animate, isFar) {
    const outline = (sleeve, fill) => {
      const paths = frames.map((points) => armOutline(points, sleeve));
      const path = paths[figure === 'pull' ? 1 : 0];
      return `<path fill="${fill}" d="${path}">${motionAttribute('d', paths, animate)}</path>`;
    };
    return outline(false, isFar ? '#be8c6e' : '#dea985') + outline(true, isFar ? '#30624e' : '#42755f');
  }

  function drawScene(id, figure) {
    const move = moves[id];
    const animate = figure === 'playing';
    const cableAnchor = id === ids[0] ? '170,32' : '248,137';
    const midpoints = move.handle.map((points) => {
      const ends = parsePoints(points);
      return `${cableAnchor} ${(ends[0][0] + ends[1][0]) / 2},${(ends[0][1] + ends[1][1]) / 2}`;
    });
    const [farArm, nearArm] = [0, 1].map((index) => drawArm(move.points.map((frame) => frame[index]), figure, animate, index === 0));
    return `<ellipse cx="170" cy="211" rx="111" ry="5" fill="#82978b" opacity=".16"/>
      <path class="coach-svg-floor" d="M55 211h230"/><g class="coach-svg-machine">${move.machine}</g>
      ${polyline('coach-svg-cable', figure, midpoints, animate)}
      <g class="coach-athlete">${farArm}${move.body}${nearArm}</g>
      ${polyline('coach-svg-grip', figure, move.handle, animate)}`;
  }

  function drawing(id, figure = 'ready') {
    return `<svg class="coach-svg" viewBox="0 0 340 230" role="img" aria-label="${moves[id].title}动作示意图">${drawScene(id, figure)}</svg>`;
  }

  function render(id, isPreview = false) {
    const move = moves[id];
    return `<figure class="coach-figure" data-coach-move="${id}">
      <div class="coach-motion"><div class="coach-motion-label">${move.direction} <span>·</span> ${move.target}</div>
        <div data-coach-drawing>${drawing(id)}</div>
      </div>
      <div class="coach-motion-tools" aria-label="动作演示控制">
        <button type="button" data-coach-frame="ready" aria-pressed="true">准备</button>
        <button type="button" data-coach-frame="pull" aria-pressed="false">发力</button>
        <button type="button" data-coach-frame="playing" aria-pressed="false">播放动作</button>
      </div>
      ${isPreview ? `<figcaption><h3>${move.title}</h3><ol class="coach-cues">${move.cues.map((cue) => `<li>${cue}</li>`).join('')}</ol></figcaption>` : ''}
    </figure>`;
  }

  function normalizeTarget(value) {
    if (!value) return null;
    const sets = Number(value.sets);
    const reps = Number(value.reps);
    const restSec = Number(value.restSec);
    const weightKg = value.weightKg === '' || value.weightKg == null ? null : Number(value.weightKg);
    if (!Number.isInteger(sets) || sets < 1 || sets > 6
      || !Number.isInteger(reps) || reps < 1 || reps > 180
      || !restOptions.includes(restSec)
      || (weightKg !== null && (!Number.isFinite(weightKg) || weightKg < 0 || weightKg > 300))) return null;
    return { sets, reps, restSec, weightKg };
  }

  function normalizeTargets(values) {
    return Object.fromEntries(Object.entries(values || {}).slice(0, 80)
      .filter(([id]) => /^[a-z0-9-]{1,64}$/.test(id))
      .map(([id, value]) => [id, normalizeTarget(value)])
      .filter(([, target]) => target));
  }

  function renderTargets(exercises, history, locked) {
    return `<div class="coach-targets-grid">${exercises.map(({ exercise, target }) => {
      const { id, name } = exercise;
      const unit = target.mode === 'hold' ? '秒数' : target.perSide ? '次数（每侧）' : '次数';
      const previous = history[id];
      const hasPrevious = previous?.sets?.length > 0;
      return `<fieldset data-back-target="${id}" ${locked ? 'disabled' : ''}>
        <legend>${name}</legend>
        <label>目标组数<input name="sets" type="number" min="1" max="6" required value="${target.sets}" inputmode="numeric"/></label>
        <label>每组目标${unit}<input name="reps" type="number" min="1" max="${target.mode === 'hold' ? 180 : 50}" required value="${target.reps}" inputmode="numeric"/></label>
        ${target.canLogWeight ? `<label>计划负重（kg）<input name="weightKg" type="number" min="0" max="300" step="any" value="${target.weightKg ?? ''}" placeholder="可留空" inputmode="decimal"/></label>` : ''}
        <label>组间休息<select name="restSec">${restOptions.map((seconds) => `<option value="${seconds}" ${target.restSec === seconds ? 'selected' : ''}>${seconds} 秒</option>`).join('')}</select></label>
        ${hasPrevious ? '<button type="button" class="text-button" data-back-use-history>带入上次实际记录</button>' : ''}
      </fieldset>`;
    }).join('')}</div>
    <div class="coach-targets-actions"><button class="primary-button" type="submit" ${locked ? 'disabled' : ''}>应用训练设置</button>
      <small>${locked ? '这轮训练已开始或已有记录，开启新一轮后可修改。' : '负重留空时，跟练会参考上次同一组的重量。'}</small>
    </div>`;
  }

  function formatSet(set) {
    if (!set) return '—';
    const weight = set.weightKg == null ? '' : `${Number(set.weightKg)} kg`;
    const reps = set.seconds != null ? `${Number(set.seconds)} 秒` : set.reps == null ? '' : `${Number(set.reps)} 次${set.perSide ? '/侧' : ''}`;
    return [weight, reps].filter(Boolean).join(' × ') || '—';
  }

  function volumeSummary(records) {
    if (!Array.isArray(records)) return '';
    const included = records.filter((set) => Number.isFinite(set?.weightKg) && set.weightKg >= 0 && Number.isInteger(set.reps) && set.reps > 0);
    if (!included.length) return '';
    const total = included.reduce((sum, set) => sum + set.weightKg * set.reps * (set.perSide ? 2 : 1), 0);
    return `累计负重 ${new Intl.NumberFormat('zh-CN', { maximumFractionDigits: 1 }).format(total)} kg·次（${included.length}/${records.length} 组有重量）`;
  }

  function renderSets({ prescription, records, previousSets, drafts, restLeft, restPaused, restSec, index, holdClock, elapsedExerciseSeconds }) {
    const isHold = prescription.mode === 'hold';
    const unit = isHold ? '秒数' : prescription.perSide ? '每侧次数' : '次数';
    const rows = Array.from({ length: Math.max(records.length, prescription.sets) }, (_, number) => {
      const saved = records[number];
      const previous = previousSets[number];
      const draft = drafts[number] || {};
      const current = number === records.length;
      const canRecord = Boolean(saved || (current && !restLeft));
      const reps = draft.reps ?? (saved ? (isHold ? saved.seconds : saved.reps) ?? '' : prescription.reps ?? '');
      const weight = draft.weightKg ?? (saved ? saved.weightKg ?? '' : prescription.weightKg ?? previous?.weightKg ?? '');
      const action = saved ? '更正' : '记一组';
      return `<tr class="${saved ? 'is-logged' : current ? 'is-next' : ''}">
        <th scope="row">${number + 1}<span class="coach-set-state">${saved ? '已记' : current ? '当前' : '待练'}</span></th>
        <td class="coach-prior-set">${formatSet(previous)}</td>
        ${prescription.canLogWeight ? `<td><input type="number" inputmode="decimal" aria-label="第 ${number + 1} 组实际负重" min="0" max="300" step="any" value="${weight}" placeholder="—" data-back-input="weightKg" data-back-row="${number}"></td>` : ''}
        <td><input type="number" inputmode="numeric" aria-label="第 ${number + 1} 组实际${unit}" min="1" max="${isHold ? 180 : 200}" step="1" value="${reps}" data-back-input="reps" data-back-row="${number}" ></td>
        <td><button type="button" data-back-record="${number}" ${canRecord ? '' : 'disabled'} aria-label="第 ${number + 1} 组${action}">${saved ? action : '记录'}</button></td>
      </tr>`;
    }).join('');
    return `<section class="coach-set-sheet" aria-label="逐组训练记录">
      <div class="coach-sheet-title"><strong>逐组记录</strong><span>目标 ${prescription.sets} 组 × ${prescription.reps} ${isHold ? '秒' : prescription.perSide ? '次/侧' : '次'}${prescription.sets > 1 ? ` · 组间休息 ${restSec} 秒` : ''}</span></div>
      <table><thead><tr><th scope="col">组</th><th scope="col">上次同组</th>${prescription.canLogWeight ? '<th scope="col">重量 kg</th>' : ''}<th scope="col">${unit}</th><th scope="col">记录</th></tr></thead><tbody>${rows}</tbody></table>
      ${prescription.canLogWeight && prescription.mode === 'reps' ? `<p class="coach-load-volume">${volumeSummary(records) || '填重量并记录后，即可查看累计负重。'}${prescription.loadHint ? ` <small>${prescription.loadHint}</small>` : ''}</p>` : ''}
      ${restLeft ? `<div class="coach-rest-bar"><span>${restPaused ? '休息已暂停' : '组间休息'}</span>
        <strong id="guidedRestClock">${String(Math.floor(restLeft / 60)).padStart(2, '0')}:${String(restLeft % 60).padStart(2, '0')}</strong>
        <button type="button" class="text-button" data-back-pause-rest>${restPaused ? '继续计时' : '暂停计时'}</button>
        <button type="button" class="text-button" data-guided-skip-rest>结束休息</button></div>` : ''}
      ${isHold && !restLeft && records.length < prescription.sets ? `<div class="coach-rest-bar">
        <strong id="guidedWorkClock">${String(Math.floor(elapsedExerciseSeconds / 60)).padStart(2, '0')}:${String(elapsedExerciseSeconds % 60).padStart(2, '0')}</strong>
        <button type="button" class="text-button" data-work-clock data-hold-clock>${holdClock?.started ? '暂停并填入秒数' : holdClock?.elapsed ? '继续支撑计时' : '开始支撑计时'}</button></div>` : ''}
      <div class="guided-session-actions">
        ${records.length >= prescription.sets
          ? `<button type="button" class="primary-button" data-guided-complete="${index}">完成此动作 <span>→</span></button>`
          : records.length ? `<button type="button" class="text-button" data-guided-complete-partial="${index}">按已记录组数结束</button>` : ''}
      </div>
    </section>`;
  }

  let previewItems = [];
  let previewId;
  function showPreview(id) {
    const exercise = previewItems.find((entry) => entry.id === id);
    if (!exercise) return;
    previewId = id;
    document.querySelectorAll('[data-coach-preview]').forEach((tab) => {
      tab.setAttribute('aria-pressed', String(tab.dataset.coachPreview === id));
    });
    preview.innerHTML = window.ExerciseIllustrations.render(exercise, 'showcase');
    document.getElementById('backMuscleStage').innerHTML = window.BackInsights.renderMap(exercise);
  }

  function showcase(exercises) {
    const tabs = document.getElementById('trainingPreviewChoices');
    if (exercises.length === previewItems.length && exercises.every((exercise, index) => exercise.id === previewItems[index].id)) return;
    previewItems = exercises;
    tabs.replaceChildren(...exercises.map((exercise) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = exercise.name;
      button.dataset.coachPreview = exercise.id;
      return button;
    }));
    if (exercises.length) showPreview(exercises.some((item) => item.id === previewId) ? previewId : exercises[0].id);
  }

  document.addEventListener('click', (event) => {
    const tab = event.target.closest('[data-coach-preview]');
    if (tab) showPreview(tab.dataset.coachPreview);
    const button = event.target.closest('[data-coach-frame]');
    if (!button) return;
    const figure = button.closest('[data-coach-move]');
    const frame = button.dataset.coachFrame;
    const stage = figure.querySelector('[data-coach-drawing]');
    const playback = figure.querySelector('[data-coach-frame="playing"]');
    if (frame === 'playing' && playback.getAttribute('aria-pressed') === 'true') {
      const svg = stage.querySelector('svg');
      if (svg.animationsPaused()) {
        svg.unpauseAnimations();
        playback.textContent = '暂停动作';
      } else {
        svg.pauseAnimations();
        playback.textContent = '继续播放';
      }
      return;
    }
    stage.innerHTML = drawing(figure.dataset.coachMove, frame);
    figure.querySelectorAll('[data-coach-frame]').forEach((control) => {
      control.setAttribute('aria-pressed', String(control === button));
    });
    playback.textContent = frame === 'playing' ? '暂停动作' : '播放动作';
  });

  window.BackCoach = {
    ids, normalizeTarget, normalizeTargets, render, renderTargets, renderSets, formatSet, volumeSummary, showcase, showPreview,
    renderThumbnail: (id) => drawing(id, 'pull'),
    renderCompactFrame: (id, phase) => drawScene(id, phase ? 'pull' : 'ready'),
    previewSteps: (id) => moves[id].cues.slice(0, 2)
  };
})();
