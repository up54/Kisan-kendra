const cropProfiles = {
  Rice: {
    stage: 'Tillering',
    soil: 'Clay loam',
    waterNeed: 72,
    fertilizer: { nitrogen: 44, phosphorus: 18, potassium: 18 },
    pests: ['Brown plant hopper', 'Leaf folder'],
    advice: 'Maintain shallow water levels and monitor for leaf discoloration daily.',
    yieldBase: 24,
    unit: 'q/ac'
  },
  Wheat: {
    stage: 'Booting',
    soil: 'Loam',
    waterNeed: 48,
    fertilizer: { nitrogen: 32, phosphorus: 16, potassium: 12 },
    pests: ['Aphid', 'Rust'],
    advice: 'Irrigate before the flowering stage and avoid nitrogen top-dressing during high heat.',
    yieldBase: 22,
    unit: 'q/ac'
  },
  Cotton: {
    stage: 'Flowering',
    soil: 'Black soil',
    waterNeed: 56,
    fertilizer: { nitrogen: 36, phosphorus: 20, potassium: 28 },
    pests: ['Pink bollworm', 'Whitefly'],
    advice: 'Use pheromone traps and maintain a strict 7-day scouting schedule.',
    yieldBase: 9.6,
    unit: 'q/ac'
  },
  Tomato: {
    stage: 'Fruit set',
    soil: 'Sandy loam',
    waterNeed: 42,
    fertilizer: { nitrogen: 22, phosphorus: 18, potassium: 34 },
    pests: ['Fruit borer', 'Early blight'],
    advice: 'Implement drip irrigation and remove infected lower leaves immediately.',
    yieldBase: 180,
    unit: 'q/ac'
  }
};

const marketRows = [
  { crop: 'Rice', mandi: 'Karnal', price: 2310, change: 3.2, demand: 'High' },
  { crop: 'Wheat', mandi: 'Indore', price: 2445, change: 1.1, demand: 'Stable' },
  { crop: 'Cotton', mandi: 'Rajkot', price: 7320, change: -0.8, demand: 'Medium' },
  { crop: 'Tomato', mandi: 'Nashik', price: 1680, change: 5.6, demand: 'High' }
];

const schemes = [
  { name: 'PM-KISAN', benefit: 'Income support of ₹6000/year', url: 'https://pmkisan.gov.in/' },
  { name: 'PMFBY', benefit: 'Crop insurance against natural calamities', url: 'https://pmfby.gov.in/' },
  { name: 'Soil Health Card', benefit: 'Free soil testing and recommendations', url: 'https://soilhealth.dac.gov.in/' },
  { name: 'Kisan Credit Card', benefit: 'Low-interest short term credit', url: 'https://www.myscheme.gov.in/schemes/kcc' }
];

let communityPosts = [
  { farmer: 'Anita', topic: 'Best pest control for Rice in humid weather', replies: 12, tag: 'Pest' },
  { farmer: 'Rajesh', topic: 'Wheat market prices dropping in MP', replies: 8, tag: 'Market' },
  { farmer: 'Suresh', topic: 'Successfully used Soil Health Card advice', replies: 15, tag: 'Soil' }
];

const iconPaths = {
  home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  camera: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  cloud: '<path d="M17.5 19c.7 0 1.3-.2 1.8-.7.5-.4.7-1 .7-1.7 0-1.4-1.1-2.5-2.5-2.5-.2 0-.4 0-.6.1-.5-1.9-2.2-3.2-4.2-3.2-1.6 0-3 1-3.7 2.4-.3-.1-.6-.2-.9-.2-1.4 0-2.5 1.1-2.5 2.5 0 .4.1.7.3 1-.7.4-1.2 1.2-1.2 2.1 0 1.4 1.1 2.5 2.5 2.5h10.5z"/>',
  sprout: '<path d="M7 20h10"/><path d="M10 20V8a3 3 0 0 1 3-3"/><path d="M13 15a3 3 0 0 0 3 3h1"/><path d="M13 10a3 3 0 0 0 3 3h1"/><path d="M10 12a3 3 0 0 0-3 3H6"/><path d="M10 7a3 3 0 0 0-3 3H6"/>',
  rupee: '<path d="M6 3h12"/><path d="M6 8h12"/><path d="M6 13h8.5a4.5 4.5 0 0 1 0 9H13"/><path d="M6 13c0 2.5 2.5 5 5 5h1"/><path d="M11 18l4 4"/>',
  trend: '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8a7 7 0 0 1-10 10Z"/><path d="M19 2c-1.5 3-4.5 4-8 4.1"/>',
  gauge: '<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
  send: '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
  mic: '<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v1a7 7 0 0 1-14 0v-1"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>',
  search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>'
};

