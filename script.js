// ══════════════════════════════════════════════════════════════════
// STUDENT PORTAL — standalone JS
// ══════════════════════════════════════════════════════════════════

// Student page map
const studentPages = {
  'home':              'page-home',
  'projects':          'page-projects',
  'advisors':          'page-advisors',
  'login':             'page-login',
  'signup':            'page-signup',
  'dashboard':         'page-dashboard',
  'project-detail':    'page-project-detail',
  'create-project':    'page-create-project',
  'project-published': 'page-project-published',
  'profile':           'page-profile',
};

// ─── SHOW PAGE ────────────────────────────────────────────────────
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const el = document.getElementById(id);
  if (el) { el.classList.add('active'); window.scrollTo(0, 0); }
}

function showToast(msg) {
  const toast = document.createElement('div');
  toast.textContent = msg;
  toast.style.cssText = 'position:fixed;bottom:28px;left:50%;transform:translateX(-50%);background:#1f2937;color:#fff;padding:12px 24px;border-radius:999px;font-size:14px;font-weight:500;z-index:9999;box-shadow:0 4px 16px rgba(0,0,0,0.18);transition:opacity 0.4s;';
  document.body.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 400); }, 2500);
}

// ─── PROJECT DATA ─────────────────────────────────────────────────
const projectsData = {
  chatbot: {
    title: 'AI-Powered Student Assistant Chatbot',
    type: 'tubitak', typeLabel: 'TÜBİTAK',
    authorInitial: 'A', authorColor: '#1f1f2e', authorName: 'Abdallah Zubairu', postedDate: 'Posted 15/01/2026',
    about: 'Developing an intelligent chatbot system that helps students with course selection, academic planning, and campus navigation using natural language processing and machine learning algorithms.',
    skills: ['Python','TensorFlow','NLP','React','Node.js'],
    roles: [{icon:'👤',name:'Backend Developer',status:'Position Open'},{icon:'🤖',name:'ML Engineer',status:'Position Open'},{icon:'💻',name:'Frontend Developer',status:'Position Open'}],
    advisor: {name:'Prof. Dr. Kristin',dept:'Software Engineering'},
    teamMembers: [{initial:'A',color:'#1f1f2e',name:'Abdallah Zubairu',role:'Project Leader · Backend Developer',isLeader:true},{initial:'Z',color:'#4f46e5',name:'Zeynep Kaya',role:'Frontend Developer'},{initial:'A',color:'#059669',name:'Ali Yıldız',role:'ML Engineer'}],
    timeline: [{done:true,title:'Project Kickoff',desc:'Jan 15, 2026 — Team formed, requirements gathered'},{done:true,title:'Design Phase',desc:'Feb 1, 2026 — Architecture and UI mockups completed'},{done:false,active:true,title:'Development (In Progress)',desc:'Feb 15 – Mar 1, 2026'},{done:false,title:'Testing & Review',desc:'Mar 1–15, 2026'}],
    teamSize:'4/6', teamMax:6, teamCurrent:4, deadline:'01/03/2026', budget:'₺25,000', status:'recruiting', interested:24
  },
  energy: {
    title: 'Smart Campus Energy Management System',
    type: 'teknofest', typeLabel: 'Teknofest',
    authorInitial: 'Z', authorColor: '#7c3aed', authorName: 'Zeynep Kaya', postedDate: 'Posted 20/01/2026',
    about: 'Creating an IoT-based energy monitoring and optimization system for university buildings. The system tracks energy consumption patterns and provides intelligent recommendations for energy savings.',
    skills: ['IoT','Arduino','Python','Data Analytics','MATLAB'],
    roles: [{icon:'⚡',name:'IoT Engineer',status:'Position Open'},{icon:'📊',name:'Data Scientist',status:'Position Open'},{icon:'💻',name:'Backend Developer',status:'Filled'}],
    advisor: {name:'Prof. Dr. Mehmet Şahin',dept:'Electrical Engineering'},
    teamMembers: [{initial:'Z',color:'#7c3aed',name:'Zeynep Kaya',role:'Project Leader · IoT Engineer',isLeader:true},{initial:'A',color:'#2563eb',name:'Ahmet Çelik',role:'Backend Developer'},{initial:'M',color:'#059669',name:'Murat Demir',role:'Hardware Specialist'}],
    timeline: [{done:true,title:'Project Kickoff',desc:'Jan 20, 2026'},{done:true,title:'Hardware Setup',desc:'Feb 5, 2026'},{done:false,active:true,title:'Data Collection (In Progress)',desc:'Feb 15 – Mar 15, 2026'},{done:false,title:'Analysis & Report',desc:'Apr 1–15, 2026'}],
    teamSize:'3/5', teamMax:5, teamCurrent:3, deadline:'15/04/2026', budget:'₺18,000', status:'recruiting', interested:17
  },
  ecommerce: {
    title: 'E-Commerce Platform Development',
    type: 'course', typeLabel: 'Course Project',
    authorInitial: 'A', authorColor: '#059669', authorName: 'Ali Yıldız', postedDate: 'Posted 10/01/2026',
    about: 'Building a full-stack e-commerce platform with modern features including user authentication, product catalog, shopping cart, payment integration, and admin dashboard.',
    skills: ['React','Node.js','MongoDB','Express'],
    roles: [{icon:'🎨',name:'Frontend Developer',status:'Filled'},{icon:'🗄️',name:'Backend Developer',status:'Filled'},{icon:'💾',name:'Database Admin',status:'Filled'},{icon:'📱',name:'UI/UX Designer',status:'Filled'}],
    advisor: {name:'Dr. Fatima Çelik',dept:'Software Engineering'},
    teamMembers: [{initial:'A',color:'#059669',name:'Ali Yıldız',role:'Project Leader · Backend Developer',isLeader:true},{initial:'S',color:'#dc2626',name:'Selin Aydın',role:'Frontend Developer'},{initial:'K',color:'#4f46e5',name:'Kerim Öz',role:'Database Admin'},{initial:'B',color:'#f59e0b',name:'Buse Yılmaz',role:'UI/UX Designer'}],
    timeline: [{done:true,title:'Project Kickoff',desc:'Jan 10, 2026'},{done:true,title:'Design Phase',desc:'Jan 20, 2026'},{done:true,title:'Development',desc:'Feb 1–20, 2026'},{done:false,active:true,title:'Final Review (In Progress)',desc:'Feb 20–28, 2026'}],
    teamSize:'4/4', teamMax:4, teamCurrent:4, deadline:'28/02/2026', budget:'₺5,000', status:'full', interested:9
  },
  'ecommerce-omar': {
    title: 'E-Commerce Platform Development',
    type: 'course', typeLabel: 'Course Project',
    authorInitial: 'O', authorColor: '#0891b2', authorName: 'Omar Ashtewi', postedDate: 'Posted 10/01/2026',
    about: 'Building a full-stack e-commerce platform with modern features.',
    skills: ['React','Node.js','MongoDB','Express'],
    roles: [{icon:'🎨',name:'Frontend Developer',status:'Filled'},{icon:'🗄️',name:'Backend Developer',status:'Filled'}],
    advisor: {name:'Dr. Fatima Çelik',dept:'Software Engineering'},
    teamMembers: [{initial:'O',color:'#0891b2',name:'Omar Ashtewi',role:'Project Leader · Backend Developer',isLeader:true}],
    timeline: [{done:true,title:'Project Kickoff',desc:'Jan 10, 2026'},{done:false,active:true,title:'Final Review (In Progress)',desc:'Feb 20–28, 2026'}],
    teamSize:'4/4', teamMax:4, teamCurrent:4, deadline:'28/02/2026', budget:'₺5,000', status:'full', interested:9
  },
  blockchain: {
    title: 'Blockchain-Based Academic Credential System',
    type: 'tubitak', typeLabel: 'TÜBİTAK',
    authorInitial: 'E', authorColor: '#dc2626', authorName: 'Elif Arslan', postedDate: 'Posted 25/01/2026',
    about: 'Developing a decentralized system for storing and verifying academic credentials using blockchain technology.',
    skills: ['Blockchain','Solidity','Web3.js','React','Node.js'],
    roles: [{icon:'⛓️',name:'Blockchain Developer',status:'Position Open'},{icon:'💻',name:'Frontend Developer',status:'Position Open'},{icon:'🔐',name:'Security Expert',status:'Position Open'}],
    advisor: {name:'Prof. Dr. Hasan Aydın',dept:'Computer Science'},
    teamMembers: [{initial:'E',color:'#dc2626',name:'Elif Arslan',role:'Project Leader · Smart Contract Dev',isLeader:true},{initial:'O',color:'#7c3aed',name:'Onur Kılıç',role:'Backend Developer'}],
    timeline: [{done:true,title:'Project Kickoff',desc:'Jan 25, 2026'},{done:false,active:true,title:'Smart Contract Dev (In Progress)',desc:'Feb 10 – Mar 20, 2026'},{done:false,title:'Frontend Integration',desc:'Apr 1–20, 2026'},{done:false,title:'Testing & Audit',desc:'Apr 20 – May 1, 2026'}],
    teamSize:'2/5', teamMax:5, teamCurrent:2, deadline:'01/05/2026', budget:'₺30,000', status:'recruiting', interested:31
  },
  drone: {
    title: 'Autonomous Drone Navigation System',
    type: 'teknofest', typeLabel: 'Teknofest',
    authorInitial: 'A', authorColor: '#2563eb', authorName: 'Ahmet Çelik', postedDate: 'Posted 05/01/2026',
    about: 'Building an autonomous drone system capable of obstacle detection, path planning, and delivery operations.',
    skills: ['Computer Vision','ROS','Python','C++','TensorFlow'],
    roles: [{icon:'🤖',name:'AI/ML Engineer',status:'Filled'},{icon:'🔧',name:'Hardware Engineer',status:'Filled'},{icon:'📡',name:'Control Systems',status:'Filled'},{icon:'💻',name:'Software Architect',status:'Filled'},{icon:'🎯',name:'Vision Engineer',status:'Position Open'}],
    advisor: {name:'Prof. Dr. Serkan Kurt',dept:'Aerospace Engineering'},
    teamMembers: [{initial:'A',color:'#2563eb',name:'Ahmet Çelik',role:'Project Leader · Software Architect',isLeader:true},{initial:'E',color:'#dc2626',name:'Emre Şahin',role:'Hardware Engineer'},{initial:'N',color:'#059669',name:'Nihan Yıldız',role:'AI/ML Engineer'}],
    timeline: [{done:true,title:'Project Kickoff',desc:'Jan 5, 2026'},{done:true,title:'Hardware Assembly',desc:'Jan 25, 2026'},{done:true,title:'Basic Navigation',desc:'Feb 15, 2026'},{done:false,active:true,title:'Vision System (In Progress)',desc:'Mar – Apr 2026'},{done:false,title:'Final Testing',desc:'May – Jun 2026'}],
    teamSize:'5/6', teamMax:6, teamCurrent:5, deadline:'30/06/2026', budget:'₺45,000', status:'recruiting', interested:42
  },
  health: {
    title: 'Mobile Health Tracking Application',
    type: 'course', typeLabel: 'Course Project',
    authorInitial: 'D', authorColor: '#9333ea', authorName: 'Deniz Öztürk', postedDate: 'Posted 12/01/2026',
    about: 'Creating a comprehensive mobile health application that tracks fitness activities, nutrition, sleep patterns.',
    skills: ['React Native','Firebase','Machine Learning','UI/UX'],
    roles: [{icon:'📱',name:'React Native Dev',status:'Filled'},{icon:'🔥',name:'Firebase Engineer',status:'Filled'},{icon:'🤖',name:'ML Engineer',status:'Position Open'},{icon:'🎨',name:'UI/UX Designer',status:'Filled'}],
    advisor: {name:'Dr. Ayşe Kara',dept:'Health Informatics'},
    teamMembers: [{initial:'D',color:'#9333ea',name:'Deniz Öztürk',role:'Project Leader · React Native Dev',isLeader:true},{initial:'İ',color:'#2563eb',name:'İrem Yıldız',role:'Firebase Engineer'},{initial:'S',color:'#059669',name:'Sarp Aydın',role:'UI/UX Designer'}],
    timeline: [{done:true,title:'Project Kickoff',desc:'Jan 12, 2026'},{done:true,title:'UI Design',desc:'Jan 25, 2026'},{done:false,active:true,title:'Development (In Progress)',desc:'Feb 5 – Mar 10, 2026'},{done:false,title:'Testing & Submission',desc:'Mar 10–15, 2026'}],
    teamSize:'3/4', teamMax:4, teamCurrent:3, deadline:'15/03/2026', budget:'₺8,000', status:'recruiting', interested:15
  }
};

