(function() {
'use strict';

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const app = $('#app');

const state = {
    theme: localStorage.getItem('pg-theme') || 'light',
    progress: JSON.parse(localStorage.getItem('pg-progress') || '{}'),
    bookmarks: JSON.parse(localStorage.getItem('pg-bookmarks') || '[]'),
    qcmScores: JSON.parse(localStorage.getItem('pg-qcm-scores') || '{}')
};

function saveState() {
    localStorage.setItem('pg-progress', JSON.stringify(state.progress));
    localStorage.setItem('pg-bookmarks', JSON.stringify(state.bookmarks));
    localStorage.setItem('pg-qcm-scores', JSON.stringify(state.qcmScores));
}

function markChapterRead(id) {
    state.progress['ch' + id] = Math.max(state.progress['ch' + id] || 0, 100);
    saveState();
}

function getOverallProgress() {
    let total = 0;
    for (let i = 1; i <= 5; i++) total += state.progress['ch' + i] || 0;
    return Math.round(total / 5);
}

// All rendered content is static educational data authored by us, not user input.
// No untrusted content is ever injected.
function setHTML(el, html) {
    el.innerHTML = html;
}

// Theme
function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    state.theme = t;
    localStorage.setItem('pg-theme', t);
}
applyTheme(state.theme);

$('#themeToggle').addEventListener('click', () => {
    applyTheme(state.theme === 'light' ? 'dark' : 'light');
});

// Mobile nav
$('#navToggle').addEventListener('click', () => {
    $('#navLinks').classList.toggle('open');
});

// Search
const searchOverlay = $('#searchOverlay');
$('#searchBtn').addEventListener('click', () => openSearch());

function openSearch() {
    searchOverlay.classList.add('active');
    $('#searchInput').value = '';
    $('#searchInput').focus();
    setHTML($('#searchResults'), '<div class="search-empty">Tapez pour rechercher dans tous les chapitres...</div>');
}

searchOverlay.addEventListener('click', e => {
    if (e.target === searchOverlay) searchOverlay.classList.remove('active');
});

$('#searchInput').addEventListener('input', e => {
    const q = e.target.value.trim().toLowerCase();
    if (q.length < 2) {
        setHTML($('#searchResults'), '<div class="search-empty">Tapez au moins 2 caracteres...</div>');
        return;
    }
    const results = [];
    PG.chapters.forEach(ch => {
        ch.sections.forEach(sec => {
            const plain = sec.content.replace(/<[^>]+>/g, '');
            const idx = plain.toLowerCase().indexOf(q);
            if (idx > -1 || sec.title.toLowerCase().includes(q)) {
                const start = Math.max(0, idx - 40);
                const excerpt = plain.substring(start, start + 120).trim();
                results.push({ chapter: ch, section: sec, excerpt, idx });
            }
        });
    });
    if (!results.length) {
        setHTML($('#searchResults'), '<div class="search-empty">Aucun resultat pour "' + escHtml(q) + '"</div>');
        return;
    }
    const re = new RegExp('(' + escRegex(q) + ')', 'gi');
    setHTML($('#searchResults'), results.slice(0, 10).map(r =>
        '<a class="search-result-item" href="#/chapter/' + r.chapter.id + '#' + r.section.id + '" onclick="document.getElementById(\'searchOverlay\').classList.remove(\'active\')">' +
            '<div class="result-chapter">Chapitre ' + r.chapter.id + '</div>' +
            '<div class="result-title">' + r.section.title.replace(re, '<mark>$1</mark>') + '</div>' +
            '<div class="result-excerpt">...' + escHtml(r.excerpt).replace(re, '<mark>$1</mark>') + '...</div>' +
        '</a>'
    ).join(''));
});

document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); openSearch(); }
    if (e.key === 'Escape') searchOverlay.classList.remove('active');
    if (e.key === 'd' && !e.ctrlKey && !['INPUT','TEXTAREA'].includes(document.activeElement.tagName)) {
        applyTheme(state.theme === 'light' ? 'dark' : 'light');
    }
});

// Scroll top
const scrollBtn = $('#scrollTop');
window.addEventListener('scroll', () => {
    scrollBtn.classList.toggle('visible', window.scrollY > 400);
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    if (docH > 0) $('#progressFill').style.width = (window.scrollY / docH * 100) + '%';
});
scrollBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Router
function route() {
    const hash = location.hash.slice(1) || '/';
    const parts = hash.split('#');
    const path = parts[0];
    const anchor = parts[1];

    $$('.nav-links a').forEach(a => a.classList.remove('active'));
    $$('.nav-links a').forEach(a => {
        if (a.getAttribute('href') === '#' + path) a.classList.add('active');
    });

    $('#navLinks').classList.remove('open');
    window.scrollTo(0, 0);

    if (path === '/' || path === '') renderHome();
    else if (path.startsWith('/chapter/')) renderChapter(parseInt(path.split('/')[2]), anchor);
    else if (path === '/chapters') renderChaptersList();
    else if (path === '/revision') renderRevision();
    else if (path === '/qcm') renderQCM();
    else if (path === '/exercises') renderExercises();
    else if (path === '/flashcards') renderFlashcards();
    else if (path === '/exam') renderExam();
    else renderHome();
}

