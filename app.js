/* LINGUA MUNDI — interactions. No framework, no build step. */
document.documentElement.classList.add('js');

const DEFAULT_CONTENT = {
  "meta.title": {
    "en": "LINGUA MUNDI — One World. Every Voice. No Borders.",
    "zh": "LINGUA MUNDI — 同一个世界，每一种声音，无关边界。"
  },
  "meta.description": {
    "en": "A global language exchange movement. Chinese speakers teach the world, and the world teaches Chinese speakers. No language, race or skin color divides us.",
    "zh": "一场面向全世界的语言交换运动。中国人教世界，世界教中国人。不分语言、种族与肤色。"
  },
  "brand.sub": {
    "en": "GLOBAL LANGUAGE EXCHANGE",
    "zh": "世界语言交换计划"
  },
  "mission.quote": {
    "en": "NO LANGUAGE.\nNO RACE.\nNO SKIN COLOR.",
    "zh": "不分语言。\n不分种族。\n不分肤色。"
  },
  "mission.sub": {
    "en": "ONLY THE COURAGE TO SAY HELLO.",
    "zh": "只需要开口说一声你好。"
  },
  "mission.caption": {
    "en": "EVERY HUMAN BEING IS INVITED",
    "zh": "诚邀世界上的每一个人"
  },
  "footer.credit": {
    "en": "IMAGERY: UNSPLASH",
    "zh": "图片来源：UNSPLASH"
  },
  "nav.manifesto": {
    "en": "Manifesto",
    "zh": "我们的主张"
  },
  "nav.exchange": {
    "en": "The Exchange",
    "zh": "双向交换"
  },
  "nav.how": {
    "en": "How it works",
    "zh": "如何参与"
  },
  "nav.join": {
    "en": "Join us",
    "zh": "加入我们"
  },
  "hero.kicker": {
    "en": "AN OPEN INVITATION TO EVERY HUMAN BEING",
    "zh": "一封献给世界上每一个人的公开邀请"
  },
  "hero.title": {
    "en": "ONE WORLD.\nEVERY VOICE.\nNO BORDERS.",
    "zh": "同一个世界。\n每一种声音。\n无关边界。"
  },
  "hero.subtitle": {
    "en": "No language. No race. No skin color. If you have a voice, you belong here. Teach what you know, learn what you don't — the whole world is your classroom.",
    "zh": "不分语言，不分种族，不分肤色。只要你有声音，你就属于这里。教你会的，学你不会的——整个世界都是你的课堂。"
  },
  "hero.ctaPrimary": {
    "en": "Join the movement",
    "zh": "加入这场运动"
  },
  "hero.ctaSecondary": {
    "en": "See how it works",
    "zh": "了解如何运作"
  },
  "hero.scroll": {
    "en": "SCROLL TO EXPLORE",
    "zh": "向下探索"
  },
  "marquee.label": {
    "en": "EVERY HELLO MATTERS",
    "zh": "每一声你好，都算数"
  },
  "manifesto.kicker": {
    "en": "01 / OUR MANIFESTO",
    "zh": "01 / 我们的主张"
  },
  "manifesto.title": {
    "en": "LANGUAGE SHOULD\nBRIDGE US,\nNOT DIVIDE US.",
    "zh": "语言应该\n连接我们，\n而不是分割我们。"
  },
  "manifesto.body": {
    "en": "We started with one simple belief: the ability to speak another language should never be a privilege, and no accent should ever be a reason to be left out. This project is not a school, not an app, and not a competition. It is a meeting place.",
    "zh": "我们的出发点很简单：会说另一种语言，不该是一种特权；任何一种口音，都不该成为被排斥的理由。这个项目不是学校，不是软件，也不是比赛。它是一处相遇的地方。"
  },
  "manifesto.p1.title": {
    "en": "Every accent is equal",
    "zh": "每一种口音都平等"
  },
  "manifesto.p1.body": {
    "en": "Your mother tongue carries a whole way of seeing the world. It is not a hierarchy — it is a gift you already hold.",
    "zh": "你的母语带着一整套看待世界的方式。它没有高低之分，它是你已经拥有的礼物。"
  },
  "manifesto.p2.title": {
    "en": "No color, no race, no border",
    "zh": "无关肤色、种族与国界"
  },
  "manifesto.p2.body": {
    "en": "We pair people by curiosity, not by passport. Who you are is exactly what makes the exchange worth having.",
    "zh": "我们按好奇心配对，而不是按护照。你是谁，正是这段交流值得发生的原因。"
  },
  "manifesto.p3.title": {
    "en": "Everyone teaches, everyone learns",
    "zh": "人人皆师，人人皆学"
  },
  "manifesto.p3.body": {
    "en": "You do not need to be fluent to begin. You only need to show up, say hello, and stay curious.",
    "zh": "你不需要流利才能开始。你只需要出现，说声你好，并保持好奇。"
  },
  "exchange.kicker": {
    "en": "02 / THE EXCHANGE",
    "zh": "02 / 双向交换"
  },
  "exchange.title": {
    "en": "TWO DIRECTIONS.\nONE CONVERSATION.",
    "zh": "两个方向，\n一场对话。"
  },
  "exchange.leftTag": {
    "en": "FOR THE WORLD",
    "zh": "献给世界"
  },
  "exchange.leftTitle": {
    "en": "Learn Chinese",
    "zh": "学习中文"
  },
  "exchange.leftBody": {
    "en": "Meet Mandarin through real people, not just apps. Discover the stories, humor and humanity behind the characters.",
    "zh": "通过真实的人，而不只是软件，去认识中文。发现汉字背后的故事、幽默与温度。"
  },
  "exchange.rightTag": {
    "en": "FOR CHINA",
    "zh": "献给中国"
  },
  "exchange.rightTitle": {
    "en": "Learn the world",
    "zh": "学习世界"
  },
  "exchange.rightBody": {
    "en": "English, Spanish, French, Arabic, Japanese — every voice on Earth. Practice with natives who are learning Chinese too.",
    "zh": "英语、西班牙语、法语、阿拉伯语、日语——世界上的每一种声音。和同样在学中文的母语者一起练习。"
  },
  "exchange.center": {
    "en": "NOT A TRANSACTION. A MUTUAL EXCHANGE.",
    "zh": "不是交易，而是彼此交换。"
  },
  "how.kicker": {
    "en": "03 / HOW IT WORKS",
    "zh": "03 / 如何运作"
  },
  "how.title": {
    "en": "THREE STEPS\nTO A CONVERSATION.",
    "zh": "三步，\n开启一场对话。"
  },
  "how.s1.title": {
    "en": "Tell us your languages",
    "zh": "告诉我们你的语言"
  },
  "how.s1.body": {
    "en": "What you speak, what you are learning, and where in the world you are.",
    "zh": "你会说什么，正在学什么，以及你身在世界的哪个角落。"
  },
  "how.s2.title": {
    "en": "We find your match",
    "zh": "我们为你找到搭档"
  },
  "how.s2.body": {
    "en": "A real person whose native language is what you want to learn — and who wants to learn yours.",
    "zh": "一个真实的人：他的母语正是你想学的，而他也想学你的母语。"
  },
  "how.s3.title": {
    "en": "Start talking",
    "zh": "开始对话"
  },
  "how.s3.body": {
    "en": "Thirty minutes each. Half in Chinese, half in your partner's language. That is the whole rule.",
    "zh": "每人三十分钟，一半说中文，一半说搭档的语言。规则就这么简单。"
  },
  "how.note": {
    "en": "No fees. No perfect accent required. No one is too far away.",
    "zh": "不收费，不需要完美口音，也没有谁太遥远。"
  },
  "numbers.n1.value": {
    "en": "1",
    "zh": "1"
  },
  "numbers.n1.label": {
    "en": "PLANET",
    "zh": "个地球"
  },
  "numbers.n2.value": {
    "en": "7,000+",
    "zh": "7000+"
  },
  "numbers.n2.label": {
    "en": "LANGUAGES",
    "zh": "种语言"
  },
  "numbers.n3.value": {
    "en": "0",
    "zh": "0"
  },
  "numbers.n3.label": {
    "en": "BORDERS",
    "zh": "条边界"
  },
  "numbers.n4.value": {
    "en": "∞",
    "zh": "∞"
  },
  "numbers.n4.label": {
    "en": "CONVERSATIONS",
    "zh": "场对话"
  },
  "invite.kicker": {
    "en": "04 / THE INVITATION",
    "zh": "04 / 邀请"
  },
  "invite.title": {
    "en": "THE WORLD IS\nWAITING TO\nHEAR YOU.",
    "zh": "世界正等着\n听见\n你的声音。"
  },
  "invite.body": {
    "en": "This is an open invitation to every human being, in every country, in every language. All you need to do is say hello — the rest can be figured out together.",
    "zh": "这是一封写给每一个国家、每一种语言里每一个人的公开邀请。你只需要说一声你好，其余的我们可以一起慢慢来。"
  },
  "invite.cta": {
    "en": "Say hello",
    "zh": "说声你好"
  },
  "contact.email": "2703517782@qq.com",
  "contact.kicker": {
    "en": "05 / GET IN TOUCH",
    "zh": "05 / 联系我们"
  },
  "contact.title": {
    "en": "WRITE TO US.\nANY LANGUAGE WELCOME.",
    "zh": "给我们写信。\n任何语言都欢迎。"
  },
  "contact.body": {
    "en": "Join the project, propose a partner, or just introduce yourself. Every message is read by a real person.",
    "zh": "加入项目、推荐搭档，或者只是介绍一下你自己。每一封来信，都会有真实的人认真阅读。"
  },
  "contact.note": {
    "en": "WE REPLY TO EVERY MESSAGE",
    "zh": "每一封来信我们都会回复"
  },
  "contact.cta": {
    "en": "Fill in the join form",
    "zh": "填写参与表单"
  },
  "footer.tagline": {
    "en": "One world. Every voice. No borders.",
    "zh": "同一个世界，每一种声音，无关边界。"
  },
  "footer.note": {
    "en": "An open language exchange for all of humanity.",
    "zh": "一场属于全人类的开放语言交换。"
  },
  "footer.rights": {
    "en": "ALL VOICES WELCOME",
    "zh": "欢迎每一种声音"
  },
  "consult.title": {
    "en": "JOIN THE EXCHANGE",
    "zh": "加入语言交换"
  },
  "consult.subtitle": {
    "en": "Tell us a little about yourself. A real person will read every word and get back to you.",
    "zh": "简单介绍一下你自己。每一句话都会有真实的人阅读，并回复你。"
  },
  "consult.name": {
    "en": "Your name",
    "zh": "你的名字"
  },
  "consult.namePh": {
    "en": "How should we call you?",
    "zh": "我们该怎么称呼你？"
  },
  "consult.email": {
    "en": "Your email",
    "zh": "你的邮箱"
  },
  "consult.emailPh": {
    "en": "you@example.com",
    "zh": "you@example.com"
  },
  "consult.country": {
    "en": "Where are you from?",
    "zh": "你来自哪里？"
  },
  "consult.countryPh": {
    "en": "Country or city",
    "zh": "国家或城市"
  },
  "consult.speak": {
    "en": "Languages you speak",
    "zh": "你会说的语言"
  },
  "consult.speakPh": {
    "en": "e.g. Chinese, English",
    "zh": "例如：中文、英语"
  },
  "consult.learn": {
    "en": "Languages you want to learn",
    "zh": "你想学的语言"
  },
  "consult.learnPh": {
    "en": "e.g. Spanish, Mandarin",
    "zh": "例如：西班牙语、中文"
  },
  "consult.message": {
    "en": "Anything else you'd like to share",
    "zh": "还有什么想告诉我们的"
  },
  "consult.messagePh": {
    "en": "Say hello in any language...",
    "zh": "用任何语言说声你好……"
  },
  "consult.submit": {
    "en": "Send my hello",
    "zh": "送出我的问候"
  },
  "consult.back": {
    "en": "Back to home",
    "zh": "返回首页"
  },
  "consult.privacy": {
    "en": "Your details are used only to connect you with a language partner.",
    "zh": "你的信息只用于为你匹配语言搭档。"
  },
  "thankyou.title": {
    "en": "HELLO RECEIVED.",
    "zh": "收到你的问候了。"
  },
  "thankyou.body": {
    "en": "Your voice is now part of this world. We will read your message and get in touch soon.",
    "zh": "你的声音，已经成为这个世界的一部分。我们会认真读你的来信，并尽快联系你。"
  },
  "thankyou.back": {
    "en": "Back to the beginning",
    "zh": "回到最初的地方"
  }
}

