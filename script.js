(function(){
    const root = document.documentElement;
    const toggle = document.getElementById('toggleTheme');
    toggle.addEventListener('click', () => {
        const light = root.getAttribute('data-theme') === 'light';
        if(light) root.removeAttribute('data-theme');
        else root.setAttribute('data-theme','light');
        // Alterna as cores para o tema claro/escuro
        if(!light){
            document.documentElement.style.setProperty('--bg','#f6f8fb');
            document.documentElement.style.setProperty('--card','#ffffff');
            document.documentElement.style.setProperty('--muted','#4b5563');
            document.documentElement.style.setProperty('--accent','#c2410c');
            document.body.style.color = '#042028';
        } else {
            document.documentElement.style.removeProperty('--bg');
            document.documentElement.style.removeProperty('--card');
            document.documentElement.style.removeProperty('--muted');
            document.documentElement.style.removeProperty('--accent');
            document.body.style.color = '';
        }
    });
})();