//fetch() - HTTP requests to fetch resources
//fetch(url,{options}) //option = get default 

// fetch("https://pokeapi.co/api/v2/pokemon/pikachu") 
//     .then(response => {
//         if(!response.ok){
//             throw new Error(`Resource unavailable: ${response}`);
//         }
//         return response.json();
//     })
//     .then(data => console.log(data.name))
//     .catch(error => console.error(error));

async function fetchData(){
    try{
        const pokemon_name = document.getElementById('pokemon_name').value.toLowerCase();
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon_name}`);
        if(!response.ok){
            throw new Error(`Resource unavailable`);
        }
        const data = await response.json();
        const pokemon_img = data.sprites.front_default;
        const imgElement = document.getElementById("pokemon_img");
        imgElement.src = pokemon_img;      
        imgElement.style.display = "block";  
    }
    catch(error){
        console.error("Fetch failed:", error);
    }
}