// ─── NAVIGATION ───────────────────────────────────────────────────
function navigate(key) {
  if (key === 'admin-login') { window.location = 'admin.html'; return; }
  if (studentPages[key]) showPage(studentPages[key]);
}

// ─── LOGIN ────────────────────────────────────────────────────────
function handleLogin() {
  const activeTab = document.querySelector('#page-login .role-tab.active');
  const role = activeTab ? activeTab.textContent.trim().toLowerCase() : 'student';
  if (role === 'instructor') {
    window.location = 'instructor.html';
  } else {
    const t = document.getElementById('dash-hero-title');
    if (t) t.textContent = 'Welcome back, Abdallah!';
    showPage('page-dashboard');
    showToast('Welcome back! 👋');
  }
}

// ─── SIGNUP ───────────────────────────────────────────────────────
function handleSignup() {
  const activeTab = document.querySelector('#page-signup .role-tab.active');
  const role = activeTab ? activeTab.textContent.trim().toLowerCase() : 'student';
  if (role === 'instructor') {
    window.location = 'instructor.html';
  } else {
    const t = document.getElementById('dash-hero-title');
    if (t) t.textContent = 'Welcome!';
    showPage('page-dashboard');
    showToast('Welcome! 🎉');
  }
}

// ─── LOGOUT ───────────────────────────────────────────────────────
function logout() {
  showPage('page-home');
  showToast('Logged out successfully');
}

