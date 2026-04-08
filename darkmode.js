// darkmode.js - Dark Mode Toggle dengan localStorage
(function() {
    const darkModeToggle = document.getElementById('darkModeToggle');
    
    // Jika tombol tidak ditemukan, hentikan eksekusi
    if (!darkModeToggle) {
        console.error("Tombol dengan id 'darkModeToggle' tidak ditemukan!");
        return;
    }
    
    const body = document.body;
    
    // Cek preferensi yang tersimpan
    if (localStorage.getItem('darkMode') === 'enabled') {
        body.classList.add('dark');
        darkModeToggle.textContent = '☀️ Light Mode';
    } else {
        darkModeToggle.textContent = '🌙 Dark Mode';
    }
    
    // Event klik
    darkModeToggle.addEventListener('click', () => {
        body.classList.toggle('dark');
        const isDark = body.classList.contains('dark');
        localStorage.setItem('darkMode', isDark ? 'enabled' : 'disabled');
        darkModeToggle.textContent = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';
    });
})();

/* Tambahan untuk dark mode button dan pesan error/sukses */
.dark-mode-btn {
    background: transparent;
    border: 1px solid var(--border-light);
    padding: 8px 16px;
    border-radius: 40px;
    cursor: pointer;
    font-weight: 500;
    transition: 0.2s;
    color: var(--text-primary);
}
.dark-mode-btn:hover {
    background-color: var(--btn-bg);
    color: white;
    border-color: var(--btn-bg);
}
.error-message {
    color: #ef4444;
    font-size: 0.8rem;
    display: block;
    margin-top: 5px;
}
.success-message {
    background-color: #10b981;
    color: white;
    padding: 12px;
    border-radius: 16px;
    text-align: center;
    margin-top: 20px;
}