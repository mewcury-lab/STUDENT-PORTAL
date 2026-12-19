const courses = [
  { code: 'PDCC-A101', name: 'Professional Communication', faculty: 'Ms. Jhoomer Ghosh', type: 'Theory', role: 'Class Coordinator', desc: 'Develops spoken, written, and presentation skills for academic and workplace settings.' },
  { code: 'TPH101', name: 'Engineering Physics', faculty: 'Dr. Kiran Sharma', type: 'Theory', role: 'Class Coordinator', desc: 'Covers core physics principles including optics, quantum concepts, and materials.' },
  { code: 'TMA101', name: 'Engineering Mathematics-I', faculty: 'Dr. Prachi Juyal', type: 'Theory', role: '', desc: 'Introduces calculus, matrices, and differential equations for engineering problem-solving.' },
  { code: 'TEE101', name: 'Basic Electrical Engineering', faculty: 'Dr. Rituraj Singh Patwal', type: 'Theory', role: '', desc: 'Covers DC/AC circuits, theorems, and fundamentals of electrical machines.' },
  { code: 'TCS101', name: 'Fundamental of Computer & Introduction to Programming', faculty: 'Dr. Swati', type: 'Theory', role: '', desc: 'Introduces computer architecture, algorithms, flowcharts, and C programming basics.' },
  { code: 'THF101', name: 'Healthy Living & Fitness', faculty: 'Ms. Rakshita', type: 'Theory', role: '', desc: 'Focuses on wellness, ergonomics, physical fitness, and balanced daily habits.' },
  { code: 'HSMC101', name: 'Design Thinking', faculty: 'Mr. Deepak Bahuguna', type: 'Theory', role: '', desc: 'Teaches empathy-driven problem solving, ideation, prototyping, and testing.' },
  { code: 'PEE151', name: 'Basic Electrical Engineering Lab', faculty: 'Dr. Rituraj Singh Patwal', type: 'Practical', role: '', desc: 'Hands-on experiments verifying electrical circuit laws and measurements.' },
  { code: 'PPH151', name: 'Physics Lab', faculty: 'Dr. Kiran Sharma', type: 'Practical', role: '', desc: 'Practical optics, mechanics, and measurement experiments reinforcing TPH101.' },
  { code: 'PME151', name: 'Workshop And Manufacturing Practices', faculty: 'Mr. Paritosh Mishra', type: 'Practical', role: '', desc: 'Hands-on training in carpentry, fitting, machining, and basic manufacturing tools.' },
  { code: 'PCS151', name: 'Param Lab', faculty: 'Ms. Ankita Nainwal / Ms. Shristi', type: 'Practical', role: '', desc: 'Computer lab sessions practicing C programming, logic building, and debugging.' }
];

let activeFilter = 'All';

function toggleMenu() {
  const nav = document.getElementById('mainNav');
  if (nav) nav.classList.toggle('open');
}

function renderCourses() {
  const listEl = document.getElementById('courseList');
  if (!listEl) return;

  const searchInput = document.getElementById('courseSearch');
  const search = searchInput ? searchInput.value.toLowerCase() : '';
  listEl.innerHTML = '';

  const filtered = courses.filter(c => {
    const matchesType = activeFilter === 'All' || c.type === activeFilter;
    const matchesText = c.name.toLowerCase().includes(search) || c.code.toLowerCase().includes(search);
    return matchesType && matchesText;
  });

  if (filtered.length === 0) {
    listEl.innerHTML = '<div class="card"><p>No matching courses found.</p></div>';
    return;
  }

  filtered.forEach(c => {
    const card = document.createElement('div');
    card.className = 'card card-link';
    card.onclick = () => showCourseDetail(c);
    card.innerHTML = `
      <h3>${c.code}</h3>
      <p><strong>${c.name}</strong></p>
      <span class="badge ${c.type === 'Theory' ? 'badge-theory' : 'badge-practical'}">${c.type}</span>
    `;
    listEl.appendChild(card);
  });
}

function showCourseDetail(c) {
  document.getElementById('detailTitle').textContent = `${c.code} — ${c.name}`;
  document.getElementById('detailDesc').innerHTML = `
    <strong>Type:</strong> ${c.type} &nbsp;|&nbsp; <strong>Faculty:</strong> ${c.faculty}<br />
    ${c.desc}
  `;
}

function setCourseFilter(type, btn) {
  activeFilter = type;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderCourses();
}

function filterCourses() {
  renderCourses();
}

