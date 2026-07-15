document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('menu-btn');
    const sidebar = document.getElementById('sidebar');
    const dateEl = document.getElementById('currentDate');

    if (btn && sidebar) {
        btn.addEventListener('click', () => {
            sidebar.classList.toggle('collapsed');
        });
    }

    if (dateEl) {
        const today = new Date();
        const formatted = today.toLocaleDateString('pt-BR', {
            weekday: 'long',
            day: '2-digit',
            month: 'long',
            year: 'numeric'
        });
        dateEl.textContent = formatted.replace(/(^\w|\s\w)/g, (m) => m.toUpperCase());
    }
});
