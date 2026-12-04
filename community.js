(() => {
  const element = (id) => document.getElementById(id);
  const scopeButtons = [...document.querySelectorAll('[data-community-scope]')];
  const topicButtons = [...document.querySelectorAll('[data-community-topic]')];
  const topics = {
    canteen: '食堂推荐', nearby: '校园周边', quick: '便利速食',
    checkin: '健身打卡', training: '训练交流', partner: '运动搭子', habits: '生活习惯', other: '随手分享'
  };
  const topicGroups = {
    food: ['canteen', 'nearby', 'quick'],
    fitness: ['checkin', 'training'],
    partners: ['partner'],
    life: ['habits', 'other']
  };
  const groupLabels = { food: '吃饭', fitness: '训练', partners: '找搭子', life: '日常' };
  const foodTopics = new Set(['canteen', 'nearby', 'quick']);
  const sportTopics = new Set(['checkin', 'training', 'partner']);
  const topicPrompts = {
    checkin: ['今天的训练打卡', '记下今天练了什么、训练感受，或一项小进步。'],
    training: ['这次训练有什么想和同学聊的？', '可以分享动作体会、训练计划或具体问题。'],
    partner: ['周末想约一场羽毛球', '说说想做什么运动、适合什么水平，还差几个人。'],
    habits: ['分享一个坚持下来的习惯', '说说你是怎么安排作息、记录饮食或保持运动的。']
  };
  const composer = element('communityComposer');
  const writeDialog = element('communityWriteDialog');
  const detailDialog = element('communityDetail');
  const feed = element('communityFeed');
  const status = element('communityStatus');
  const refresh = element('communityRefresh');
  const write = element('communityWrite');
  const search = element('communitySearch');
  const subtopics = element('communitySubtopics');
  const photoInput = element('communityPhoto');
  const photoPreview = element('communityPhotoPreview');
  const removePhoto = element('communityRemovePhoto');
  const writeStatus = element('communityWriteStatus');
  const postButton = composer.querySelector('button[type=submit]');
  const dateFormat = new Intl.DateTimeFormat('zh-CN', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  const examples = [
    { id: 'noodles', title: '番茄鸡蛋面', topic: 'canteen', imageUrl: './assets/video-meals/03-tomato-egg-noodles.png', body: '可以写写是汤面还是拌面、番茄味浓不浓，再记下食堂楼层和你实付的价格。' },
    { id: 'training-log', title: '我的第一次力量训练打卡', topic: 'checkin', body: '今天在学校健身房完成了计划。下次想记下每组的次数和感受，方便回看。' },
    { id: 'racket-partner', title: '周末想找羽毛球搭子', topic: 'partner', place: '校园体育馆', meetupTime: '周六下午，具体时间可商量', body: '入门水平，想找同学一起打球。感兴趣可以在评论里聊聊。' },
    { id: 'training-chat', title: '你们怎么记录每组训练？', topic: 'training', body: '我想把动作、重量和次数记下来。想看看同学平时会记哪些内容。' },
    { id: 'habit-notes', title: '课多的时候，你们怎么坚持打卡？', topic: 'habits', body: '我试着把记录放在晚饭之后。想听听大家有没有适合课满那几天的小办法。' },
    { id: 'chicken', title: '香煎鸡肉谷物碗', topic: 'nearby', imageUrl: './assets/video-meals/01-chicken-grain.png', body: '推荐一份店里的搭配时，可以告诉同学主食、配菜和肉类有哪些，顺便说说份量。' },
    { id: 'yogurt', title: '水果酸奶碗', topic: 'quick', imageUrl: './assets/video-meals/04-fruit-yogurt.png', body: '分享便利店的组合，可以写下你选的酸奶和水果，提醒同学哪些食材可以替换。' }
  ].map((entry) => ({ ...entry, demo: true, replies: [] }));

  let rooms = {};
  let selected;
  let selectedRoomKey;
  let topic = 'all';
  let subtopic = '';
  let posts = [];
  let generation = 0;
  let listReady = false;
  let pending = Promise.resolve();
  let photo = '';
  let photoVersion = 0;
  let decodingPhoto = false;

  async function requestLocal(room, action, data) {
    const storageKey = `shiheng.community.notes:${room}`;
    const entries = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (action === 'list') return entries;

    if (action === 'delete') {
      const index = entries.findIndex((entry) => entry.id === data.postId);
      if (index >= 0) entries.splice(index, 1);
      else for (const entry of entries) entry.replies = entry.replies.filter((reply) => reply.id !== data.postId);
    } else {
      const created = new Date();
      const entry = {
        id: created.getTime() * 1000 + (crypto.getRandomValues(new Uint16Array(1))[0] % 1000),
        created: created.toISOString(),
        body: data.body,
        mine: true
      };
      if (action === 'reply') {
        const parent = entries.find((entry) => entry.id === data.postId);
        if (!parent) throw new Error('这条笔记已删除。');
        parent.replies = [...parent.replies, entry].slice(-30);
      } else {
        entries.unshift({
          ...entry, title: data.title, topic: data.topic,
          place: data.place?.trim(), meetupTime: data.meetupTime?.trim(),
          price: data.price ? Number(data.price) : null,
          imageUrl: data.photo ? `data:image/jpeg;base64,${data.photo}` : null,
          replies: []
        });
      }
    }
    const retained = entries.slice(0, 60);
    try {
      localStorage.setItem(storageKey, JSON.stringify(retained));
    } catch {
      throw new Error('浏览器存储空间不足。请移除照片或删除旧笔记后重试。');
    }
    return retained;
  }

  function request(room, action, data) {
    const send = async () => {
      if (document.documentElement.dataset.publicDemo === 'true') return requestLocal(room, action, data);
      const response = await fetch('/api/community', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Shiheng-Community': '1' },
        body: JSON.stringify({ room, action, ...data }),
        signal: AbortSignal.timeout(12000)
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !Array.isArray(result.posts)) {
        throw new Error(result.error || '暂时无法读取社区，请稍后刷新。');
      }
      return result.posts;
    };
    const next = pending.then(send);
    pending = next.catch(() => {});
    return next;
  }

  function node(tag, className, value) {
    const child = document.createElement(tag);
    if (className) child.className = className;
    if (value !== undefined) child.textContent = value;
    return child;
  }

  function closeButton(entry, label) {
    const button = node('button', 'text-button', label);
    button.type = 'button';
    button.dataset.communityDelete = String(entry.id);
    return button;
  }

  function heading(entry) {
    return entry.title || entry.body.split('\n')[0].trim().slice(0, 42) || '校园分享';
  }

  function picture(entry, className) {
    const image = node('img', className);
    image.src = entry.imageUrl;
    image.alt = heading(entry);
    image.loading = className === 'community-detail-photo' ? 'eager' : 'lazy';
    return image;
  }

  function entryDetails(entry) {
    const details = node('div', 'community-food-meta');
    if (entry.place) details.append(node('span', 'community-place', entry.place));
    if (entry.meetupTime) details.append(node('span', 'community-meetup-time', entry.meetupTime));
    if (entry.price !== null && entry.price !== undefined) details.append(node('span', 'community-price', `¥${entry.price}`));
    return details;
  }

  function authorLine(entry) {
    const line = node('div', 'community-author');
    line.append(node('strong', '', entry.demo ? '示例笔记' : entry.mine ? '我' : '同学'));
    if (entry.created) {
      const time = node('time', '', dateFormat.format(new Date(entry.created)));
      time.dateTime = entry.created;
      line.append(time);
    }
    return line;
  }

  function groupForTopic(value) {
    return Object.keys(topicGroups).find((key) => topicGroups[key].includes(value || 'other')) || 'life';
  }

  function updateTopicControls() {
    topicButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.communityTopic === topic)));
    const choices = topicGroups[topic] || [];
    subtopics.hidden = choices.length < 2;
    subtopics.replaceChildren();
    if (subtopics.hidden) return;
    for (const choice of ['', ...choices]) {
      const button = node('button', '', choice ? topics[choice] : '不限');
      button.type = 'button';
      button.dataset.communitySubtopic = choice;
      button.setAttribute('aria-pressed', String(choice === subtopic));
      subtopics.append(button);
    }
  }

  function card(entry) {
    const item = node('article', 'community-card');
    item.dataset.communityTheme = groupForTopic(entry.topic);
    if (!entry.imageUrl) item.classList.add('community-card-text');
    const button = node('button', 'community-card-open');
    button.type = 'button';
    button.dataset.communityEntry = String(entry.id);
    if (entry.imageUrl) {
      const cover = node('div', 'community-cover-frame');
      cover.append(picture(entry, 'community-cover'));
      button.append(cover);
    }
    const content = node('div', 'community-card-content');
    content.append(node('span', 'community-topic-tag', topics[entry.topic] || topics.other));
    content.append(node('h3', '', heading(entry)));
    content.append(node('p', 'community-excerpt', entry.body));
    if (entry.place || entry.meetupTime || entry.price != null) content.append(entryDetails(entry));
    const footer = node('div', 'community-card-footer');
    footer.append(authorLine(entry));
    if (!entry.demo) footer.append(node('span', 'community-comment-count', `${entry.replies.length} 条回复`));
    content.append(footer);
    button.append(content);
    item.append(button);
    return item;
  }

  function renderPosts() {
    feed.replaceChildren();
    if (!listReady) return;
    const empty = posts.length === 0;
    const query = search.value.normalize('NFKC').trim().toLowerCase();
    const visible = (empty ? examples : posts).filter((entry) =>
      (topic === 'all' || groupForTopic(entry.topic) === topic)
      && (!subtopic || (entry.topic || 'other') === subtopic)
      && (!query || [entry.title, entry.place, entry.meetupTime, entry.body, topics[entry.topic]]
        .some((field) => field?.normalize('NFKC').toLowerCase().includes(query)))
    );
    if (!visible.length) {
      const emptyState = node('div', 'community-feed-empty');
      const message = query ? `没有找到「${search.value.trim()}」相关的笔记` : `${subtopic ? topics[subtopic] : groupLabels[topic] || '这里'}还没有帖子`;
      const action = node('button', 'outline-button', query ? '清空搜索' : '发一条');
      action.type = 'button';
      action.addEventListener('click', () => {
        if (!query) {
          write.click();
          return;
        }
        search.value = '';
        renderPosts();
        search.focus();
      });
      emptyState.append(node('p', '', message), action);
      feed.append(emptyState);
      return;
    }
    if (empty) feed.append(node('p', 'community-feed-note', '这里展示社区示例。你保存的笔记只在当前浏览器可见。'));
    feed.append(...visible.map(card));
  }

  function showEntry(entry, open = true) {
    const content = element('communityDetailBody');
    const meta = node('div', 'community-detail-meta');
    meta.append(authorLine(entry), entryDetails(entry));
    element('communityDetailTitle').textContent = heading(entry);
    content.replaceChildren();
    if (entry.imageUrl) content.append(picture(entry, 'community-detail-photo'));
    content.append(meta, node('p', 'community-message-text', entry.body));
    if (entry.mine) content.append(closeButton(entry, '删除笔记'));
    if (!entry.demo) {
      const discussion = node('section', 'community-discussion');
      discussion.append(node('h3', '', `回复（${entry.replies.length}）`));
      for (const reply of entry.replies) {
        const item = node('article', 'community-reply');
        item.append(authorLine(reply), node('p', 'community-message-text', reply.body));
        if (reply.mine) item.append(closeButton(reply, '删除回复'));
        discussion.append(item);
      }
      const form = node('form', 'community-reply-form');
      form.dataset.threadId = String(entry.id);
      const input = node('textarea');
      input.name = 'body';
      input.required = true;
      input.rows = 2;
      input.maxLength = 600;
      input.placeholder = '问个问题，或者分享你的经验';
      input.setAttribute('aria-label', '回复这条笔记');
      const feedback = node('p', 'community-form-status');
      feedback.setAttribute('role', 'status');
      const send = node('button', 'primary-button', '发送回复');
      send.type = 'submit';
      form.append(input, feedback, send);
      discussion.append(form);
      content.append(discussion);
    }
    detailDialog.dataset.entryId = String(entry.id);
    if (open && !detailDialog.open) detailDialog.showModal();
  }

  function setPostButton() {
    postButton.disabled = decodingPhoto || composer.dataset.sending === 'true';
  }

  function clearPhoto() {
    photoVersion++;
    photoInput.value = '';
    photoPreview.removeAttribute('src');
    removePhoto.hidden = photoPreview.hidden = true;
    photo = '';
    decodingPhoto = false;
    writeStatus.textContent = '';
    setPostButton();
  }

  async function setPhoto() {
    const file = photoInput.files[0];
    clearPhoto();
    if (!file) return;
    if (file.size > 15 * 1024 * 1024) {
      writeStatus.textContent = '请选择 15 MB 以内的照片。';
      return;
    }
    const version = photoVersion;
    const localUrl = URL.createObjectURL(file);
    const image = new Image();
    image.src = localUrl;
    decodingPhoto = true;
    writeStatus.textContent = '正在处理照片…';
    setPostButton();
    try {
      await image.decode();
      if (version !== photoVersion) return;
      const canvas = document.createElement('canvas');
      const ratio = Math.min(1, 1400 / Math.max(image.naturalWidth, image.naturalHeight));
      canvas.width = Math.max(1, Math.round(image.naturalWidth * ratio));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * ratio));
      const context = canvas.getContext('2d', { alpha: false });
      context.fillStyle = '#fffcf4';
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      let data = canvas.toDataURL('image/jpeg', .83);
      if (data.length > 1066600) data = canvas.toDataURL('image/jpeg', .65);
      if (!data.startsWith('data:image/jpeg;base64,') || data.length > 1066600) throw new Error('image too large');
      photo = data.split(',')[1];
      photoPreview.src = data;
      removePhoto.hidden = photoPreview.hidden = false;
      writeStatus.textContent = '';
    } catch {
      if (version === photoVersion) writeStatus.textContent = '照片无法读取。可以换一张 JPG、PNG 或 WebP。';
    } finally {
      URL.revokeObjectURL(localUrl);
      if (version === photoVersion) {
        decodingPhoto = false;
        setPostButton();
      }
    }
  }

  async function load() {
    const room = rooms[selected];
    if (!room?.key) return;
    const version = ++generation;
    refresh.disabled = write.disabled = true;
    status.textContent = '正在读取笔记…';
    try {
      const result = await request(room.key, 'list');
      if (version !== generation) return;
      posts = result;
      listReady = true;
      renderPosts();
      status.textContent = '';
    } catch (error) {
      if (version === generation) status.textContent = error.message;
    } finally {
      if (version === generation) {
        refresh.disabled = false;
        write.disabled = !listReady;
      }
    }
  }

  async function changeRoomContent(action, data) {
    const room = rooms[selected];
    const result = await request(room.key, action, data);
    if (rooms[selected]?.key === room.key) {
      posts = result;
      listReady = true;
      renderPosts();
    }
    return result;
  }

  function select(scope) {
    const room = rooms[scope];
    const changed = selected !== scope || selectedRoomKey !== room.key;
    selected = scope;
    selectedRoomKey = room.key;
    ++generation;
    if (changed) {
      topic = 'all';
      subtopic = '';
      search.value = '';
    }
    posts = [];
    listReady = false;
    for (const button of scopeButtons) button.setAttribute('aria-pressed', String(button.dataset.communityScope === scope));
    updateTopicControls();
    element('communityRoomTitle').textContent = room.title;
    const hint = element('communityRoomHint');
    hint.textContent = room.hint || '';
    hint.hidden = Boolean(room.key);
    refresh.hidden = element('communityFilters').hidden = !room.key;
    write.textContent = room.key ? '＋ 写笔记' : scope === 'school' ? '设置学校' : '设置城市';
    element('communityProfile').hidden = !room.key;
    write.disabled = false;
    feed.replaceChildren();
    status.textContent = '';
    if (room.key) void load();
  }

  function open({ school, city, schoolKey, cityKey }) {
    const nextRooms = {
      school: {
        key: school ? `school:${schoolKey}` : '',
        title: school ? `${school}社区` : '同校社区',
        hint: '在个人档案填写学校，即可进入同校社区。'
      },
      city: {
        key: city ? `city:${cityKey}` : '',
        title: city ? `${city}大学生社区` : '同城社区',
        hint: '在个人档案填写所在城市，即可进入同城社区。'
      },
      national: { key: 'national', title: '全国大学生社区' }
    };
    const schoolChanged = rooms.school?.key !== nextRooms.school.key;
    rooms = nextRooms;
    select(selected && !schoolChanged && nextRooms[selected].key ? selected : school ? 'school' : city ? 'city' : 'national');
  }

  for (const button of scopeButtons) button.addEventListener('click', () => {
    if (selected !== button.dataset.communityScope) select(button.dataset.communityScope);
  });
  for (const button of topicButtons) button.addEventListener('click', () => {
    if (topic === button.dataset.communityTopic) return;
    topic = button.dataset.communityTopic;
    subtopic = '';
    updateTopicControls();
    renderPosts();
  });
  subtopics.addEventListener('click', (event) => {
    const button = event.target.closest('[data-community-subtopic]');
    if (!button) return;
    subtopic = button.dataset.communitySubtopic;
    for (const item of subtopics.children) item.setAttribute('aria-pressed', String(item === button));
    renderPosts();
  });
  search.addEventListener('input', renderPosts);
  refresh.addEventListener('click', () => void load());

  function updateComposerTopic() {
    const chosen = composer.elements.topic.value;
    const isFood = foodTopics.has(chosen);
    const isSport = sportTopics.has(chosen);
    const isPartner = chosen === 'partner';
    const fields = [
      ['communityPlaceField', isFood || isSport],
      ['communityPriceField', isFood],
      ['communityMeetupField', isPartner]
    ];
    element('communityExtraFields').hidden = !isFood && !isSport;
    for (const [id, show] of fields) {
      const field = element(id);
      field.hidden = !show;
      field.querySelector('input').disabled = !show;
    }
    element('communityPlaceLabel').textContent = isFood ? '店铺或档口（选填）' : isPartner ? '集合地点（选填）' : '训练地点（选填）';
    composer.elements.place.placeholder = isFood ? '如：一食堂二楼面档' : '如：学校体育馆';
    const [titlePrompt, bodyPrompt] = isFood
      ? ['二楼番茄鸡蛋面，热乎又管饱', '聊聊菜品、份量或什么时候去合适。']
      : topicPrompts[chosen] || ['给这条笔记起个标题', '聊聊你想和同学分享的事。'];
    composer.elements.title.placeholder = titlePrompt;
    composer.elements.body.placeholder = bodyPrompt;
    element('communityBodyLabel').textContent = isFood ? '推荐理由' : '内容';
  }

  composer.elements.topic.addEventListener('change', updateComposerTopic);
  write.addEventListener('click', () => {
    if (!rooms[selected]?.key) {
      element('communityProfile').click();
      return;
    }
    element('communityDestination').textContent = `${rooms[selected].title} · 本地体验`;
    if (!composer.elements.title.value && !composer.elements.body.value && !photo && topic !== 'all') {
      composer.elements.topic.value = subtopic || (topic === 'fitness' ? 'training' : topicGroups[topic][0]);
    }
    updateComposerTopic();
    writeDialog.showModal();
  });
  photoInput.addEventListener('change', () => void setPhoto());
  removePhoto.addEventListener('click', clearPhoto);
  for (const button of document.querySelectorAll('[data-community-close]')) {
    button.addEventListener('click', () => button.closest('dialog').close());
  }

  composer.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (postButton.disabled) return;
    const data = Object.fromEntries(new FormData(composer));
    data.title = data.title.trim();
    data.body = data.body.trim();
    if (!data.title || !data.body) {
      writeStatus.textContent = '请填写标题和内容。';
      return;
    }
    composer.dataset.sending = 'true';
    setPostButton();
    writeStatus.textContent = '正在保存…';
    try {
      const result = await changeRoomContent('publish', { ...data, photo });
      topic = groupForTopic(data.topic);
      subtopic = '';
      search.value = '';
      updateTopicControls();
      renderPosts();
      composer.reset();
      clearPhoto();
      writeDialog.close();
      if (result[0]?.mine && result[0].title === data.title) showEntry(result[0]);
      status.textContent = '笔记已保存到此浏览器。';
    } catch (error) {
      writeStatus.textContent = error.message;
    } finally {
      delete composer.dataset.sending;
      setPostButton();
    }
  });

  feed.addEventListener('click', (event) => {
    const button = event.target.closest('[data-community-entry]');
    const entry = (posts.length ? posts : examples).find((item) => String(item.id) === button?.dataset.communityEntry);
    if (entry) showEntry(entry);
  });
  detailDialog.addEventListener('submit', async (event) => {
    const form = event.target.closest('[data-thread-id]');
    if (!form) return;
    event.preventDefault();
    const body = new FormData(form).get('body').trim();
    const postId = Number(form.dataset.threadId);
    const button = form.querySelector('button[type=submit]');
    if (!body || button.disabled) return;
    button.disabled = true;
    try {
      const result = await changeRoomContent('reply', { body, postId });
      const entry = result.find((item) => item.id === postId);
      if (entry && detailDialog.open && detailDialog.dataset.entryId === String(postId)) showEntry(entry, false);
    } catch (error) {
      form.querySelector('[role=status]').textContent = error.message;
    } finally {
      button.disabled = false;
    }
  });
  detailDialog.addEventListener('click', async (event) => {
    const button = event.target.closest('[data-community-delete]');
    if (!button || button.disabled) return;
    const postId = Number(button.dataset.communityDelete);
    const showingId = detailDialog.dataset.entryId;
    if (!window.confirm(postId === Number(showingId) ? '删除这条笔记和它的回复？' : '删除这条回复？')) return;
    button.disabled = true;
    try {
      const result = await changeRoomContent('delete', { postId });
      if (detailDialog.dataset.entryId !== showingId) return;
      const entry = result.find((item) => String(item.id) === showingId);
      if (entry && detailDialog.open) showEntry(entry, false);
      else detailDialog.close();
    } catch (error) {
      button.after(node('span', 'community-form-status', error.message));
    } finally {
      button.disabled = false;
    }
  });

  window.ShiHengCommunity = { open };
})();
