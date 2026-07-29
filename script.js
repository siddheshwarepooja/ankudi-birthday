function showMessage(){
    document.getElementById("birthdaySurprise").style.display="block";

    const btn =document.getElementById("surpriseBtn");

    btn.classList.add("glow");
    console.log(btn.classList);

    const videoBox = 
    document.getElementById("birthdayVideo");
    videoBox.style.display="block";

    const video = 
    document.getElementById("videoPlayer");
    video.play();

    setTimeout(() => {
        btn.classList.remove("glow");
    },1500);
}

function updateCountdown(){

    const birthday = new Date("July 30, 2026 00:00:00").getTime();
    const now = new Date().getTime();

    const diff = birthday - now;

    if(diff <= 0){
        document.getElementById("countdown").innerHTML =
        "🎂 Happy Birthday My Love ❤️";

        document.getElementById("birthdayVideo").style.display = "block";

        document.getElementById("surpriseBtn").style.display = "block";

        return;
    }

    const days = Math.floor(diff/(1000*60*60*24));
    const hours = Math.floor((diff%(1000*60*60*24))/(1000*60*60));
    const minutes = Math.floor((diff%(1000*60*60))/(1000*60));
    const seconds = Math.floor((diff%(1000*60))/1000);

    document.getElementById("countdown").innerHTML =
    `${days} Days ${hours} Hours ${minutes} Minutes ${seconds} Seconds Left 💗`;
}

setInterval(updateCountdown,1000);
updateCountdown();

function createHeart(){

    const heart=document.createElement("div");
    heart.classList.add("heart");

    heart.innerHTML="❤️";

    heart.style.left=Math.random()*100+"vw";
    heart.style.animationDuration=(Math.random()*3+3)+"s";

    document.body.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },6000);
}

function playSong() {
    const song = document.getElementById("song");
    song.play();
}

function showEffect(event, type) {


    document.getElementById("bgMusic").play();

    if (type === "kiss") {
        document.getElementById("kissSound").play();
    }

    
    const effect = document.createElement("div");
    effect.className = "effect";

    if(type==="kiss") effect.innerHTML="💋💋💋";
    if(type==="hug") effect.innerHTML="🤗💕";
    if(type==="heart") effect.innerHTML="💖💖💖";
    if(type==="rose") effect.innerHTML="🌹🌹";
    if(type==="love") effect.innerHTML="I ❤️ YOU";

    effect.style.left = event.pageX + "px";
    effect.style.top = event.pageY + "px";

    document.body.appendChild(effect);

    setTimeout(()=>{
        effect.remove();
    },2000);
}

function showLove(photo,type){

document.getElementById("bgMusic").play();

photo.classList.add("active");

setTimeout(()=>{
photo.classList.remove("active");
},1500);

if(type=="kiss"){
document.getElementById("kissSound").play();
 createEmoji("💋", 25, photo);
}

if(type=="hug"){
document.getElementById("KissSound").play();
 createEmoji("🤗", 20, photo);
}

if(type=="heart"){
 createEmoji("❤️", 40, photo);
}

if(type=="flower"){
createEmoji("🌸", 35, photo);
}

if(type=="sparkle"){
createEmoji("✨", 45, photo);
}

}

function openCard() {
    document.querySelector(".card").classList.toggle("open");
}
setInterval(createHeart,300);



function createHeart(){

    const heart=document.createElement("div");

    heart.className="heart";
    heart.innerHTML="❤️";

    heart.style.left=Math.random()*100+"vw";
    heart.style.animationDuration=(Math.random()*3+3)+"s";

    document.body.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },6000);
}

setInterval(createHeart,300);