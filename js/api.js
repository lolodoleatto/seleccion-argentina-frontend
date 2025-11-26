"use strict";

/*AL TRATARSE DE UNA API CON UNA KEY LE PASAMOS UN HEADER CON LOS PARAMETROS
PARA LA AUTENTICACIÓN*/

var myHeaders = new Headers();
myHeaders.append("x-rapidapi-key", "a794178d19a588002ee8a66048b4fe03");
myHeaders.append("x-rapidapi-host", "v3.football.api-sports.io");


/*OPCIONES DE REQUEST QUE PASAREMOS EN EL FETCH, EL MISMO CONTIENE EL HEADER DE ARRIBA*/
var requestOptions = {
  method: 'GET',
  headers: myHeaders,
  redirect: 'follow'
};


async function datosPaises() {
    try {
        const response = await fetch("https://v3.football.api-sports.io/countries", requestOptions);

        if (!response.ok) {
            const errorBody = await response.text();
            throw new Error(`Error HTTP: ${response.status} - ${response.statusText || 'Error desconocido'}. Detalles: ${errorBody}`);
        }

        const apiResponse = await response.json(); // La respuesta de la API tiene una estructura { response: [...] }
        const countriesData = apiResponse.response; // accedemos al array de paises

        console.log('Datos recibidos de la API:', countriesData);

        // llamamos a la funcion para renderizar las tarjetas con los primeros 30 paises
        renderTarjetas(countriesData.slice(0, 30)); // tomamos solo los primeros 30 elementos

        return countriesData; // retorna los datos completos (no es necesario)
    } catch (error) {
        console.error('Hubo un problema con la petición fetch:', error);
        // EN CASO DE ERROR MOSTRAMOS AL USUARIO
        const container = document.getElementById('countries-container');
        if (container) {
            container.innerHTML = `<p class="text-danger text-center">No se pudieron cargar los países. Inténtalo de nuevo más tarde. (${error.message})</p>`;
        }
    }
}

// --- funcion para renderizar las tarjetas ---
function renderTarjetas(countries) {
    const container = document.getElementById('countries-container');

    container.innerHTML = ''; // limpiamos el contenedor antes de añadir nuevas tarjetas

    countries.forEach(country => {
        const colDiv = document.createElement('div');
        colDiv.className = 'col-lg-2 col-md-3 col-sm-4 col-6 country-card'; // columnas responsivas para las tarjetas

        const cardDiv = document.createElement('div');
        cardDiv.className = 'card h-100 shadow-sm'; // bootstrap card, con altura 100% y sombra

        const cardBody = document.createElement('div');
        cardBody.className = 'card-body d-flex flex-column justify-content-between align-items-center';

        const flagImg = document.createElement('img');
        flagImg.src = country.flag;
        flagImg.alt = `Bandera de ${country.name}`;
        flagImg.className = 'img-fluid mb-2'; // Bandera responsiva

        const countryName = document.createElement('h5');
        countryName.className = 'card-title fs-6'; // titulo de la tarjeta, tamaño de fuente más pequeño
        countryName.textContent = country.name;

        // Añadir elementos a la tarjeta
        cardBody.appendChild(flagImg);
        cardBody.appendChild(countryName);
        cardDiv.appendChild(cardBody);
        colDiv.appendChild(cardDiv);
        container.appendChild(colDiv);
    });
}

// llama a la funcion para ejecutar la peticion y renderizar las tarjetas
datosPaises();