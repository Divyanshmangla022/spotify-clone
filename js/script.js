console.log("lets write some javascript ")

var currentSong = new Audio();
var songs = [];

var orderedMap;


let currFolder;

// to prevent from multiple audio use one only at a time 

//  



function formatTime(seconds) {

    if (isNaN(seconds) || seconds < 0) {
        return "00:00"
    }
    let minutes = Math.floor(seconds / 60);
    let remainingSeconds = Math.floor(seconds % 60);

    // Ensure both minutes and seconds are two digits
    minutes = minutes < 10 ? '0' + minutes : minutes;
    remainingSeconds = remainingSeconds < 10 ? '0' + remainingSeconds : remainingSeconds;

    return `${minutes}:${remainingSeconds}`;
}


const playMusic = (track, k, pause = false) => {

    currentSong.src = `http://127.0.0.1:3000/songs/${currFolder}/` + track.replaceAll(" ", "%20").concat(k);

    if (!pause) {
        currentSong.play();
        play.src = "/images/pause.svg";


    }
    else {
        play.src = "/images/play.svg"
        document.querySelector(".circle").style.left = 0 + "%";



    }






    document.querySelector(".songinfo").innerHTML = track;
    document.querySelector(".songtime").innerHTML = "00:00 / 00.00"

}








// now i want ki mujhe folder ke andar dhundna  like albums


async function getsongs(folder) {

    currFolder = folder;

    let a = await fetch(`http://127.0.0.1:3000/songs/${folder}/`)
    let response = await a.text();




    let div = document.createElement("div");
    div.innerHTML = response;
    let as = div.getElementsByTagName("a");

      songs = [];

    for (let index = 0; index < as.length; index++) {
        const element = as[index];

        if (element.href.endsWith(".mp3") || element.href.endsWith(".m4a")) {
            songs.push(element.href)
        }




    }
    // to prevent from repeat songs at a time


    // get the list of the first songs
    // songs = await getsongs(folder);


    // console.log(songs.length)


    orderedMap = new Map();

    for (let index = 0; index < songs.length; index++) {
        const element = songs[index];
        orderedMap.set(element, index);

    }


    // this is another way to do easily
    // currentSong.src=songs[0];

    // document.querySelector(".songinfo").innerHTML =currentSong.src.replaceAll("%20", " ").split('/songs/')[1].slice(0, -4);
    // document.querySelector(".songtime").innerHTML = "00:00 / 00.00"



    playMusic(songs[0].replaceAll("%20", " ").split(`/songs/${currFolder}/`)[1].slice(0, -4), songs[0].slice(songs[0].length - 4).trim(), true)



    //show all the songs in playlist
    let songul = document.querySelector(".songslist").getElementsByTagName("ul")[0];

    songul.innerHTML = "";

    for (const iterator of songs) {



        songul.innerHTML = songul.innerHTML + `
        <li>
                            <img src="/images/music.svg" alt="" class="invert">
                            <div class="info">
                             <div class="songname">
                                ${iterator.replaceAll("%20", " ").split(`/songs/${currFolder}/`)[1].slice(0, -4)}
                                </div>
                                <div class="hidden">${iterator.slice(iterator.length - 4)}</div>
                                <div class="songArtist"> Divyansh </div>
                            </div>
                            <div class="playnow">
                             <span>Play Now</span>
                             <img src="/images/play.svg" alt="" class="invert ">
                             </div>
                            </li>`;

    }

    // attach an  event listener to each song


    



    document.querySelector(".songslist").querySelectorAll("li").forEach(element => {

        // console.log(element);

        let k = element.querySelector(".hidden").innerHTML;
        element.querySelector(".playnow img").src="/images/play.svg";



        element.addEventListener('click', () => {


          

            // console.log(element.querySelector(".songname").innerHTML.trim());



            playMusic(element.querySelector(".songname").innerHTML.trim(), k)

        })

    });






}