// ─── TOGGLE ROLE TAB ──────────────────────────────────────────────
function toggleRole(el, context) {
  const parent = el.parentElement;
  parent.querySelectorAll('.role-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
}

// ─── FILTER HELPERS ───────────────────────────────────────────────
function setFilter(el, groupId) {
  const g = document.getElementById(groupId);
  if (g) g.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
}

function filterProjectCards(el, type) {
  const bar = document.getElementById('projectsFilterBar');
  if (bar) bar.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;
  grid.querySelectorAll('.project-card').forEach(card => {
    card.style.display = (type === 'all' || card.dataset.type === type) ? '' : 'none';
  });
}

function filterProjectsBySearch(query) {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;
  const q = query.toLowerCase().trim();
  const bar = document.getElementById('projectsFilterBar');
  const activeTab = bar ? bar.querySelector('.filter-tab.active') : null;
  const activeType = activeTab ? (activeTab.getAttribute('onclick').match(/"([^"]+)"\)$/) || activeTab.getAttribute('onclick').match(/'([^']+)'\)$/) || [])[1] : 'all';
  grid.querySelectorAll('.project-card').forEach(card => {
    const typeMatch = !activeType || activeType === 'all' || card.dataset.type === activeType;
    const searchMatch = !q || card.innerText.toLowerCase().includes(q);
    card.style.display = typeMatch && searchMatch ? '' : 'none';
  });
}

function searchAdvisors(query) {
  const grid = document.getElementById('advisorsGrid') || document.querySelector('.advisors-grid');
  if (!grid) return;
  const selects = document.querySelectorAll('#page-advisors select');
  const dept  = selects[0] ? selects[0].value : '';
  const avail = selects[1] ? selects[1].value : '';
  const q = (typeof query === 'string' ? query : (document.querySelector('#page-advisors input[type=text]')?.value || '')).toLowerCase().trim();
  grid.querySelectorAll('.advisor-card').forEach(card => {
    const name    = (card.querySelector('.advisor-name')?.innerText || '').toLowerCase();
    const dept_   = (card.querySelector('.advisor-dept')?.innerText || '').toLowerCase();
    const chips   = (card.querySelector('.skill-chips')?.innerText  || '').toLowerCase();
    const avail_  = card.querySelector('.advisor-availability')?.classList.contains('available') ? 'available' : 'unavailable';
    const desc_   = (card.querySelector('.advisor-desc')?.innerText || '').toLowerCase();
    const qMatch     = !q    || name.includes(q) || dept_.includes(q) || chips.includes(q) || desc_.includes(q);
    const deptMatch  = !dept || dept_.includes(dept.toLowerCase());
    const availMatch = !avail || avail_ === avail;
    card.style.display = qMatch && deptMatch && availMatch ? '' : 'none';
  });
}

function filterDashAdvisors() {
  const grid = document.getElementById('dashAdvisorsGrid');
  if (!grid) return;
  const q    = (document.getElementById('dashAdvisorSearch')?.value || '').toLowerCase().trim();
  const dept = (document.getElementById('dashAdvisorDept')?.value  || '').toLowerCase();
  const avail = document.getElementById('dashAdvisorAvail')?.value || '';
  grid.querySelectorAll('.advisor-card').forEach(card => {
    const name   = (card.querySelector('.advisor-name')?.innerText || '').toLowerCase();
    const dept_  = (card.querySelector('.advisor-dept')?.innerText || '').toLowerCase();
    const chips  = (card.querySelector('.skill-chips')?.innerText  || '').toLowerCase();
    const desc_  = (card.querySelector('.advisor-desc')?.innerText || '').toLowerCase();
    const avail_ = card.querySelector('.advisor-availability')?.classList.contains('available') ? 'available' : 'unavailable';
    const qMatch     = !q    || name.includes(q) || dept_.includes(q) || chips.includes(q) || desc_.includes(q);
    const deptMatch  = !dept || dept_.includes(dept);
    const availMatch = !avail || avail_ === avail;
    card.style.display = qMatch && deptMatch && availMatch ? '' : 'none';
  });
}

function filterApplicants(el, status) {
  const bar = document.getElementById('applicantsFilterBar');
  if (bar) bar.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
  el.classList.add('active');
  const grid = document.getElementById('applicantsGrid');
  if (!grid) return;
  grid.querySelectorAll('.applicant-card').forEach(card => {
    card.style.display = (status === 'all' || card.dataset.status === status) ? '' : 'none';
  });
}

// ─── ADVISOR REQUESTS ─────────────────────────────────────────────
function sendAdvisorRequest(btn) {
  const card = btn.closest('.advisor-card');
  const name = card.querySelector('.advisor-name').textContent;
  const footer = btn.closest('.advisor-footer');
  footer.innerHTML = `
    <span class="advisor-projects">${footer.querySelector('.advisor-projects').textContent}</span>
    <div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end;">
      <button class="btn-primary sm" style="background:#16a34a;border-color:#16a34a;cursor:not-allowed;opacity:0.85;" disabled>✓ Request Sent</button>
      <button onclick="undoAdvisorRequest(this)" style="background:none;border:none;font-size:12px;color:var(--text2);cursor:pointer;text-decoration:underline;padding:0;">↺ Undo</button>
    </div>`;
  showToast('Request sent to ' + name + '!');
}

function undoAdvisorRequest(undoBtn) {
  const footer = undoBtn.closest('.advisor-footer');
  const projects = footer.querySelector('.advisor-projects').textContent;
  footer.innerHTML = `
    <span class="advisor-projects">${projects}</span>
    <button class="btn-primary sm" onclick="sendAdvisorRequest(this)">Send Request</button>`;
  showToast('Request cancelled.');
}

// ─── APPLICANT DECISIONS ─────────────────────────────────────────
function undoDecision(btn) {
  const card = btn.closest('.applicant-card');
  if (!card) return;
  card.dataset.status = 'pending';
  const tag = card.querySelector('.tag.accepted, .tag.rejected');
  if (tag) { tag.className = 'tag pending'; tag.textContent = 'pending'; }
  const bar = btn.closest('.decision-bar');
  bar.innerHTML = `
    <div style="display:flex;gap:8px;margin-top:4px;">
      <button class="btn-primary sm" style="flex:1;justify-content:center;background:#16a34a;border-color:#16a34a;" onclick="acceptApplicant(this)">✓ Accept</button>
      <button class="btn-danger sm" style="flex:1;justify-content:center;" onclick="rejectApplicant(this)">✗ Reject</button>
    </div>`;
}

function acceptApplicant(btn) {
  const card = btn.closest('.applicant-card');
  if (!card) return;
  card.dataset.status = 'accepted';
  const tag = card.querySelector('.tag.pending, .tag.rejected');
  if (tag) { tag.className = 'tag accepted'; tag.textContent = 'accepted'; }
  const bar = btn.closest('.decision-bar');
  bar.innerHTML = `<div class="decision-result accepted">✓ Application Accepted</div><button class="undo-btn" onclick="undoDecision(this)">↺ Undo</button>`;
}

function rejectApplicant(btn) {
  const card = btn.closest('.applicant-card');
  if (!card) return;
  card.dataset.status = 'rejected';
  const tag = card.querySelector('.tag.pending, .tag.accepted');
  if (tag) { tag.className = 'tag rejected'; tag.textContent = 'rejected'; }
  const bar = btn.closest('.decision-bar');
  bar.innerHTML = `<div class="decision-result rejected">⊗ Application Rejected</div><button class="undo-btn" onclick="undoDecision(this)">↺ Undo</button>`;
}

// ─── WITHDRAW APPLICATION ─────────────────────────────────────────
function withdrawApplication(btn) {
  if (!confirm('Are you sure you want to withdraw this application?')) return;
  const card = btn.closest('.application-card');
  if (card) {
    card.style.transition = 'opacity 0.3s, transform 0.3s';
    card.style.opacity = '0';
    card.style.transform = 'scale(0.95)';
    setTimeout(() => card.remove(), 300);
  }
}

// ─── PROJECTS NAVIGATION ──────────────────────────────────────────
let _detailSource   = 'projects';
let _projectsSource = 'home';

function openProjects(source) {
  _projectsSource = source || 'home';
  const label = document.getElementById('projects-back-label');
  if (label) label.textContent = _projectsSource === 'dashboard' ? 'Back to Dashboard' : 'Back';
  navigate('projects');
}

function goBackFromProjects() {
  navigate(_projectsSource === 'dashboard' ? 'dashboard' : 'home');
}

function goBackFromDetail() {
  if (_detailSource === 'dashboard') {
    navigate('dashboard');
    const tab = document.querySelector('.tab-btn:nth-child(3)');
    if (tab) switchDashTab(tab, 'my-projects');
  } else {
    navigate(_detailSource);
  }
}

function openProjectDetail(projectId, source) {
  _detailSource = source || 'projects';
  const isFromDashboard = _detailSource === 'dashboard';
  const backLabel = document.getElementById('pd-back-label');
  const breadcrumbParent = document.getElementById('pd-breadcrumb-parent');
  if (backLabel) backLabel.textContent = isFromDashboard ? 'My Projects' : 'Back';
  if (breadcrumbParent) breadcrumbParent.textContent = isFromDashboard ? 'My Projects' : 'Projects';
  const p = projectsData[projectId];
  if (!p) return;
  document.getElementById('pd-breadcrumb').textContent = p.title;
  document.getElementById('pd-tags').innerHTML = `<span class="tag ${p.type}">${p.typeLabel}</span><span class="tag recruiting">${p.status === 'recruiting' ? 'Recruiting' : 'Full'}</span>`;
  document.getElementById('pd-title').textContent = p.title;
  const av = document.getElementById('pd-avatar');
  av.textContent = p.authorInitial; av.style.background = p.authorColor;
  document.getElementById('pd-author-name').textContent = p.authorName;
  document.getElementById('pd-author-date').textContent = p.postedDate;
  document.getElementById('pd-about').textContent = p.about;
  document.getElementById('pd-skills').innerHTML = p.skills.map(s=>`<span class="chip">${s}</span>`).join('');
  document.getElementById('pd-roles').innerHTML = p.roles.map(r=>`<div class="role-card"><div class="role-icon">${r.icon}</div><div><div class="role-name">${r.name}</div><div class="role-open">${r.status}</div></div></div>`).join('');
  document.getElementById('pd-advisor').innerHTML = `<div style="font-size:24px;">👩‍🏫</div><div><div style="font-weight:700;font-size:14px;">${p.advisor.name}</div><div style="font-size:13px;color:var(--text2);">${p.advisor.dept}</div></div>`;
  document.getElementById('pd-team').innerHTML = p.teamMembers.map(m=>`<div style="display:flex;align-items:center;gap:12px;padding:14px 16px;border:1px solid var(--border);border-radius:var(--radius-sm);"><div class="project-author-avatar" style="background:${m.color}">${m.initial}</div><div><div style="font-weight:700;">${m.name}</div><div style="font-size:13px;color:var(--text2);">${m.role}</div></div>${m.isLeader?'<span class="tag tubitak" style="margin-left:auto;">Leader</span>':''}</div>`).join('');
  document.getElementById('pd-timeline-content').innerHTML = p.timeline.map(t=>`<div style="display:flex;gap:14px;"><div style="width:10px;height:10px;border-radius:50%;background:${t.done?'var(--green)':(t.active?'var(--amber)':'var(--border2)')};margin-top:5px;flex-shrink:0;"></div><div><div style="font-weight:700;font-size:14px;">${t.title}</div><div style="font-size:13px;color:var(--text2);">${t.desc}</div></div></div>`).join('');
  document.getElementById('pd-team-size').textContent = `${p.teamSize} members`;
  document.getElementById('pd-progress').style.width = Math.round((p.teamCurrent/p.teamMax)*100)+'%';
  document.getElementById('pd-deadline').textContent = p.deadline;
  document.getElementById('pd-budget').textContent = p.budget;
  const statusEl = document.getElementById('pd-status');
  statusEl.textContent = p.status;
  statusEl.style.color = p.status === 'recruiting' ? 'var(--green)' : 'var(--text2)';
  document.getElementById('pd-interested').textContent = `${p.interested} students interested`;
  document.getElementById('detail-overview').style.display = 'block';
  document.getElementById('detail-team').style.display = 'none';
  document.getElementById('detail-timeline').style.display = 'none';
  document.querySelectorAll('.inner-tab').forEach((t,i) => t.classList.toggle('active', i===0));
  navigate('project-detail');
}

// ─── DASHBOARD TABS ───────────────────────────────────────────────
function switchDashTab(el, tabId) {
  document.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.dash-tab-content').forEach(c => c.classList.remove('active'));
  if (el) el.classList.add('active');
  const target = document.getElementById('dash-' + tabId);
  if (target) target.classList.add('active');
}

// ─── INNER TABS (project detail) ─────────────────────────────────
function switchInnerTab(el, tabId) {
  el.parentElement.querySelectorAll('.inner-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  ['overview','team','timeline'].forEach(t => {
    const d = document.getElementById('detail-' + t);
    if (d) d.style.display = 'none';
  });
  const target = document.getElementById('detail-' + tabId);
  if (target) target.style.display = 'block';
}