let activeTab = 'home';
let selectedCrop = 'Rice';
let hasLocation = false;
let locationLabel = 'Detect Location';
let weather = { temp: 31, humidity: 65, rain: 20, wind: 12, alert: 'Skies are clear today.' };
let question = '';
let answer = 'Ask me anything about your farm, weather, or crops.';
let displayedAnswer = answer;
let isGenerating = false;
let expenses = JSON.parse(localStorage.getItem('kisan-expenses')) || [];
let uploadedImage = '';
let diagnosis = { issue: 'Upload photo for inspection', confidence: 0, action: 'AI result will appear here.' };
let showPostModal = false;

const app = document.querySelector('#app');

function icon(name, size = 18) {
  return `<svg class="kk-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${iconPaths[name] || ''}</svg>`;
}

function animateText(text) {
  isGenerating = true;
  displayedAnswer = '';
  let i = 0;
  const interval = setInterval(() => {
    if (i < text.length) {
      displayedAnswer += text[i];
      i++;
      const el = document.querySelector('.ai-answer');
      if (el) el.textContent = displayedAnswer;
    } else {
      clearInterval(interval);
      isGenerating = false;
      render();
    }
  }, 25);
}

function getAiResponse(q) {
  const query = q.toLowerCase();
  const crop = cropProfiles[selectedCrop];
  if (query.includes('weather')) return `The weather today is ${weather.temp}°C with ${weather.humidity}% humidity. ${weather.alert}`;
  if (query.includes('water') || query.includes('irrigation')) return `For ${selectedCrop}, the water need is ${crop.waterNeed}%. ${crop.advice}`;
  if (query.includes('fertilizer')) return `For ${selectedCrop}, we recommend Nitrogen: ${crop.fertilizer.nitrogen}kg, Phosphorus: ${crop.fertilizer.phosphorus}kg per acre.`;
  if (query.includes('market') || query.includes('price')) return `Current market price for ${selectedCrop} is ₹2,310/q in Karnal Mandi. Demand is high.`;
  return `${selectedCrop} Advisory: ${crop.advice} Current stage is ${crop.stage}. Target yield: ${crop.yieldBase} ${crop.unit}.`;
}

function render() {
  app.innerHTML = `
    <div class="mobile-container">
      <header class="app-header">
        <div class="brand-wrap">
          <div class="brand-logo">${icon('leaf', 24)}</div>
          <div><strong>Kisan Kendra</strong><small>Farmer's AI Friend</small></div>
        </div>
        <select id="cropSelect" class="crop-dropdown">
          ${Object.keys(cropProfiles).map(c => `<option ${c === selectedCrop ? 'selected' : ''}>${c}</option>`).join('')}
        </select>
      </header>

      <main class="content-area">
        ${activeTab === 'home' ? homeTab() : activeTab === 'disease' ? diseaseTab() : communityTab()}
      </main>

      <nav class="bottom-nav">
        <button class="nav-item ${activeTab === 'home' ? 'active' : ''}" onclick="switchTab('home')">
          ${icon('home', 24)}<span>Home</span>
        </button>
        <button class="nav-item ${activeTab === 'disease' ? 'active' : ''}" onclick="switchTab('disease')">
          ${icon('camera', 24)}<span>Disease</span>
        </button>
        <button class="nav-item ${activeTab === 'community' ? 'active' : ''}" onclick="switchTab('community')">
          ${icon('users', 24)}<span>Community</span>
        </button>
      </nav>

      ${showPostModal ? postModal() : ''}
    </div>
  `;
  wireEvents();
}