async function displayAlbums(){

    let a = await fetch(`http://127.0.0.1:3000/songs/`)
    let response = await a.text();

    // console.log(response);

    let div = document.createElement("div");
    div.innerHTML = response;

    
    
let anchors=div.getElementsByTagName("a");

let cardcontainer=document.querySelector(".cardContainer");


for (let index = 0; index < anchors.length; index++) {
    const element = anchors[index];
    
    if(element.href.includes("/songs")&&!element.href.includes(".DS_Store"))
        {
            
            // let foldersname=
            let folder=element.href.split("/songs/")[1].slice(0,-1);

            // now want to get the metadata of the folder 

            let  as=await fetch(`http://127.0.0.1:3000/songs/${folder}/info.json`)
            let response= await as.json();

           cardcontainer.insertAdjacentHTML('afterbegin',  `<div data-folder="${folder}" class="card">
           <div class="play">
               <img src="/images/playlist_play.svg" alt="">
           </div>

           <img src="/songs/${folder}/cover.jpg"
               alt="No image found">
           <h2>${response.title}</h2>
           <p>${response.description}</p>
       </div>
`)


           
           
         

             
        } 


    
}
    

    
}





async function main() {


// display all the albums on the page

// using fetch api also

await displayAlbums()














    // for id we can take it directly

    // attach and prev play and next to event listener

    play.addEventListener('click', () => {



        if (currentSong.paused) {
            
            currentSong.play();
            play.src = "/images/pause.svg"

            document.querySelector(".playnow img").src="/images/pause.svg"



        }
        else {

            currentSong.pause();
            play.src = "/images/play.svg"

            
            document.querySelector(".playnow img").src="/images/play.svg"

        }

    })




    // listen for time update event

    currentSong.addEventListener('timeupdate', () => {


        document.querySelector(".songtime").innerHTML = `${formatTime(currentSong.currentTime)} / ${formatTime(currentSong.duration)}`

        document.querySelector(".circle").style.left = (currentSong.currentTime / currentSong.duration) * 100 + "%";

    })


    //add an event listener to seekbar

    // console.log(document.querySelector(".seekbar"))

    // when we click on it the cicle will move on it






    document.querySelector(".seekbar").addEventListener("click", e => {

        let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
        document.querySelector(".circle").style.left = percent + "%";

        currentSong.currentTime = (currentSong.duration) * percent / 100;

        // e.target.getBoundingClientRect() this basically gives the width  fixed  and gives the  offsetx at which the click is
    })



    document.querySelector(".hamberger").addEventListener('click', () => {
        document.querySelector(".left").style.left = 0 + '%';
    })

    document.querySelector(".cross").addEventListener('click', () => {
        document.querySelector(".left").style.left = -150 + '%';
    })


    // console.log(currentSong)


    // add an event listener to previous and next button 


    previous.addEventListener('click', () => {

        if (currentSong.src == songs[0]) {
            currentSong.currentTime = 0;
        }
        else {

            currentSong.src = songs[orderedMap.get(currentSong.src) - 1];
            // console.log(currentSong.src)
        }

        playMusic(currentSong.src.replaceAll("%20", " ").split(`/songs/${currFolder}/`)[1].slice(0, -4), currentSong.src.slice(-4))

        // i can do that same using function indexof

        // console.log(songs.indexOf(currentSong.src)) and then use songs simple

    })

    next.addEventListener('click', () => {



        if (currentSong.src == songs[songs.length - 1]) {
            currentSong.currentTime = 0;
        }
        else {

            currentSong.src = songs[orderedMap.get(currentSong.src) + 1];

        }

        playMusic(currentSong.src.replaceAll("%20", " ").split(`/songs/${currFolder}/`)[1].slice(0, -4), currentSong.src.slice(-4))

    })

    // add an event to volume


    document.querySelector(".range").getElementsByTagName("input")[0].addEventListener("change", (e) => {

        currentSong.volume = parseInt(e.target.value) / 100;

    })


    let temp;

    volume.addEventListener('click', () => {

        if (volume.src === "http://127.0.0.1:3000/images/volume.svg") {
            temp = currentSong.volume;
            currentSong.volume = 0;
            volume.src = "/images/mute.svg"
            document.querySelector(".range").getElementsByTagName("input")[0].value = 0;

        }

        else {
            volume.src = "/images/volume.svg"
            currentSong.volume = temp;
            document.querySelector(".range").getElementsByTagName("input")[0].value = temp * 100.0;


        }

    })



    // load the playlist when the card is clicked
    // document.querySelectorAll(".card").forEach((e)=>{

    //     e.addEventListener('click',async ()=>{

    //         await main("jolly");





    //     })

    // })


    document.querySelectorAll(".card").forEach((e) => {

        // console.log(e.dataset.folder);



        e.addEventListener('click', async (item) => {
            // console.log(item.target);


           await getsongs(item.currentTarget.dataset.folder);


            // songs=await getsongs
        }) 


    })







}

main()