window.addEventListener('hashchange', route);
route();

// Home
function renderHome() {
    const prog = getOverallProgress();
    setHTML(app,
    '<div class="hero">' +
        '<div class="hero-content fade-in-up">' +
            '<div class="hero-badge">Programmation Graphique 2025-2026</div>' +
            '<h1>Programmation Graphique 2D-3D</h1>' +
            '<p>Plateforme d\'apprentissage interactive pour maitriser les fondamentaux du graphisme 2D et 3D, de l\'animation et du rendu.</p>' +
            '<div class="hero-stats">' +
                '<div class="hero-stat"><span class="stat-num">5</span><span class="stat-label">Chapitres</span></div>' +
                '<div class="hero-stat"><span class="stat-num">100+</span><span class="stat-label">QCM</span></div>' +
                '<div class="hero-stat"><span class="stat-num">35+</span><span class="stat-label">Flashcards</span></div>' +
                '<div class="hero-stat"><span class="stat-num">' + prog + '%</span><span class="stat-label">Progression</span></div>' +
            '</div>' +
        '</div>' +
    '</div>' +
    '<div class="page-container">' +
        '<h2 class="section-title">Chapitres du cours</h2>' +
        '<div class="cards-grid">' +
            PG.chapters.map(ch =>
                '<div class="card fade-in-up" onclick="location.hash=\'#/chapter/' + ch.id + '\'">' +
                    '<div class="card-icon ' + ch.iconClass + '">' + ch.icon + '</div>' +
                    '<h3>Chapitre ' + ch.id + ' : ' + ch.title + '</h3>' +
                    '<p>' + ch.description + '</p>' +
                    '<div class="card-progress"><div class="card-progress-fill" style="width:' + (state.progress['ch'+ch.id]||0) + '%"></div></div>' +
                '</div>'
            ).join('') +
        '</div>' +
        '<h2 class="section-title" style="margin-top:48px">Outils d\'apprentissage</h2>' +
        '<div class="features-grid">' +
            '<div class="feature-card" onclick="location.hash=\'#/qcm\'"><div class="feat-icon">&#x1F4DD;</div><h4>QCM Interactifs</h4><p>100+ questions avec corrections</p></div>' +
            '<div class="feature-card" onclick="location.hash=\'#/revision\'"><div class="feat-icon">&#x1F4CB;</div><h4>Fiches de Revision</h4><p>Resumes et formules cles</p></div>' +
            '<div class="feature-card" onclick="location.hash=\'#/flashcards\'"><div class="feat-icon">&#x1F0CF;</div><h4>Flashcards</h4><p>35+ cartes interactives</p></div>' +
            '<div class="feature-card" onclick="location.hash=\'#/exercises\'"><div class="feat-icon">&#x270F;&#xFE0F;</div><h4>Exercices</h4><p>Pratique a 3 niveaux</p></div>' +
            '<div class="feature-card" onclick="location.hash=\'#/exam\'"><div class="feat-icon">&#x1F3AF;</div><h4>Preparation Examen</h4><p>Mode revision rapide</p></div>' +
            '<div class="feature-card" onclick="openSearch()"><div class="feat-icon">&#x1F50D;</div><h4>Recherche</h4><p>Ctrl+K pour rechercher</p></div>' +
        '</div>' +
    '</div>'
    );
}
window.openSearch = openSearch;

function renderChaptersList() {
    setHTML(app,
    '<div class="page-container">' +
        '<h1 style="margin-bottom:24px">Tous les chapitres</h1>' +
        '<div class="cards-grid">' +
            PG.chapters.map(ch =>
                '<div class="card" onclick="location.hash=\'#/chapter/' + ch.id + '\'">' +
                    '<div class="card-icon ' + ch.iconClass + '">' + ch.icon + '</div>' +
                    '<h3>Chapitre ' + ch.id + ' : ' + ch.title + '</h3>' +
                    '<p>' + ch.description + '</p>' +
                    '<p style="font-size:0.8rem;color:var(--text-muted)">' + ch.sections.length + ' sections</p>' +
                    '<div class="card-progress"><div class="card-progress-fill" style="width:' + (state.progress['ch'+ch.id]||0) + '%"></div></div>' +
                '</div>'
            ).join('') +
        '</div>' +
    '</div>'
    );
}

