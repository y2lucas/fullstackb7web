let botao = document.querySelector('button');

function searchUser(username) {
    fetch(`https://api.github.com/users/${username}`)

        .then((response) => {
            return response.json()
        })
        .then((data) => {
            document.querySelector("#name").innerText = data.name
            document.querySelector("#imagem").setAttribute('src', data.avatar_url)
            document.querySelector("#imagem").setAttribute('alt', data.name)

            console.log(`Nome: ${data.name}`)
        })
        .catch((reason) => {
            console.log(`Deu esse problema ${reason}`)
        })
}

botao.addEventListener('click', () => {
    searchUser('y2lucas')
})