// ─── PROFILE TABS ─────────────────────────────────────────────────
function switchProfileTab(el, tabId) {
  el.parentElement.querySelectorAll('.profile-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.profile-tab-content').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  const target = document.getElementById('profile-' + tabId);
  if (target) target.classList.add('active');
}

// ─── PROFILE SKILLS ───────────────────────────────────────────────
function removeSkillTag(el) { el.parentElement.remove(); }
function addNewSkill() {
  const input = document.getElementById('newSkillInput');
  if (!input) return;
  const val = input.value.trim();
  if (!val) return;
  const list = document.getElementById('skillEditList');
  if (!list) return;
  const tag = document.createElement('div');
  tag.className = 'skill-edit-tag';
  tag.innerHTML = val + ' <span class="skill-remove" onclick="removeSkillTag(this)">×</span>';
  list.appendChild(tag);
  input.value = '';
}

// ─── CREATE PROJECT WIZARD ────────────────────────────────────────
let currentStep  = 1;
let selectedType = '';
let addedSkills  = [];
let addedRoles   = [];
let memberCount  = 4;

function goStep(step) {
  const cur = document.getElementById('wizard-step-' + currentStep);
  if (cur) cur.style.display = 'none';
  currentStep = step;
  const next = document.getElementById('wizard-step-' + step);
  if (next) next.style.display = 'block';
  updateWizardProgress();
  if (step === 3) updateSummary();
  window.scrollTo(0, 0);
}