// Chapter
function renderChapter(id, anchor) {
    const ch = PG.chapters.find(c => c.id === id);
    if (!ch) { renderHome(); return; }
    markChapterRead(id);

    const navPrev = id > 1 ? '<button class="chapter-nav-btn" onclick="location.hash=\'#/chapter/' + (id-1) + '\'">&#8592; Chapitre ' + (id-1) + '</button>' : '<div></div>';
    const navNext = id < 5 ? '<button class="chapter-nav-btn" onclick="location.hash=\'#/chapter/' + (id+1) + '\'">Chapitre ' + (id+1) + ' &#8594;</button>' : '<div></div>';

    setHTML(app,
    '<div class="chapter-layout fade-in">' +
        '<aside class="chapter-sidebar">' +
            '<div class="chapter-toc">' +
                '<h4>Sommaire</h4>' +
                '<ul class="toc-list">' +
                    ch.sections.map(s => '<li><a href="#/chapter/' + id + '#' + s.id + '" onclick="scrollToSection(\'' + s.id + '\')">' + s.title + '</a></li>').join('') +
                '</ul>' +
            '</div>' +
        '</aside>' +
        '<article class="chapter-content">' +
            '<div class="chapter-header">' +
                '<span class="chapter-num">Chapitre ' + ch.id + '</span>' +
                '<h1>' + ch.title + '</h1>' +
            '</div>' +
            ch.sections.map(s => '<section id="' + s.id + '">' + s.content + '</section>').join('') +
            (id === 1 ? renderCoordDemo() : '') +
            '<div class="chapter-nav">' + navPrev + navNext + '</div>' +
        '</article>' +
    '</div>'
    );

    if (anchor) setTimeout(() => scrollToSection(anchor), 100);
    initTocObserver();
}

function initTocObserver() {
    const tocLinks = $$('.toc-list a');
    const sections = [];
    tocLinks.forEach(a => {
        const match = a.getAttribute('onclick');
        if (match) {
            const id = match.match(/'([^']+)'/);
            if (id) {
                const sec = document.getElementById(id[1]);
                if (sec) sections.push({ link: a, section: sec });
            }
        }
    });
    if (!sections.length) return;
    const obs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                tocLinks.forEach(x => x.classList.remove('active'));
                const found = sections.find(s => s.section === entry.target);
                if (found) found.link.classList.add('active');
            }
        });
    }, { rootMargin: '-80px 0px -70% 0px' });
    sections.forEach(s => obs.observe(s.section));
}

window.scrollToSection = function(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

function renderCoordDemo() {
    return '<div class="canvas-demo" id="coordDemo">' +
        '<h3>Demo interactive : Systeme de coordonnees 2D</h3>' +
        '<p style="font-size:0.9rem;color:var(--text-secondary);margin-bottom:12px">Deplacez la souris sur le canvas pour voir les coordonnees en temps reel</p>' +
        '<canvas id="coordCanvas" width="500" height="350"></canvas>' +
    '</div>';
}

function initDemos() {
    const canvas = document.getElementById('coordCanvas');
    if (!canvas || canvas.dataset.init) return;
    canvas.dataset.init = '1';
    const ctx = canvas.getContext('2d');
    let mx = 250, my = 175;

    function draw() {
        const dark = state.theme === 'dark';
        const bg = dark ? '#1a1a2e' : '#ffffff';
        const fg = dark ? '#e2e8f0' : '#1e293b';
        const grid = dark ? '#2a2a4e' : '#f0f0f0';
        const accent = '#6366f1';

        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, 500, 350);

        ctx.strokeStyle = grid;
        ctx.lineWidth = 1;
        for (let x = 0; x < 500; x += 25) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 350); ctx.stroke(); }
        for (let y = 0; y < 350; y += 25) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(500, y); ctx.stroke(); }

        ctx.strokeStyle = accent;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(500, 0); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 350); ctx.stroke();

        ctx.fillStyle = accent;
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText('X →', 460, 15);
        ctx.fillText('Y ↓', 8, 340);
        ctx.fillText('O(0,0)', 8, 15);

        ctx.setLineDash([5, 5]);
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(mx, 0); ctx.lineTo(mx, my); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, my); ctx.lineTo(mx, my); ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#ef4444';
        ctx.beginPath(); ctx.arc(mx, my, 6, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = fg;
        ctx.font = 'bold 14px sans-serif';
        ctx.fillText('P(' + mx + ', ' + my + ')', mx + 10, my - 10);

        ctx.fillStyle = accent;
        ctx.font = '12px sans-serif';
        ctx.fillText('x = ' + mx, mx + 5, 30);
        ctx.fillText('y = ' + my, 10, my - 5);
    }

    canvas.addEventListener('mousemove', e => {
        const rect = canvas.getBoundingClientRect();
        mx = Math.round(e.clientX - rect.left);
        my = Math.round(e.clientY - rect.top);
        mx = Math.max(0, Math.min(499, mx));
        my = Math.max(0, Math.min(349, my));
        draw();
    });
    draw();
}

setInterval(() => initDemos(), 500);

// QCM
function renderQCM() {
    setHTML(app,
    '<div class="page-container page-narrow">' +
        '<h1 style="margin-bottom:8px">QCM - Questions a Choix Multiples</h1>' +
        '<p style="color:var(--text-secondary);margin-bottom:24px">Testez vos connaissances avec 20 questions par chapitre</p>' +
        '<div class="qcm-header">' +
            '<div class="qcm-config">' +
                '<select class="qcm-select" id="qcmChapter">' +
                    '<option value="0">Tous les chapitres</option>' +
                    PG.chapters.map(c => '<option value="' + c.id + '">Ch.' + c.id + ' - ' + c.title + '</option>').join('') +
                '</select>' +
                '<select class="qcm-select" id="qcmCount">' +
                    '<option value="10">10 questions</option>' +
                    '<option value="20" selected>20 questions</option>' +
                    '<option value="0">Toutes</option>' +
                '</select>' +
                '<label style="font-size:0.9rem;display:flex;align-items:center;gap:6px">' +
                    '<input type="checkbox" id="qcmTimer"> Chrono (15 min)' +
                '</label>' +
            '</div>' +
            '<button class="qcm-btn" onclick="startQCM()">Commencer</button>' +
        '</div>' +
        '<div id="qcmArea"></div>' +
        renderPreviousScores() +
    '</div>'
    );
}

