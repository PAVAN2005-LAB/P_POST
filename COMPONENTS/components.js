function renderHeader(basePath) {
    document.write(`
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

function renderFooter() {
    const isPost = window.location.pathname.toLowerCase().includes('/post/');
    const backBtn = isPost
        ? '<div class="back-posts-wrap"><a href="../index.html" class="back-posts-btn">&larr; Back to all posts</a></div>'
        : '';
    document.write(`
    <footer>
        ${backBtn}
        &copy; 2026 PPOST. All rights reserved.
    </footer>
    `);
}
