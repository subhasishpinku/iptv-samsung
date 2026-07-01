var Main = {};

var channels = [];
var currentIndex = 0;
var overlayOpen = false;
var focusArea = "category";
var categories = [];
var selectedCategory = 0;
var selectedChannel = 0;
var filteredChannels = [];

Main.onLoad = function () {
	var fromGenre =
		localStorage.getItem(
		    "genreName"
		);

		if(fromGenre){

		    document.querySelector(
		        ".titlebox h1"
		    ).innerHTML =
		    localStorage.getItem(
		        "channelName"
		    ) || "";

		    document.getElementById(
		        "channelLogo"
		    ).src =
		    localStorage.getItem(
		        "channelLogo"
		    ) || "assets/logo.png";
		}
    var logo = document.getElementById("channelLogo");

    if (logo) {
        logo.addEventListener("load", function () {
            console.log("LOGO LOADED:", this.src);
        });

        logo.addEventListener("error", function () {
            console.log("LOGO FAILED:", this.src);
        });
    }

    var video = document.getElementById("player");
    var streamUrl = localStorage.getItem("streamUrl");

    if (streamUrl) {
        video.src = streamUrl;
        video.load();
        video.play();
    }

    Main.enableMediaKeys();
    
    if (window.Player && typeof window.Player.init === 'function') {
        Player.init("player");
    } else {
        console.error("Player not initialized properly");
    }

    loadChannels();
    Main.handleKeyDownEvents();
};

Main.onUnload = function () {};

Main.enableMediaKeys = function () {
    try {
        if (typeof tizen !== 'undefined' && tizen.tvinputdevice) {
            tizen.tvinputdevice.registerKey("ChannelUp");
            tizen.tvinputdevice.registerKey("ChannelDown");
            tizen.tvinputdevice.registerKey("MediaPlay");
            tizen.tvinputdevice.registerKey("MediaPause");
            tizen.tvinputdevice.registerKey("MediaPlayPause");
        }
    } catch (e) {
        console.log("Media keys error:", e);
    }
};

async function loadChannels() {

    try{

        const response =
        await fetch(
            "https://iptv.yogayog.net/api/getChannels"
        );

        channels =
        await response.json();

        var fromGenre =
        localStorage.getItem(
            "genreName"
        );

        if(fromGenre){

            document.querySelector(
                ".titlebox h1"
            ).innerHTML =
            localStorage.getItem(
                "channelName"
            ) || "";

            document.getElementById(
                "channelLogo"
            ).src =
            localStorage.getItem(
                "channelLogo"
            ) || "assets/logo.png";

            Player.play(
                localStorage.getItem(
                    "streamUrl"
                )
            );

            buildCategories();
            updateChannelBar();
        }

        var selectedIndex =
        parseInt(
            localStorage.getItem(
                "selectedChannelIndex"
            )
        );

        if(
            isNaN(selectedIndex) ||
            selectedIndex < 0 ||
            selectedIndex >= channels.length
        ){
            selectedIndex = 0;
        }

        playChannel(
            selectedIndex
        );

    }catch(e){

        console.log(
            "API ERROR",
            e
        );
    }

    buildCategories();
}

