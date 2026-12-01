function insertHtmlAtScript(html) {
    const script = document.currentScript;
    if (script && script.parentNode) {
        script.insertAdjacentHTML('afterend', html);
    } else if (document.body) {
        document.body.insertAdjacentHTML('beforeend', html);
    }
}

function renderHeader(basePath) {
    insertHtmlAtScript(`
    <nav class="navbar">
        <a href="${basePath}index.html" class="brand">
            <img src="${basePath}IMAGE/PPOST__1_-removebg-preview.png" alt="PPOST Logo">
        </a>
        <div class="nav-links">
            <a href="${basePath}index.html" class="nav-link">Home</a>
            <a href="${basePath}contact.html" class="nav-link">Contact</a>
            <a href="${basePath}privacy.html" class="nav-link">Privacy</a>
        </div>
    </nav>
    `);
}

const PPOST_LIST = [
    { file: 'delimitation_2026.html', title: "India's 2026 Delimitation Projections" },
    { file: 'aadhaar_stack.html', title: "India's Identity Stack" },
    { file: 'chromium_memory.html', title: "Reactive Memory Management Is Not Enough" },
    { file: 'india_lag.html', title: "The Digital Sovereignty Manifesto" },
    { file: 'github_density.html', title: "The Density Deficit" },
    { file: 'intentional_consumerism.html', title: "Intentional Consumerism" }
];

function renderFooter() {
    const path = window.location.pathname.toLowerCase();
    const isPost = path.includes('/post/');
    const basePath = isPost ? '../' : './';
    let postNav = '';

    if (isPost) {
        const currentFile = path.split('/').pop();
        const idx = PPOST_LIST.findIndex(p => p.file === currentFile);
        const newer = idx > 0 ? PPOST_LIST[idx - 1] : null;
        const older = (idx !== -1 && idx < PPOST_LIST.length - 1) ? PPOST_LIST[idx + 1] : null;

        const prevNextHtml = (newer || older) ? `
            <div class="post-prev-next">
                <div>${newer ? `<a href="${newer.file}" class="back-posts-btn">&larr; Newer: ${newer.title}</a>` : ''}</div>
                <div style="text-align:right;">${older ? `<a href="${older.file}" class="back-posts-btn">Older: ${older.title} &rarr;</a>` : ''}</div>
            </div>
        ` : '';

        postNav = `
            <div class="back-posts-wrap">
                ${prevNextHtml}
                <div class="back-posts-actions">
                    <a href="../index.html" class="back-posts-btn">&larr; Back to all posts</a>
                    <button type="button" class="copy-link-btn" id="copy-post-link">Copy link</button>
                </div>
            </div>
        `;
    }

    insertHtmlAtScript(`
    <footer>
        ${postNav}
        &copy; 2026 PPOST. All rights reserved. &middot; <a href="https://ppost1.substack.com" target="_blank" rel="noopener noreferrer">Subscribe</a>
    </footer>
    `);

    if (isPost) {
        if (!document.getElementById('reading-progress-bar')) {
            document.body.insertAdjacentHTML('afterbegin', '<div class="reading-progress" id="reading-progress-bar"></div>');
            const bar = document.getElementById('reading-progress-bar');
            const updateProgress = () => {
                const doc = document.documentElement;
                const scrollable = doc.scrollHeight - doc.clientHeight;
                const pct = scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0;
                bar.style.width = pct.toFixed(1) + '%';
            };
            window.addEventListener('scroll', updateProgress, { passive: true });
            updateProgress();
        }

        const copyBtn = document.getElementById('copy-post-link');
        if (copyBtn) {
            copyBtn.addEventListener('click', () => {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(window.location.href).then(() => {
                        copyBtn.textContent = 'Link copied!';
                        setTimeout(() => { copyBtn.textContent = 'Copy link'; }, 2000);
                    });
                }
            });
        }
    }
}
