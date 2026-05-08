let text = "بحبك يا هدية ربنا ليا ❤️ يا أحلى حاجة حصلتلي في حياتي انت مش مجرد حد في حياتي انت حته من قلبي وجودك بيريحني وبيخليني مبسوط نا مش عارف اقول ايه بس انا بحب وجودك وبحب الاحساس الي بتسيبيه في قلبي بعد كل مره بكلمك فيها بحبك يا حب عمري❤️   ";

let i = 0;

function openMessage(){
    let pass = document.getElementById("pass").value;

    if(pass === "love"){
        document.getElementById("login").style.display="none";
        document.getElementById("firstPage").classList.remove("hidden");

        document.getElementById("song").play();

        typeEffect();
    }else{
        alert("Wrong password 😭");
    }
}

function typeEffect(){
    if(i < text.length){
        document.getElementById("typedText").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeEffect, 40);
    }
}

function goStory(){
    document.getElementById("firstPage").classList.add("hidden");
    document.getElementById("story").classList.remove("hidden");

    let boxes = document.querySelectorAll(".story-box");

    boxes.forEach((box, index)=>{
        setTimeout(()=>{
            box.classList.add("show");
        }, index * 500);
    });
}
function goBackToLogin(){
    document.getElementById("firstPage").classList.add("hidden");
    document.getElementById("login").style.display="flex";

    document.getElementById("typedText").innerHTML = "";
    i = 0;
}

function goBackToMessage(){
    document.getElementById("story").classList.add("hidden");
    document.getElementById("firstPage").classList.remove("hidden");
}
setInterval(()=>{
    let heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "❤️";

    heart.style.left = Math.random()*100 + "vw";
    heart.style.fontSize = (20 + Math.random()*30) + "px";
    heart.style.animationDuration = (3 + Math.random()*3) + "s";

    document.querySelector(".hearts").appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },6000);

},300);
function openFinalMsg(){
    document.getElementById("finalMsg").classList.add("show");
}

function closeFinalMsg(){
    document.getElementById("finalMsg").classList.remove("show");
}