function renderPreviousScores() {
    const keys = Object.keys(state.qcmScores);
    if (!keys.length) return '';
    return '<div style="margin-top:32px">' +
        '<h3 style="margin-bottom:12px">Historique des scores</h3>' +
        keys.slice(-5).reverse().map(k => {
            const s = state.qcmScores[k];
            const col = s.pct >= 70 ? 'var(--success)' : s.pct >= 50 ? 'var(--warning)' : 'var(--error)';
            return '<div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border);font-size:0.9rem">' +
                '<span>' + escHtml(s.label) + '</span><span style="font-weight:700;color:' + col + '">' + s.pct + '%</span>' +
            '</div>';
        }).join('') +
    '</div>';
}

window.startQCM = function() {
    const chId = parseInt($('#qcmChapter').value);
    const count = parseInt($('#qcmCount').value);
    const timed = $('#qcmTimer').checked;

    let questions = [];
    if (chId === 0) {
        Object.values(PG.quizzes).forEach(qs => questions.push(...qs));
    } else {
        questions = [...(PG.quizzes[chId] || [])];
    }
    shuffle(questions);
    if (count > 0) questions = questions.slice(0, count);

    if (!questions.length) { setHTML($('#qcmArea'), '<p>Aucune question disponible.</p>'); return; }

    let current = 0, score = 0, answered = new Array(questions.length).fill(null);
    let timer = timed ? 15 * 60 : null;
    let timerInterval;

    function renderQ() {
        const q = questions[current];
        const isAnswered = answered[current] !== null;

        let optionsHtml = '';
        q.o.forEach((opt, i) => {
            let cls = '';
            if (isAnswered) {
                if (i === q.a) cls = 'correct';
                else if (i === answered[current]) cls = 'incorrect';
            }
            const click = !isAnswered ? ' onclick="answerQCM(' + i + ')"' : '';
            optionsHtml += '<div class="qcm-option ' + cls + '"' + click + '>' +
                '<span class="option-letter">' + 'ABCD'[i] + '</span>' +
                '<span>' + escHtml(opt) + '</span>' +
            '</div>';
        });

        let explanation = '';
        if (isAnswered) {
            const correct = answered[current] === q.a;
            explanation = '<div class="qcm-explanation"><strong>' +
                (correct ? '✅ Correct !' : '❌ Incorrect.') +
                '</strong> ' + escHtml(q.e) + '</div>';
        }

        let buttons = '';
        if (current > 0) buttons += '<button class="qcm-btn secondary" onclick="qcmNav(-1)">← Precedente</button>';
        if (isAnswered && current < questions.length - 1) buttons += '<button class="qcm-btn" onclick="qcmNav(1)">Suivante →</button>';
        if (isAnswered && current === questions.length - 1) buttons += '<button class="qcm-btn" onclick="showQCMResults()">Voir les resultats</button>';

        setHTML($('#qcmArea'),
            '<div class="qcm-progress-bar"><div class="qcm-progress-fill" style="width:' + ((current+1)/questions.length*100) + '%"></div></div>' +
            '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">' +
                '<span style="font-size:0.9rem;color:var(--text-muted)">Question ' + (current+1) + ' / ' + questions.length + '</span>' +
                (timer !== null ? '<span class="qcm-timer" id="timerDisp">' + formatTime(timer) + '</span>' : '') +
            '</div>' +
            '<div class="qcm-question-card">' +
                '<div class="qcm-question-text">' + escHtml(q.q) + '</div>' +
                '<div class="qcm-options">' + optionsHtml + '</div>' +
                explanation +
            '</div>' +
            '<div style="display:flex;gap:12px;justify-content:center;margin-top:16px">' + buttons + '</div>'
        );
    }

    window.answerQCM = function(i) {
        answered[current] = i;
        if (i === questions[current].a) score++;
        renderQ();
    };

    window.qcmNav = function(dir) {
        current += dir;
        renderQ();
    };

    window.showQCMResults = function() {
        if (timerInterval) clearInterval(timerInterval);
        const pct = Math.round(score / questions.length * 100);
        const cls = pct >= 80 ? 'excellent' : pct >= 60 ? 'good' : pct >= 40 ? 'average' : 'poor';
        const msg = pct >= 80 ? 'Excellent travail !' : pct >= 60 ? 'Bon travail, continuez !' : pct >= 40 ? 'Pas mal, mais revisez encore.' : 'Il faut revoir le cours.';

        const key = Date.now().toString();
        state.qcmScores[key] = { label: chId === 0 ? 'Tous les chapitres' : 'Chapitre ' + chId, pct: pct, date: new Date().toLocaleDateString() };
        saveState();

        setHTML($('#qcmArea'),
            '<div class="qcm-score-card fade-in-up">' +
                '<div class="score-circle ' + cls + '">' + pct + '%</div>' +
                '<h2>' + msg + '</h2>' +
                '<p style="color:var(--text-secondary);margin:12px 0">' + score + ' / ' + questions.length + ' bonnes reponses</p>' +
                '<div style="display:flex;gap:12px;justify-content:center;margin-top:24px">' +
                    '<button class="qcm-btn secondary" onclick="renderQCM()">Nouveau QCM</button>' +
                    '<button class="qcm-btn" onclick="location.hash=\'#/revision\'">Reviser</button>' +
                '</div>' +
            '</div>'
        );
    };
    window.renderQCM = renderQCM;

    if (timed) {
        timerInterval = setInterval(() => {
            timer--;
            const el = document.getElementById('timerDisp');
            if (el) {
                el.textContent = formatTime(timer);
                el.className = 'qcm-timer' + (timer < 120 ? ' danger' : timer < 300 ? ' warning' : '');
            }
            if (timer <= 0) { clearInterval(timerInterval); window.showQCMResults(); }
        }, 1000);
    }

    renderQ();
};