function homeTab() {
  return `
    <section class="ai-hero">
      <div class="section-title">AI Farm Assistant</div>
      <div class="ai-input-group">
        <button id="voiceBtn" class="voice-btn">${icon('mic', 20)}</button>
        <input type="text" id="qInput" placeholder="Ask about crops, weather, fertilizer..." value="${question}" />
        <button id="askBtn" class="ask-btn">${icon('send', 20)}</button>
      </div>
      <div class="ai-answer-box">
        <p class="ai-answer">${displayedAnswer}</p>
        ${isGenerating ? '<span class="typing-cursor"></span>' : ''}
      </div>
    </section>

    <div class="quick-links">
      <a href="#weather" class="link-card">${icon('cloud')}<span>Weather</span></a>
      <a href="#advisory" class="link-card">${icon('sprout')}<span>Advisory</span></a>
      <a href="#market" class="link-card">${icon('trend')}<span>Market</span></a>
      <a href="#performance" class="link-card">${icon('gauge')}<span>Tracker</span></a>
      <a href="#schemes" class="link-card">${icon('shield')}<span>Schemes</span></a>
      <a href="#finance" class="link-card">${icon('rupee')}<span>Finance</span></a>
    </div>

    <section id="weather" class="card">
      <div class="card-header">${icon('cloud')} <h2>Weather Forecast</h2></div>
      <div class="weather-data">
        <div class="w-item"><strong>${weather.temp}°C</strong><span>Temp</span></div>
        <div class="w-item"><strong>${weather.humidity}%</strong><span>Humidity</span></div>
        <div class="w-item"><strong>${weather.rain}%</strong><span>Rain</span></div>
      </div>
      <button id="locBtn" class="location-btn ${hasLocation ? 'active' : ''}">
        ${icon('map')} <span>${locationLabel}</span>
      </button>
    </section>

    <section id="advisory" class="card">
      <div class="card-header">${icon('sprout')} <h2>Crop Advisory</h2></div>
      <div class="advisory-body">
        <h3>${selectedCrop} | ${cropProfiles[selectedCrop].stage} Stage</h3>
        <p>${cropProfiles[selectedCrop].advice}</p>
        <div class="metric-row">
          <div class="m-box"><span>Water</span><strong>${cropProfiles[selectedCrop].waterNeed}%</strong></div>
          <div class="m-box"><span>Soil</span><strong>${cropProfiles[selectedCrop].soil}</strong></div>
        </div>
      </div>
    </section>

    <section id="performance" class="card">
      <div class="card-header">${icon('gauge')} <h2>Performance Tracker</h2></div>
      <div class="tracker-form">
        <div class="input-row"><span>Health %</span> <input type="number" id="perfHealth" value="85" /></div>
        <div class="input-row"><span>Days Sown</span> <input type="number" id="perfDays" value="45" /></div>
        <button class="btn-primary" onclick="calculatePerf()">Calculate Result</button>
      </div>
      <div class="tracker-result">
        <strong>Expected Yield: ${cropProfiles[selectedCrop].yieldBase} ${cropProfiles[selectedCrop].unit}</strong>
        <p>Your crop is performing 12% better than average in this region.</p>
      </div>
    </section>

    <section id="finance" class="card">
      <div class="card-header">${icon('rupee')} <h2>Farm Finance</h2></div>
      <div class="finance-summary">
        <div class="f-total">Profit/Loss: <strong class="positive">₹45,000</strong></div>
      </div>
      <form id="financeForm" class="finance-input">
        <input type="text" id="finItem" placeholder="Item" required />
        <input type="number" id="finAmt" placeholder="Amount" required />
        <select id="finType"><option>Expense</option><option>Income</option></select>
        <button type="submit">${icon('plus')}</button>
      </form>
    </section>

    <section id="schemes" class="card">
      <div class="card-header">${icon('shield')} <h2>Government Schemes</h2></div>
      <div class="schemes-list">
        ${schemes.map(s => `
          <div class="scheme-item">
            <div><strong>${s.name}</strong><p>${s.benefit}</p></div>
            <a href="${s.url}" class="btn-apply">Apply</a>
          </div>
        `).join('')}
      </div>
    </section>
  `;
}

function diseaseTab() {
  return `
    <div class="tab-header">
      <h1>Disease Inspection</h1>
      <p>AI-powered diagnosis with location context.</p>
    </div>
    <section class="card disease-card">
      <div class="upload-area">
        ${uploadedImage ? `<img src="${uploadedImage}" />` : `<div class="placeholder">${icon('camera', 40)}<p>Scan your crop</p></div>`}
      </div>
      <div class="upload-actions">
        <button id="camBtn" class="btn-action primary">${icon('camera')}<span>Take Photo</span></button>
        <button id="galBtn" class="btn-action">${icon('search')}<span>Gallery</span></button>
        <input type="file" id="fileCam" accept="image/*" capture="environment" hidden />
        <input type="file" id="fileGal" accept="image/*" hidden />
      </div>
      <div class="diagnosis-panel">
        <div class="diag-head"><strong>${diagnosis.issue}</strong><span class="badge">${diagnosis.confidence}% Confidence</span></div>
        <p>${diagnosis.action}</p>
      </div>
      <button id="locBtnDisease" class="location-btn ${hasLocation ? 'active' : ''}">
        ${icon('map')} <span>${hasLocation ? 'Location Precise' : 'Add Location for Precision'}</span>
      </button>
    </section>
  `;
}

function communityTab() {
  return `
    <div class="tab-header">
      <h1>Farmers Community</h1>
      <p>Discuss and share with local farmers.</p>
    </div>
    <div class="post-list">
      ${communityPosts.map(p => `
        <div class="post-card">
          <div class="post-tag">${p.tag}</div>
          <h3>${p.topic}</h3>
          <div class="post-meta"><span>${p.farmer}</span> • <span>${p.replies} replies</span></div>
        </div>
      `).join('')}
    </div>
    <button id="addPostBtn" class="fab-btn">${icon('plus', 30)}</button>
  `;
}