function updateWizardProgress() {
  [1,2,3].forEach(s => {
    const circle = document.getElementById('wstep' + s);
    if (!circle) return;
    const label = circle.nextElementSibling;
    if (s < currentStep) {
      circle.classList.add('done'); circle.classList.remove('active');
      circle.innerHTML = '✓'; if(label){label.classList.add('done'); label.classList.remove('active');}
    } else if (s === currentStep) {
      circle.classList.add('active'); circle.classList.remove('done');
      circle.innerHTML = s; if(label){label.classList.add('active'); label.classList.remove('done');}
    } else {
      circle.classList.remove('active','done'); circle.innerHTML = s;
      if(label){label.classList.remove('active','done');}
    }
  });
  const l1 = document.getElementById('wline1');
  const l2 = document.getElementById('wline2');
  if(l1) l1.classList.toggle('done', currentStep > 1);
  if(l2) l2.classList.toggle('done', currentStep > 2);
}

function selectType(el) {
  document.querySelectorAll('.project-type-card').forEach(c => {
    c.classList.remove('selected');
    c.querySelector('.project-type-radio').classList.remove('selected');
  });
  el.classList.add('selected');
  el.querySelector('.project-type-radio').classList.add('selected');
  selectedType = el.querySelector('.project-type-name').textContent;
}