// Exercises
function renderExercises() {
    let selectedCh = 0, selectedDiff = 'all';

    function render() {
        let exercises = [];
        if (selectedCh === 0) {
            Object.entries(PG.exercises).forEach(function(entry) {
                var ch = parseInt(entry[0]);
                entry[1].forEach(function(ex) { exercises.push(Object.assign({}, ex, {ch: ch})); });
            });
        } else {
            exercises = (PG.exercises[selectedCh] || []).map(function(ex) { return Object.assign({}, ex, {ch: selectedCh}); });
        }
        if (selectedDiff !== 'all') exercises = exercises.filter(function(ex) { return ex.difficulty === selectedDiff; });

        var tabsHtml = [{v:0,l:'Tous'}].concat(PG.chapters.map(function(c) { return {v:c.id,l:'Ch.'+c.id}; })).map(function(t) {
            return '<button class="tab-btn ' + (selectedCh===t.v?'active':'') + '" onclick="window._exCh=' + t.v + ';window._exRender()">' + t.l + '</button>';
        }).join('');

        var diffsHtml = [{v:'all',l:'Tous'},{v:'easy',l:'Debutant'},{v:'medium',l:'Intermediaire'},{v:'hard',l:'Avance'}].map(function(d) {
            return '<button class="diff-btn ' + (selectedDiff===d.v?'active':'') + '" onclick="window._exDiff=\'' + d.v + '\';window._exRender()">' + d.l + '</button>';
        }).join('');

        var exHtml = '';
        if (exercises.length) {
            exercises.forEach(function(ex, i) {
                var diffLabel = ex.difficulty === 'easy' ? 'Debutant' : ex.difficulty === 'medium' ? 'Intermediaire' : 'Avance';
                exHtml += '<div class="exercise-card">' +
                    '<div class="exercise-header" onclick="toggleExercise(' + i + ')">' +
                        '<h4><span class="card-tag tag-' + ex.difficulty + '">' + diffLabel + '</span>' +
                        escHtml(ex.title) + ' <span style="color:var(--text-muted);font-weight:400;font-size:0.85rem">- Ch.' + ex.ch + '</span></h4>' +
                        '<span style="font-size:1.2rem;transition:transform 0.3s" id="exArrow' + i + '">▸</span>' +
                    '</div>' +
                    '<div class="exercise-body" id="exBody' + i + '">' +
                        '<p>' + escHtml(ex.statement) + '</p>' +
                        '<button class="toggle-solution" onclick="toggleSolution(' + i + ')">Voir la solution</button>' +
                        '<div class="exercise-solution" id="exSol' + i + '">' +
                            '<strong>Solution :</strong><br><pre style="white-space:pre-wrap;font-family:var(--font);margin-top:8px">' + escHtml(ex.solution) + '</pre>' +
                        '</div>' +
                    '</div>' +
                '</div>';
            });
        } else {
            exHtml = '<p style="text-align:center;color:var(--text-muted);padding:32px">Aucun exercice pour cette selection.</p>';
        }

        setHTML(app,
        '<div class="page-container page-narrow">' +
            '<h1 style="margin-bottom:8px">Exercices</h1>' +
            '<p style="color:var(--text-secondary);margin-bottom:24px">Entrainez-vous avec des exercices a 3 niveaux de difficulte</p>' +
            '<div class="tabs">' + tabsHtml + '</div>' +
            '<div class="difficulty-filter">' + diffsHtml + '</div>' +
            exHtml +
        '</div>'
        );
    }

    window._exRender = function() {
        selectedCh = window._exCh !== undefined ? window._exCh : selectedCh;
        selectedDiff = window._exDiff !== undefined ? window._exDiff : selectedDiff;
        render();
    };
    render();
}

window.toggleExercise = function(i) {
    var body = document.getElementById('exBody' + i);
    var arrow = document.getElementById('exArrow' + i);
    if (!body) return;
    body.classList.toggle('open');
    if (arrow) arrow.style.transform = body.classList.contains('open') ? 'rotate(90deg)' : '';
};
window.toggleSolution = function(i) {
    var sol = document.getElementById('exSol' + i);
    if (sol) sol.classList.toggle('visible');
};

