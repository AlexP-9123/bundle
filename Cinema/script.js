const logotoggle = document.querySelector(".logo");

const content = document.querySelector(".vanish");

const searchInput = document.querySelector(".search");

const films = document.querySelectorAll(".films");


logotoggle.addEventListener("click", ()=>{
    content.classList.toggle("hidden")
});


searchInput.addEventListener("input", () => {

    const searchValue = searchInput.value.toLowerCase();

    films.forEach(film => {

        const filmText = film.textContent.toLowerCase();

        if (filmText.includes(searchValue)) {
            film.style.display = "flex";
        } else {
            film.style.display = "none";
        }

    });

});