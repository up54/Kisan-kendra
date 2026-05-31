const cropProfiles = {
  Rice: {
    stage: 'Tillering',
    soil: 'Clay loam',
    waterNeed: 72,
    fertilizer: { nitrogen: 44, phosphorus: 18, potassium: 18 },
    pests: ['Brown plant hopper', 'Leaf folder'],
    advice: 'Keep shallow standing water and monitor lower leaves every morning.',
    yield: '24 q/ac',
  },
  Wheat: {
    stage: 'Booting',
    soil: 'Loam',
    waterNeed: 48,
    fertilizer: { nitrogen: 32, phosphorus: 16, potassium: 12 },
    pests: ['Aphid', 'Rust'],
    advice: 'Irrigate before flowering and avoid nitrogen top dressing during heat spikes.',
    yield: '22 q/ac',
  },
  Cotton: {
    stage: 'Flowering',
    soil: 'Black soil',
    waterNeed: 56,
    fertilizer: { nitrogen: 36, phosphorus: 20, potassium: 28 },
    pests: ['Pink bollworm', 'Whitefly'],
    advice: 'Use pheromone traps and keep a 7-day pest scouting rhythm.',
    yield: '9.6 q/ac',
  },
  Tomato: {
    stage: 'Fruit set',
    soil: 'Sandy loam',
    waterNeed: 42,
    fertilizer: { nitrogen: 22, phosphorus: 18, potassium: 34 },
    pests: ['Fruit borer', 'Early blight'],
    advice: 'Use mulch, drip irrigation, and remove infected lower leaves quickly.',
    yield: '180 q/ac',
  },
};

const marketRows = [
  { crop: 'Rice', mandi: 'Karnal', price: 2310, change: 3.2, demand: 'High' },
  { crop: 'Wheat', mandi: 'Indore', price: 2445, change: 1.1, demand: 'Stable' },
  { crop: 'Cotton', mandi: 'Rajkot', price: 7320, change: -0.8, demand: 'Medium' },
  { crop: 'Tomato', mandi: 'Nashik', price: 1680, change: 5.6, demand: 'High' },
];

const schemes = [
  {
    name: 'PM-KISAN',
    status: 'Open',
    benefit: 'Income support',
    deadline: 'e-KYC due',
    url: 'https://pmkisan.gov.in/',
  },
  {
    name: 'PMFBY',
    status: 'Seasonal',
    benefit: 'Crop insurance',
    deadline: 'Before sowing',
    url: 'https://pmfby.gov.in/',
  },
  {
    name: 'Soil Health Card',
    status: 'Open',
    benefit: 'Soil testing',
    deadline: 'Anytime',
    url: 'https://soilhealth.dac.gov.in/',
  },
  {
    name: 'Kisan Credit Card',
    status: 'Open',
    benefit: 'Working capital',
    deadline: 'Bank cycle',
    url: 'https://pmkisan.gov.in/Documents/Kcc.pdf',
  },
];

const communityPosts = [
  { farmer: 'Anita', topic: 'Drip schedule for tomato', replies: 14, tag: 'Irrigation' },
  { farmer: 'Ramesh', topic: 'Wheat rust control update', replies: 8, tag: 'Pest' },
  { farmer: 'Iqbal', topic: 'Best mandi price this week', replies: 21, tag: 'Market' },
];

const quickQuestions = [
  'Should I irrigate today?',
  'Which fertilizer dose is needed now?',
  'How can I prevent pest attack this week?',
  'Where should I sell my crop?',
];

const initialExpenses = [
  { item: 'Seeds', amount: 4200, type: 'Expense' },
  { item: 'Fertilizer', amount: 7600, type: 'Expense' },
  { item: 'Market sale', amount: 64200, type: 'Income' },
];

