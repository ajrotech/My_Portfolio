document.addEventListener('DOMContentLoaded', () => {
    // Theme toggle
    const themeToggle = document.getElementById('theme-toggle');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const storedTheme = localStorage.getItem('theme');
    const startDark = storedTheme ? storedTheme === 'dark' : prefersDark;

    const setTheme = (isDark) => {
        document.body.classList.toggle('theme-dark', isDark);
        if (themeToggle) themeToggle.textContent = isDark ? 'Light mode' : 'Dark mode';
    };

    if (themeToggle) {
        setTheme(startDark);
        themeToggle.addEventListener('click', () => {
            const isDark = !document.body.classList.contains('theme-dark');
            setTheme(isDark);
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
        });
    }

    // Contact form validation (front-end only)
    const form = document.getElementById('contact-form');
    const status = document.getElementById('form-status');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!name) return showStatus('Please enter your name', true);
            if (!email || !emailRegex.test(email)) return showStatus('Please enter a valid email', true);
            if (!message || message.length < 10) return showStatus('Message should be at least 10 characters', true);

            // Since there's no backend, simulate success
            showStatus('Message sent! Thank you — I will reply soon.', false);
            form.reset();
        });
    }

    function showStatus(text, isError = false) {
        if (!status) return;
        status.textContent = text;
        status.style.color = isError ? '#ffcccb' : '#d4ffd4';
        setTimeout(() => { status.textContent = ''; }, 5000);
    }
});