function addSkill() {
  const input = document.getElementById('skillInput');
  if (!input) return;
  const val = input.value.trim();
  if (!val) return;
  addedSkills.push(val);
  renderSkillTags();
  input.value = '';
}

function addPresetSkill(el) {
  const val = el.textContent.replace('+ ','').trim();
  if (!addedSkills.includes(val)) { addedSkills.push(val); renderSkillTags(); }
}

function renderSkillTags() {
  const container = document.getElementById('skillTags');
  if (!container) return;
  const presets = [...container.querySelectorAll('.skill-tag-add')];
  addedSkills.forEach(s => {
    if (!container.querySelector('[data-skill="'+s+'"]')) {
      const tag = document.createElement('div');
      tag.className = 'skill-edit-tag'; tag.dataset.skill = s;
      tag.innerHTML = s + ' <span class="skill-remove" onclick="removeAddedSkill(this)">×</span>';
      container.insertBefore(tag, presets[0] || null);
    }
  });
}

function removeAddedSkill(el) {
  const tag = el.parentElement;
  addedSkills = addedSkills.filter(s => s !== tag.dataset.skill);
  tag.remove();
}

function addRole() {
  const input = document.getElementById('roleInput');
  if (!input) return;
  const val = input.value.trim();
  if (!val) return;
  addedRoles.push(val);
  renderRoleTags();
  input.value = '';
}

