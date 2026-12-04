(() => {
  const portions = [0.5, 1];
  const units = new Intl.NumberFormat('zh-CN', { maximumFractionDigits: 1 });
  const decimal = (value) => units.format(value);

  function requestFor(text, previous) {
    if (/(这周|本周|近[七7]天|最近[七7]天|最近一周).*(复盘|总结|如何|怎么样|怎样|进度|表现|吃|练|体重|过得)|^(周复盘|本周复盘)$/.test(text)) {
      return { kind: 'week', rolling: /(近[七7]天|最近一周)/.test(text) };
    }

    const exactMeal = /(吃什么|吃啥|怎么吃|下一餐|推荐.{0,8}(餐食|晚餐|午饭|晚饭)|(?:晚餐|午餐|早餐|晚饭|午饭).{0,8}(推荐|选什么|补蛋白|吃合适)|还差.{0,12}(热量|蛋白质)|还缺.{0,12}(热量|蛋白质)|(热量|蛋白质).{0,5}还[差缺])/.test(text);
    const caloriesBudget = text.match(/(?:预算|不超过|不超|最多|不高于|限)[ 　]*[¥￥]?[ 　]*([0-9]{1,4}(?:[.][0-9]{1,2})?)|[¥￥][ 　]*([0-9]{1,4}(?:[.][0-9]{1,2})?)|([0-9]{1,4}(?:[.][0-9]{1,2})?)[ 　]*(?:元|块)(?:钱)?/);
    const followUp = previous?.kind === 'meal' && !/(练|运动|跑步|复盘)/.test(text)
      && (caloriesBudget || /素食|吃素|便利店|超市|食堂|鸡肉|高蛋白|蛋白质/.test(text));
    if (!exactMeal && !followUp) return null;
    const scene = /便利店|小卖部/.test(text) ? 'convenience' : /超市/.test(text) ? 'market' : /食堂|校内/.test(text) ? 'campus' : previous?.scene;
    const veget = /素食|吃素|不吃肉/.test(text) ? true : /荤素都行|可以吃肉/.test(text) ? false : previous?.vegetarian;
    return {
      kind: 'meal', scene, vegetarian: veget,
      budget: caloriesBudget ? Number(caloriesBudget.slice(1).find(Boolean)) : previous?.budget,
      protein: /蛋白质|高蛋白|补蛋白|增肌/.test(text) || Boolean(previous?.protein),
      verifyIngredients: /过敏|禁忌|不耐受|忌口|不能吃|病史|糖尿病|肾病/.test(text) || Boolean(previous?.verifyIngredients)
    };
  }

  function weekly({ from, to, meals, training, weights, days }) {
    const inside = (row) => /^\d{4}-\d{2}-\d{2}$/.test(String(row.date)) && row.date >= from && row.date <= to;
    const recordedMeals = meals.filter(inside);
    const loggedDays = new Set(recordedMeals.map((row) => row.date)).size;
    const sum = (key) => recordedMeals.reduce((total, row) => total + (Number(row[key]) || 0), 0);
    const meanLow = loggedDays ? Math.round(sum('totalKcalLow') / loggedDays) : 0;
    const meanHigh = loggedDays ? Math.round(sum('totalKcalHigh') / loggedDays) : 0;
    const meanProtein = loggedDays ? decimal(sum('protein') / loggedDays) : '';
    const trainingEntries = training.filter((row) => inside(row) && !row.demo);
    const weightByDate = new Map();
    for (const row of weights.filter(inside)) {
      const value = Number(row.value);
      if (Number.isFinite(value) && !/演示|样例/.test(row.note || '')) weightByDate.set(row.date, value);
    }
    const measurements = [...weightByDate.entries()].sort(([a], [b]) => a.localeCompare(b));
    let weightNote = '这段时间暂无带日期的体重记录。';
    if (measurements.length === 1) weightNote = `只有 1 天体重记录，最近一次为 ${decimal(measurements[0][1])} kg。`;
    if (measurements.length >= 2) {
      const first = measurements[0][1];
      const last = measurements.at(-1)[1];
      const change = Number((last - first).toFixed(1));
      weightNote = `${measurements.length} 天有记录，${decimal(first)} → ${decimal(last)} kg，首末相差 ${change > 0 ? '+' : ''}${decimal(change)} kg。`;
    }
    return {
      meals: loggedDays ? `${loggedDays}/${days} 天有饮食记录。仅统计有记录的天，平均每天记入 ${energy(meanLow, meanHigh)}、蛋白质 ${meanProtein} g。` : '这段时间还没有饮食记录。',
      training: trainingEntries.length ? `有 ${trainingEntries.length} 次个人训练记录或动作打卡。` : '这段时间还没有个人训练记录。',
      weight: weightNote,
      samples: recordedMeals.some((row) => /样例|演示/.test(row.source || ''))
    };
  }

  function energy(low, high) {
    return `${low === high ? decimal(low) : `${decimal(low)}–${decimal(high)}`} kcal`;
  }

  function scaleFacts(facts, servings) {
    return {
      low: Math.round(facts.low * servings),
      high: Math.round(facts.high * servings),
      protein: Math.round(facts.protein * servings * 10) / 10,
      carbs: Math.round(facts.carbs * servings * 10) / 10,
      fat: Math.round(facts.fat * servings * 10) / 10
    };
  }

  function previewText(facts, servings, totals, proteinReference) {
    const portion = scaleFacts(facts, servings);
    const low = Math.round(totals.kcalLow) + portion.low;
    const high = Math.round(totals.kcalHigh) + portion.high;
    const protein = totals.protein + portion.protein;
    const gap = Math.max(0, proteinReference - protein);
    return {
      portion: `这餐约 ${energy(portion.low, portion.high)} · 蛋白质 ${decimal(portion.protein)} g`,
      after: `记入后今日约 ${energy(low, high)} · 蛋白质 ${decimal(protein)} g${gap > 0 ? `，距参考下限约 ${decimal(gap)} g` : '，达到当前参考下限'}`
    };
  }

  window.NutritionCoach = { portions, requestFor, weekly, energy, decimal, scaleFacts, previewText };
})();
