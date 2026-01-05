// ************============ NAVBAR ===============*****************

const navOpen = document.querySelector("header .btn-open")
const navClose = document.querySelector("header .btn-close")
const nav = document.querySelector(".nav-primary");

navOpen.addEventListener("click", ()=>{

        nav.setAttribute("data-visible","true")

})
navClose.addEventListener("click", ()=>{

        nav.setAttribute("data-visible","closing")
        nav.addEventListener("animationend",()=>{
            nav.setAttribute("data-visible","false")
        } , {once:true})
    
})

// CHANGING IMG SRC OF A BUTTON ON HOVER

const btnPrimary = document.querySelectorAll(".btn--primary");
const btnSecondary = document.querySelectorAll(".btn--secondary");

btnSecondary.forEach((btn)=> {
        btn.addEventListener("mouseover",()=>{
                btn.firstElementChild.src = "assets/arrow-2-right-long.png"
        });
        btn.addEventListener("mouseleave",()=>{
                btn.firstElementChild.src = "assets/arrow-2-right-long-white.png"
        });
})

btnPrimary.forEach((btn)=> {
        btn.addEventListener("mouseover",()=>{
                btn.firstElementChild.src = "assets/arrow-2-right-long-white.png"
        });
        btn.addEventListener("mouseleave",()=>{
                btn.firstElementChild.src = "assets/arrow-2-right-long.png"
        });
})