

const tilToppen = document.querySelector(".til-toppen");

window.addEventListener('scroll', checkHeight) 

function checkHeight() {
   
    if(window.scrollY > 300) {
       tilToppen.style.display = "flex" 

    } else { 
       tilToppen.style.display = "none" 

    }
}


const footer = document.querySelector("#footer-stop");

