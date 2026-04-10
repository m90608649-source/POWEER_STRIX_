/* FILE 3: script.js */
AOS.init({ duration: 800, once: true });

// PS5 GAMES
const ps5Games = ["NFS Heat", "Spider-Man Miles Morales", "GTA V", "Mortal Kombat", "Tekken 8", "WWE 2K25", "FIFA 23", "The Last of Us 2 Remastered", "FarCry 6", "The Crew Motorfest", "A Way Out", "Elden Ring"];

// PS4 GAMES
const ps4Games = ["Spider-Man Miles Morales", "GTA V", "Mortal Kombat", "NFS Heat", "Multiplayer Games", "WWE 2K25", "FIFA 23", "Tekken 8", "A Way Out"];

function getGameIcon(name) {
    const n = name.toLowerCase();
    if (n.includes('nfs') || n.includes('crew')) return 'fas fa-car';
    if (n.includes('spider')) return 'fas fa-spider';
    if (n.includes('gta')) return 'fas fa-city';
    if (n.includes('mortal')) return 'fas fa-fist-raised';
    if (n.includes('tekken')) return 'fas fa-user-ninja';
    if (n.includes('wwe')) return 'fas fa-fist-raised';
    if (n.includes('fifa')) return 'fas fa-futbol';
    if (n.includes('last')) return 'fas fa-skull';
    if (n.includes('farcry')) return 'fas fa-tree';
    if (n.includes('way')) return 'fas fa-users';
    if (n.includes('elden')) return 'fas fa-dragon';
    return 'fas fa-gamepad';
}

function renderGames() {
    const ps5Grid = document.getElementById('ps5Grid');
    const ps4Grid = document.getElementById('ps4Grid');
    if (ps5Grid) {
        ps5Games.forEach(game => {
            const card = document.createElement('div');
            card.className = 'game-card';
            card.setAttribute('data-aos', 'zoom-in');
            card.innerHTML = `<i class="${getGameIcon(game)}"></i><h3>${game}</h3><p>PS5 | 4K HDR</p>`;
            card.onclick = () => window.open('https://www.instagram.com/power_strix', '_blank');
            ps5Grid.appendChild(card);
        });
    }
    if (ps4Grid) {
        ps4Games.forEach(game => {
            const card = document.createElement('div');
            card.className = 'game-card';
            card.setAttribute('data-aos', 'zoom-in');
            card.innerHTML = `<i class="${getGameIcon(game)}"></i><h3>${game}</h3><p>PS4 | Multiplayer</p>`;
            card.onclick = () => window.open('https://www.instagram.com/power_strix', '_blank');
            ps4Grid.appendChild(card);
        });
    }
}

function setupSearch() {
    const search = document.getElementById('gameSearch');
    if (search) {
        search.addEventListener('input', (e) => {
            const q = e.target.value.toLowerCase();
            document.querySelectorAll('.game-card').forEach(card => {
                const title = card.querySelector('h3')?.innerText.toLowerCase() || '';
                card.style.display = title.includes(q) || q === '' ? 'block' : 'none';
            });
        });
    }
}

function animateCounters() {
    document.querySelectorAll('.stat-number').forEach(counter => {
        const target = parseInt(counter.dataset.target);
        let current = 0;
        const inc = target / 50;
        const update = () => {
            current += inc;
            if (current < target) {
                counter.innerText = Math.floor(current);
                requestAnimationFrame(update);
            } else counter.innerText = target;
        };
        update();
    });
}

let loadPercent = 0;
function handleLoading() {
    const percentSpan = document.getElementById('loadingPercent');
    const interval = setInterval(() => {
        loadPercent += Math.random() * 15;
        if (loadPercent >= 100) {
            loadPercent = 100;
            clearInterval(interval);
            setTimeout(() => {
                const loader = document.getElementById('loadingScreen');
                const main = document.getElementById('mainContent');
                if (loader && main) {
                    loader.style.opacity = '0';
                    setTimeout(() => {
                        loader.style.display = 'none';
                        main.style.opacity = '1';
                        animateCounters();
                        AOS.refresh();
                    }, 500);
                }
            }, 300);
        }
        if (percentSpan) percentSpan.innerText = Math.floor(loadPercent);
    }, 150);
}

function setupNav() {
    const sections = document.querySelectorAll('section');
    const links = document.querySelectorAll('.nav-link');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            if (scrollY >= (section.offsetTop - 100)) current = section.getAttribute('id');
        });
        links.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
        });
    });
}

function setupSmooth() {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
    });
}

function setupButtons() {
    const redirect = () => window.open('https://www.instagram.com/power_strix', '_blank');
    document.getElementById('startPlayingBtn')?.addEventListener('click', redirect);
    document.getElementById('watchTrailerBtn')?.addEventListener('click', redirect);
    document.getElementById('bookNavBtn')?.addEventListener('click', redirect);
    document.querySelectorAll('.btn-book-now').forEach(btn => btn.addEventListener('click', redirect));
}

let musicPlaying = true;
const bgMusic = document.getElementById('bgMusic');
const audioToggle = document.getElementById('audioToggle');
const audioIcon = document.getElementById('audioIcon');

function initMusic() {
    if (bgMusic) { bgMusic.volume = 0.3; bgMusic.loop = true; bgMusic.play().catch(e => console.log("Click anywhere to play")); }
    if (audioToggle) {
        audioToggle.addEventListener('click', () => {
            if (musicPlaying) {
                if (bgMusic) bgMusic.pause();
                if (audioIcon) audioIcon.className = 'fas fa-music';
                musicPlaying = false;
            } else {
                if (bgMusic) bgMusic.play().catch(e => console.log("error"));
                if (audioIcon) audioIcon.className = 'fas fa-volume-up';
                musicPlaying = true;
            }
        });
    }
    document.body.addEventListener('click', () => {
        if (musicPlaying && bgMusic && bgMusic.paused) bgMusic.play().catch(e => console.log("error"));
    }, { once: true });
}

function setupBackToTop() {
    const btn = document.getElementById('backToTop');
    window.addEventListener('scroll', () => btn.style.display = window.scrollY > 300 ? 'block' : 'none');
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

function animateVisualizer() {
    setInterval(() => {
        document.querySelectorAll('.v-bar').forEach(bar => bar.style.height = Math.floor(Math.random() * 50) + 10 + 'px');
    }, 200);
}

document.addEventListener('DOMContentLoaded', () => {
    renderGames();
    setupSearch();
    setupNav();
    setupSmooth();
    setupButtons();
    initMusic();
    setupBackToTop();
    animateVisualizer();
    handleLoading();
});