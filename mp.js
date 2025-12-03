let songs=[];

async function loadSongs() {
    let res=await fetch("mp.json");
    songs=await res.json(); 
    console.log(songs); 
}

loadSongs();
let ind1,isPlaying=false;
let player=document.getElementById("player");
let div2=document.getElementById("div2");
let btns=document.querySelectorAll(".playbtn");
let adimage=document.getElementById("adimage");
let pause=document.getElementById("pause");
let prev=document.getElementById("prev");
let next=document.getElementById("next");
let titlep=document.getElementById("titlep");
let progress=document.getElementById("progress");
let currentTimeText=document.getElementById("currentTime");
let totalTimeText=document.getElementById("totalTime");
let searchbar=document.getElementById("searchbar");
let searchresults=document.getElementById("searchresults");
btns.forEach((btn,index)=>{
    btn.addEventListener("click",()=>{
        play(index);
        isPlaying=true;
    })
});
function play(index){
    console.log(songs[index]);
    titlep.innerText=songs[index].title;
    adimage.src=songs[index].image;
    player.src=songs[index].audio;
    player.play()
    ind1=index;
    pause.innerText="⏸"; 
    isPlaying=true;
}

pause.addEventListener("click",()=>{
    if(isPlaying){
        player.pause();
        pause.innerText="▶";
        isPlaying=false;
    }
    else{
        player.play();
        pause.innerText="⏸";
        isPlaying=true;
    }
});
prev.addEventListener("click",()=>{
    ind1--;
    adimage.src=songs[ind1].image;
    player.src=songs[ind1].audio;
    isPlaying=true;
    pause.innerText="⏸";
    player.play()
});
next.addEventListener("click",()=>{
    ind1++;
    adimage.src=songs[ind1].image;
    player.src=songs[ind1].audio;
    isPlaying=true;
    pause.innerText="⏸";
    player.play()
});

function formatTime(sec) {
    let minutes = Math.floor(sec / 60);
    let seconds = Math.floor(sec % 60);
    if (seconds < 10) seconds = "0" + seconds;
    return `${minutes}:${seconds}`;
}

player.addEventListener("loadedmetadata", () => {
    totalTimeText.innerText = formatTime(player.duration);
});

player.addEventListener("timeupdate", () => {
    currentTimeText.innerText = formatTime(player.currentTime);

    let percent = (player.currentTime / player.duration) * 100;
    progress.value = percent;
});

progress.oninput=() => {
    let seekTime = (progress.value / 100) * player.duration;
    player.currentTime = seekTime;
};

searchbar.oninput=()=>{
    let text=searchbar.value.trim();
    if(text===""){
        searchresults.style.display="none";
        searchresults.innerHTML="";
        return;
    }
    let filterresults=songs.filter(song=>
        song.title.toLowerCase().includes(text)
    )

    if(filterresults.length===0){
        searchresults.innerHTML=`<div class="search-item">No results</div>`;
        searchresults.style.display="block";
        return;
    }
    searchresults.innerHTML="";
    searchresults.style.display="block";

    filterresults.forEach((song)=>{
        let div=document.createElement("div");
        div.className="search-item";
        div.innerText=song.title;
        searchresults.appendChild(div);

        div.onclick=()=>{
            adimage.src=song.image;
            player.src=song.audio;
            titlep.innerText=song.title;
            player.play();
            pause.innerText="⏸";
            isPlaying=true;
        }
    })
}



     

