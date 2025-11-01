// Fetch manifest and build the grid
fetch('/data/manifest.json')
  .then(r => r.json())
  .then(list => {
    const gallery = document.getElementById('gallery');
    list.forEach(item => {
      const card = document.createElement('article');
      card.className = 'card';
      card.innerHTML = `
        <img src="${item.thumb || '/assets/docs/thumbs/default.png'}" alt="${item.title}" />
        <h3>${item.title}</h3>
        <div class="actions">
          <a class="btn" href="${item.file}" target="_blank" rel="noopener noreferrer">Abrir</a>
          <a class="btn" href="${item.file}" download>Descargar</a>
        </div>
      `;
      // Clic sobre la imagen: si es PDF abrir en modal
      card.querySelector('img').addEventListener('click', () => {
        if (item.type === 'pdf') openPreview(item.file);
        else window.open(item.file, '_blank', 'noopener');
      });

      gallery.appendChild(card);
    });
  });

// Modal preview
const modal = document.getElementById('previewModal');
const frame = document.getElementById('previewFrame');
const closeBtn = document.getElementById('closeBtn');

function openPreview(url){
  frame.src = url + '#toolbar=0'; // intenta ocultar barra de herramientas en algunos navegadores
  modal.style.display = 'block';
  modal.setAttribute('aria-hidden', 'false');
}

closeBtn.addEventListener('click', () => {
  frame.src = '';
  modal.style.display = 'none';
  modal.setAttribute('aria-hidden', 'true');
});
