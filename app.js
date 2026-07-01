const channels = [
    {
        local_number: "1",
        name: "ABP ANANDA",
        streamUrl: "http://103.162.120.66:8111/vod-hls/abp-ananda/index.m3u8"
    },
    {
        local_number: "12",
        name: "GLOBE TV",
        streamUrl: "http://103.162.120.66:8111/vod-hls/globe-tv/index.m3u8"
    },
    {
        local_number: "146",
        name: "9XM",
        streamUrl: "http://103.162.120.66:8111/vod-hls/s-9xm/index.m3u8"
    }
];

const player = document.getElementById("player");
const info = document.getElementById("channelInfo");

let currentIndex = 0;
let hls = null;
let hideTimer = null;

function showInfo(text){
    info.innerText = text;
    info.style.display = "block";

    clearTimeout(hideTimer);
    hideTimer = setTimeout(()=>{
        info.style.display = "none";
    }, 3000);
}

function playChannel(index){

    if(index < 0) index = channels.length - 1;
    if(index >= channels.length) index = 0;

    currentIndex = index;

    const ch = channels[currentIndex];

    showInfo(ch.local_number + " - " + ch.name);

    if(hls){
        hls.destroy();
        hls = null;
    }

    const url = ch.streamUrl;

    // Native HLS support (Samsung TV)
    if(player.canPlayType("application/vnd.apple.mpegurl")){
        player.src = url;
    }

    // HLS.js fallback
    else if(window.Hls && Hls.isSupported()){
        hls = new Hls({
            enableWorker:true,
            lowLatencyMode:true
        });

        hls.loadSource(url);
        hls.attachMedia(player);

        hls.on(Hls.Events.MANIFEST_PARSED, ()=>{
            player.play().catch(()=>{});
        });

        hls.on(Hls.Events.ERROR, (e,data)=>{
            if(data.fatal){
                hls.recoverMediaError();
            }
        });
    }

    player.play().catch(()=>{});
}

function nextChannel(){
    playChannel(currentIndex + 1);
}

function prevChannel(){
    playChannel(currentIndex - 1);
}

/* REMOTE CONTROL */
document.addEventListener("keydown", function(e){

    const key = e.keyCode;

    switch(key){

        case 38: // UP
            prevChannel();
            e.preventDefault();
            break;

        case 40: // DOWN
            nextChannel();
            e.preventDefault();
            break;

        case 13: // OK
            if(player.paused){
                player.play();
                showInfo("▶ PLAY");
            } else {
                player.pause();
                showInfo("⏸ PAUSE");
            }
            break;

        case 37: // LEFT volume down
            player.volume = Math.max(0, player.volume - 0.1);
            showInfo("🔉 " + Math.round(player.volume*100) + "%");
            break;

        case 39: // RIGHT volume up
            player.volume = Math.min(1, player.volume + 0.1);
            showInfo("🔊 " + Math.round(player.volume*100) + "%");
            break;

        case 10009: // Tizen back
            if(typeof tizen !== "undefined"){
                tizen.application.getCurrentApplication().exit();
            }
            break;
    }
});

window.onload = function(){
    player.volume = 0.7;
    playChannel(0);
    showInfo("IPTV Ready");
};