// Flashcards
function renderFlashcards() {
    let selectedCh = 0;
    let cards = [];
    let idx = 0;

    function loadCards() {
        cards = selectedCh === 0 ? PG.flashcards.slice() : PG.flashcards.filter(function(f) { return f.ch === selectedCh; });
        idx = 0;
    }

    function render() {
        loadCards();
        renderCard();
    }

    function renderCard() {
        if (!cards.length) { setHTML(app, '<div class="page-container"><p>Aucune flashcard disponible.</p></div>'); return; }
        var c = cards[idx];
        var tabsHtml = [{v:0,l:'Toutes'}].concat(PG.chapters.map(function(ch) { return {v:ch.id,l:'Ch.'+ch.id}; })).map(function(t) {
            return '<button class="tab-btn ' + (selectedCh===t.v?'active':'') + '" onclick="window._fcCh=' + t.v + ';window._fcRender()">' + t.l + '</button>';
        }).join('');

        setHTML(app,
        '<div class="page-container page-narrow" style="text-align:center">' +
            '<h1 style="margin-bottom:8px">Flashcards</h1>' +
            '<p style="color:var(--text-secondary);margin-bottom:16px">Cliquez sur la carte pour la retourner</p>' +
            '<div class="tabs" style="justify-content:center">' + tabsHtml + '</div>' +
            '<div class="flashcard-container">' +
                '<div class="flashcard-wrapper" onclick="document.querySelector(\'.flashcard\').classList.toggle(\'flipped\')">' +
                    '<div class="flashcard" id="flashcard">' +
                        '<div class="flashcard-face flashcard-front">' +
                            '<div class="flashcard-label">Chapitre ' + c.ch + ' - Definition</div>' +
                            '<div class="flashcard-text">' + escHtml(c.front) + '</div>' +
                            '<div class="flashcard-hint">Cliquez pour voir la reponse</div>' +
                        '</div>' +
                        '<div class="flashcard-face flashcard-back">' +
                            '<div class="flashcard-label">Reponse</div>' +
                            '<div class="flashcard-text">' + escHtml(c.back) + '</div>' +
                        '</div>' +
                    '</div>' +
                '</div>' +
                '<div class="flashcard-counter">' + (idx+1) + ' / ' + cards.length + '</div>' +
                '<div class="flashcard-controls">' +
                    '<button onclick="window._fcNav(-1)"' + (idx===0?' disabled':'') + '>← Precedente</button>' +
                    '<button onclick="window._fcShuffle()">Melanger</button>' +
                    '<button onclick="window._fcNav(1)"' + (idx>=cards.length-1?' disabled':'') + '>Suivante →</button>' +
                '</div>' +
            '</div>' +
        '</div>'
        );
    }

    window._fcRender = function() {
        selectedCh = window._fcCh !== undefined ? window._fcCh : selectedCh;
        render();
    };
    window._fcNav = function(dir) {
        idx = Math.max(0, Math.min(cards.length - 1, idx + dir));
        renderCard();
    };
    window._fcShuffle = function() {
        shuffle(cards);
        idx = 0;
        renderCard();
    };

    render();
}

// Revision
function renderRevision() {
    let selectedCh = 0;

    function render() {
        var chapters = selectedCh === 0 ? PG.chapters : PG.chapters.filter(function(c) { return c.id === selectedCh; });

        var tabsHtml = [{v:0,l:'Tous'}].concat(PG.chapters.map(function(c) { return {v:c.id,l:'Ch.'+c.id}; })).map(function(t) {
            return '<button class="tab-btn ' + (selectedCh===t.v?'active':'') + '" onclick="window._revCh=' + t.v + ';window._revRender()">' + t.l + '</button>';
        }).join('');

        setHTML(app,
        '<div class="page-container">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:24px">' +
                '<div><h1 style="margin-bottom:4px">Fiches de Revision</h1><p style="color:var(--text-secondary)">Resumes concis pour reviser efficacement</p></div>' +
                '<button class="print-btn" onclick="window.print()">Imprimer</button>' +
            '</div>' +
            '<div class="tabs">' + tabsHtml + '</div>' +
            chapters.map(function(ch) {
                return '<div class="revision-card">' +
                    '<h2>' + ch.icon + ' Chapitre ' + ch.id + ' : ' + ch.title + '</h2>' +
                    getRevisionContent(ch.id) +
                '</div>';
            }).join('') +
        '</div>'
        );
    }

    window._revRender = function() {
        selectedCh = window._revCh !== undefined ? window._revCh : selectedCh;
        render();
    };
    render();
}