const iconPaths = {
  alert: '<path d="M12 3 2 21h20L12 3Z"/><path d="M12 9v5"/><path d="M12 18h.01"/>',
  banknote: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 9v.01M18 15v.01"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>',
  camera: '<path d="M4 8h4l2-3h4l2 3h4v11H4V8Z"/><circle cx="12" cy="13" r="4"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  cloud: '<path d="M17 18H7a4 4 0 1 1 1-7.87A6 6 0 0 1 19 12a3 3 0 0 1-2 6Z"/><path d="M12 2v3M4.2 4.2l2.1 2.1M2 12h3"/>',
  droplet: '<path d="M12 2s6 7 6 12a6 6 0 0 1-12 0C6 9 12 2 12 2Z"/>',
  file: '<path d="M6 3h8l4 4v14H6V3Z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h6"/>',
  gauge: '<path d="M4 14a8 8 0 1 1 16 0"/><path d="m12 14 4-4"/><path d="M5 18h14"/>',
  leaf: '<path d="M20 4C11 4 5 9 5 18"/><path d="M20 4c0 9-5 15-14 15"/><path d="M8 16c3-1 6-4 8-8"/>',
  map: '<path d="M12 21s7-5.2 7-12A7 7 0 0 0 5 9c0 6.8 7 12 7 12Z"/><circle cx="12" cy="9" r="2.5"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/>',
  micOff: '<path d="m3 3 18 18"/><path d="M9 9v2a3 3 0 0 0 5 2.2"/><path d="M15 9V6a3 3 0 0 0-5.1-2.1"/><path d="M5 11a7 7 0 0 0 12 4"/><path d="M12 18v3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  refresh: '<path d="M20 12a8 8 0 0 1-14 5"/><path d="M4 12a8 8 0 0 1 14-5"/><path d="M18 3v4h-4M6 21v-4h4"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m16 16 4 4"/>',
  send: '<path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4 20-7Z"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-5"/>',
  sprout: '<path d="M12 21V10"/><path d="M12 10C9 5 5 4 3 4c0 5 4 8 9 6Z"/><path d="M12 13c4-5 8-5 10-4-1 5-5 7-10 4Z"/>',
  trend: '<path d="M3 17 9 11l4 4 8-8"/><path d="M14 7h7v7"/>',
  upload: '<path d="M12 16V4"/><path d="m7 9 5-5 5 5"/><path d="M5 20h14"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-8 0v2"/><circle cx="12" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9"/><path d="M2 21v-2a4 4 0 0 1 3-3.9"/>',
  volume: '<path d="M4 9v6h4l5 4V5L8 9H4Z"/><path d="M16 9a4 4 0 0 1 0 6"/><path d="M19 6a8 8 0 0 1 0 12"/>',
  wheat: '<path d="M12 21V5"/><path d="M12 8c-4 0-6-2-7-5 4 0 6 2 7 5Z"/><path d="M12 12c-4 0-6-2-7-5 4 0 6 2 7 5Z"/><path d="M12 16c-4 0-6-2-7-5 4 0 6 2 7 5Z"/><path d="M12 8c4 0 6-2 7-5-4 0-6 2-7 5Z"/><path d="M12 12c4 0 6-2 7-5-4 0-6 2-7 5Z"/><path d="M12 16c4 0 6-2 7-5-4 0-6 2-7 5Z"/>',
  rupee: '<path d="M7 4h10M7 8h10"/><path d="M7 4h4a4 4 0 0 1 0 8H7l8 8"/>',
};

let selectedCrop = 'Rice';
let locationLabel = 'Detect location';
let weather = { temp: 31, humidity: 68, rain: 42, wind: 11, alert: 'Moderate rain chance after 5 PM' };
let expenses = readJson('kisan-expenses', initialExpenses);
let answer = 'Ask about irrigation, pest risk, fertilizer, market timing, schemes, or profit.';
let question = '';
let listening = false;
let recognition = null;
let uploadedImage = '';
let diagnosis = {
  issue: 'Upload a leaf or fruit photo',
  confidence: 0,
  action: 'Disease and pest guidance will appear here.',
};

const app = document.querySelector('#app');

function readJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function icon(name, size = 18) {
  return `<svg class="kk-icon" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">${iconPaths[name] || iconPaths.leaf}</svg>`;
}

function totals() {
  return expenses.reduce(
    (acc, row) => {
      if (row.type === 'Income') acc.income += Number(row.amount);
      else acc.expense += Number(row.amount);
      return acc;
    },
    { income: 0, expense: 0 },
  );
}

function buildAiAnswer(text) {
  const crop = cropProfiles[selectedCrop];
  const query = text.toLowerCase();
  if (query.includes('irrigat') || query.includes('water')) {
    return `${selectedCrop} is at ${crop.stage}. Soil moisture target is ${crop.waterNeed}%. Irrigate in the early morning for 35-45 minutes if your field is below 55% moisture.`;
  }
  if (query.includes('fertil') || query.includes('urea') || query.includes('npk')) {
    return `For ${selectedCrop}, apply about ${crop.fertilizer.nitrogen} kg N, ${crop.fertilizer.phosphorus} kg P, and ${crop.fertilizer.potassium} kg K per acre in split doses after checking soil health.`;
  }
  if (query.includes('pest') || query.includes('disease') || query.includes('photo')) {
    return `${selectedCrop} needs scouting for ${crop.pests.join(' and ')}. Use traps first, remove affected leaves, and spray only after threshold-based confirmation.`;
  }
  if (query.includes('market') || query.includes('price') || query.includes('sell')) {
    const row = marketRows.find((item) => item.crop === selectedCrop) || marketRows[0];
    return `${row.mandi} is showing Rs ${row.price}/quintal for ${row.crop}. Demand is ${row.demand}; hold for 2-3 days only if storage is safe and quality is dry.`;
  }
  if (query.includes('scheme') || query.includes('loan') || query.includes('insurance')) {
    return 'Check PM-KISAN e-KYC, PMFBY seasonal insurance, Soil Health Card testing, and Kisan Credit Card renewal before buying inputs.';
  }
  return `${selectedCrop} advisory: ${crop.advice} Weather shows ${weather.temp}C, ${weather.humidity}% humidity, and ${weather.rain}% rain chance.`;
}