const state = {
  lang: localStorage.getItem('lm-lang') === 'zh' ? 'zh' : 'en',
  content: DEFAULT_CONTENT || {}
};

function t(key) {
  const value = state.content[key];
  if (value == null) return '';
  if (typeof value === 'string') return value;
  return value[state.lang] || value.en || '';
}

function renderSplit(el, text) {
  el.textContent = '';
  let index = 0;
  text.split('\n').forEach((line) => {
    const row = document.createElement('span');
    row.className = 'hero-line';
    Array.from(line).forEach((ch) => {
      const span = document.createElement('span');
      span.className = 'char';
      span.style.setProperty('--i', String(index++));
      span.textContent = ch === ' ' ? '\u00a0' : ch;
      row.appendChild(span);
    });
    el.appendChild(row);
  });
}

function applyContent() {
  document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
  document.body.classList.toggle('lang-zh', state.lang === 'zh');

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const value = t(el.dataset.i18n);
    if (!value) return;
    if (el.hasAttribute('data-split')) renderSplit(el, value);
    else el.textContent = value;
  });

  document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
    const value = t(el.dataset.i18nPh);
    if (value) el.placeholder = value;
  });

  const meta = document.querySelector('[data-i18n-meta]');
  if (meta) meta.setAttribute('content', t(meta.dataset.i18nMeta));

  document.querySelectorAll('[data-lang]').forEach((btn) => {
    const active = btn.dataset.lang === state.lang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

async function loadContent() {
  try {
    const response = await fetch('content.json', { cache: 'no-store' });
    if (response.ok) state.content = { ...state.content, ...(await response.json()) };
  } catch (error) {
    /* Opened from disk: embedded defaults keep the page working. */
  }
  applyContent();
}

document.querySelectorAll('[data-lang]').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.lang = btn.dataset.lang;
    localStorage.setItem('lm-lang', state.lang);
    applyContent();
  });
});

