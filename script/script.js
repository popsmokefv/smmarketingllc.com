const PAGES = ['home','services','business','about','contact','blog'];

function navigate(p) {
    PAGES.forEach(id => {
        const el = document.getElementById('page-' + id);
        if (el) el.classList.remove('active');
    });
    const tgt = document.getElementById('page-' + p);
    if (tgt) tgt.classList.add('active');

    document.querySelectorAll('[data-page]').forEach(a => {
        a.classList.toggle('active', a.dataset.page === p);
    });
    document.querySelectorAll('[data-mpage]').forEach(a => {
        a.classList.toggle('active', a.dataset.mpage === p);
    });

    window.scrollTo({top:0, behavior:'smooth'});
}

function nav2(p) { navigate(p); closeMenu(); }

// Navbar scroll
const nb = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    nb.classList.toggle('scrolled', window.scrollY > 50);
}, {passive:true});

// Mobile menu
function toggleMenu() {
    const m = document.getElementById('mobile-menu');
    const h = document.getElementById('hbg');
    m.classList.toggle('open');
    h.classList.toggle('open');
}
function closeMenu() {
    document.getElementById('mobile-menu').classList.remove('open');
    document.getElementById('hbg').classList.remove('open');
}
window.addEventListener('resize', () => { if (window.innerWidth > 768) closeMenu(); });

// Expandable cards
function toggleCard(id) {
    const c = document.getElementById(id);
    if (c) c.classList.toggle('open');
}

// Blog toggle
function toggleBlog(id) {
    const c = document.getElementById(id);
    if (!c) return;
    c.classList.toggle('open');
    const btn = c.querySelector('.blog-toggle');
    if (btn) btn.innerHTML = c.classList.contains('open')
        ? 'Read Less <span class="arr" style="display:inline-block;transform:rotate(180deg)">&#8595;</span>'
        : 'Read More <span class="arr">&#8595;</span>';
}

// Contact form
function submitForm() {
    const name = document.getElementById('cn').value.trim();
    const email = document.getElementById('ce').value.trim();
    const msg = document.getElementById('cm').value.trim();
    if (!name || !email || !msg) {
        alert('Please fill in Name, Email, and Message.');
        return;
    }
    ['cn','ce','cp','cm'].forEach(id => { const el = document.getElementById(id); if(el) el.value=''; });
    const ok = document.getElementById('fok');
    if (ok) { ok.style.display='block'; setTimeout(()=>{ ok.style.display='none'; }, 6000); }
}

// Init
navigate('home');
