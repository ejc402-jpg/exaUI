const input = document.querySelector('#question')
const button = document.querySelector('#submit-question')
const body = document.querySelector('body')

function updateButton(){
    if(input.value.trim() === '') button.style.opacity = 0.1;
    else button.style.opacity = 1
}

async function processQuery(query){
    body.innerHTML = ''

    const homeBtn = document.createElement('button')
    homeBtn.textContent = '🏠︎'
    homeBtn.id = "return-to-homepage"
    homeBtn.addEventListener('click', () => {
        window.location.reload()
    })

    const resultsDiv = document.createElement('div')
    resultsDiv.id = 'results'

    body.appendChild(homeBtn)
    body.appendChild(resultsDiv)

    try {
        const res = await fetch('http://127.0.0.1:5000/search', {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({query})
        })

        const results = await res.json()

        resultsDiv.innerHTML = `<h2>Results for "${query}"</h2>`;
        results.forEach(r => {
            resultsDiv.innerHTML += `
                <div>
                    <a href="${r.url}" target="_blank">${r.title}</a><br><br>
                </div>`})
    } catch (err){
        resultsDiv.textContent = "Error fetching results"
        console.error(err)
    }
}

input.addEventListener('input', updateButton)

button.addEventListener('click', (event) => {
    if(input.value.trim() === ''){
        event.preventDefault() 
    }
    else{
        processQuery(input.value.trim())
    }
})