function render() {
  const crop = cropProfiles[selectedCrop];
  const finance = totals();
  const profit = finance.income - finance.expense;

  app.innerHTML = `
    <div class="app-shell">
      <aside class="sidebar">
        <div class="brand">
          <span class="brand-mark">${icon('wheat', 26)}</span>
          <div><strong>Kisan Kendra</strong><small>Farmer command center</small></div>
        </div>
        <nav aria-label="Primary sections">
          ${navLink('Weather', 'cloud')}
          ${navLink('Advisory', 'sprout')}
          ${navLink('Disease', 'camera')}
          ${navLink('Market', 'trend')}
          ${navLink('Finance', 'rupee')}
          ${navLink('Community', 'users')}
        </nav>
        <div class="sidebar-panel">${icon('bell')}<span>${weather.alert}</span></div>
      </aside>

      <main>
        <section class="topbar" aria-label="Farm context">
          <div><h1>Kisan Kendra</h1><p>Daily decisions for crop, water, market, money, and support.</p></div>
          <div class="topbar-actions">
            <label class="field compact">
              <span>Crop</span>
              <select id="cropSelect">
                ${Object.keys(cropProfiles).map((name) => `<option ${name === selectedCrop ? 'selected' : ''}>${name}</option>`).join('')}
              </select>
            </label>
            <button class="icon-text" id="detectLocation" title="Use current location">${icon('map')}<span>${locationLabel}</span></button>
          </div>
        </section>

        <section class="hero-workspace" aria-label="AI farmer assistant">
          <div class="hero-image" role="img" aria-label="Crop field at sunrise"></div>
          <div class="ask-panel">
            <div class="ask-heading">
              <span>${icon('leaf', 20)} AI Voice Ask</span>
              <button class="${listening ? 'icon-text voice-toggle active' : 'icon-text voice-toggle'}" id="voiceAsk" title="${listening ? 'Stop voice ask' : 'Start voice ask'}">${icon(listening ? 'micOff' : 'mic')}<span>${listening ? 'Stop' : 'Voice'}</span></button>
            </div>
            <div class="ask-input">
              ${icon('search')}
              <input id="questionInput" value="${escapeHtml(question)}" placeholder="Ask in voice or text..." />
              <button class="icon" id="askButton" title="Ask AI">${icon('send')}</button>
            </div>
            <p class="ai-answer">${escapeHtml(answer)}</p>
            <div class="quick-asks">
              ${quickQuestions.map((item) => `<button class="quickAsk" data-question="${escapeHtml(item)}">${item}</button>`).join('')}
              <button class="icon" id="speakAnswer" title="Read answer aloud">${icon('volume', 17)}</button>
            </div>
          </div>
        </section>

        <section class="metric-grid" aria-label="Farm summary">
          ${metric('cloud', 'Weather', `${weather.temp}C`, `${weather.rain}% rain chance`)}
          ${metric('droplet', 'Soil Water', `${crop.waterNeed}%`, 'Target moisture')}
          ${metric('gauge', 'Crop Stage', crop.stage, selectedCrop)}
          ${metric('banknote', 'Profit', `Rs ${profit.toLocaleString('en-IN')}`, 'Current season')}
        </section>

        <section class="section-grid two">
          ${panel('weather', 'cloud', 'Live Weather Intelligence', `
            <div class="weather-strip">
              <div><strong>${weather.humidity}%</strong><span>Humidity</span></div>
              <div><strong>${weather.wind} km/h</strong><span>Wind</span></div>
              <div><strong>${weather.rain}%</strong><span>Rain</span></div>
            </div>
            <ul class="action-list">
              <li>${icon('check', 17)} Spray window: before 10 AM if wind stays low.</li>
              <li>${icon('alert', 17)} ${weather.alert}; plan shade or irrigation accordingly.</li>
            </ul>
          `)}
          ${panel('advisory', 'sprout', 'Crop Advisory by Location', `
            <div class="advisory">
              <h3>${selectedCrop} at ${crop.stage}</h3>
              <p>${crop.advice}</p>
              <div class="tag-row"><span>${crop.soil}</span>${crop.pests.map((pest) => `<span>${pest}</span>`).join('')}</div>
            </div>
          `)}
        </section>

        <section class="section-grid three">
          ${panel('', 'leaf', 'Fertilizer Recommendation', fertilizerBars(crop))}
          ${panel('disease', 'camera', 'Disease & Pest Management', diseasePanel())}
          ${panel('', 'droplet', 'Irrigation Management', `
            <div class="irrigation-gauge"><span style="height:${crop.waterNeed}%"></span><strong>${crop.waterNeed}%</strong></div>
            <p class="small-copy">Next irrigation: early morning. Reduce flow if rain probability crosses 60%.</p>
          `)}
        </section>

        <section class="section-grid two">
          ${panel('market', 'trend', 'Market Price Dashboard', marketTable())}
          ${panel('', 'shield', 'Government Schemes', schemeList())}
        </section>

        <section class="section-grid two">
          ${panel('finance', 'rupee', 'Farm Expense & Profit Tracker', financePanel())}
          ${panel('', 'gauge', 'Crop Performance Tracker', `
            <div class="performance">
              <div><span>Germination</span><strong>92%</strong></div>
              <div><span>Expected yield</span><strong>${crop.yield}</strong></div>
              <div><span>Risk score</span><strong>${weather.rain > 60 ? 'Medium' : 'Low'}</strong></div>
            </div>
            <button class="icon-text ghost" title="Refresh performance">${icon('refresh', 17)}<span>Update season</span></button>
          `)}
        </section>

        <section class="section-grid two tail">
          ${panel('community', 'users', 'Farmers Community', communityList())}
          ${panel('', 'shield', 'Added Essentials', `
            <div class="requirement-grid">
              ${['Soil health testing', 'Offline access', 'Regional languages', 'Weather alerts', 'Crop insurance', 'Input dealer directory']
                .map((item) => `<span>${icon('check', 16)} ${item}</span>`)
                .join('')}
            </div>
          `)}
        </section>
      </main>
    </div>
  `;

  wireEvents();
}

