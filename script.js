
function loadAnimation() {
    let tl = gsap.timeline();
    tl.from(".line h1", {
        y: 100,
        stagger: 0.2
    }
    )
    tl.from("#line1-part1", {
        opacity: 0,
        onStart: function () {
            let counter = document.querySelector("#line1-part1 h5")
            let grow = 0;
            setInterval(function () {
                if (grow <= 100) {
                    counter.innerHTML = grow++;

                }
            }, 30)
        }
    })
    tl.to("#loader", {
        y: "-100%",
        duration: 1,
        delay: 3,
        ease: "power4.inOut"
    });
    tl.set("#loader", {
        display: "none"
    });
    tl.from(".hero1 h1,.hero2 h1,.hero3 h2,.hero3 h3,.hero4 h1",{
        y:100,
        stagger:0.2
    }
    )
}
function cursorEffect(){
document.addEventListener("mousemove",function(e){
    gsap.to("#crsr",{
        left:e.x,
        top:e.y
    })
})

Shery.makeMagnet("#nav-part2 h2,#menu" /* Element to target.*/, {
  //Parameters are optional.
  ease: "cubic-bezier(0.23, 1, 0.320, 1)",
  duration: 1,
});
}

loadAnimation();
cursorEffect();