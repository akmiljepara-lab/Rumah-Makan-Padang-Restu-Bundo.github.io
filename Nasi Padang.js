// FUNGSI UNTUK MENU MOBILE (TOGGLE)
function toggleMenu() {
    const nav = document.getElementById('main-nav');
    // Jika menu tersembunyi, tampilkan; jika ditampilkan, sembunyikan.
    if (nav.style.display === 'flex') {
        nav.style.display = 'none';
    } else {
        nav.style.display = 'flex';
    }
}

// FUNGSI: Tutup menu setelah link diklik (agar lebih ramah mobile)
document.querySelectorAll('#main-nav a').forEach(link => {
    link.addEventListener('click', () => {
        // Hanya jalankan jika di mode mobile
        if (window.innerWidth <= 768) {
            document.getElementById('main-nav').style.display = 'none';
        }
    });
});