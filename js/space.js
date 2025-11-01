function displayCards(url) {
    fetch(url)
        .then(response => response.json())
        .then(data => {
            const container = document.getElementById('contenedor');
            container.innerHTML = '';

            const row = document.createElement('div');
            row.className = 'row';
            container.appendChild(row);

            (data.collection.items || []).forEach(item => {
                const meta = (item.data && item.data[0]) ? item.data[0] : {};
                const titleText = meta.title || 'Sin título';
                const descriptionText = meta.description || meta.description_508 || '';
                const imgHref = (item.links && item.links[0]) ? item.links[0].href : '';

                const col = document.createElement('div');
                col.className = 'col-md-4 mb-4';

                const card = document.createElement('div');
                card.className = 'card h-100';

                if (imgHref) {
                    const image = document.createElement('img');
                    image.className = 'card-img-top';
                    image.src = imgHref;
                    image.alt = titleText;
                    card.appendChild(image);
                }

                const body = document.createElement('div');
                body.className = 'card-body';

                const title = document.createElement('h5');
                title.className = 'card-title';
                title.textContent = titleText;

                const desc = document.createElement('p');
                desc.className = 'card-text';
                desc.textContent = descriptionText;

                body.appendChild(title);
                body.appendChild(desc);
                card.appendChild(body);

                const footer = document.createElement('div');
                footer.className = 'card-footer text-muted small';
                const dateText = meta.date_created ? new Date(meta.date_created).toLocaleDateString() : '';
                footer.textContent = dateText;
                card.appendChild(footer);

                col.appendChild(card);
                row.appendChild(col);
            });
        })
        .catch(error => {
            console.error('Error fetching data:', error);
            const container = document.getElementById('contenedor');
            container.innerHTML = '<p class="text-danger">Error al obtener los datos. Revisa la consola para más detalles.</p>';
        });
}

document.getElementById('btnBuscar').addEventListener('click', () => {
    const query = document.getElementById('inputBuscar').value.trim();
    if (!query) return;
    displayCards(`https://images-api.nasa.gov/search?q=${encodeURIComponent(query)}&media_type=image`);
});