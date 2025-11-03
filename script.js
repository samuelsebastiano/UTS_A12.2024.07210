// Tombol hamburger dan navbar
const toggle = document.getElementById('menu-toggle');
const navbar = document.getElementById('navbar');

// Buka/tutup navbar di HP
toggle.addEventListener('click', () => {
  navbar.classList.toggle('active');
});

// Tutup menu setelah klik link (biar rapi di HP)
navbar.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navbar.classList.remove('active');
  });
});

// Fitur pencarian sederhana
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');

searchBtn.addEventListener('click', () => {
  const query = searchInput.value.trim();
  if (query !== "") {
    alert(`Mencari: ${query}`);
    // Di versi lanjut, kamu bisa arahkan ke halaman pencarian:
    // window.location.href = `search.html?q=${query}`;
  }
});

// ===== Filter Produk Berdasarkan Kategori =====
document.addEventListener('DOMContentLoaded', () => {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const produkCards = document.querySelectorAll('.produk-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Ubah tombol aktif
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      produkCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
});

// ===== Efek animasi halus di halaman Tentang Kami =====

const aboutSection = document.querySelector('.tentang');

if (aboutSection) {
  window.addEventListener('scroll', () => {
    const sectionTop = aboutSection.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (sectionTop < windowHeight - 150) {
      aboutSection.classList.add('fade-in');
    }
  });
}

// ===== Fitur FAQ Toggle =====
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const question = item.querySelector('.faq-question');
  const answer = item.querySelector('.faq-answer');

  question.addEventListener('click', () => {
    // Tutup semua yang lain dulu
    faqItems.forEach(i => {
      if (i !== item) {
        i.classList.remove('active');
        i.querySelector('.faq-answer').style.maxHeight = null;
      }
    });

    // Toggle item ini
    item.classList.toggle('active');
    if (item.classList.contains('active')) {
      answer.style.maxHeight = answer.scrollHeight + "px";
    } else {
      answer.style.maxHeight = null;
    }
  });
});

// ===== Fitur PROMO Popup / Banner =====

// Tunggu sampai semua elemen halaman dimuat
document.addEventListener('DOMContentLoaded', () => {
  const promoBanner = document.createElement('div');
  promoBanner.classList.add('promo-banner');
  promoBanner.innerHTML = `
    <p><strong>🔥 Promo Spesial!</strong> Diskon hingga <b>50%</b> untuk semua perlengkapan basket! 🎉</p>
    <button id="close-promo">Tutup</button>
  `;

  document.body.appendChild(promoBanner);

  // Efek muncul lembut
  setTimeout(() => {
    promoBanner.classList.add('show');
  }, 500);

  // Tombol untuk menutup promo
  const closeBtn = document.getElementById('close-promo');
  closeBtn.addEventListener('click', () => {
    promoBanner.classList.remove('show');
    promoBanner.classList.add('hide');

    // Muncul lagi setelah 10 detik (simulasi reminder)
    setTimeout(() => {
      promoBanner.classList.remove('hide');
      promoBanner.classList.add('show');
    }, 10000);
  });
});