function addPresetRole(el) {
  const val = el.textContent.replace('+ ','').trim();
  if (!addedRoles.includes(val)) { addedRoles.push(val); renderRoleTags(); }
}

function renderRoleTags() {
  const container = document.getElementById('roleTags');
  if (!container) return;
  const presets = [...container.querySelectorAll('.skill-tag-add')];
  addedRoles.forEach(r => {
    if (!container.querySelector('[data-role="'+r+'"]')) {
      const tag = document.createElement('div');
      tag.className = 'skill-edit-tag'; tag.dataset.role = r;
      tag.innerHTML = r + ' <span class="skill-remove" onclick="removeAddedRole(this)">×</span>';
      container.insertBefore(tag, presets[0] || null);
    }
  });
}

function removeAddedRole(el) {
  const tag = el.parentElement;
  addedRoles = addedRoles.filter(r => r !== tag.dataset.role);
  tag.remove();
}

function changeCount(delta) {
  memberCount = Math.max(1, Math.min(10, memberCount + delta));
  const mc  = document.getElementById('memberCount');
  const mcs = document.getElementById('summaryTeamSize');
  if(mc)  mc.textContent  = memberCount;
  if(mcs) mcs.textContent = memberCount;
}

function updateSummary() {
  const t   = document.getElementById('projectTitle');
  const st  = document.getElementById('summaryTitle');
  const sty = document.getElementById('summaryType');
  const ss  = document.getElementById('summarySkills');
  const sr  = document.getElementById('summaryRoles');
  const sa  = document.getElementById('summaryAdvisor');
  const at  = document.getElementById('advisorToggle');
  if(st)  st.textContent  = t ? t.value || '—' : '—';
  if(sty) sty.textContent = selectedType || '—';
  if(ss)  ss.textContent  = addedSkills.length ? addedSkills.join(', ') : '—';
  if(sr)  sr.textContent  = addedRoles.length  ? addedRoles.join(', ')  : '—';
  if(sa)  sa.textContent  = at && at.checked ? 'Required' : 'Not required';
}