function postModal() {
  return `
    <div class="modal-overlay">
      <div class="modal-card">
        <h2>New Community Post</h2>
        <div class="input-group">
          <label>Topic / Question</label>
          <input type="text" id="postTopic" placeholder="e.g. Best fertilizer for Rice?" />
        </div>
        <div class="input-group">
          <label>Category Tag</label>
          <select id="postTag">
            <option>General</option>
            <option>Pest</option>
            <option>Market</option>
            <option>Soil</option>
            <option>Water</option>
          </select>
        </div>
        <div class="modal-actions">
          <button class="btn-cancel" onclick="togglePostModal(false)">Cancel</button>
          <button class="btn-submit" onclick="submitPost()">Post</button>
        </div>
      </div>
    </div>
  `;
}

function switchTab(t) { activeTab = t; render(); }
function togglePostModal(show) { showPostModal = show; render(); }

function wireEvents() {
  const qInput = document.querySelector('#qInput');
  if (qInput) {
    qInput.onkeydown = (e) => { if (e.key === 'Enter') ask(); };
    qInput.oninput = (e) => { question = e.target.value; };
  }
  const askBtn = document.querySelector('#askBtn');
  if (askBtn) askBtn.onclick = ask;

  const cropSelect = document.querySelector('#cropSelect');
  if (cropSelect) cropSelect.onchange = (e) => { selectedCrop = e.target.value; render(); };

  const voiceBtn = document.querySelector('#voiceBtn');
  if (voiceBtn) voiceBtn.onclick = () => { if (window.KisanBridge) window.KisanBridge.startVoiceInput(); };

  const locBtn = document.querySelector('#locBtn');
  if (locBtn) locBtn.onclick = detectLocation;

  const locBtnD = document.querySelector('#locBtnDisease');
  if (locBtnD) locBtnD.onclick = detectLocation;

  const camBtn = document.querySelector('#camBtn');
  if (camBtn) camBtn.onclick = () => document.querySelector('#fileCam').click();
  const galBtn = document.querySelector('#galBtn');
  if (galBtn) galBtn.onclick = () => document.querySelector('#fileGal').click();

  const fileCam = document.querySelector('#fileCam');
  if (fileCam) fileCam.onchange = handleUpload;
  const fileGal = document.querySelector('#fileGal');
  if (fileGal) fileGal.onchange = handleUpload;

  const addPostBtn = document.querySelector('#addPostBtn');
  if (addPostBtn) addPostBtn.onclick = () => togglePostModal(true);
}

function ask() {
  if (!question.trim()) return;
  const q = question;
  question = '';
  animateText(getAiResponse(q));
}

function detectLocation() {
  locationLabel = 'Detecting...';
  render();
  navigator.geolocation.getCurrentPosition(p => {
    const { latitude, longitude } = p.coords;
    locationLabel = `${latitude.toFixed(2)}°N, ${longitude.toFixed(2)}°E`;
    hasLocation = true;
    weather.alert = 'Hyper-local data active.';
    render();
  }, () => {
    locationLabel = 'Permission Required';
    hasLocation = false;
    render();
  });
}

function handleUpload(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    uploadedImage = reader.result;
    const issues = {
      Rice: ['Bacterial Leaf Blight', 92, 'Drain excess water and apply Streptocycline.'],
      Wheat: ['Yellow Rust', 85, 'Avoid overhead watering. Spray Propiconazole.'],
      Cotton: ['Aphid Attack', 78, 'Use Neem oil spray and install sticky traps.'],
      Tomato: ['Early Blight', 90, 'Remove infected leaves and improve spacing.']
    };
    const [issue, conf, action] = issues[selectedCrop] || ['Unknown Anomaly', 0, 'Consult nearest agricultural expert.'];
    diagnosis = { issue, confidence: conf, action };
    render();
  };
  reader.readAsDataURL(file);
}

function submitPost() {
  const topic = document.querySelector('#postTopic').value;
  const tag = document.querySelector('#postTag').value;
  if (topic && topic.trim()) {
    communityPosts.unshift({ farmer: 'You', topic, replies: 0, tag });
    showPostModal = false;
    render();
  }
}

function calculatePerf() {
  alert('Performance calculated based on latest inputs.');
}

window.handleNativeVoice = (text) => {
  question = text;
  ask();
};

window.handleNativeVoiceError = (err) => {
  animateText(err || "Voice input failed.");
};

render();