function playChannel(index) {
//    if (!channels.length) return;
//
//    currentIndex = index;
//    var channel = channels[currentIndex];
//    console.log("PLAYING:", channel);
//
//    var title = document.querySelector(".titlebox h1");
//    if (title) {
//        title.innerHTML = ("CH " + (channel.local_number || "") + " - " + (channel.name || ""));
//    }
//
//    var logo = document.getElementById("channelLogo");
//    if (logo) {
//        console.log("Logo URL:", channel.logoUrl);
//        
//        if (channel.logoUrl && channel.logoUrl !== "") {
//            logo.src = channel.logoUrl;
//        } else {
//            logo.src = "assets/logo.png";
//        }
//
//        logo.onerror = function () {
//            console.log("FALLBACK LOGO");
//            this.src = "assets/logo.png";
//        };
//    }
//
//    if (window.Player && typeof window.Player.play === 'function') {
//        Player.play(channel.streamUrl);
//    } else {
//        console.error("Player not available");
//        var video = document.getElementById("player");
//        if (video) {
//            video.src = channel.streamUrl;
//            video.load();
//            video.play();
//        }
//    }

    if (!channels.length) return;

    currentIndex = index;
    var channel = channels[currentIndex];

    console.log("PLAYING:", channel);

    // Title
    var title =
    document.querySelector(".titlebox h1");

    if(title){

        title.innerHTML =
        "CH " +
        (channel.local_number || "") +
        " - " +
        (channel.name || "");
    }

    // Logo
    var logo =
    document.getElementById(
        "channelLogo"
    );

    if(logo){

        if(channel.logoUrl){

            logo.src =
            channel.logoUrl;

        }else{

            logo.src =
            "assets/logo.png";
        }

        logo.onerror = function(){

            this.src =
            "assets/logo.png";
        };
    }

    // Player
    if(
        window.Player &&
        typeof Player.play === "function"
    ){

        Player.play(
            channel.streamUrl
        );

    }else{

        var video =
        document.getElementById(
            "player"
        );

        if(video){

            video.src =
            channel.streamUrl;

            video.load();
            video.play();
        }
    }
    updateChannelBar();
    
//    // Save selected channel index
//    localStorage.setItem("selectedChannelIndex", index);
//    localStorage.setItem("streamUrl", channel.streamUrl);
    updateChannelBar();

    // Save current channel
    localStorage.setItem(
        "selectedChannelIndex",
        index
    );

    localStorage.setItem(
        "channelName",
        channel.name || ""
    );

    localStorage.setItem(
        "channelLogo",
        channel.logoUrl || ""
    );

    localStorage.setItem(
        "streamUrl",
        channel.streamUrl || ""
    );
    
    console.log(
    	    "genreName =",
    	    localStorage.getItem(
    	        "genreName"
    	    )
    	);

    	console.log(
    	    "channelName =",
    	    localStorage.getItem(
    	        "channelName"
    	    )
    	);

    	console.log(
    	    "streamUrl =",
    	    localStorage.getItem(
    	        "streamUrl"
    	    )
    	);
}

function nextChannel() {
    if (!channels.length) return;
    currentIndex++;
    if (currentIndex >= channels.length) {
        currentIndex = 0;
    }
    playChannel(currentIndex);
}

function prevChannel() {
    if (!channels.length) return;
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = channels.length - 1;
    }
    playChannel(currentIndex);
}

Main.handleKeyDownEvents = function () {
    document.addEventListener("keydown", function (e) {
        // Handle overlay close with Return key
        if (e.keyCode === 10009 && overlayOpen) {
            document.getElementById("channelOverlay").style.display = "none";
            overlayOpen = false;
            e.preventDefault();
            return;
        }

        // Handle overlay navigation
        if (overlayOpen) {
            switch (e.keyCode) {
                case 38: // UP
                    focusArea = "category";
                    renderCategories();
                    e.preventDefault();
                    break;
                    
                case 40: // DOWN
                    focusArea = "channels";
                    renderChannels();
                    e.preventDefault();
                    break;
                    
                case 37: // LEFT
                    if (focusArea === "category") {
                        selectedCategory--;
                        if (selectedCategory < 0) {
                            selectedCategory = categories.length - 1;
                        }
                        selectedChannel = 0;
                        renderCategories();
                    } else {
                        selectedChannel--;
                        if (selectedChannel < 0) {
                            selectedChannel = filteredChannels.length - 1;
                        }
                        renderChannels();
                    }
                    e.preventDefault();
                    break;
                    
                case 39: // RIGHT
                    if (focusArea === "category") {
                        selectedCategory++;
                        if (selectedCategory >= categories.length) {
                            selectedCategory = 0;
                        }
                        selectedChannel = 0;
                        renderCategories();
                    } else {
                        selectedChannel++;
                        if (selectedChannel >= filteredChannels.length) {
                            selectedChannel = 0;
                        }
                        renderChannels();
                    }
                    e.preventDefault();
                    break;
                    
                case 13: // ENTER
                    if (focusArea === "channels" && filteredChannels[selectedChannel]) {
                        var ch = filteredChannels[selectedChannel];
                        for (var i = 0; i < channels.length; i++) {
                            if (channels[i].id === ch.id) {
                                playChannel(i);
                                break;
                            }
                        }
                        document.getElementById("channelOverlay").style.display = "none";
                        overlayOpen = false;
                        e.preventDefault();
                    }
                    break;
            }
            return;
        }

        // Handle non-overlay key events
        switch (e.keyCode) {
            case 38: // UP - Open overlay
                var overlay = document.getElementById("channelOverlay");
                if (overlay) {
                    overlay.style.display = "block";
                    overlayOpen = true;
                    focusArea = "category";
                    renderCategories();
                    e.preventDefault();
                }
                break;
                
            case 427: // Channel Up
            case 39: // Right Arrow
                nextChannel();
                e.preventDefault();
                break;

            case 428: // Channel Down
            case 37: // Left Arrow
                prevChannel();
                e.preventDefault();
                break;

            case 415: // Play
                var video = document.getElementById("player");
                if (video && video.play) {
                    video.play();
                }
                e.preventDefault();
                break;

            case 19: // Pause
                var video = document.getElementById("player");
                if (video && video.pause) {
                    video.pause();
                }
                e.preventDefault();
                break;

            case 10252: // Play/Pause
                var video = document.getElementById("player");
                if (video) {
                    if (video.paused) {
                        video.play();
                    } else {
                        video.pause();
                    }
                }
                e.preventDefault();
                break;
        }
    });
};