function publishProject() {
  const titleInput = document.getElementById('projectTitle');
  const title = (titleInput && titleInput.value.trim()) ? titleInput.value.trim() : 'Your Project';
  const successSub = document.querySelector('#page-project-published .success-sub strong');
  if (successSub) successSub.textContent = title;
  const typeMap = {
    'Course Project':         { cls: 'course',    label: 'Course Project' },
    'TÜBİTAK Student Project':{ cls: 'tubitak',   label: 'TÜBİTAK' },
    'Teknofest Student Project':{ cls: 'teknofest',label: 'Teknofest' }
  };
  const typeInfo = typeMap[selectedType] || { cls: 'course', label: selectedType || 'Course Project' };
  const skills = addedSkills.length ? addedSkills : ['General'];
  const visibleSkills = skills.slice(0, 3);
  const extraCount = skills.length - visibleSkills.length;
  const skillChips = visibleSkills.map(s => `<span class="chip">${s}</span>`).join('') +
    (extraCount > 0 ? `<span class="chip more">+${extraCount} more</span>` : '');
  const today = new Date();
  const dateStr = today.toLocaleDateString('en-GB');
  const newId = 'new-' + Date.now();
  projectsData[newId] = {
    title, type: typeInfo.cls, typeLabel: typeInfo.label,
    authorInitial: 'A', authorColor: '#4f46e5', authorName: 'Abdallah Zubairu',
    about: 'This project was just published.',
    skills, roles: addedRoles.length ? addedRoles.map(r=>({icon:'👤',name:r,status:'Position Open'})) : [{icon:'👤',name:'Team Member',status:'Position Open'}],
    advisor: {name:'TBD',dept:''},
    teamMembers: [{initial:'A',color:'#4f46e5',name:'Abdallah Zubairu',role:'Project Leader',isLeader:true}],
    timeline: [], teamSize: memberCount, teamMax: memberCount, teamCurrent: 1,
    deadline: 'TBD', budget: 'TBD', status: 'recruiting', interested: 0
  };
  const browseGrid = document.getElementById('projectsGrid');
  if (browseGrid) {
    const browseCard = document.createElement('div');
    browseCard.className = 'project-card fade-up';
    browseCard.setAttribute('data-type', typeInfo.cls);
    browseCard.onclick = function() { openProjectDetail(newId); };
    browseCard.innerHTML = `
      <div class="card-tags"><span class="tag ${typeInfo.cls}">${typeInfo.label}</span><span class="tag creator" style="margin-left:auto;">👑 Mine</span></div>
      <div class="card-title">${title}</div>
      <div class="card-desc">${addedRoles.length ? 'Looking for: ' + addedRoles.slice(0,3).join(', ') : 'Open to applications.'}</div>
      <div class="skill-chips">${skillChips}</div>
      <div class="card-meta">
        <div class="card-meta-item">0/${memberCount}</div>
        <div class="card-meta-item">${dateStr}</div>
      </div>
      <div class="card-footer">
        <div class="card-author"><div class="author-avatar" style="background:#4f46e5;">A</div><span class="author-name">Abdallah Zubairu</span></div>
        <button class="btn-primary sm" onclick="event.stopPropagation();openProjectDetail('${newId}')">View Details</button>
      </div>`;
    browseGrid.prepend(browseCard);
  }
  const dashGrid = document.querySelector('#dash-my-projects .projects-grid');
  if (dashGrid) {
    const dashCard = document.createElement('div');
    dashCard.className = 'project-card';
    dashCard.innerHTML = `
      <div class="card-tags"><span class="tag ${typeInfo.cls}">${typeInfo.label}</span><span class="tag creator" style="margin-left:auto;">👑 Creator</span></div>
      <div class="card-title">${title}</div>
      <div class="card-desc">${addedRoles.length ? 'Roles: ' + addedRoles.slice(0,3).join(', ') + '.' : 'Open to applications.'}</div>
      <div class="card-meta">
        <div class="card-meta-item">0/${memberCount} members</div>
        <div class="card-meta-item">${dateStr}</div>
      </div>
      <button class="btn-primary" style="width:100%;justify-content:center;" onclick="openProjectDetail('${newId}','dashboard')">View Project</button>`;
    dashGrid.prepend(dashCard);
  }
  navigate('project-published');
}

// ─── INIT ─────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', function() {
  showPage('page-home');
});

// ─── OPEN MESSAGE / CHAT MODAL ────────────────────────────────────
function openMessage(advisorName, color, initial, msg1, msg2, role) {
  const modal = document.getElementById('chat-modal');
  if (!modal) return;
  // Set advisor info in header
  document.getElementById('chat-advisor-initial').textContent = initial || 'A';
  document.getElementById('chat-advisor-initial').style.background = color || '#4f46e5';
  document.getElementById('chat-advisor-name').textContent = advisorName || 'Advisor';
  // Pre-populate the conversation
  const body = document.getElementById('chat-messages');
  body.innerHTML = '';
  if (msg1) {
    const bubble1 = document.createElement('div');
    bubble1.className = 'chat-bubble student';
    bubble1.innerHTML = '<div class="chat-text">' + msg1 + '</div><div class="chat-time">You · just now</div>';
    body.appendChild(bubble1);
  }
  if (msg2) {
    const bubble2 = document.createElement('div');
    bubble2.className = 'chat-bubble advisor';
    bubble2.innerHTML = '<div class="chat-avatar" style="background:' + (color||'#4f46e5') + '">' + (initial||'A') + '</div><div><div class="chat-text">' + msg2 + '</div><div class="chat-time">' + (advisorName||'Advisor') + ' · just now</div></div>';
    body.appendChild(bubble2);
  }
  body.scrollTop = body.scrollHeight;
  modal.classList.add('open');
}

function closeChatModal() {
  const modal = document.getElementById('chat-modal');
  if (modal) modal.classList.remove('open');
}

function sendChatMessage() {
  const input = document.getElementById('chat-input');
  const msg = input && input.value.trim();
  if (!msg) return;
  const body = document.getElementById('chat-messages');
  const bubble = document.createElement('div');
  bubble.className = 'chat-bubble student';
  const now = new Date();
  const time = now.getHours().toString().padStart(2,'0') + ':' + now.getMinutes().toString().padStart(2,'0');
  bubble.innerHTML = '<div class="chat-text">' + msg + '</div><div class="chat-time">You · ' + time + '</div>';
  body.appendChild(bubble);
  input.value = '';
  body.scrollTop = body.scrollHeight;
}