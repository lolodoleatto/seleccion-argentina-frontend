"use strict";

/*FUNCION PARA QUE AL CARGAR LA PAGINA MUESTRE LOS VIDEOS*/
document.addEventListener('DOMContentLoaded', function () {
    const mainVideo = document.getElementById('mainVideo');
    const mainVideoTitulo = document.getElementById('mainVideoTitle');
    const mainVideoDescripcion = document.getElementById('mainVideoDescription');
    const mainVideoLink = document.getElementById('mainVideoLink');
    const videoItems = document.querySelectorAll('.video-item');

    videoItems.forEach(item => {
        /*AL HACER CLICK EN ALGUN ITEM COPIA SU TITULO, DESCRIPCION Y LINK Y LO ENVIA AL MAIN VIDEO*/
        item.addEventListener('click', function (e) {
            e.preventDefault();
            const videoId = this.dataset.videoId;
            const videoTitulo = this.dataset.videoTitle;
            const videoDescripcion = this.dataset.videoDescription;

            mainVideo.src = `https://www.youtube.com/embed/${videoId}`;
            mainVideoTitulo.textContent = videoTitulo;
            mainVideoDescripcion.textContent = videoDescripcion;
            mainVideoLink.href = `https://www.youtube.com/watch?v=${videoId}`;
        });
    });
});