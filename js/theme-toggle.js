export function themeToggle(){
    const darkThemeToggle = document.querySelector('.theme');
    if(!darkThemeToggle){
        return;
    }
    
    const applyTheme = (isDark) => {
        document.documentElement.classList.toggle('dark-theme', isDark);
        darkThemeToggle.setAttribute(
            'aria-label',
            isDark ? 'toggle to light mode' : 'toggle to dark mode'
        );
    };

    applyTheme(document.documentElement.classList.contains('dark-theme')); 

    darkThemeToggle.addEventListener('click', () => {
        const isDark = !document.documentElement.classList.contains('dark-theme');
        applyTheme(isDark);
        try{
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
        } catch {}
    });
}