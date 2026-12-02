const grid = document.getElementById('documents-grid');
const empty = document.getElementById('docs-empty');
const searchInput = document.getElementById('search-docs');
const count = document.getElementById('result-count');
let allDocs = [];
let activeFilter = 'Todos';

function renderDocuments() {
  const term = searchInput.value.trim().toLocaleLowerCase('pt-BR');
  const filtered = allDocs.filter(doc => {
    const matchesCategory = activeFilter === 'Todos' || doc.category === activeFilter;
    const haystack = `${doc.title} ${doc.description || ''} ${doc.category}`.toLocaleLowerCase('pt-BR');
    return matchesCategory && haystack.includes(term);
  });
  count.textContent = `${filtered.length} ${filtered.length === 1 ? 'DOCUMENTO' : 'DOCUMENTOS'}`;
  grid.innerHTML = filtered.map(doc => `
    <article class="document-card">
      <div class="doc-card-top"><span class="file-type">${(doc.type || 'PDF').toUpperCase()}</span><span class="doc-category">${escapeHTML(doc.category || 'Outros')}</span></div>
      <div><h3>${escapeHTML(doc.title)}</h3><p>${escapeHTML(doc.description || 'Material disponibilizado pela equipe MOVI.')}</p></div>
      <div class="doc-card-bottom"><span class="doc-date">${escapeHTML(doc.date || 'MOVI')}</span><a class="doc-open" href="${safeURL(doc.file)}" target="_blank" rel="noopener">Abrir arquivo ↗</a></div>
    </article>`).join('');
  empty.hidden = filtered.length > 0;
  grid.hidden = filtered.length === 0;
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}
function safeURL(value) {
  const url = String(value || '');
  return /^(documentos\/arquivos\/[a-zA-Z0-9_\-./]+\.pdf)$/i.test(url) ? url : '#';
}
fetch('documentos/manifest.json')
  .then(response => { if (!response.ok) throw new Error('Manifesto não encontrado'); return response.json(); })
  .then(data => { allDocs = Array.isArray(data.documents) ? data.documents : []; renderDocuments(); })
  .catch(() => { allDocs = []; renderDocuments(); });
searchInput.addEventListener('input', renderDocuments);
document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
  document.querySelector('.filter.active')?.classList.remove('active');
  button.classList.add('active');
  activeFilter = button.dataset.filter;
  renderDocuments();
}));
document.getElementById('reset-filter').addEventListener('click', () => {
  activeFilter = 'Todos';
  searchInput.value = '';
  document.querySelector('.filter.active')?.classList.remove('active');
  document.querySelector('[data-filter="Todos"]').classList.add('active');
  renderDocuments();
});