// Navigation depth state
const nav = document.getElementById('nav');
if (nav) {
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// Scroll reveals
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && revealItems.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px' });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('in'));
}

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

/* ------------------------------------------------------------
   Globe network — orthographic projection, rotating wireframe,
   city nodes and travelling connection arcs.
   ------------------------------------------------------------ */
function initGlobe() {
  const canvas = document.getElementById('globe');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DEG = Math.PI / 180;
  const cities = [
    { lat: 39.9, lon: 116.4 }, { lat: 31.2, lon: 121.5 },
    { lat: 40.7, lon: -74.0 }, { lat: 51.5, lon: -0.1 },
    { lat: 48.9, lon: 2.35 }, { lat: 40.4, lon: -3.7 },
    { lat: 35.7, lon: 139.7 }, { lat: 37.6, lon: 127.0 },
    { lat: 28.6, lon: 77.2 }, { lat: 25.2, lon: 55.3 },
    { lat: 55.8, lon: 37.6 }, { lat: 30.0, lon: 31.2 },
    { lat: 6.5, lon: 3.4 }, { lat: -1.3, lon: 36.8 },
    { lat: -33.9, lon: 18.4 }, { lat: -26.2, lon: 28.0 },
    { lat: -23.5, lon: -46.6 }, { lat: -34.6, lon: -58.4 },
    { lat: 19.4, lon: -99.1 }, { lat: 43.7, lon: -79.4 },
    { lat: 34.1, lon: -118.2 }, { lat: 49.3, lon: -123.1 },
    { lat: 52.5, lon: 13.4 }, { lat: 41.0, lon: 28.9 },
    { lat: 13.8, lon: 100.5 }, { lat: -6.2, lon: 106.8 },
    { lat: 1.3, lon: 103.8 }, { lat: -36.8, lon: 174.8 },
    { lat: -33.9, lon: 151.2 }, { lat: 64.1, lon: -21.9 }
  ];
  const arcs = [
    [0, 2], [1, 3], [0, 4], [2, 8], [3, 13], [5, 17],
    [6, 0], [7, 1], [10, 12], [11, 9], [14, 4], [18, 0],
    [19, 2], [25, 1], [29, 20], [24, 27], [22, 10], [16, 13]
  ];

  let W = 1, H = 1, cx = 0, cy = 0, R = 1;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(1, rect.width);
    H = Math.max(1, rect.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cx = W * 0.56;
    cy = H * 0.5;
    R = Math.min(W * 0.33, H * 0.41);
  }

  function project(lat, lon, rot) {
    const phi = lat * DEG;
    const lambda = (lon + rot) * DEG;
    const cosPhi = Math.cos(phi);
    return {
      x: cx + cosPhi * Math.sin(lambda) * R,
      y: cy - Math.sin(phi) * R,
      z: cosPhi * Math.cos(lambda)
    };
  }

  function strokeSegments(samples, rot, alpha) {
    ctx.beginPath();
    let drawing = false;
    for (let i = 0; i < samples.length; i++) {
      const p = project(samples[i][0], samples[i][1], rot);
      if (p.z > 0.02) {
        if (drawing) ctx.lineTo(p.x, p.y);
        else { ctx.moveTo(p.x, p.y); drawing = true; }
      } else {
        drawing = false;
      }
    }
    ctx.strokeStyle = `rgba(120, 176, 174, ${alpha})`;
    ctx.lineWidth = 0.7;
    ctx.stroke();
  }

  function draw(now) {
    ctx.clearRect(0, 0, W, H);
    const rot = reduced ? 18 : (now * 0.0055) % 360;

    // Instrument ring and ticks
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(201, 162, 39, 0.20)';
    ctx.lineWidth = 1;
    ctx.stroke();
    for (let a = 0; a < 360; a += 6) {
      const rad = a * DEG;
      const long = a % 30 === 0;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(rad) * (R + 4), cy + Math.sin(rad) * (R + 4));
      ctx.lineTo(cx + Math.cos(rad) * (R + (long ? 13 : 8)), cy + Math.sin(rad) * (R + (long ? 13 : 8)));
      ctx.strokeStyle = long ? 'rgba(201, 162, 39, 0.38)' : 'rgba(201, 162, 39, 0.16)';
      ctx.stroke();
    }

    // Wireframe grid
    for (let lon = -180; lon < 180; lon += 30) {
      const samples = [];
      for (let lat = -90; lat <= 90; lat += 5) samples.push([lat, lon]);
      strokeSegments(samples, rot, 0.16);
    }
    for (let lat = -60; lat <= 60; lat += 30) {
      const samples = [];
      for (let lon = -180; lon <= 180; lon += 5) samples.push([lat, lon]);
      strokeSegments(samples, rot, 0.13);
    }

    // Connection arcs with travelling light
    arcs.forEach((pair, i) => {
      const a = project(cities[pair[0]].lat, cities[pair[0]].lon, rot);
      const b = project(cities[pair[1]].lat, cities[pair[1]].lon, rot);
      if (a.z <= 0.04 || b.z <= 0.04) return;
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2;
      const dx = mx - cx;
      const dy = my - cy;
      const len = Math.hypot(dx, dy) || 1;
      const lift = Math.min(R * 0.26, 70);
      const qx = mx + (dx / len) * lift;
      const qy = my + (dy / len) * lift;
      const strength = Math.min(a.z, b.z);

      const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
      grad.addColorStop(0, `rgba(90, 169, 166, ${0.05 + strength * 0.30})`);
      grad.addColorStop(1, `rgba(230, 201, 106, ${0.05 + strength * 0.34})`);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.quadraticCurveTo(qx, qy, b.x, b.y);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1;
      ctx.stroke();

      if (!reduced) {
        const tPos = ((now * (0.000045 + (i % 3) * 0.000012)) + i * 0.19) % 1;
        const inv = 1 - tPos;
        const px = inv * inv * a.x + 2 * inv * tPos * qx + tPos * tPos * b.x;
        const py = inv * inv * a.y + 2 * inv * tPos * qy + tPos * tPos * b.y;
        ctx.beginPath();
        ctx.arc(px, py, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(240, 216, 145, ${0.35 + strength * 0.55})`;
        ctx.shadowColor = 'rgba(230, 201, 106, 0.9)';
        ctx.shadowBlur = 9;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    });

    // City nodes
    cities.forEach((city, i) => {
      const p = project(city.lat, city.lon, rot);
      if (p.z <= 0.02) return;
      const radius = 1.1 + p.z * 1.5;
      ctx.beginPath();
      ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
      ctx.fillStyle = i % 3 === 0
        ? `rgba(230, 201, 106, ${0.45 + p.z * 0.5})`
        : `rgba(140, 205, 200, ${0.35 + p.z * 0.45})`;
      ctx.fill();
    });

    if (!reduced) requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener('resize', resize);
  requestAnimationFrame(draw);
}

initGlobe();
loadContent();
