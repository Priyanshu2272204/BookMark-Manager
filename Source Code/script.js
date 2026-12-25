const KEY = 'bookmarks';
const list = document.querySelector('ul');
const search = document.querySelector('input[type=search]');
const panel = document.querySelector('details');
const form = panel.querySelector('form');
const saveButton = form.querySelector('button');
const empty = document.querySelector('#empty');
const tints = ['#d5e3df', '#d9dee8', '#e8e2d5'];
let editingId = null;

function load() {
    try {
        const saved = JSON.parse(localStorage.getItem(KEY));
        if (Array.isArray(saved)) return saved;
    } catch { }
    return [
        { id: '1', title: 'GitHub', url: 'https://github.com/' },
        { id: '2', title: 'Wikipedia', url: 'https://en.wikipedia.org/' }
    ];
}

let bookmarks = load();

function save() {
    try {
        localStorage.setItem(KEY, JSON.stringify(bookmarks));
    } catch {
        alert('Your browser could not save this change.');
    }
}

function el(tag, className = '', text = '') {
    const node = document.createElement(tag);
    node.className = className;
    node.textContent = text;
    return node;
}

function render() {
    const query = search.value.trim().toLowerCase();
    const shown = bookmarks.filter(b =>
        (b.title + ' ' + b.url).toLowerCase().includes(query));

    list.replaceChildren(...shown.map((b, i) => {
        const item = el('li');
        const link = el('a');
        link.href = b.url;
        link.target = '_blank';
        link.rel = 'noopener';

        const icon = el('span', 'icon', b.title[0].toUpperCase());
        icon.style.setProperty('--tint', tints[i % tints.length]);
        const info = el('span', 'info');
        info.append(el('b', '', b.title), el('small', '', b.url));
        link.append(icon, info);

        const edit = el('button', 'action', 'Edit');
        edit.onclick = () => startEdit(b);
        const remove = el('button', 'action', 'Delete');
        remove.onclick = () => removeBookmark(b);

        item.append(link, edit, remove);
        return item;
    }));

    list.hidden = shown.length === 0;
    empty.hidden = shown.length > 0;
    empty.textContent = bookmarks.length
        ? 'No bookmarks match your search.'
        : 'No bookmarks yet. Use “Add bookmark” to save one.';
}

function startEdit(b) {
    editingId = b.id;
    form.elements.title.value = b.title;
    form.elements.url.value = b.url;
    saveButton.textContent = 'Save changes';
    panel.open = true;
    form.elements.title.focus();
}

function resetForm() {
    editingId = null;
    form.reset();
    saveButton.textContent = 'Save bookmark';
}

function removeBookmark(b) {
    if (!confirm(`Delete “${b.title}”?`)) return;
    bookmarks = bookmarks.filter(x => x.id !== b.id);
    if (editingId === b.id) { resetForm(); panel.open = false; }
    save();
    render();
}

form.addEventListener('submit', event => {
    event.preventDefault();
    const title = form.elements.title.value.trim();
    const url = new URL(form.elements.url.value);
    if (!title) return alert('Please enter a title.');
    if (!['http:', 'https:'].includes(url.protocol)) {
        return alert('The link must start with http:// or https://');
    }

    if (editingId) {
        bookmarks = bookmarks.map(b =>
            b.id === editingId ? { ...b, title, url: url.href } : b);
    } else {
        bookmarks.unshift({ id: String(Date.now()), title, url: url.href });
    }

    save();
    resetForm();
    panel.open = false;
    search.value = '';
    render();
});

panel.querySelector('summary').addEventListener('click', () => {
    if (panel.open) resetForm();
});
search.addEventListener('input', render);
render();