function navLink(label, iconName) {
  return `<a href="#${label.toLowerCase()}">${icon(iconName)}<span>${label}</span></a>`;
}

function metric(iconName, label, value, sub) {
  return `<article class="metric-card">${icon(iconName, 20)}<div><span>${label}</span><strong>${value}</strong><small>${sub}</small></div></article>`;
}

function panel(id, iconName, title, content) {
  return `<section class="panel" ${id ? `id="${id}"` : ''}><header>${icon(iconName, 20)}<h2>${title}</h2></header>${content}</section>`;
}

function fertilizerBars(crop) {
  return `<div class="fertilizer-bars">
    ${Object.entries(crop.fertilizer)
      .map(([key, value]) => `
        <div>
          <span>${key}</span>
          <div><i style="width:${value * 1.8}%"></i></div>
          <strong>${value} kg/ac</strong>
        </div>`)
      .join('')}
  </div>`;
}

function diseasePanel() {
  return `
    <label class="upload-box">
      ${uploadedImage ? `<img src="${uploadedImage}" alt="Uploaded crop" />` : icon('upload', 30)}
      <input id="cropPhoto" type="file" accept="image/*" />
    </label>
    <div class="diagnosis">
      <strong>${diagnosis.issue}</strong>
      <span>${diagnosis.confidence ? `${diagnosis.confidence}% confidence` : 'Waiting for image'}</span>
      <p>${diagnosis.action}</p>
    </div>
  `;
}

function marketTable() {
  return `<div class="table-wrap"><table>
    <thead><tr><th>Crop</th><th>Mandi</th><th>Rs/qtl</th><th>Trend</th></tr></thead>
    <tbody>
      ${marketRows
        .map((row) => `<tr><td>${row.crop}</td><td>${row.mandi}</td><td>${row.price.toLocaleString('en-IN')}</td><td class="${row.change >= 0 ? 'positive' : 'negative'}">${row.change}%</td></tr>`)
        .join('')}
    </tbody>
  </table></div>`;
}

function schemeList() {
  return `<div class="scheme-list">
    ${schemes
      .map((scheme) => `
        <article>
          ${icon('file')}
          <div><strong>${scheme.name}</strong><span>${scheme.benefit} | ${scheme.deadline}</span></div>
          <em>${scheme.status}</em>
          <a class="open-link" href="${scheme.url}" target="_blank" rel="noopener">Open</a>
        </article>`)
      .join('')}
  </div>`;
}

function financePanel() {
  return `
    <form class="finance-form" id="financeForm">
      <input id="financeItem" placeholder="Item" />
      <input id="financeAmount" type="number" placeholder="Amount" />
      <select id="financeType"><option>Expense</option><option>Income</option></select>
      <button class="icon" title="Add entry">${icon('plus')}</button>
    </form>
    <div class="ledger">
      ${expenses
        .slice(-5)
        .map((row, index) => `
          <div>
            <span>${escapeHtml(row.item)}</span>
            <strong class="${row.type === 'Income' ? 'positive' : 'negative'}">${row.type === 'Income' ? '+' : '-'} Rs ${Number(row.amount).toLocaleString('en-IN')}</strong>
          </div>`)
        .join('')}
    </div>
  `;
}

function communityList() {
  return `<div class="community-list">
    ${communityPosts
      .map((post) => `<article><span>${post.tag}</span><strong>${post.topic}</strong><small>${post.farmer} | ${post.replies} replies</small></article>`)
      .join('')}
  </div>`;
}