function getRevisionContent(id) {
    var content = {
        1: '<h3>Systemes de coordonnees</h3>' +
'<ul class="revision-points">' +
'<li>Origine (0,0) en <strong>haut a gauche</strong> en programmation (inverse des maths)</li>' +
'<li>X augmente vers la droite, <strong>Y augmente vers le bas</strong></li>' +
'<li>Coordonnees fenetre : 0 &le; x &le; w-1, 0 &le; y &le; h-1</li>' +
'<li>Coordonnees texture (UV) : normalisees <strong>0 a 1</strong></li>' +
'</ul>' +
'<h3>Vecteurs</h3>' +
'<ul class="revision-points">' +
'<li>Vecteur AB = <span class="revision-formula">[Xb-Xa, Yb-Ya]</span></li>' +
'<li>Magnitude 2D : <span class="revision-formula">||U|| = &radic;(x&sup2; + y&sup2;)</span></li>' +
'<li>Produit scalaire : <span class="revision-formula">A&middot;B = Ax*Bx + Ay*By + Az*Bz</span> (= 0 si perpendiculaires)</li>' +
'<li>Produit vectoriel : A &times; B = C perpendiculaire, anti-commutatif</li>' +
'<li>Repere main droite = OpenGL, main gauche = DirectX</li>' +
'</ul>',
        2: '<h3>Primitives 3D</h3>' +
'<ul class="revision-points">' +
'<li><strong>Triangle</strong> = primitive universelle du GPU (toujours coplanaire)</li>' +
'<li>Vertex = point (X,Y,Z) + attributs (couleur, normale, UV)</li>' +
'<li>Mesh = vertices + edges + faces</li>' +
'<li>Index buffer reutilise les vertices, optimise la memoire</li>' +
'</ul>' +
'<h3>Pipeline 3D</h3>' +
'<ul class="revision-points">' +
'<li><strong>Vertices &rarr; Primitives &rarr; Fragments &rarr; Processed Fragments &rarr; Pixels</strong></li>' +
'<li>Fragment &ne; Pixel (fragment = pixel potentiel avec attributs)</li>' +
'<li>Graphe de scene : arbre hierarchique, transformations propagees parent &rarr; enfants</li>' +
'</ul>',
        3: '<h3>Techniques d\'animation</h3>' +
'<ul class="revision-points">' +
'<li><strong>Trajectoire</strong> : objet suit un chemin predefini (spline)</li>' +
'<li><strong>Motion Capture</strong> : capteurs sur acteur reel. Rapide, realiste, couteux</li>' +
'<li>Optique (cameras IR, occlusion) vs Gyroscopique (capteurs, pas d\'occlusion)</li>' +
'<li><strong>Keyframe</strong> : valeurs cles + interpolation. Flexible, creatif</li>' +
'<li><strong>Procedurale</strong> : algorithmes/physique pour cheveux, eau, feu. Realiste mais couteux en calcul</li>' +
'</ul>',
        4: '<h3>Sources de lumiere</h3>' +
'<ul class="revision-points">' +
'<li><strong>Directionnelle</strong> : rayons paralleles, pas d\'attenuation (soleil)</li>' +
'<li><strong>Ponctuelle</strong> : depuis un point, attenuation avec distance (ampoule)</li>' +
'<li><strong>Ambiante</strong> : uniforme, pas de profondeur</li>' +
'<li><strong>Spot</strong> : cone directionnel (lampe torche)</li>' +
'</ul>' +
'<h3>Reflexion</h3>' +
'<ul class="revision-points">' +
'<li><strong>Diffuse</strong> : surface rugueuse, lumiere dispersee</li>' +
'<li><strong>Speculaire</strong> : surface lisse, tache brillante</li>' +
'<li>Phong : <span class="revision-formula">Couleur = Ambiante + Diffuse + Speculaire</span></li>' +
'<li>Plusieurs sources : contributions s\'<strong>additionnent</strong></li>' +
'</ul>',
        5: '<h3>Visualisation 3D</h3>' +
'<ul class="revision-points">' +
'<li><strong>Projection</strong> : 3D &rarr; 2D avec perspective, via camera</li>' +
'<li><strong>UV Unwrapping</strong> : depliage 3D pour texture 2D</li>' +
'<li>Camera : position, cible, FOV, near plane, far plane</li>' +
'<li><strong>View Frustum</strong> + Frustum Culling = optimisation</li>' +
'<li>FOV grand = vision large, FOV petit = zoom</li>' +
'</ul>' +
'<h3>Rendu</h3>' +
'<ul class="revision-points">' +
'<li><strong>Rasterisation</strong> : triangles &rarr; pixels, rapide, jeux video</li>' +
'<li><strong>Ray Tracing</strong> : par pixel, photorealiste, lent, films</li>' +
'<li>Fog : masque pop-in + ambiance</li>' +
'</ul>'
    };
    return content[id] || '';
}