// Player Object
(function () {
    var Player = {
        videoElem: null,

        init: function (id) {
            this.videoElem = document.getElementById(id);
            
            if (this.videoElem) {
                this.videoElem.addEventListener("error", function (e) {
                    console.log("VIDEO ERROR", e);
                });
            } else {
                console.error("Video element not found with id:", id);
            }
        },

        play: function (url) {
            if (!this.videoElem) {
                console.error("Video element not initialized");
                return;
            }

            this.videoElem.pause();
            this.videoElem.src = url;
            this.videoElem.load();

            var promise = this.videoElem.play();
            if (promise !== undefined) {
                promise.then(function () {
                    console.log("PLAYING SUCCESSFULLY");
                }).catch(function (err) {
                    console.log("Play error:", err);
                });
            }
        }
    };

    window.Player = Player;
})();

function updateChannelBar() {
    if (!channels.length) return;
    
    var prev = channels[(currentIndex - 1 + channels.length) % channels.length];
    var current = channels[currentIndex];
    var next = channels[(currentIndex + 1) % channels.length];

    var prevNameElem = document.querySelector(".prev .name");
    var currentNameElem = document.querySelector(".current .name");
    var nextNameElem = document.querySelector(".next .name");
    var prevLogoElem = document.querySelector(".prev .logo");
    var currentLogoElem = document.querySelector(".current .logo");
    var nextLogoElem = document.querySelector(".next .logo");

    if (prevNameElem) prevNameElem.innerHTML = prev.name || "";
    if (currentNameElem) currentNameElem.innerHTML = current.name || "";
    if (nextNameElem) nextNameElem.innerHTML = next.name || "";
    
    if (prevLogoElem) prevLogoElem.src = (prev.logoUrl || "assets/logo.png");
    if (currentLogoElem) currentLogoElem.src = (current.logoUrl || "assets/logo.png");
    if (nextLogoElem) nextLogoElem.src = (next.logoUrl || "assets/logo.png");
}

function buildCategories() {

    var temp = {};

    channels.forEach(function(ch) {

        if(ch.category){

            temp[ch.category] = true;
        }
    });

    categories = Object.keys(temp);

    selectedCategory = 0;
    selectedChannel = 0;

    console.log(categories);
}

function renderCategories() {
    var html = "";
    categories.forEach(function(cat, index) {
        html += '<div class="categoryItem ' + (index === selectedCategory ? 'categorySelected' : '') + '">' + cat + '</div>';
    });
    
    var categoryBar = document.getElementById("categoryBar");
    if (categoryBar) {
        categoryBar.innerHTML = html;
    }
    
    renderChannels();
}

function renderChannels() {
    if (!categories.length) return;
    
    var category = categories[selectedCategory];
    filteredChannels = channels.filter(function(ch) {
        return ch.category === category;
    });

    var html = "";
    filteredChannels.forEach(function(ch, index) {
        html += '<div class="channelCard ' + (index === selectedChannel ? 'channelSelected' : '') + '">' +
        '<img class="gridLogo" src="' +
        (ch.logoUrl || "assets/logo.png") +
        '">'+
                '<div>' + (ch.name || "") + '</div>' +
                '</div>';
    });
    
    var channelGrid = document.getElementById("channelGrid");
    if (channelGrid) {
        channelGrid.innerHTML = html;
    }
    var logos =
    	document.querySelectorAll(".gridLogo");

    	for(var i=0;i<logos.length;i++){

    	    logos[i].onerror = function(){

    	        this.src = "assets/logo.png";
    	    };
    	}
    	
    	var cards =
    		document.querySelectorAll(".channelCard");

    		if(cards[selectedChannel]){

    		    cards[selectedChannel]
    		    .scrollIntoView({
    		        block:"nearest",
    		        inline:"nearest"
    		    });
    		}
}

window.onload = Main.onLoad;
window.onunload = Main.onUnload;