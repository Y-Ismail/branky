const display = document.getElementById('displayrecipe')

async function fetchMovies(){

    const data = await fetch('https://www.themealdb.com/api/json/v1/1/categories.php')
    const response = await data.json()


    display.innerHTML = `<h2>${response.categories[0].strCategory}<h2> <img src='${response.categories[0].strCategoryThumb}'/>`

    console.log(response)
}

fetchMovies()
console.log("This is is Ismails branch")
