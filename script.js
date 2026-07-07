/*
====================================
 A Night For Anastasia
 JavaScript v1.0
====================================
*/


// ================================
// STAR FIELD
// ================================


const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");


let stars = [];
let meteors = [];


function resizeCanvas(){

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}


window.addEventListener("resize", ()=>{

    resizeCanvas();

    createStars();

});

resizeCanvas();



function createStars(){

    stars = [];

    const isMobile = window.innerWidth <= 700;

    const divisor = isMobile ? 6 : 3;

    const count = Math.floor(
        window.innerWidth / divisor
    );


    for(let i = 0; i < count; i++){

        stars.push({

            x: Math.random() * canvas.width,

            y: Math.random() * canvas.height,

            radius:
                Math.random() * 1.5 + 0.3,


            alpha:
                Math.random(),


            speed:
                Math.random() * 0.02 + 0.005,


            direction:
                Math.random() * Math.PI * 2

        });

    }

}


createStars();



function drawStars(){

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    stars.forEach(star=>{


        star.alpha += star.speed;


        if(star.alpha > 1 ||
           star.alpha < .2){

            star.speed *= -1;

        }



        ctx.beginPath();


        ctx.arc(

            star.x,

            star.y,

            star.radius,

            0,

            Math.PI*2

        );


        ctx.fillStyle =
            `rgba(255,255,255,${star.alpha})`;


        ctx.fill();


    });



    drawMeteors();


    requestAnimationFrame(drawStars);

}


drawStars();




// ================================
// METEORS
// ================================


function createMeteor(){


    meteors.push({

        x:
        Math.random()*canvas.width,


        y:-50,


        length:
        Math.random()*120+80,


        speed:
        Math.random()*8+5

    });


}



setInterval(()=>{


    if(Math.random()>0.5){

        createMeteor();

    }


},4000);



function drawMeteors(){


    meteors.forEach((meteor,index)=>{


        ctx.beginPath();


        ctx.moveTo(
            meteor.x,
            meteor.y
        );


        ctx.lineTo(
            meteor.x - meteor.length,
            meteor.y + meteor.length
        );


        ctx.strokeStyle =
        "rgba(255,255,255,.7)";


        ctx.lineWidth=2;


        ctx.stroke();



        meteor.x -= meteor.speed;

        meteor.y += meteor.speed;



        if(
            meteor.y >
            canvas.height+200
        ){

            meteors.splice(index,1);

        }


    });


}



// ================================
// OPEN BUTTON
// ================================


const startButton =
document.getElementById("start");


const music =
document.getElementById("music");


const muteButton =
document.getElementById("mute-toggle");



startButton.addEventListener(
"click",
()=>{


    music.volume = 0.4;


    music.play()
    .then(()=>{

        muteButton.classList.add("visible");

    })
    .catch(()=>{

        console.log(
        "Музыка ожидает разрешения браузера"
        );

    });



    startButton.innerHTML =
    "❤️ Хе-Хе-Хе))";


    startButton.style.transform =
    "scale(1.1)";



    setTimeout(()=>{


        document
        .querySelector(".chapter")
        .scrollIntoView({

            behavior:"smooth"

        });


    },800);


});



muteButton.addEventListener(
"click",
()=>{

    music.muted = !music.muted;

    muteButton.textContent =
    music.muted ? "🔇" : "🔊";

});




// ================================
// SCROLL ANIMATION
// ================================


const chapters =
document.querySelectorAll(
".chapter"
);



const observer =
new IntersectionObserver(

(entries)=>{


    entries.forEach(entry=>{


        if(entry.isIntersecting){


            entry.target.style.opacity="1";


            entry.target.style.transform=
            "translateY(0)";


        }


    });


},

{

    threshold:.2

}



);



chapters.forEach(chapter=>{


    chapter.style.opacity="0";


    chapter.style.transform=
    "translateY(60px)";


    chapter.style.transition=
    "1.5s ease";


    observer.observe(chapter);


});



// ================================
// FIREWORK PARTICLES (FINAL)
// ================================


const final =
document.querySelector(".final");



const finalObserver =
new IntersectionObserver(

entries=>{


    entries.forEach(entry=>{


        if(entry.isIntersecting){

            launchSparkles();

        }


    });


},

{

threshold:.5

}

);



finalObserver.observe(final);



function launchSparkles(){


    for(let i=0;i<80;i++){


        const spark =
        document.createElement("div");


        spark.className=
        "spark";



        spark.style.left =
        Math.random()*100+"vw";


        spark.style.top =
        "50%";


        spark.style.animationDuration =
        (Math.random()*2+1)+"s";



        document.body.appendChild(spark);



        setTimeout(()=>{

            spark.remove();

        },3000);



    }


}
