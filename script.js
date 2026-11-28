/* ===== 1. Navbar berubah saat di-scroll + tombol ke atas ===== */
const navbar = document.getElementById('navbar');
const toTop = document.getElementById('toTop');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  toTop.classList.toggle('show', window.scrollY > 500);
});
toTop.addEventListener('click', () => window.scrollTo({ top: 0 }));

/* Tutup menu mobile setelah link diklik */
document.querySelectorAll('#menu .nav-link').forEach(link => {
  link.addEventListener('click', () => {
    const menu = document.getElementById('menu');
    if (menu.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});

/* ===== 2. Efek teks mengetik di Beranda ===== */
const roles = ['Desainer Grafis', 'Programmer Pemula', 'Mahasiswa Sistem Informasi'];
const typedEl = document.getElementById('typed');
let roleIndex = 0, charIndex = 0, deleting = false;

function type() {
  const word = roles[roleIndex];
  typedEl.textContent = word.substring(0, charIndex);

  if (!deleting && charIndex < word.length) {
    charIndex++;
    setTimeout(type, 90);
  } else if (!deleting) {
    deleting = true;
    setTimeout(type, 1400);
  } else if (charIndex > 0) {
    charIndex--;
    setTimeout(type, 45);
  } else {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(type, 300);
  }
}
type();

/* ===== 3. Progress bar skill terisi saat terlihat ===== */
const bars = document.querySelectorAll('.progress-bar');
const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.width = entry.target.dataset.level + '%';
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });
bars.forEach(bar => skillObserver.observe(bar));

/* Angka persen otomatis mengikuti data-level, jadi cukup ubah satu tempat */
bars.forEach(bar => {
  const label = bar.closest('.col-md-6').querySelector('.skill-percent');
  if (label) label.textContent = bar.dataset.level + '%';
});

/* ===== 4. Filter proyek ===== */
const filterButtons = document.querySelectorAll('.filter-btn');
const projects = document.querySelectorAll('.project');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    projects.forEach(p => {
      const show = filter === 'semua' || p.dataset.category === filter;
      p.classList.toggle('hide', !show);
    });
  });
});

/* ===== 5. Validasi formulir kontak ===== */
const form = document.getElementById('contactForm');
const statusEl = document.getElementById('formStatus');

form.addEventListener('submit', event => {
  event.preventDefault();
  const fields = form.querySelectorAll('input, textarea');
  let valid = true;

  fields.forEach(field => {
    const ok = field.checkValidity() && field.value.trim() !== '';
    field.classList.toggle('is-invalid', !ok);
    if (!ok) valid = false;
  });

  if (!valid) {
    statusEl.className = 'mt-3 text-danger';
    statusEl.textContent = 'Periksa kembali isian yang ditandai merah.';
    return;
  }

  const nama = document.getElementById('nama').value.trim();
  statusEl.className = 'mt-3 text-success';
  statusEl.textContent = `Terima kasih, ${nama}. Pesan kamu sudah tercatat.`;
  form.reset();
});

/* ===== 6. Tahun otomatis di footer ===== */
document.getElementById('year').textContent = new Date().getFullYear();
