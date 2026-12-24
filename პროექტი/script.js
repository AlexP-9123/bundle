const showdestination = document.querySelector(".destination");
const destinationSection = document.getElementById("place");
const showhero = document.querySelector(".hero");
const herosection = document.getElementById("save");
const showtour = document.querySelector(".tour");
const toursection = document.getElementById("guide");
const showfavorite = document.querySelector(".favorite");
const favoritesection = document.getElementById("best");
const showcontacts = document.querySelector(".contact");
const contactsection = document.getElementById("info");


showdestination.addEventListener("click", ()=>{
    destinationSection.classList.toggle("hidden")
});

showhero.addEventListener("click", ()=>{
    herosection.classList.toggle("hidden")
});

showtour.addEventListener("click", ()=>{
    toursection.classList.toggle("hidden")
});

showfavorite.addEventListener("click", ()=>{
    favoritesection.classList.toggle("hidden")
});

showcontacts.addEventListener("click", ()=>{
    contactsection.classList.toggle("hidden")
});

