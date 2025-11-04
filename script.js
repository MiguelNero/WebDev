(function(){
    const root = document.documentElement;
    const toggle = document.getElementById('toggleTheme');
    if(toggle){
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
    }

    // --- Ensure header height CSS var is set so sticky sidebars sit below the header ---
    const header = document.querySelector('.site-header');
    function updateHeaderHeight(){
        if(!header) return;
        const h = Math.ceil(header.getBoundingClientRect().height);
        document.documentElement.style.setProperty('--header-height', h + 'px');
    }
    window.addEventListener('load', updateHeaderHeight);
    window.addEventListener('resize', updateHeaderHeight);
    document.addEventListener('DOMContentLoaded', updateHeaderHeight);

    // --- Search/filter logic and keyboard helpers (guards if no search on page) ---
    const search = document.getElementById('search');
    const clear = document.getElementById('clearSearch');
    function filter(q){
        const posts = Array.from(document.querySelectorAll('.post'));
        const query = (q||'').trim().toLowerCase();
        posts.forEach(p=>{
            const title = p.dataset.title || p.querySelector('.post-title')?.textContent || '';
            const tags = p.dataset.tags || '';
            const visible = !query || title.toLowerCase().includes(query) || tags.toLowerCase().includes(query);
            p.style.display = visible ? '' : 'none';
        });
    }
    if(search){
        search.addEventListener('input', e => filter(e.target.value));
        if(clear) clear.addEventListener('click', ()=>{ search.value=''; filter(''); search.focus(); });
        document.addEventListener('keydown', e => {
            const active = document.activeElement;
            const isTyping = active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.isContentEditable);
            if(e.key === '/' && !isTyping){
                e.preventDefault();
                search.focus();
            } else if(e.key === 'Escape'){
                if(document.activeElement === search){
                    search.value = '';
                    filter('');
                    search.blur();
                }
            }
        });
    }
})();