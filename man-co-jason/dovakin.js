
document.addEventListener("DOMContentLoaded", () => {

    const doom = document.getElementById("eyes");
    const btn = document.getElementById("clickme");


    


    btn.addEventListener("click", () =>{
    btn.style.color = "red";
    setTimeout(() => {
        btn.style.color = "white";

    }, 3000);
       doom.src = "image/do.jpg"
    setTimeout(() => {
      doom.src = "image/open.jpg";
    }, 2000);



    let wall = ["shouts/aurawhisper.mp3",
    "shouts/becomeethereal.mp3",
    "shouts/cyclone.mp3",
    "shouts/frostbreath.mp3",
    "shouts/skyrim-fus-ro-dah.mp3",
    "shouts/throwvoice.mp3",
    "shouts/calldragon.mp3",
    "shouts/dragonaspect.mp3",
    "shouts/markedfordeath.mp3",
    "shouts/battlefury.mp3",
    "shouts/ClearSkies.mp3",
    "shouts/Disarm.mp3",
    "shouts/Dismay.mp3",
    "shouts/dragonrend.mp3",
    "shouts/ElementalFury.mp3",
    "shouts/IceForm.mp3",
    "shouts/KynesPeace.mp3",
    "shouts/SlowTime.mp3",
    "shouts/StormCall.mp3",
    "shouts/Whirlwindsprint.mp3",
    "shouts/bendwill.mp3"]

let randomshout = wall[Math.floor(Math.random() * wall.length)];

let zvuk = new Audio(chrome.runtime.getURL(randomshout));
zvuk.play()



    })
    
});


//const shout = document.getElementById("call");


//if(shout.paused){
//shout.play();
//}

//else{
//shout.currentTime = 0;
//shout.pause()
//}

//}