function renderFaculty() {
  const facultyEl = document.getElementById('facultyList');
  if (!facultyEl) return;

  facultyEl.innerHTML = '';
  courses.forEach(c => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <h3>${c.faculty}</h3>
      <p>${c.code} — ${c.name}</p>
      ${c.role ? `<span class="meta-pill" style="display:inline-block;margin-top:0.5rem;">${c.role}</span>` : ''}
    `;
    facultyEl.appendChild(card);
  });
}

function updateLiveActivity() {
  const box = document.getElementById('liveActivity');
  if (!box) return;

  const now = new Date();
  const day = now.getDay();
  const mins = now.getHours() * 60 + now.getMinutes();

  const scheduleByDay = {
    1: [
      { start: 480, end: 590, label: 'PCS151 — Param Lab (Practical)' },
      { start: 610, end: 665, label: 'PDCC-A101 — CIVIL CR22 (Theory)' },
      { start: 670, end: 720, label: 'TEE101 — CIVIL CR22 (Theory)' },
      { start: 725, end: 775, label: 'TPH101 — CIVIL CR22 (Theory)' },
      { start: 775, end: 960, label: 'LIBRARY — Central Library' }
    ],
    2: [
      { start: 480, end: 590, label: 'PCS151 — Param Lab (Practical)' },
      { start: 610, end: 665, label: 'TMA101 — CIVIL CR22 (Theory)' },
      { start: 670, end: 775, label: 'HSMC101 — CIVIL CR22 (Theory)' },
      { start: 775, end: 960, label: 'MOOCS COURSES — Self-Study' }
    ],
    3: [
      { start: 480, end: 590, label: 'PPH151 — Physics Lab (Practical)' },
      { start: 610, end: 665, label: 'TCS101 — CIVIL CR22 (Theory)' },
      { start: 670, end: 720, label: 'TMA101 — CIVIL CR22 (Theory)' },
      { start: 725, end: 775, label: 'THF101(O) — CIVIL CR22 (Theory)' },
      { start: 775, end: 960, label: 'CLUB ACTIVITIES — Campus Clubs' }
    ],
    4: [
      { start: 480, end: 590, label: 'PEE151 — BEE Lab (Practical)' },
      { start: 610, end: 665, label: 'TPH101 — CIVIL CR22 (Theory)' },
      { start: 670, end: 720, label: 'TEE101 — CIVIL CR22 (Theory)' },
      { start: 725, end: 775, label: 'THF101(O) — CIVIL CR22 (Theory)' },
      { start: 775, end: 960, label: 'SWAYAM NPTEL — Online Portal' }
    ],
    5: [
      { start: 480, end: 535, label: 'TMA101 — B.TECH CR16 (Theory)' },
      { start: 535, end: 590, label: 'TCS101 — B.TECH CR16 (Theory)' },
      { start: 610, end: 665, label: 'TPH101 — CIVIL CR22 (Theory)' },
      { start: 670, end: 720, label: 'BREAK' },
      { start: 725, end: 960, label: 'PME151 — Workshop (Practical)' }
    ],
    6: [
      { start: 480, end: 535, label: 'TCS101 — B.TECH CR16 (Theory)' },
      { start: 535, end: 590, label: 'PDCC-A101 — B.TECH CR16 (Theory)' },
      { start: 610, end: 665, label: 'TMA101 — CIVIL CR22 (Theory)' },
      { start: 670, end: 720, label: 'BREAK' },
      { start: 725, end: 960, label: 'Self-Study / Practical Revision' }
    ]
  };

  if (day === 0) {
    box.textContent = 'Current: Sunday (No classes). Upcoming: Monday — PCS151 — Param Lab (Practical).';
    return;
  }

  const slots = scheduleByDay[day];
  const current = slots.find(s => mins >= s.start && mins < s.end);
  const next = slots.find(s => s.start > mins);

  if (current) {
    box.textContent = `Current: ${current.label}. ${next ? `Upcoming: ${next.label}.` : 'Upcoming: End of day.'}`;
  } else if (mins < slots[0].start) {
    box.textContent = `Current: Before classes. Upcoming: ${slots[0].label}.`;
  } else {
    const nextDay = day === 6 ? 1 : day + 1;
    const dayNames = ['', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    box.textContent = `Current: Day completed. Upcoming: ${dayNames[nextDay]} — ${scheduleByDay[nextDay][0].label}.`;
  }
}

function validateQueryForm(e) {
  e.preventDefault();
  let isValid = true;

  const name = document.getElementById('studentName').value.trim();
  const email = document.getElementById('studentEmail').value.trim();
  const topic = document.getElementById('queryTopic').value;
  const message = document.getElementById('queryMessage').value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  document.getElementById('nameError').style.display = name ? 'none' : 'block';
  if (!name) isValid = false;

  document.getElementById('emailError').style.display = emailRegex.test(email) ? 'none' : 'block';
  if (!emailRegex.test(email)) isValid = false;

  document.getElementById('topicError').style.display = topic ? 'none' : 'block';
  if (!topic) isValid = false;

  document.getElementById('messageError').style.display = message.length >= 10 ? 'none' : 'block';
  if (message.length < 10) isValid = false;

  const successEl = document.getElementById('formSuccess');
  if (isValid) {
    successEl.style.display = 'block';
    document.getElementById('queryForm').reset();
  } else {
    successEl.style.display = 'none';
  }
  return false;
}

renderCourses();
renderFaculty();
updateLiveActivity();
