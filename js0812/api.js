const searchInputNode = document.querySelector('.text')
const searchBtnNode = document.querySelector('.search')
const titleNode = document.querySelector('.title')
const resultNode = document.querySelector('.result')

const UNSPLASH_ID = '790861'
const UNSPLASH_KEY = 'lrb9fLouI2lsGuHdSskzN4xWkLUnyX2MiDDMDhRAWW0'
const API_HOST = 'https://api.unsplash.com/'

function send(url, method='GET', data=null, headers={}) {
    url = API_HOST + url

    const options = {
        method: method,
        body: data == null ? undefined : JSON.stringify(data),
        headers: Object.assign({
            'Authorization': `${UNSPLASH_ID} ${UNSPLASH_KEY}`,
            'Content-type': 'application/json'
        }, headers)
    }

    return fetch(url, options)
        .then((response) => {
            if(response.status != 200) {
                return Promise.reject(`ошибка запроса, статус ${response.status}`)
            }

            return response.json()
        })
        .catch((err) => {
            console.log(err)
        })
}

function onSearch() {
    send(`search/photos?query=${searchInputNode.value}&client_id=${UNSPLASH_KEY}`)
        .then((data) => {

        titleNode.textContent = `Результаты по запросу: "${searchInputNode.value}".`
        console.log(data)

            for(let item of data.results) {
                const html = `<img src="${item.urls.regular}" alt="${item.description}" />`
                resultNode.insertAdjacentHTML('beforeend', html)
            }
    })
}

searchBtnNode.addEventListener('click', onSearch)