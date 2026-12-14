// layout.js — Navbar + Footer ที่ใช้ร่วมกันทุกหน้า / แก้เมนูที่นี่ที่เดียว
tailwind.config = { theme: { extend: { fontFamily: { head: ['Prompt', 'sans-serif'], sans: ['Sarabun', 'sans-serif'] }, colors: { amber: { 300: '#f5c97a', 400: '#eab45a' } } } } };

const PAGES = [
  ['index', 'index.html', 'หน้าแรก'], ['about', 'about.html', 'เกี่ยวกับฉัน'],
  ['projects', 'projects.html', 'ผลงาน'], ['activities', 'activities.html', 'กิจกรรม'],
  ['contact', 'contact.html', 'ติดต่อ']
];
const cur = document.body.dataset.page;
const links = PAGES.map(([id, href, label]) =>
  `<a href="${href}" class="px-3 py-2 rounded-md text-sm ${id === cur ? 'text-amber-300 bg-white/10 font-semibold' : 'text-slate-300 hover:text-white'}" ${id === cur ? 'aria-current="page"' : ''}>${label}</a>`).join('');

document.getElementById('nav').innerHTML = `
<header class="sticky top-0 z-40 bg-slate-950/90 backdrop-blur border-b border-slate-800">
  <div class="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
    <a href="index.html" class="font-head font-semibold text-lg text-white">นภัส <span class="text-amber-300">Portfolio</span></a>
    <nav class="hidden md:flex gap-1">${links}</nav>
    <button id="menuBtn" class="md:hidden text-slate-200 p-2" aria-label="เปิดเมนู">☰</button>
  </div>
  <nav id="mobileMenu" class="hidden md:hidden px-4 pb-3 flex flex-col">${links}</nav>
</header>`;
document.getElementById('menuBtn').onclick = () => document.getElementById('mobileMenu').classList.toggle('hidden');

document.getElementById('footer').innerHTML = `
<footer class="mt-24 border-t border-slate-800 bg-slate-950">
  <div class="max-w-6xl mx-auto px-4 py-10 grid gap-6 md:grid-cols-2 text-sm text-slate-400">
    <div><p class="font-head text-white text-base">นภัส ศรีสุวรรณ</p><p>นักเรียนชั้น ม.6 โรงเรียนสาธิตตัวอย่างวิทยา · สมัคร TCAS รอบ Portfolio</p></div>
    <div class="md:text-right"><p>napat.portfolio@example.com</p><p>© 2026 สงวนลิขสิทธิ์ผลงานของผู้จัดทำ</p></div>
  </div>
</footer>`;

// ถ้ารูปจาก Unsplash โหลดไม่ได้ ให้แสดงกรอบสีเทาแทน (ไม่ให้รูปแตก)
document.addEventListener('error', e => {
  if (e.target.tagName === 'IMG' && !e.target.dataset.failed) {
    e.target.dataset.failed = 1;
    e.target.src = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="100%" height="100%" fill="#1e293b"/><text x="50%" y="50%" fill="#64748b" font-size="28" text-anchor="middle">รูปภาพ</text></svg>');
  }
}, true);
