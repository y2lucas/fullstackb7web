/*Um Evento é uma coisa que vai ter no futuro/
um fragmento de história que algo aconteceu teve começo e futuro */


let form = document.querySelector('form');
let input = document.querySelector('#nome');
let button = document.querySelector('#botao');

function mandarmensagem(texto) {
    console.log(texto)
}


form.addEventListener('submit', (event) => {
    event.preventDefault()
    console.log(`Campo: ${input.value}`)
})

