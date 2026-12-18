let botao = document.querySelector('button');

async function searchUser(username) {
     botao.innerText = 'Carregando...'
        botao.setAttribute('disabled', 'disabled')
    try {
       
        let response = await fetch(`https://api.github.com/users/${username}`)
        let data = await response.json()
        if (data.name) {
            document.querySelector('#name').innerText = data.name
            document.querySelector('#imagem').setAttribute('src', data.avatar_url)
            document.querySelector('#imagem').setAttribute('alt', data.name)
        }
       
    }catch(error){
        console.log(`Deu erro ${error}`)
    }

     botao.removeAttribute('disabled')
        botao.innerText = "Me Clique"
}

botao.addEventListener('click', () => {
    searchUser('y2lucas')
})