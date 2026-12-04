(() => {
  const press = ['gym-chest-press', 'dumbbell-floor-press', 'wall-pushup', 'knee-pushup'];
  const row = ['gym-seated-row', 'band-row', 'dumbbell-row', 'prone-w-raise'];
  const squat = ['gym-leg-press', 'chair-squat'];
  const hipExtension = ['gym-hip-thrust', 'glute-bridge'];
  const overheadPress = ['gym-shoulder-press'];
  const lateralRaise = ['gym-lateral-raise', 'standing-lateral-reach'];

  const fullBody = [squat, press, row, hipExtension, ['dead-bug', 'bird-dog', 'knee-plank'], overheadPress];
  const exercisesByFocus = {
    full: fullBody,
    gym: fullBody,
    upper: [press, row, overheadPress, ['gym-lat-pulldown'], lateralRaise],
    lower: [squat, hipExtension, ['gym-seated-leg-curl'], ['supported-reverse-lunge'], ['calf-raise']],
    chest: [press, ['gym-incline-chest-press'], ['gym-pec-deck']],
    back: [['gym-lat-pulldown'], row, ['prone-w-raise'], ['bird-dog']],
    shoulders: [overheadPress, lateralRaise, ['band-pull-apart'], ['wall-arm-slide']],
    legs: [squat, ['gym-seated-leg-curl'], ['supported-reverse-lunge'], ['calf-raise'], ['gym-leg-extension']],
    glutes: [hipExtension, ['supported-reverse-lunge'], ['cable-glute-kickback'], ['bird-dog']],
    core: [['dead-bug'], ['bird-dog'], ['knee-plank']]
  };
  const primary = new Set([...press, ...row.filter(id => id !== 'prone-w-raise'), ...squat, ...hipExtension,
    ...overheadPress, 'gym-lat-pulldown', 'gym-incline-chest-press', 'supported-reverse-lunge']);
  const timedFocus = { cardio: 'brisk-walk', recovery: 'slow-walk', running: 'run-walk-intervals' };
  const transitionSeconds = 60;

  function strengthSlot(id, target) {
    return { id, target, durationMin: window.BackInsights.estimateTargetSeconds(target) / 60 };
  }

  function transitionMinutes(plan) {
    return Math.max(0, plan.filter(item => item.target).length - 1) * transitionSeconds / 60;
  }

  function estimatedMinutes(plan) {
    return plan.reduce((sum, item) => sum + Number(item.durationMin), transitionMinutes(plan));
  }

  function makePlan({ catalog, focus, equipment, minutes, variant, getTarget, isAvailable, customTargets }) {
    const byId = new Map(catalog.map(exercise => [exercise.id, exercise]));
    const phaseSlot = (id, durationMin) => ({ id, durationMin, target: null });
    const warmupMinutes = minutes >= 35 ? 5 : 3;
    const cooldownMinutes = minutes >= 35 ? 5 : 3;
    const warmup = phaseSlot('warmup-march', warmupMinutes);
    const cooldown = phaseSlot(focus === 'recovery' ? 'cat-cow' : 'cooldown-stretch', cooldownMinutes);
    const preparation = [warmup, cooldown].filter(item => byId.has(item.id));
    const workingMinutes = minutes - estimatedMinutes(preparation);
    const timed = timedFocus[focus];
    if (timed && byId.has(timed)) {
      return [warmup, phaseSlot(timed, workingMinutes), cooldown].filter(item => byId.has(item.id));
    }

    const roles = exercisesByFocus[focus] || fullBody;
    const limit = minutes <= 20 ? (['full', 'gym', 'upper', 'lower'].includes(focus) ? 3 : 2)
      : minutes <= 30 ? 4 : minutes <= 40 ? 5 : roles.length;
    const chosen = new Map();
    for (const role of roles) {
      if (chosen.size >= limit) break;
      const available = role.map(id => byId.get(id)).filter(exercise => exercise && isAvailable(exercise) && !chosen.has(exercise.id));
      if (!available.length) continue;
      // Rotate alternatives within the same movement pattern and equipment tier.
      const equipped = equipment === 'bodyweight' ? available : available.filter(exercise => isAvailable(exercise, true));
      const options = equipped.length ? equipped : available;
      const exercise = options[variant % options.length];
      const base = getTarget(exercise);
      if (base.mode === 'duration') continue;
      const saved = customTargets[exercise.id];
      const restSec = saved ? base.restSec : primary.has(exercise.id) ? 120 : base.mode === 'hold' ? 60 : 90;
      const target = { ...base, restSec, sets: 1 };
      const desiredSets = saved ? base.sets : minutes >= 20 && primary.has(exercise.id) ? 3 : 2;
      const minimumSlot = strengthSlot(exercise.id, target);
      if (estimatedMinutes([...chosen.values()].map(row => row.slot).concat(minimumSlot)) > workingMinutes) continue;
      chosen.set(exercise.id, { slot: minimumSlot, desiredSets });
    }

    // Allocate a second set across the chosen moves before adding a third.
    for (let sets = 2; sets <= 6; sets += 1) {
      for (const row of chosen.values()) {
        if (sets > row.desiredSets || row.slot.target.sets !== sets - 1) continue;
        const extraMinutes = strengthSlot(row.slot.id, { ...row.slot.target, sets }).durationMin - row.slot.durationMin;
        if (estimatedMinutes([...chosen.values()].map(entry => entry.slot)) + extraMinutes <= workingMinutes + 1e-8) {
          row.slot = strengthSlot(row.slot.id, { ...row.slot.target, sets });
        }
      }
    }
    return [warmup, ...Array.from(chosen.values(), row => row.slot), cooldown].filter(item => byId.has(item.id));
  }

  function alternativesFor(focus, id) {
    const roles = exercisesByFocus[focus] || fullBody;
    return roles.find(role => role.includes(id)) || [];
  }

  function runningDose(minutes) {
    const intervalCount = Math.floor(minutes / 3);
    const extra = Math.round((minutes - 3 * intervalCount) * 10) / 10;
    if (!intervalCount) return `轻松步行 ${extra} 分钟`;
    return `${intervalCount} 轮 ×（慢跑 1 分钟 + 步行 2 分钟）${extra ? `，最后步行 ${extra} 分钟` : ''}`;
  }

  window.TrainingProgram = { makePlan, strengthSlot, transitionMinutes, estimatedMinutes, alternativesFor, runningDose };
})();
