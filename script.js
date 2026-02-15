const themeToggle = document.getElementById('theme-toggle');
const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
const storedTheme = localStorage.getItem('theme');
const startDark = storedTheme ? storedTheme === 'dark' : prefersDark;

const setTheme = (isDark) => {
    document.body.classList.toggle('theme-dark', isDark);
    themeToggle.textContent = isDark ? 'Light mode' : 'Dark mode';
};

if (themeToggle) {
    setTheme(startDark);
    themeToggle.addEventListener('click', () => {
        const isDark = !document.body.classList.contains('theme-dark');
        setTheme(isDark);
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
}
