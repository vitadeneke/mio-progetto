// Questo file contiene il comportamento della pagina.
console.log('La pagina è pronta.');

// Quando si clicca il pulsante, appare la scritta ciao.
const pulsante = document.querySelector('#pulsante-ciao');
const testo = document.querySelector('#testo-ciao');

pulsante.addEventListener('click', function () {
  testo.hidden = false;
});
