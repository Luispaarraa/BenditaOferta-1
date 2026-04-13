const STORAGE_KEY = 'benditaOferta_posts';
let posts = [];
let currentFilter = 'all';
let searchQuery = '';

/* SEGURIDAD */
function escapeHTML(str) {
    return (str || '').replace(/[&<>"']/g, (tag) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    }[tag]));
}

/* LOCAL STORAGE */
function loadPosts() {
    const stored = localStorage.getItem(STORAGE_KEY);
    posts = stored ? JSON.parse(stored) : [];
}

function savePosts() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
    updateStats();
}

/* MODAL */
function openModal() {
    document.getElementById('modalOverlay').classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('modalOverlay').classList.remove('show');
    document.body.style.overflow = '';
    document.getElementById('postForm').reset();
}

/* CREAR POST */
function handlePostSubmit(e) {
    e.preventDefault();

    const store = document.getElementById('storeSelect').value;
    const title = document.getElementById('titleInput').value;
    const originalPrice = parseFloat(document.getElementById('originalPrice').value) || 0;
    const discountPrice = parseFloat(document.getElementById('discountPrice').value);
    const description = document.getElementById('descriptionInput').value;
    const image = document.getElementById('previewImg').src || '';

    const newPost = {
        id: Date.now(),
        store,
        title,
        originalPrice,
        discountPrice,
        description,
        image,
        user: 'Usuario',
        likes: 0,
        liked: false,
        comments: [],
        timestamp: Date.now()
    };

    posts.unshift(newPost);
    savePosts();
    renderPosts();
    closeModal();
}

/* RENDER */
function renderPosts() {
    const feed = document.getElementById('feed');
    const emptyState = document.getElementById('emptyState');

    let filtered = posts;

    if (currentFilter !== 'all') {
        filtered = filtered.filter(p => p.store === currentFilter);
    }

    if (searchQuery) {
        filtered = filtered.filter(p =>
            p.title.toLowerCase().includes(searchQuery) ||
            p.description.toLowerCase().includes(searchQuery)
        );
    }

    if (filtered.length === 0) {
        feed.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }

    emptyState.style.display = 'none';

    feed.innerHTML = filtered.map(post => {
        const discount = post.originalPrice > 0
            ? Math.round((1 - post.discountPrice / post.originalPrice) * 100)
            : 0;

        return `
        <article class="post-card" data-id="${post.id}">
            <div class="post-header">
                <span class="store-badge">${post.store}</span>
                <div class="user-info">
                    <div class="user-avatar">${post.user.charAt(0)}</div>
                    <div>
                        <div class="user-name">${post.user}</div>
                        <div class="post-time">${getTimeAgo(post.timestamp)}</div>
                    </div>
                </div>
            </div>

            <div class="post-content">
                <h3 class="post-title">${escapeHTML(post.title)}</h3>

                <div class="post-prices">
                    ${post.originalPrice > 0 ? `<span class="price-original">$${post.originalPrice}</span>` : ''}
                    <span class="price-discount">$${post.discountPrice}</span>
                    ${discount > 0 ? `<span class="discount-badge">-${discount}%</span>` : ''}
                </div>

                <p class="post-description">${escapeHTML(post.description)}</p>
            </div>

            ${post.image ? `<img class="post-image" src="${post.image}">` : ''}

            <div class="post-actions">
                <button class="action-btn like-btn ${post.liked ? 'liked' : ''}">
                    ❤️ <span>${post.likes}</span>
                </button>
                <button class="action-btn comment-btn">
                    💬 <span>${post.comments.length}</span>
                </button>
            </div>

            <div class="comments-section" id="comments-${post.id}">
                ${post.comments.map(c => `
                    <div class="comment">
                        <strong>${escapeHTML(c.user)}</strong>: ${escapeHTML(c.text)}
                    </div>
                `).join('')}

                <div class="comment-form">
                    <input type="text" class="comment-input" placeholder="Escribe un comentario...">
                    <button class="btn-comment">Publicar</button>
                </div>
            </div>
        </article>
        `;
    }).join('');
}

/* EVENTOS (PRO) */
document.addEventListener('click', (e) => {

    /* LIKE */
    if (e.target.closest('.like-btn')) {
        const card = e.target.closest('.post-card');
        const id = Number(card.dataset.id);
        const post = posts.find(p => p.id === id);

        post.liked = !post.liked;
        post.likes += post.liked ? 1 : -1;

        savePosts();
        renderPosts();
    }

    /* COMENTARIOS TOGGLE */
    if (e.target.closest('.comment-btn')) {
        const card = e.target.closest('.post-card');
        const id = card.dataset.id;
        document.getElementById(`comments-${id}`).classList.toggle('show');
    }

    /* ENVIAR COMENTARIO */
    if (e.target.closest('.btn-comment')) {
        const card = e.target.closest('.post-card');
        const id = Number(card.dataset.id);
        const input = card.querySelector('.comment-input');

        if (!input.value.trim()) return;

        const post = posts.find(p => p.id === id);

        post.comments.push({
            user: 'Usuario',
            text: input.value,
            time: 'Ahora'
        });

        savePosts();
        renderPosts();
    }
});

/* BUSCAR */
document.getElementById('searchInput').addEventListener('input', (e) => {
    searchQuery = e.target.value.toLowerCase();
    renderPosts();
});

/* FILTROS */
document.querySelectorAll('.store-pill').forEach(pill => {
    pill.addEventListener('click', () => {
        document.querySelectorAll('.store-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        currentFilter = pill.dataset.store;
        renderPosts();
    });
});

/* ESTADÍSTICAS */
function updateStats() {
    document.getElementById('totalPosts').textContent = posts.length;
    document.getElementById('totalComments').textContent =
        posts.reduce((acc, p) => acc + p.comments.length, 0);
}

/* TIEMPO */
function getTimeAgo(timestamp) {
    const seconds = Math.floor((Date.now() - timestamp) / 1000);
    if (seconds < 60) return 'Ahora';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h`;
    const days = Math.floor(hours / 24);
    return `${days}d`;
}

/* INIT */
function init() {
    loadPosts();
    renderPosts();
    updateStats();

    /* MODAL */
    document.getElementById('btnNewPost').addEventListener('click', openModal);
    document.getElementById('modalClose').addEventListener('click', closeModal);
    document.getElementById('btnCancel').addEventListener('click', closeModal);

    document.getElementById('modalOverlay').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) closeModal();
    });

    document.getElementById('postForm').addEventListener('submit', handlePostSubmit);
}

document.addEventListener('DOMContentLoaded', init);