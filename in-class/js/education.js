const resultList = document.querySelector('#results');
const url = 'https://content.guardianapis.com/search?q=education&api-key='
const apiKey = '06c34d05-3757-4b8e-9a63-b3dc191b2cd4'

fetch(url + apiKey)
.then((response) => response.json())
.then((data) => {
    data.response.results.forEach(function(value) {
        console.log(value);
        resultList.insertAdjacentHTML('beforeend', '<li>' + value.webTitle + '</li>');
    });
});