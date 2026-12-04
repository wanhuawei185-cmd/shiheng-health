(() => {
  const muscles = {
    lats: {
      name: '背阔肌', side: 'back',
      shape: 'M56 73Q65 91 86 97L95 125Q85 139 72 151L67 135Q65 114 56 73Z',
      role: '带动上臂靠近身体。下拉时想象手肘向下；划船时让手肘沿身体两侧向后。'
    },
    traps: {
      name: '斜方肌中束', side: 'back',
      shape: 'M99 67Q85 69 70 78Q81 89 99 90Z',
      role: '帮助肩胛骨向脊柱靠拢。划船时轻轻后收，避免耸肩。'
    },
    rhomboids: {
      name: '菱形肌', side: 'back',
      shape: 'M98 91L83 86L86 98L99 109Z',
      role: '和斜方肌一起完成肩胛后收。菱形肌位于斜方肌深面，图中标的是大致位置。'
    },
    delts: {
      name: '三角肌后束', side: 'back',
      shape: 'M46 70Q51 61 62 63L71 76Q63 85 55 87Z',
      role: '协助上臂向后，坐姿划船时参与拉动手柄。'
    },
    pecs: { name: '胸大肌', side: 'front', shape: 'M99 66Q83 63 65 73L69 88Q83 96 99 90Z', role: '带动上臂向身体前方内收，帮助完成推或夹胸。' },
    frontDelts: { name: '三角肌前束', side: 'front', shape: 'M50 65Q57 59 66 64L70 72 55 85 47 76Z', role: '协助上臂向前抬起，在推举和俯卧撑中参与。' },
    sideDelts: { name: '三角肌中束', side: 'front', shape: 'M49 65Q54 60 60 60L62 69 51 86 44 78Z', role: '协助上臂向体侧抬起。侧平举保持缓慢，肩膀尽量少耸起。' },
    triceps: { name: '肱三头肌', side: 'back', shape: 'M51 84L57 87 50 115 43 123 40 114Z', role: '协助伸肘，在推胸或肩推时参与。' },
    abdomen: { name: '腹部核心', side: 'front', shape: 'M99 99L83 97 84 126 93 143 99 144Z', role: '抵抗躯干过度伸展或旋转。动作中保持平稳呼吸。' },
    erectors: { name: '竖脊肌', side: 'back', shape: 'M96 108L91 102 87 139 95 146Z', role: '协助稳定脊柱。对侧伸展时保持背部自然。' },
    glutes: { name: '臀大肌', side: 'back', shape: 'M98 147Q82 145 71 153L66 166Q78 180 98 169Z', role: '帮助伸髋，在臀桥、臀推和蹲起中参与。' },
    quads: { name: '股四头肌', side: 'front', shape: 'M75 153Q88 154 96 164L90 207Q83 215 74 208L69 174Z', role: '帮助伸膝，在深蹲、腿举和腿屈伸中参与。' },
    hamstrings: { name: '腘绳肌', side: 'back', shape: 'M70 171Q81 181 94 173L91 206 82 214 72 206Z', role: '帮助屈膝，也可协助伸髋。' },
    calves: { name: '小腿三头肌', side: 'back', shape: 'M74 217Q83 211 91 217L89 236 82 248 74 236Z', role: '帮助踝关节下压，在提踵和行走蹬地中参与。' },
    hipFlexors: { name: '髋屈肌群', side: 'front', shape: 'M98 143L89 137 82 153 90 168 97 160Z', role: '帮助大腿抬起。简图标示髋屈肌群的大致位置。' },
    biceps: {
      name: '肱二头肌', side: 'front',
      shape: 'M47 84Q56 86 53 99L47 118Q43 123 38 118L41 99Z',
      role: '协助屈肘，把横杆或手柄拉向身体。'
    }
  };
  const actions = {
    'gym-lat-pulldown': { name: '高位下拉', primary: ['lats'], assist: ['biceps', 'traps', 'rhomboids'] },
    'gym-seated-row': { name: '坐姿划船机', primary: ['traps', 'rhomboids', 'lats'], assist: ['delts', 'biceps'] }
  };

  const roles = {
    'warmup-march': [['hipFlexors'], ['quads', 'calves']],
    'warmup-mobility': [['frontDelts'], ['traps']],
    'chair-squat': [['quads', 'glutes'], ['abdomen', 'hamstrings']],
    'glute-bridge': [['glutes'], ['hamstrings', 'abdomen']],
    'supported-reverse-lunge': [['quads', 'glutes'], ['hamstrings', 'abdomen']],
    'calf-raise': [['calves'], []],
    'wall-pushup': [['pecs'], ['frontDelts', 'triceps']],
    'knee-pushup': [['pecs'], ['frontDelts', 'triceps', 'abdomen']],
    'band-row': [['lats', 'traps', 'rhomboids'], ['biceps', 'delts']],
    'band-pull-apart': [['delts', 'traps', 'rhomboids'], []],
    'dumbbell-row': [['lats', 'traps', 'rhomboids'], ['delts', 'biceps', 'abdomen']],
    'dumbbell-floor-press': [['pecs'], ['frontDelts', 'triceps']],
    'bird-dog': [['abdomen', 'erectors'], ['glutes', 'frontDelts']],
    'dead-bug': [['abdomen'], ['hipFlexors']],
    'knee-plank': [['abdomen'], ['glutes', 'frontDelts']],
    'brisk-walk': [['glutes', 'quads', 'calves'], ['hamstrings', 'hipFlexors']],
    'slow-walk': [['glutes', 'quads', 'calves'], ['hamstrings', 'hipFlexors']],
    'cat-cow': [['erectors', 'abdomen'], []],
    'cooldown-stretch': [['frontDelts'], []],
    'run-walk-intervals': [['glutes', 'quads', 'calves'], ['hamstrings', 'hipFlexors', 'abdomen']],
    'gym-leg-press': [['quads', 'glutes'], ['hamstrings']],
    'gym-chest-press': [['pecs'], ['frontDelts', 'triceps']],
    'gym-incline-chest-press': [['pecs'], ['frontDelts', 'triceps']],
    'gym-pec-deck': [['pecs'], ['frontDelts']],
    'gym-shoulder-press': [['frontDelts', 'sideDelts'], ['triceps']],
    'gym-lateral-raise': [['sideDelts'], []],
    'gym-leg-extension': [['quads'], []],
    'gym-seated-leg-curl': [['hamstrings'], ['calves']],
    'gym-hip-thrust': [['glutes'], ['hamstrings', 'abdomen']],
    'cable-glute-kickback': [['glutes'], ['hamstrings', 'abdomen']],
    'wall-arm-slide': [['frontDelts', 'traps'], ['abdomen']],
    'standing-lateral-reach': [['sideDelts'], ['abdomen']],
    'prone-w-raise': [['traps', 'rhomboids', 'delts'], []]
  };
  for (const [id, [primary, assist]] of Object.entries(roles)) actions[id] = { primary, assist };

  function body(action, side) {
    const marks = Object.entries(muscles).filter(([, muscle]) => muscle.side === side).map(([id, muscle]) => {
      const level = action.primary.includes(id) ? 'primary' : action.assist.includes(id) ? 'assist' : '';
      return `<g data-map-muscle="${id}" class="muscle-map-region ${level}">
        <path d="${muscle.shape}"/><path d="${muscle.shape}" transform="translate(200 0) scale(-1 1)"/>
      </g>`;
    }).join('');
    const label = side === 'back' ? '背面' : '正面';
    return `<div class="muscle-map-view"><span>${label}</span>
      <svg viewBox="26 11 148 253" role="img" aria-label="${label}肌群分布位置">
        <path class="muscle-map-body" d="M100 13c-11 0-17 8-16 18l2 10 4 6v5L78 57l-18 2Q45 60 42 75L36 100l-6 25 9 8 10-19 12-28 6 29 3 27 16 13h28l16-13 3-27 6-29 12 28 10 19 9-8-6-25-6-25q-3-15-18-16l-18-2-12-5v-5l4-6 2-10c1-10-5-18-16-18z M70 142L66 165l4 43 3 15 1 26-4 8 9 2 9-4 3-24 3-20 6-40 6 40 3 20 3 24 9 4 9-2-4-8 1-26 3-15 4-43-4-23z"/>
        <path class="muscle-map-lines" d="${side === 'back' ? 'M100 53v90M64 64q15 4 27 16m45-16q-15 4-27 16' : 'M100 59v82M68 68q18-7 27 9m37-9q-18-7-27 9M83 114h34m-32 13h30'}"/>
        ${marks}
      </svg>
    </div>`;
  }

  function renderMap(exercise) {
    const { id, name } = exercise;
    const action = actions[id];
    if (!action) return '';
    const warm = exercise.phase !== 'main';
    const group = (label, role, keys) => `<div class="muscle-map-group"><b>${label}</b><div>
      ${keys.map((key) => `<button type="button" class="${role}" data-muscle-pick="${key}" aria-pressed="${key === action.primary[0]}">${muscles[key].name}</button>`).join('')}
    </div></div>`;
    return `<section data-muscle-map="${id}" data-selected-muscle="${action.primary[0]}" class="muscle-map" aria-label="${name}发力肌群">
      <div class="muscle-map-heading"><strong>${warm ? '活动部位' : '发力肌群'}</strong><small>动作示意</small></div>
      <div class="muscle-map-figures">${body(action, 'back')}${body(action, 'front')}</div>
      ${group(warm ? '重点' : '主练', 'primary', action.primary)}${action.assist.length ? group('协同', 'assist', action.assist) : ''}
      <p data-muscle-description aria-live="polite">${muscles[action.primary[0]].role}</p>
    </section>`;
  }

  function muscleBreakdown(moves) {
    const groups = { primary: new Set(), assist: new Set() };
    for (const move of moves) {
      const regions = actions[move.exerciseId];
      if (!regions) continue;
      for (const role of Object.keys(groups)) regions[role].forEach((id) => groups[role].add(id));
    }
    return {
      primary: [...groups.primary].map((id) => muscles[id].name),
      assist: [...groups.assist].filter((id) => !groups.primary.has(id)).map((id) => muscles[id].name)
    };
  }

  const durationOptions = [60, 50, 45, 40, 35, 30, 25, 20, 15];

  function estimateTargetSeconds(target) {
    if (target.mode === 'duration') return Math.ceil(target.durationMin * 60);
    const secondsPerSet = target.mode === 'hold' ? target.reps : Math.max(30, target.reps * (target.perSide ? 6 : 3));
    return target.sets * secondsPerSet + (target.sets - 1) * target.restSec;
  }

  function makeProposal({ message, selectedMinutes, condition, history, entries, duration, preparationMinutes }) {
    const current = { minutes: duration };
    const reported = message.replace(/(?:没有|不再|并不|不|无)(?:疼痛|疼|痛|胸闷|眩晕|头晕|麻木|气短|疲劳|累|吃力)|(?:没有|无)不适/g, '');
    if (/疼|痛|不适|胸闷|眩晕|头晕|受伤|麻木|气短/.test(reported) || condition === 'discomfort') {
      return { pause: '今天先停止训练。若不适持续或明显，建议请专业人员评估。' };
    }
    if (/没(有)?(器械|拉力器|哑铃|弹力带)|在宿舍|没有健身房|没去健身房|徒手/.test(message)
      && entries.some(({ exercise }) => /健身房|哑铃|弹力带/.test(exercise.equipment))) {
      return { pause: '当前方案包含器械动作。先在训练页切换到你现在有的器材，再生成建议。' };
    }
    if (!entries.length) return { pause: '当前只有热身与放松，请先选择训练部位和可用器材。' };
    const minutesText = message.match(/(\d{1,3})\s*(?:分钟|分(?:钟)?内)/);
    const minutes = durationOptions.find((value) => value <= (minutesText ? Number(minutesText[1]) : selectedMinutes));
    if (!minutes) return { pause: '可用时间少于 15 分钟，先保留完整热身与放松，另找合适时间完成这套训练。' };
    const tiredToday = condition === 'tired' || /累|疲劳|吃力|降强度|轻松一点|少做/.test(reported);
    const maxSets = minutes <= 15 ? 2 : minutes <= 20 ? 3 : 4;
    const perMoveSeconds = (minutes - preparationMinutes) * 60 / entries.length;
    if (perMoveSeconds < 30) return { pause: '以当前动作数量无法在这段时间内完整练完。请增加可用时间，或先选一个训练部位。' };
    const rows = entries.map(({ exercise, before }) => {
      const { id, name } = exercise;
      const last = history[id];
      const tired = tiredToday || last?.effort === 'hard';
      if (before.mode === 'duration') {
        const allocated = Math.max(0.1, Math.floor(perMoveSeconds / 6) / 10);
        const recent = Number(last?.minutes) > 0 ? Number(last.minutes) : before.durationMin;
        const after = { ...before, durationMin: tired ? Math.min(allocated, recent) : allocated };
        return { id, name, before, after, evidence: last ? `上次记录 ${recent} 分钟。` : '当前动作暂无历史时长。',
          reason: tired ? '考虑到状态，先保留较轻松的时长。' : '按可用时间重新分配主训练时长。' };
      }
      const previousGoal = last?.target ?? before;
      const records = (last?.sets ?? []).filter(Boolean);
      const amount = records.map((set) => before.mode === 'hold' ? set.seconds : set.reps).filter((value) => Number.isInteger(value) && value > 0);
      const weights = records.map((set) => set.weightKg).filter((value) => Number.isFinite(value) && value >= 0 && value <= 300);
      const below = amount.some((value) => value < previousGoal.reps) || (records.length > 0 && records.length < previousGoal.sets);
      const ease = tired || below;
      const after = {
        ...before,
        sets: Math.min(maxSets, Math.max(1, ease ? Math.min(before.sets - Number(tired), records.length || maxSets) : before.sets)),
        reps: ease && amount.length ? Math.min(before.reps, ...amount) : before.reps,
        weightKg: before.canLogWeight && ease && weights.length ? Math.min(before.weightKg ?? 300, ...weights) : before.weightKg,
        restSec: ease ? Math.max(before.restSec, 60) : before.restSec
      };
      const unit = before.mode === 'hold' ? '秒' : before.perSide ? '次/侧' : '次';
      const evidence = records.length
        ? `上次 ${records.length}/${previousGoal.sets} 组${amount.length ? `，各组 ${amount.join(' / ')} ${unit}` : ''}${weights.length ? `，负重 ${weights.join(' / ')} kg` : ''}。`
        : '该动作暂无逐组记录。';
      let reason = tired ? '考虑到本次状态或上次体感，适当减量。' : below ? '上次有目标未完成，参考实际完成情况。' : '按可用时间安排，观察下一轮表现。';
      if (estimateTargetSeconds(after) > perMoveSeconds) {
        while (after.sets > 1 && estimateTargetSeconds(after) > perMoveSeconds) after.sets--;
        const secondsPerUnit = after.mode === 'hold' ? 1 : after.perSide ? 6 : 3;
        if (estimateTargetSeconds(after) > perMoveSeconds) after.reps = Math.max(1, Math.min(after.reps, Math.floor(perMoveSeconds / secondsPerUnit)));
        reason += '已按时长压缩训练量。';
      }
      after.durationMin = estimateTargetSeconds(after) / 60;
      return { id, name, before, after, evidence, reason };
    });
    return { current, minutes, rows, preparationMinutes };
  }

  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-muscle-pick]');
    if (!button) return;
    const map = button.closest('[data-muscle-map]');
    const key = button.dataset.musclePick;
    map.dataset.selectedMuscle = key;
    map.querySelectorAll('[data-muscle-pick]').forEach((option) => {
      option.setAttribute('aria-pressed', String(option === button));
    });
    map.querySelector('[data-muscle-description]').textContent = muscles[key].role;
  });

  window.BackInsights = { renderMap, muscleBreakdown, makeProposal, estimateTargetSeconds, durationOptions };
})();