// Exam
function renderExam() {
    var conceptCards = [
        {t:"Coordonnees 2D",d:"Origine en haut a gauche, Y inverse, UV normalisees 0-1"},
        {t:"Vecteurs",d:"Formules : AB, magnitude, produit scalaire (=0 si perp.), produit vectoriel"},
        {t:"Triangle = primitive universelle",d:"Toujours coplanaire, optimal GPU. Quads convertis en 2 triangles"},
        {t:"Pipeline 3D",d:"Vertices, Primitives, Fragments, Processed Fragments, Pixels"},
        {t:"Fragment vs Pixel",d:"Fragment = pixel potentiel avec attributs. Pixel = resultat final"},
        {t:"Graphe de scene",d:"Arbre hierarchique, transformations propagees parent vers enfants"},
        {t:"Motion Capture vs Keyframe",d:"MoCap = rapide/realiste mais limite. Keyframe = lent/flexible/creatif"},
        {t:"Reflexion diffuse vs speculaire",d:"Diffuse = surface rugueuse. Speculaire = surface lisse"},
        {t:"Sources de lumiere",d:"Directionnelle (parallele), Ponctuelle (attenuation), Ambiante (uniforme)"},
        {t:"Rasterisation vs Ray Tracing",d:"Raster = rapide/jeux. RT = realiste/films"},
        {t:"Camera 3D",d:"5 params : position, cible, FOV, near plane, far plane"},
        {t:"Frustum Culling",d:"N'afficher que les objets dans le view frustum"}
    ];

    var examQuestions = [
        "Expliquez la difference entre le repere main droite et le repere main gauche.",
        "Decrivez les 5 etapes du pipeline 3D et le role de chacune.",
        "Comparez la reflexion diffuse et la reflexion speculaire avec des exemples.",
        "Avantages et inconvenients de la Motion Capture vs animation par images cles ?",
        "Expliquez le principe du Frustum Culling et son importance.",
        "Comparez rasterisation et ray tracing : principe, avantages, usage.",
        "Qu'est-ce que l'UV Unwrapping ? Pourquoi U et V au lieu de X et Y ?",
        "Decrivez le modele d'eclairage de Phong et ses 3 composantes."
    ];

    setHTML(app,
    '<div class="page-container">' +
        '<h1 style="margin-bottom:8px">Preparation a l\'examen</h1>' +
        '<p style="color:var(--text-secondary);margin-bottom:32px">Concepts cles, questions frequentes et revision rapide</p>' +

        '<div class="exam-section">' +
            '<h3>🎯 Concepts les plus importants pour l\'examen</h3>' +
            '<div class="cards-grid" style="grid-template-columns:repeat(auto-fill,minmax(280px,1fr))">' +
                conceptCards.map(function(c) {
                    return '<div class="card" style="cursor:default"><h3 style="font-size:0.95rem;color:var(--primary);margin-bottom:6px">' +
                        escHtml(c.t) + '</h3><p style="font-size:0.85rem">' + escHtml(c.d) + '</p></div>';
                }).join('') +
            '</div>' +
        '</div>' +

        '<div class="exam-section">' +
            '<h3>⚡ Revision rapide - QCM</h3>' +
            '<p style="margin-bottom:12px">Lancez un QCM rapide sur tous les chapitres :</p>' +
            '<div style="display:flex;gap:12px;flex-wrap:wrap">' +
                '<button class="qcm-btn" onclick="location.hash=\'#/qcm\'">QCM complet</button>' +
                '<button class="qcm-btn secondary" onclick="location.hash=\'#/flashcards\'">Flashcards</button>' +
                '<button class="qcm-btn secondary" onclick="location.hash=\'#/revision\'">Fiches de revision</button>' +
            '</div>' +
        '</div>' +

        '<div class="exam-section">' +
            '<h3>📝 Questions d\'examen typiques</h3>' +
            '<div style="display:flex;flex-direction:column;gap:12px;margin-top:12px">' +
                examQuestions.map(function(q, i) {
                    var idx = 100 + i;
                    return '<div class="exercise-card">' +
                        '<div class="exercise-header" onclick="toggleExercise(' + idx + ')">' +
                            '<h4 style="font-size:0.9rem">' + escHtml(q) + '</h4>' +
                            '<span style="font-size:1.2rem" id="exArrow' + idx + '">▸</span>' +
                        '</div>' +
                        '<div class="exercise-body" id="exBody' + idx + '">' +
                            '<p style="color:var(--text-muted);font-style:italic">Essayez de repondre avant de consulter vos notes.</p>' +
                        '</div>' +
                    '</div>';
                }).join('') +
            '</div>' +
        '</div>' +

        '<div class="exam-section">' +
            '<h3>💡 Conseils pour l\'examen</h3>' +
            '<ul style="list-style:none;display:flex;flex-direction:column;gap:8px">' +
                '<li>✅ Revoir les <strong>definitions</strong> de chaque chapitre (flashcards)</li>' +
                '<li>✅ Maitriser les <strong>formules</strong> : magnitude, produit scalaire, Phong</li>' +
                '<li>✅ Comprendre les <strong>differences</strong> : fragment/pixel, diffuse/speculaire, rasterisation/ray tracing</li>' +
                '<li>✅ Savoir <strong>ordonner</strong> les etapes du pipeline 3D</li>' +
                '<li>✅ Connaitre les <strong>avantages/inconvenients</strong> de chaque technique d\'animation</li>' +
                '<li>✅ Faire les <strong>exercices</strong> de calcul (vecteurs, coordonnees UV)</li>' +
            '</ul>' +
        '</div>' +
    '</div>'
    );
}

// Utils
function shuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
    }
    return arr;
}

function formatTime(s) {
    var m = Math.floor(s / 60);
    return m + ':' + String(s % 60).padStart(2, '0');
}

function escHtml(s) {
    var d = document.createElement('div');
    d.textContent = s;
    return d.innerHTML;
}

function escRegex(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

})();
