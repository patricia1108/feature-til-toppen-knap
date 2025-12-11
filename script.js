const tilToppen = document.querySelector(".til-toppen");

window.addEventListener('scroll', checkHeight) 

function checkHeight() {
    if(window.scrollY > 300) {
        tilToppen.classList.add("vis");
       // tilToppen.style.display = "flex"//

    } else { 
        tilToppen.classList.remove("vis");
      //  tilToppen.style.display = "none"//

    }
}


tilToppen.addEventListener('click', () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