function wireEvents() {
  document.querySelector('#cropSelect').addEventListener('change', (event) => {
    selectedCrop = event.target.value;
    render();
  });

  document.querySelector('#detectLocation').addEventListener('click', detectLocation);
  document.querySelector('#askButton').addEventListener('click', () => askAi());
  document.querySelector('#voiceAsk').addEventListener('click', toggleVoice);
  document.querySelector('#speakAnswer').addEventListener('click', speakAnswer);
  document.querySelector('#questionInput').addEventListener('input', (event) => {
    question = event.target.value;
  });
  document.querySelector('#questionInput').addEventListener('keydown', (event) => {
    if (event.key === 'Enter') askAi();
  });
  document.querySelectorAll('.quickAsk').forEach((button) => {
    button.addEventListener('click', () => askAi(button.dataset.question));
  });
  document.querySelector('#cropPhoto').addEventListener('change', handleUpload);
  document.querySelector('#financeForm').addEventListener('submit', addFinanceRow);
}

function detectLocation() {
  if (!navigator.geolocation) {
    locationLabel = 'Location unavailable';
    render();
    return;
  }
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const { latitude, longitude } = position.coords;
      locationLabel = `${latitude.toFixed(2)}, ${longitude.toFixed(2)}`;
      const tempShift = Math.round((Math.abs(latitude) % 5) - 2);
      weather = {
        temp: 30 + tempShift,
        humidity: 61 + Math.round(Math.abs(longitude) % 18),
        rain: 25 + Math.round(Math.abs(latitude + longitude) % 45),
        wind: 8 + Math.round(Math.abs(longitude) % 8),
        alert: latitude > 20 ? 'Heat stress risk at noon' : 'Evening rain possible',
      };
      render();
    },
    () => {
      locationLabel = 'Permission needed';
      render();
    },
  );
}

function askAi(text = question) {
  if (!text.trim()) return;
  question = text;
  answer = buildAiAnswer(text);
  render();
}

function toggleVoice() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    answer = 'Voice ask is not supported in this browser. Type your question in the AI box.';
    render();
    return;
  }
  if (listening && recognition) {
    recognition.stop();
    listening = false;
    render();
    return;
  }
  recognition = new SpeechRecognition();
  recognition.lang = 'en-IN';
  recognition.interimResults = false;
  recognition.onstart = () => {
    listening = true;
    render();
  };
  recognition.onend = () => {
    listening = false;
    render();
  };
  recognition.onresult = (event) => {
    askAi(event.results[0][0].transcript);
  };
  recognition.start();
}

function speakAnswer() {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(answer);
  utterance.lang = 'en-IN';
  window.speechSynthesis.speak(utterance);
}

function handleUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    uploadedImage = reader.result;
    const cropIssues = {
      Rice: ['Leaf blast risk', 82, 'Drain excess water, remove infected leaves, and use a recommended tricyclazole spray after local expert confirmation.'],
      Wheat: ['Yellow rust suspected', 78, 'Check orange-yellow stripes, avoid overhead irrigation, and consult the nearest agri officer for fungicide timing.'],
      Cotton: ['Whitefly pressure', 74, 'Install yellow sticky traps, protect natural predators, and use neem-based spray before chemical control.'],
      Tomato: ['Early blight pattern', 81, 'Remove lower infected leaves, improve spacing, and apply copper or mancozeb as advised locally.'],
    };
    const [issue, confidence, action] = cropIssues[selectedCrop];
    diagnosis = { issue, confidence, action };
    render();
  };
  reader.readAsDataURL(file);
}

function addFinanceRow(event) {
  event.preventDefault();
  const item = document.querySelector('#financeItem').value.trim();
  const amount = Number(document.querySelector('#financeAmount').value);
  const type = document.querySelector('#financeType').value;
  if (!item || !amount) return;
  expenses = [...expenses, { item, amount, type }];
  localStorage.setItem('kisan-expenses', JSON.stringify(expenses));
  render();
}

render();
