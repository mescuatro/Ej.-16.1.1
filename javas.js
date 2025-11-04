document.addEventListener('DOMContentLoaded', mostrarMud);

    function mostrarMud(){
        const url = 'https://pokeapi.co/api/v2/pokemon/mudkip';

        fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error(`Error: ${response.status}`);
            } return response.json();
            })
            .then(data => {

            const info = `
        <h2>${data.name.toUpperCase()}S</h2>
        <div id="imgs"> <img src="${data.sprites.front_default}" alt="${data.name}">
        <img src="${data.sprites.back_default}" alt="${data.name}"></div>
        <p><strong>Pokédex Number: ${data.id}</strong></p>
        <p><strong>Type: ${data.types.map(t => t.type.name).join(', ')}</strong></p>
        <p><strong>Height: ${data.height}</strong></p>
        <p><strong>Weight: ${data.weight}</strong></p>
         `;
        document.getElementById('info').innerHTML = info;
        })
        .catch(error => {
        document.getElementById('info').innerHTML = `<p>Error: ${error.message}</p>`;
        });
    }