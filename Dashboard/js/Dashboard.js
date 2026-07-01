//var currentIndex = 0;
//var menuItems = document.querySelectorAll(".menu-item");
//var currentMenuIndex = 0;
//var currentCardIndex = 0;
//var cards = [];
//var focusArea = "menu";
//var genresData = [];
//var categoryItems = [];
//var currentCategoryIndex = 0;
//var submenuItems = document.querySelectorAll(".submenu-item");
//var currentSubmenuIndex = 0;
//var isAccountLoaded = false;
//var accountInitialized = false;
//var isPaymentLoaded = false;
//var isHelpLoaded = false;
//
//// ======================== UTILITY FUNCTIONS ========================
//function showElement(id, displayType) {
//    var element = document.getElementById(id);
//    if (!element) return;
//    
//    element.classList.remove('hidden', 'visible', 'grid-display', 'flex-display');
//    
//    if (displayType === 'hidden') {
//        element.classList.add('hidden');
//    } else if (displayType === 'grid') {
//        element.classList.add('grid-display');
//    } else if (displayType === 'flex') {
//        element.classList.add('flex-display');
//    } else if (displayType === 'block') {
//        element.classList.add('visible');
//    }
//}
//
//function isElementVisible(id) {
//    var element = document.getElementById(id);
//    if (!element) return false;
//    return !element.classList.contains('hidden');
//}
//
//// Load channels once
//loadChannels();
//
//function loadChannels() {
//    fetch("https://iptv.yogayog.net/api/getChannels")
//        .then(function(response) {
//            return response.json();
//        })
//        .then(function(data) {
//            var container = document.getElementById("channelContainer");
//            container.innerHTML = "";
//            
//            showElement('channelContainer', 'grid');
//            showElement('genreContainer', 'hidden');
//            showElement('ottContainer', 'hidden');
//            
//            data.forEach(function(channel, index) {
//                var card = document.createElement("div");
//                card.className = "card";
//                card.innerHTML = '<div class="channel-name">' + channel.name + '</div>';
//                card.onclick = function() {
//                    localStorage.setItem("selectedChannelIndex", index);
//                    window.location.href = "../../index1.html";
//                };
//                container.appendChild(card);
//            });
//            cards = document.querySelectorAll(".card");
//            if (cards.length > 0) {
//                cards[0].classList.add("focused-card");
//            }
//        })
//        .catch(function(error) {
//            console.log("Error loading channels:", error);
//        });
//}
//
//function updateFocus() {
//    menuItems.forEach(function(item) {
//        item.classList.remove("active");
//        item.classList.remove("selected");
//    });
//
//    menuItems[currentIndex].classList.add("selected");
//
//    if (menuItems[currentIndex].classList.contains("has-submenu")) {
//        menuItems[currentIndex].classList.add("selected");
//    } else {
//        menuItems[currentIndex].classList.add("active");
//    }
//
//    currentMenuIndex = currentIndex;
//
//    document.getElementById("pageTitle").innerHTML =
//        menuItems[currentIndex].querySelector(".title").innerText;
//}
//
//function clearCardFocus() {
//    if (cards.length > 0 && currentCardIndex < cards.length) {
//        cards[currentCardIndex].classList.remove("focused-card");
//    }
//}
//
//function focusFirstCard() {
//    cards = document.querySelectorAll("#genreContainer .card, #channelContainer .card, #ottContainer .card");
//    if (cards.length > 0) {
//        currentCardIndex = 0;
//        cards[0].classList.add("focused-card");
//    }
//}
//
//// ======================== NAVIGATION TO DASHBOARD ========================
//function goToDashboard() {
//    console.log("🔄 Going back to Dashboard");
//    
//    isAccountLoaded = false;
//    accountInitialized = false;
//    isPaymentLoaded = false;
//    isHelpLoaded = false;
//    
//    focusArea = "menu";
//    window.accountInitialized = false;
//    
//    var sidebar = document.getElementById("sidebar");
//    if (sidebar) {
//        sidebar.classList.remove("collapsed");
//    }
//    
//    document.getElementById("pageTitle").innerHTML = "Live TV";
//    showElement('channelContainer', 'grid');
//    showElement('genreContainer', 'hidden');
//    showElement('ottContainer', 'hidden');
//    
//    loadChannels();
//    
//    currentIndex = 0;
//    updateFocus();
//}
//
//// ======================== LOAD HELP PAGE ========================
//function loadHelpPage() {
//    console.log("🔄 Loading Help page...");
//    document.getElementById("pageTitle").innerHTML = "Help";
//    focusArea = "help";
//    isHelpLoaded = false;
//
//    showElement('channelContainer', 'hidden');
//    showElement('genreContainer', 'hidden');
//    showElement('ottContainer', 'flex');
//
//    fetch("../Help/help.html")
//        .then(function(response) {
//            if (!response.ok) throw new Error("Failed to load help.html");
//            return response.text();
//        })
//        .then(function(html) {
//            var cleanedHtml = html.replace(/<link[^>]*>/gi, '');
//            document.getElementById("ottContainer").innerHTML = cleanedHtml;
//            isHelpLoaded = true;
//            
//            var oldScript = document.querySelector('script[data-help="true"]');
//            if (oldScript) {
//                oldScript.remove();
//            }
//
//            var script = document.createElement("script");
//            script.setAttribute("data-help", "true");
//            script.src = "../Help/js/help.js";
//            
//            script.onload = function() {
//                console.log("✅ Help JS Loaded");
//                setTimeout(function() {
//                    if (typeof loadHelp === "function") {
//                        loadHelp();
//                        console.log("✅ loadHelp() called");
//                    } else {
//                        console.log("⚠️ loadHelp function not found");
//                    }
//                }, 100);
//            };
//            
//            document.body.appendChild(script);
//        })
//        .catch(function(error) {
//            console.log("Error loading help:", error);
//            document.getElementById("ottContainer").innerHTML = `
//                <div style="color: white; padding: 50px; text-align: center;">
//                    <h2>Help & Support</h2>
//                    <p style="color: #ff4444;">Failed to load help page.</p>
//                </div>
//            `;
//        });
//}
//
//// ======================== LOAD PAYMENT PAGE ========================
//function loadPaymentPage() {
//    console.log("🔄 Loading Payment page...");
//    document.getElementById("pageTitle").innerHTML = "Payment";
//    focusArea = "payment";
//    isPaymentLoaded = false;
//    
//    showElement('channelContainer', 'hidden');
//    showElement('genreContainer', 'hidden');
//    showElement('ottContainer', 'block');
//
//    var paths = [
//        "../Payment/payment.html",
//        "Payment/payment.html",
//        "./Payment/payment.html"
//    ];
//    
//    function tryLoadPayment(index) {
//        if (index >= paths.length) {
//            console.log("❌ All payment paths failed");
//            document.getElementById("ottContainer").innerHTML = `
//                <div style="color: white; padding: 50px; text-align: center;">
//                    <h2>Payment</h2>
//                    <p style="color: #ff4444;">Failed to load payment page.</p>
//                    <button onclick="goToDashboard()" style="margin-top:20px;padding:10px 30px;background:red;color:white;border:none;border-radius:5px;font-size:18px;">Back</button>
//                </div>
//            `;
//            return;
//        }
//        
//        var path = paths[index];
//        console.log("🔄 Trying payment path:", path);
//        
//        fetch(path)
//            .then(function(response) {
//                if (!response.ok) throw new Error("HTTP " + response.status);
//                return response.text();
//            })
//            .then(function(html) {
//                if (!html || html.trim() === "") {
//                    throw new Error("Empty response");
//                }
//                console.log("✅ Payment HTML loaded from:", path);
//                var cleanedHtml = html.replace(/<link[^>]*>/gi, '');
//                document.getElementById("ottContainer").innerHTML = cleanedHtml;
//                isPaymentLoaded = true;
//                loadPaymentJS();
//            })
//            .catch(function(error) {
//                console.log("❌ Failed from:", path, error);
//                tryLoadPayment(index + 1);
//            });
//    }
//    
//    function loadPaymentJS() {
//        var oldScript = document.querySelector('script[data-payment="true"]');
//        if (oldScript) {
//            oldScript.remove();
//        }
//
//        var script = document.createElement("script");
//        script.setAttribute("data-payment", "true");
//        script.src = "../Payment/js/payment.js";
//
//        script.onload = function() {
//            console.log("✅ Payment JS Loaded");
//            if (typeof loadQRCode === "function") {
//                loadQRCode();
//            }
//        };
//        
//        script.onerror = function() {
//            console.log("❌ Failed to load payment.js, trying alternative");
//            var altScript = document.createElement("script");
//            altScript.setAttribute("data-payment", "true");
//            altScript.src = "Payment/js/payment.js";
//            altScript.onload = function() {
//                console.log("✅ Payment JS loaded from alternative");
//                if (typeof loadQRCode === "function") {
//                    loadQRCode();
//                }
//            };
//            document.body.appendChild(altScript);
//        };
//
//        document.body.appendChild(script);
//    }
//    
//    tryLoadPayment(0);
//}
//
//// ======================== LOAD ACCOUNT PAGE ========================
//function loadAccountPage() {
//    console.log("🔄 Loading Account page...");
//    document.getElementById("pageTitle").innerHTML = "Account";
//    focusArea = "account";
//    
//    showElement('channelContainer', 'hidden');
//    showElement('genreContainer', 'hidden');
//    showElement('ottContainer', 'block');
//    
//    var ottContainer = document.getElementById("ottContainer");
//    if (!ottContainer) {
//        console.log("❌ ottContainer not found!");
//        return;
//    }
//    
//    var oldScript = document.querySelector('script[data-account="true"]');
//    if (oldScript) {
//        oldScript.remove();
//    }
//    
//    var paths = [
//        "../Account/account.html",
//        "Account/account.html",
//        "./Account/account.html"
//    ];
//    
//    function tryLoadAccount(index) {
//        if (index >= paths.length) {
//            console.log("❌ All account paths failed");
//            ottContainer.innerHTML = `
//                <div style="color: white; padding: 50px; text-align: center;">
//                    <h2>Account</h2>
//                    <p style="color: #ff4444;">Failed to load account page.</p>
//                    <button onclick="goToDashboard()" style="margin-top:20px;padding:10px 30px;background:red;color:white;border:none;border-radius:5px;font-size:18px;">Back</button>
//                </div>
//            `;
//            return;
//        }
//        
//        var path = paths[index];
//        console.log("🔄 Trying account path:", path);
//        
//        fetch(path)
//            .then(function(response) {
//                if (!response.ok) throw new Error("HTTP " + response.status);
//                return response.text();
//            })
//            .then(function(html) {
//                if (!html || html.trim() === "") {
//                    throw new Error("Empty response");
//                }
//                console.log("✅ Account HTML loaded from:", path);
//                var cleanedHtml = html.replace(/<link[^>]*>/gi, '');
//                ottContainer.innerHTML = cleanedHtml;
//                loadAccountJS();
//            })
//            .catch(function(error) {
//                console.log("❌ Failed from:", path, error);
//                tryLoadAccount(index + 1);
//            });
//    }
//    
//    function loadAccountJS() {
//        var script = document.createElement("script");
//        script.setAttribute("data-account", "true");
//        script.src = "../Account/js/account.js";
//        
//        script.onload = function() {
//            console.log("✅ Account JS loaded");
//            isAccountLoaded = true;
//            accountInitialized = true;
//            
//            setTimeout(function() {
//                try {
//                    var evt = new KeyboardEvent("keydown", {
//                        key: "ArrowDown",
//                        keyCode: 40,
//                        bubbles: true
//                    });
//                    document.dispatchEvent(evt);
//                } catch(e) {
//                    console.log("Focus trigger error:", e);
//                }
//            }, 500);
//        };
//        
//        script.onerror = function() {
//            console.log("❌ Failed to load account.js, trying alternative");
//            var altScript = document.createElement("script");
//            altScript.setAttribute("data-account", "true");
//            altScript.src = "Account/js/account.js";
//            altScript.onload = function() {
//                console.log("✅ Account JS loaded from alternative");
//                isAccountLoaded = true;
//                accountInitialized = true;
//            };
//            document.body.appendChild(altScript);
//        };
//        
//        document.body.appendChild(script);
//    }
//    
//    tryLoadAccount(0);
//}
//
//// ======================== SUBMENU CLICK HANDLERS ========================
//document.querySelectorAll(".submenu-item").forEach(function(item) {
//    item.addEventListener("click", function() {
//        var name = this.querySelector(".title").innerText;
//        if (name === "Account") {
//            loadAccountPage();
//        }
//        if (name === "Payment") {
//            loadPaymentPage();
//        }
//    });
//});
//
//// ======================== MENU CLICK HANDLERS ========================
//document.querySelectorAll(".menu-item").forEach(function(item, index) {
//    item.addEventListener("click", function() {
//        var title = this.querySelector(".title").innerText;
//        console.log("Menu clicked:", title);
//        
//        if (title === "Help") {
//            loadHelpPage();
//        } else if (title === "Settings") {
//            // Handle settings
//        } else if (title === "Live TV") {
//            goToDashboard();
//        } else if (title === "OTT") {
//            showElement('channelContainer', 'hidden');
//            showElement('genreContainer', 'hidden');
//            showElement('ottContainer', 'flex');
//            document.getElementById("ottContainer").innerHTML = "<h2>🎬 OTT</h2><p>Coming Soon...</p>";
//        } else if (title === "Genre") {
//            loadGenres();
//        } else if (title === "Logout") {
//            if (confirm("Are you sure you want to logout?")) {
//                localStorage.clear();
//                sessionStorage.clear();
//                window.location.href = "../../Splash.html";
//            }
//        }
//    });
//});
//
//// ======================== LOAD GENRES ========================
//function loadGenres() {
//    fetch("https://iptv.yogayog.net/api/genres")
//        .then(function(response) {
//            return response.json();
//        })
//        .then(function(result) {
//            genresData = result.data;
//            var container = document.getElementById("genreContainer");
//            container.innerHTML = "";
//            
//            showElement('channelContainer', 'hidden');
//            showElement('ottContainer', 'hidden');
//            showElement('genreContainer', 'grid');
//            
//            result.data.forEach(function(genre) {
//                var card = document.createElement("div");
//                card.className = "card";
//                card.setAttribute("data-genre-id", genre.id);
//                card.setAttribute("data-genre-name", genre.name);
//                card.innerHTML = '<div class="channel-name">' + genre.name + '</div>';
//                container.appendChild(card);
//            });
//            cards = document.querySelectorAll("#genreContainer .card");
//            currentCardIndex = 0;
//            focusArea = "menu";
//            if (cards.length > 0) {
//                cards[0].classList.remove("focused-card");
//            }
//        })
//        .catch(function(error) {
//            console.log("Error loading genres:", error);
//        });
//}
//
//// ======================== LOAD CHANNELS BY GENRE ========================
//function loadChannelsByGenre(genreId) {
//    fetch("https://iptv.yogayog.net/api/get-channels-by-genre/" + genreId)
//        .then(function(response) {
//            return response.json();
//        })
//        .then(function(result) {
//            console.log("Full Response:", result);
//            document.getElementById("pageTitle").innerHTML = result.genre;
//            
//            showElement('genreContainer', 'hidden');
//            showElement('ottContainer', 'hidden');
//            showElement('channelContainer', 'grid');
//            
//            var container = document.getElementById("channelContainer");
//            container.innerHTML = "";
//            
//            result.data.forEach(function(channel, index) {
//                var card = document.createElement("div");
//                card.className = "card";
//                if (channel.logo) {
//                    card.style.backgroundImage = "url('" + channel.logo + "')";
//                }
//                card.innerHTML = '<div class="card-info"><div class="channel-name">' + channel.name + '</div></div>';
//                card.onclick = function() {
//                    localStorage.setItem("selectedChannelIndex", index);
//                    localStorage.setItem("channelName", channel.name);
//                    localStorage.setItem("channelLogo", channel.logo);
//                    localStorage.setItem("streamUrl", channel.stream_url);
//                    localStorage.setItem("genreName", result.genre);
//                    window.location.href = "../../index1.html";
//                };
//                container.appendChild(card);
//            });
//            
//            cards = document.querySelectorAll("#channelContainer .card");
//            currentCardIndex = 0;
//            if (cards.length > 0) {
//                cards[0].classList.add("focused-card");
//            }
//        })
//        .catch(function(error) {
//            console.log("Genre Channel Error:", error);
//        });
//}
//
//// ======================== OPEN CATEGORIES ========================
//function openCategories(genreId) {
//    var genre = null;
//    genresData.forEach(function(g) {
//        if (g.id == genreId) {
//            genre = g;
//        }
//    });
//    if (!genre) {
//        console.log("Genre Not Found:", genreId);
//        return;
//    }
//    
//    document.getElementById("modalTitle").innerHTML = genre.name;
//    var list = document.getElementById("categoryList");
//    list.innerHTML = "";
//    
//    genre.categories.forEach(function(cat) {
//        var item = document.createElement("div");
//        item.className = "category-item";
//        item.innerHTML = cat.name;
//        item.setAttribute("data-id", cat.id);
//        list.appendChild(item);
//    });
//    
//    document.getElementById("categoryModal").style.display = "flex";
//    categoryItems = document.querySelectorAll(".category-item");
//    currentCategoryIndex = 0;
//    if (categoryItems.length > 0) {
//        categoryItems[0].classList.add("active");
//    }
//    focusArea = "category";
//}
//
//// ======================== KEYBOARD HANDLER ========================  
////======================== KEYBOARD HANDLER ========================
//document.addEventListener("keydown", function(e) {
//    var keyCode = e.keyCode;
//    var pageTitle = document.getElementById("pageTitle").innerHTML;
//    
//    console.log("🔑 Key pressed:", keyCode, "Page:", pageTitle, "Focus:", focusArea);
//    
//    // ===== GLOBAL BACK BUTTON - FIXED =====
//    // Tizen BACK can be 10002, 10009, 27, or 8
//    if (keyCode === 27 || keyCode === 10002 || keyCode === 10009 || keyCode === 8) {
//        e.preventDefault();
//        e.stopPropagation();
//        
//        if (pageTitle === "Account" || pageTitle === "Payment" || pageTitle === "Help") {
//            console.log("⬅ Going back to Dashboard from:", pageTitle);
//            goToDashboard();
//            return;
//        }
//        
//        var sidebar = document.getElementById("sidebar");
//        if (sidebar && sidebar.classList.contains("collapsed")) {
//            sidebar.classList.remove("collapsed");
//            focusArea = "menu";
//            return;
//        }
//        
//        return;
//    }
//    
//    // ===== Let help.js handle Help page completely =====
//    if (pageTitle === "Help") {
//        console.log("📄 Help page - letting help.js handle keys");
//        loadHelpPage();
//        return;
//    }
//
//    // ===== Account check =====
//    if (pageTitle === "Account" && accountInitialized && isAccountLoaded) {
//        console.log("🔒 Account is active - letting account.js handle keys");
//        return;
//    }
//
//    // ===== Modal checks =====
//    var editModal = document.getElementById("editModal");
//    var deleteModal = document.getElementById("deleteModal");
//    if (editModal && editModal.style.display === "flex") {
//        return;
//    }
//    if (deleteModal && deleteModal.style.display === "flex") {
//        return;
//    }
//
//    // ===== MAIN NAVIGATION =====
//    switch (keyCode) {
//        case 38:
//            e.preventDefault();
//            if (focusArea === "submenu") {
//                submenuItems.forEach(function(item) {
//                    item.classList.remove("active");
//                });
//                currentSubmenuIndex--;
//                if (currentSubmenuIndex < 0) {
//                    currentSubmenuIndex = submenuItems.length - 1;
//                }
//                submenuItems[currentSubmenuIndex].classList.add("active");
//                break;
//            }
//            if (focusArea === "menu") {
//                if (currentIndex > 0) {
//                    currentIndex--;
//                    updateFocus();
//                }
//            } else if (focusArea === "category") {
//                if (categoryItems.length > 0) {
//                    categoryItems[currentCategoryIndex].classList.remove("active");
//                    currentCategoryIndex--;
//                    if (currentCategoryIndex < 0) {
//                        currentCategoryIndex = 0;
//                    }
//                    categoryItems[currentCategoryIndex].classList.add("active");
//                }
//            } else {
//                if (cards.length > 0) {
//                    clearCardFocus();
//                    currentCardIndex -= 4;
//                    if (currentCardIndex < 0) {
//                        currentCardIndex = 0;
//                    }
//                    if (currentCardIndex < cards.length) {
//                        cards[currentCardIndex].classList.add("focused-card");
//                    }
//                }
//            }
//            break;
//
//        case 40:
//            e.preventDefault();
//            if (focusArea === "submenu") {
//                submenuItems.forEach(function(item) {
//                    item.classList.remove("active");
//                });
//                currentSubmenuIndex++;
//                if (currentSubmenuIndex >= submenuItems.length) {
//                    currentSubmenuIndex = 0;
//                }
//                submenuItems[currentSubmenuIndex].classList.add("active");
//                break;
//            }
//            if (focusArea === "menu") {
//                if (currentIndex < menuItems.length - 1) {
//                    currentIndex++;
//                    updateFocus();
//                }
//            } else if (focusArea === "category") {
//                if (categoryItems.length > 0) {
//                    categoryItems[currentCategoryIndex].classList.remove("active");
//                    currentCategoryIndex++;
//                    if (currentCategoryIndex >= categoryItems.length) {
//                        currentCategoryIndex = categoryItems.length - 1;
//                    }
//                    categoryItems[currentCategoryIndex].classList.add("active");
//                }
//            } else {
//                if (cards.length > 0) {
//                    clearCardFocus();
//                    currentCardIndex += 4;
//                    if (currentCardIndex >= cards.length) {
//                        currentCardIndex = cards.length - 1;
//                    }
//                    cards[currentCardIndex].classList.add("focused-card");
//                }
//            }
//            break;
//
//        case 39:
//            e.preventDefault();
//            if (isElementVisible('genreContainer')) {
//                focusArea = "cards";
//                document.getElementById("sidebar").classList.add("collapsed");
//                cards = document.querySelectorAll("#genreContainer .card");
//                if (cards.length > 0) {
//                    currentCardIndex = 0;
//                    cards[0].classList.add("focused-card");
//                }
//                break;
//            }
//            if (focusArea === "menu") {
//                var selectedMenu = menuItems[currentIndex].querySelector(".title").innerText;
//                if (selectedMenu === "OTT") {
//                    showElement('channelContainer', 'hidden');
//                    showElement('genreContainer', 'hidden');
//                    showElement('ottContainer', 'flex');
//                    document.getElementById("ottContainer").innerHTML = "<h2>🎬 OTT</h2><p>Coming Soon...</p>";
//                    return;
//                }
//                document.getElementById("sidebar").classList.add("collapsed");
//                focusArea = "cards";
//                menuItems[currentMenuIndex].classList.remove("active");
//                cards = document.querySelectorAll(".card");
//                if (cards.length > 0) {
//                    currentCardIndex = 0;
//                    cards[currentCardIndex].classList.add("focused-card");
//                }
//            } else {
//                if (cards.length > 0) {
//                    clearCardFocus();
//                    currentCardIndex++;
//                    if (currentCardIndex >= cards.length) {
//                        currentCardIndex = cards.length - 1;
//                    }
//                    cards[currentCardIndex].classList.add("focused-card");
//                }
//            }
//            break;
//
//        case 37:
//            e.preventDefault();
//            if (pageTitle === "Account" || pageTitle === "Payment") {
//                goToDashboard();
//                return;
//            }
//            if (focusArea === "cards") {
//                if (currentCardIndex % 4 === 0) {
//                    clearCardFocus();
//                    focusArea = "menu";
//                    document.getElementById("sidebar").classList.remove("collapsed");
//                    menuItems[currentMenuIndex].classList.add("active");
//                } else {
//                    clearCardFocus();
//                    currentCardIndex--;
//                    if (currentCardIndex < 0) {
//                        currentCardIndex = 0;
//                    }
//                    cards[currentCardIndex].classList.add("focused-card");
//                }
//            }
//            break;
//
//        case 13:
//            e.preventDefault();
//            if (focusArea === "submenu") {
//                var activeSubmenuItem = document.querySelector(".submenu-item.active");
//                if (activeSubmenuItem) {
//                    var selectedSubmenu = activeSubmenuItem.querySelector(".title").innerText.trim();
//                    if (selectedSubmenu === "Account") {
//                        loadAccountPage();
//                    } else if (selectedSubmenu === "Payment") {
//                        loadPaymentPage();
//                    }
//                }
//                break;
//            }
//            if (focusArea === "category") {
//                var categoryId = categoryItems[currentCategoryIndex].getAttribute("data-id");
//                localStorage.setItem("categoryId", categoryId);
//                window.location.href = "../../index1.html";
//                break;
//            }
//            if (focusArea === "menu") {
//                var selectedMenu = menuItems[currentIndex].querySelector(".title").innerText;
//                document.getElementById("pageTitle").innerHTML = selectedMenu;
//                if (selectedMenu === "Live TV") {
//                    loadChannels();
//                } else if (selectedMenu === "OTT") {
//                    showElement('channelContainer', 'hidden');
//                    showElement('genreContainer', 'hidden');
//                    showElement('ottContainer', 'flex');
//                    document.getElementById("ottContainer").innerHTML = "<h2>🎬 OTT</h2><p>Coming Soon...</p>";
//                } else if (selectedMenu === "Genre") {
//                    loadGenres();
//                } else if (selectedMenu === "Settings") {
//                    menuItems[currentIndex].classList.add("open");
//                    menuItems[currentIndex].classList.add("active");
//                    focusArea = "submenu";
//                    submenuItems = document.querySelectorAll(".submenu-item");
//                    currentSubmenuIndex = 0;
//                    submenuItems.forEach(function(item) {
//                        item.classList.remove("active");
//                    });
//                    if (submenuItems.length > 0) {
//                        submenuItems[0].classList.add("active");
//                    }
//                    break;
//                } else if (selectedMenu === "Help") {
//                    loadHelpPage();
//                }
//            } else if (focusArea === "cards") {
//                if (isElementVisible('genreContainer')) {
//                    var genreId = cards[currentCardIndex].getAttribute("data-genre-id");
//                    var genreName = cards[currentCardIndex].getAttribute("data-genre-name");
//                    localStorage.setItem("genreId", genreId);
//                    localStorage.setItem("genreName", genreName);
//                    loadChannelsByGenre(genreId);
//                } else {
//                    if (cards[currentCardIndex]) {
//                        cards[currentCardIndex].click();
//                    }
//                }
//            }
//            break;
//    }
//});
//
//console.log("✅ Dashboard.js loaded successfully");

var currentIndex = 0;
var menuItems = document.querySelectorAll(".menu-item");
var currentMenuIndex = 0;
var currentCardIndex = 0;
var cards = [];
var focusArea = "menu";
var genresData = [];
var categoryItems = [];
var currentCategoryIndex = 0;
var submenuItems = document.querySelectorAll(".submenu-item");
var currentSubmenuIndex = 0;
var isAccountLoaded = false;
var accountInitialized = false;
var isPaymentLoaded = false;
var isHelpLoaded = false;

// ======================== UTILITY FUNCTIONS ========================
function showElement(id, displayType) {
    var element = document.getElementById(id);
    if (!element) return;
    
    element.classList.remove('hidden', 'visible', 'grid-display', 'flex-display');
    
    if (displayType === 'hidden') {
        element.classList.add('hidden');
    } else if (displayType === 'grid') {
        element.classList.add('grid-display');
    } else if (displayType === 'flex') {
        element.classList.add('flex-display');
    } else if (displayType === 'block') {
        element.classList.add('visible');
    }
}

function isElementVisible(id) {
    var element = document.getElementById(id);
    if (!element) return false;
    return !element.classList.contains('hidden');
}

// Load channels once
loadChannels();

function loadChannels() {
    fetch("https://iptv.yogayog.net/api/getChannels")
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {
            var container = document.getElementById("channelContainer");
            container.innerHTML = "";
            
            showElement('channelContainer', 'grid');
            showElement('genreContainer', 'hidden');
            showElement('ottContainer', 'hidden');
            
            data.forEach(function(channel, index) {
                var card = document.createElement("div");
                card.className = "card";
                card.innerHTML = '<div class="channel-name">' + channel.name + '</div>';
                card.onclick = function() {
                    localStorage.setItem("selectedChannelIndex", index);
                    window.location.href = "../../index1.html";
                };
                container.appendChild(card);
            });
            cards = document.querySelectorAll(".card");
            if (cards.length > 0) {
                cards[0].classList.add("focused-card");
            }
        })
        .catch(function(error) {
            console.log("Error loading channels:", error);
        });
}

function updateFocus() {
    console.log("🔄 updateFocus() called - currentIndex:", currentIndex);
    
    menuItems.forEach(function(item) {
        item.classList.remove("active");
        item.classList.remove("selected");
    });

    if (menuItems.length > 0 && currentIndex >= 0 && currentIndex < menuItems.length) {
        var currentItem = menuItems[currentIndex];
        currentItem.classList.add("selected");
        
        if (currentItem.classList.contains("has-submenu")) {
            currentItem.classList.add("selected");
        } else {
            currentItem.classList.add("active");
        }
        
        currentMenuIndex = currentIndex;
        
        var titleElement = currentItem.querySelector(".title");
        if (titleElement) {
            document.getElementById("pageTitle").innerHTML = titleElement.innerText;
        }
        
        console.log("✅ Focused on:", currentItem.querySelector(".title")?.innerText || "Unknown");
    }
}

function clearCardFocus() {
    if (cards.length > 0 && currentCardIndex < cards.length) {
        cards[currentCardIndex].classList.remove("focused-card");
    }
}

function focusFirstCard() {
    cards = document.querySelectorAll("#genreContainer .card, #channelContainer .card, #ottContainer .card");
    if (cards.length > 0) {
        currentCardIndex = 0;
        cards[0].classList.add("focused-card");
    }
}

// ======================== NAVIGATION TO DASHBOARD ========================
function goToDashboard() {
    console.log("🔄 Going back to Dashboard");
    
    isAccountLoaded = false;
    accountInitialized = false;
    isPaymentLoaded = false;
    isHelpLoaded = false;
    
    focusArea = "menu";
    window.accountInitialized = false;
    window.isAccountActive = false;
    
    var sidebar = document.getElementById("sidebar");
    if (sidebar) {
        sidebar.classList.remove("collapsed");
    }
    
    var title = document.getElementById("pageTitle");
    if (title) {
        title.innerHTML = "Live TV";
        title.style.fontSize = "36px";
    }
    
    showElement('channelContainer', 'grid');
    showElement('genreContainer', 'hidden');
    showElement('ottContainer', 'hidden');
    
    loadChannels();
    
    currentIndex = 0;
    updateFocus();
    
    var scripts = document.querySelectorAll('script[data-account="true"], script[data-payment="true"], script[data-help="true"]');
    scripts.forEach(function(script) {
        script.remove();
    });
    
    var modals = document.querySelectorAll('.delete-modal, .edit-modal, .privacy-modal, .contact-modal, .about-modal, .device-modal, .language-modal, .map-modal');
    modals.forEach(function(modal) {
        if (modal) {
            modal.style.display = 'none';
        }
    });
    
    console.log("✅ Dashboard restored");
}

// ======================== LOGOUT FUNCTION ========================
function logoutUser() {
    console.log("🚪 Logging out...");
    
    try {
        localStorage.clear();
        sessionStorage.clear();
        
        document.cookie.split(";").forEach(function(c) { 
            document.cookie = c.replace(/^ +/, "").replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/"); 
        });
        
        console.log("✅ All storage cleared");
    } catch(e) {
        console.log("Error clearing storage:", e);
    }
    
    window.location.href = "../LoginScreen/loginscreem.html";
}

// ======================== LOAD HELP PAGE ========================
function loadHelpPage() {
    console.log("🔄 Loading Help page...");
    var title = document.getElementById("pageTitle");
    if (title) {
        title.innerHTML = "Help";
        title.style.fontSize = "36px";
    }
    focusArea = "help";
    isHelpLoaded = false;

    showElement('channelContainer', 'hidden');
    showElement('genreContainer', 'hidden');
    showElement('ottContainer', 'flex');

    var paths = [
        "../Help/help.html",
        "Help/help.html",
        "./Help/help.html"
    ];
    
    function tryLoadHelp(index) {
        if (index >= paths.length) {
            console.log("❌ All help paths failed");
            document.getElementById("ottContainer").innerHTML = `
                <div style="color: white; padding: 50px; text-align: center;">
                    <h2>Help & Support</h2>
                    <p style="color: #ff4444;">Failed to load help page.</p>
                    <button onclick="goToDashboard()" style="margin-top:20px;padding:10px 30px;background:red;color:white;border:none;border-radius:5px;font-size:18px;">Back</button>
                </div>
            `;
            return;
        }
        
        var path = paths[index];
        console.log("🔄 Trying help path:", path);
        
        fetch(path)
            .then(function(response) {
                if (!response.ok) throw new Error("HTTP " + response.status);
                return response.text();
            })
            .then(function(html) {
                if (!html || html.trim() === "") {
                    throw new Error("Empty response");
                }
                console.log("✅ Help HTML loaded from:", path);
                var cleanedHtml = html.replace(/<link[^>]*>/gi, '');
                document.getElementById("ottContainer").innerHTML = cleanedHtml;
                isHelpLoaded = true;
                loadHelpJS();
            })
            .catch(function(error) {
                console.log("❌ Failed from:", path, error);
                tryLoadHelp(index + 1);
            });
    }
    
    function loadHelpJS() {
        var oldScript = document.querySelector('script[data-help="true"]');
        if (oldScript) {
            oldScript.remove();
        }

        var script = document.createElement("script");
        script.setAttribute("data-help", "true");
        script.src = "../Help/js/help.js";
        
        script.onload = function() {
            console.log("✅ Help JS Loaded");
            setTimeout(function() {
                if (typeof loadHelp === "function") {
                    loadHelp();
                    console.log("✅ loadHelp() called");
                } else {
                    console.log("⚠️ loadHelp function not found");
                }
            }, 100);
        };
        
        script.onerror = function() {
            console.log("❌ Failed to load help.js, trying alternative");
            var altScript = document.createElement("script");
            altScript.setAttribute("data-help", "true");
            altScript.src = "Help/js/help.js";
            altScript.onload = function() {
                console.log("✅ Help JS loaded from alternative");
                if (typeof loadHelp === "function") {
                    loadHelp();
                }
            };
            document.body.appendChild(altScript);
        };
        
        document.body.appendChild(script);
    }
    
    tryLoadHelp(0);
}

// ======================== LOAD PAYMENT PAGE ========================
function loadPaymentPage() {
    console.log("🔄 Loading Payment page...");
    var title = document.getElementById("pageTitle");
    if (title) {
        title.innerHTML = "Payment";
        title.style.fontSize = "36px";
    }
    focusArea = "payment";
    isPaymentLoaded = false;
    
    showElement('channelContainer', 'hidden');
    showElement('genreContainer', 'hidden');
    showElement('ottContainer', 'block');

    var paths = [
        "../Payment/payment.html",
        "Payment/payment.html",
        "./Payment/payment.html"
    ];
    
    function tryLoadPayment(index) {
        if (index >= paths.length) {
            console.log("❌ All payment paths failed");
            document.getElementById("ottContainer").innerHTML = `
                <div style="color: white; padding: 50px; text-align: center;">
                    <h2>Payment</h2>
                    <p style="color: #ff4444;">Failed to load payment page.</p>
                    <button onclick="goToDashboard()" style="margin-top:20px;padding:10px 30px;background:red;color:white;border:none;border-radius:5px;font-size:18px;">Back</button>
                </div>
            `;
            return;
        }
        
        var path = paths[index];
        console.log("🔄 Trying payment path:", path);
        
        fetch(path)
            .then(function(response) {
                if (!response.ok) throw new Error("HTTP " + response.status);
                return response.text();
            })
            .then(function(html) {
                if (!html || html.trim() === "") {
                    throw new Error("Empty response");
                }
                console.log("✅ Payment HTML loaded from:", path);
                var cleanedHtml = html.replace(/<link[^>]*>/gi, '');
                document.getElementById("ottContainer").innerHTML = cleanedHtml;
                isPaymentLoaded = true;
                loadPaymentJS();
            })
            .catch(function(error) {
                console.log("❌ Failed from:", path, error);
                tryLoadPayment(index + 1);
            });
    }
    
    function loadPaymentJS() {
        var oldScript = document.querySelector('script[data-payment="true"]');
        if (oldScript) {
            oldScript.remove();
        }

        var script = document.createElement("script");
        script.setAttribute("data-payment", "true");
        script.src = "../Payment/js/payment.js";

        script.onload = function() {
            console.log("✅ Payment JS Loaded");
            if (typeof loadQRCode === "function") {
                loadQRCode();
            }
        };
        
        script.onerror = function() {
            console.log("❌ Failed to load payment.js, trying alternative");
            var altScript = document.createElement("script");
            altScript.setAttribute("data-payment", "true");
            altScript.src = "Payment/js/payment.js";
            altScript.onload = function() {
                console.log("✅ Payment JS loaded from alternative");
                if (typeof loadQRCode === "function") {
                    loadQRCode();
                }
            };
            document.body.appendChild(altScript);
        };

        document.body.appendChild(script);
    }
    
    tryLoadPayment(0);
}

// ======================== LOAD ACCOUNT PAGE ========================
function loadAccountPage() {
    console.log("🔄 Loading Account page...");
    var title = document.getElementById("pageTitle");
    if (title) {
        title.innerHTML = "Account";
        title.style.fontSize = "36px";
    }
    focusArea = "account";
    
    showElement('channelContainer', 'hidden');
    showElement('genreContainer', 'hidden');
    showElement('ottContainer', 'block');
    
    var ottContainer = document.getElementById("ottContainer");
    if (!ottContainer) {
        console.log("❌ ottContainer not found!");
        return;
    }
    
    var oldScript = document.querySelector('script[data-account="true"]');
    if (oldScript) {
        oldScript.remove();
    }
    
    ottContainer.innerHTML = '';
    ottContainer.style.cssText = 'width: 100% !important; max-width: 100% !important; height: calc(100vh - 120px) !important; overflow: hidden !important; position: relative !important;';
    
    var paths = [
        "../Account/account.html",
        "Account/account.html",
        "./Account/account.html"
    ];
    
    function tryLoadAccount(index) {
        if (index >= paths.length) {
            console.log("❌ All account paths failed");
            ottContainer.innerHTML = `
                <div style="color: white; padding: 50px; text-align: center; height: 100%; display: flex; flex-direction: column; justify-content: center; align-items: center;">
                    <h2 style="font-size: 36px; color: #ff4444;">Account</h2>
                    <p style="color: #ff4444; font-size: 20px;">Failed to load account page.</p>
                    <button onclick="goToDashboard()" style="margin-top:20px;padding:10px 30px;background:red;color:white;border:none;border-radius:5px;font-size:18px;cursor:pointer;">Back</button>
                </div>
            `;
            return;
        }
        
        var path = paths[index];
        console.log("🔄 Trying account path:", path);
        
        fetch(path)
            .then(function(response) {
                if (!response.ok) throw new Error("HTTP " + response.status);
                return response.text();
            })
            .then(function(html) {
                if (!html || html.trim() === "") {
                    throw new Error("Empty response");
                }
                console.log("✅ Account HTML loaded from:", path);
                
                var cleanedHtml = html.replace(/<link[^>]*>/gi, '');
                cleanedHtml = cleanedHtml.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '');
                cleanedHtml = cleanedHtml.replace(/<html[^>]*>/gi, '');
                cleanedHtml = cleanedHtml.replace(/<\/html>/gi, '');
                cleanedHtml = cleanedHtml.replace(/<head[^>]*>[\s\S]*?<\/head>/gi, '');
                cleanedHtml = cleanedHtml.replace(/<body[^>]*>/gi, '');
                cleanedHtml = cleanedHtml.replace(/<\/body>/gi, '');
                cleanedHtml = cleanedHtml.replace(/<!DOCTYPE[^>]*>/gi, '');
                
                ottContainer.innerHTML = `
                    <div class="account-page-wrapper" style="width:100% !important;max-width:100% !important;height:100% !important;overflow:hidden !important;padding:10px 20px 20px 20px !important;box-sizing:border-box !important;">
                        ${cleanedHtml}
                    </div>
                `;
                
                var grid = ottContainer.querySelector('.account-grid');
                if (grid) {
                    grid.style.cssText = 'display: grid !important; grid-template-columns: repeat(4, minmax(0, 1fr)) !important; gap: 12px !important; padding: 5px 10px 15px 5px !important; max-height: calc(100vh - 180px) !important; overflow-y: auto !important; width: 100% !important; max-width: 100% !important; box-sizing: border-box !important;';
                }
                
                var cards = ottContainer.querySelectorAll('.account-card');
                cards.forEach(function(card) {
                    card.style.cssText = 'background: #181818 !important; border-radius: 14px !important; min-height: 70px !important; color: #fff !important; padding: 12px 15px !important; display: flex !important; align-items: center !important; gap: 10px !important; transition: 0.3s !important; cursor: pointer !important; border: 3px solid transparent !important; width: 100% !important; max-width: 100% !important; box-sizing: border-box !important;';
                });
                
                loadAccountJS();
            })
            .catch(function(error) {
                console.log("❌ Failed from:", path, error);
                tryLoadAccount(index + 1);
            });
    }
    
    function loadAccountJS() {
        var script = document.createElement("script");
        script.setAttribute("data-account", "true");
        script.src = "../Account/js/account.js";
        
        script.onload = function() {
            console.log("✅ Account JS loaded");
            isAccountLoaded = true;
            accountInitialized = true;
            
            setTimeout(function() {
                try {
                    var evt = new KeyboardEvent("keydown", {
                        key: "ArrowDown",
                        keyCode: 40,
                        bubbles: true
                    });
                    document.dispatchEvent(evt);
                } catch(e) {
                    console.log("Focus trigger error:", e);
                }
            }, 500);
        };
        
        script.onerror = function() {
            console.log("❌ Failed to load account.js, trying alternative");
            var altScript = document.createElement("script");
            altScript.setAttribute("data-account", "true");
            altScript.src = "Account/js/account.js";
            altScript.onload = function() {
                console.log("✅ Account JS loaded from alternative");
                isAccountLoaded = true;
                accountInitialized = true;
            };
            document.body.appendChild(altScript);
        };
        
        document.body.appendChild(script);
    }
    
    tryLoadAccount(0);
}

// ======================== SUBMENU CLICK HANDLERS ========================
document.querySelectorAll(".submenu-item").forEach(function(item) {
    item.addEventListener("click", function() {
        var name = this.querySelector(".title").innerText;
        if (name === "Account") {
            loadAccountPage();
        }
        if (name === "Payment") {
            loadPaymentPage();
        }
    });
});

// ======================== MENU CLICK HANDLERS ========================
document.querySelectorAll(".menu-item").forEach(function(item, index) {
    item.addEventListener("click", function() {
        var title = this.querySelector(".title").innerText;
        console.log("Menu clicked:", title);
        
        if (title === "Help") {
            loadHelpPage();
        } else if (title === "Settings") {
            // Handle settings
        } else if (title === "Live TV") {
            goToDashboard();
        } else if (title === "OTT") {
            showElement('channelContainer', 'hidden');
            showElement('genreContainer', 'hidden');
            showElement('ottContainer', 'flex');
            document.getElementById("ottContainer").innerHTML = "<h2>🎬 OTT</h2><p>Coming Soon...</p>";
        } else if (title === "Genre") {
            loadGenres();
        } else if (title === "Logout") {
            logoutUser();
        }
    });
});

// ======================== LOAD GENRES ========================
function loadGenres() {
    fetch("https://iptv.yogayog.net/api/genres")
        .then(function(response) {
            return response.json();
        })
        .then(function(result) {
            genresData = result.data;
            var container = document.getElementById("genreContainer");
            container.innerHTML = "";
            
            showElement('channelContainer', 'hidden');
            showElement('ottContainer', 'hidden');
            showElement('genreContainer', 'grid');
            
            result.data.forEach(function(genre) {
                var card = document.createElement("div");
                card.className = "card";
                card.setAttribute("data-genre-id", genre.id);
                card.setAttribute("data-genre-name", genre.name);
                card.innerHTML = '<div class="channel-name">' + genre.name + '</div>';
                container.appendChild(card);
            });
            cards = document.querySelectorAll("#genreContainer .card");
            currentCardIndex = 0;
            focusArea = "menu";
            if (cards.length > 0) {
                cards[0].classList.remove("focused-card");
            }
        })
        .catch(function(error) {
            console.log("Error loading genres:", error);
        });
}

// ======================== LOAD CHANNELS BY GENRE ========================
function loadChannelsByGenre(genreId) {
    fetch("https://iptv.yogayog.net/api/get-channels-by-genre/" + genreId)
        .then(function(response) {
            return response.json();
        })
        .then(function(result) {
            console.log("Full Response:", result);
            document.getElementById("pageTitle").innerHTML = result.genre;
            
            showElement('genreContainer', 'hidden');
            showElement('ottContainer', 'hidden');
            showElement('channelContainer', 'grid');
            
            var container = document.getElementById("channelContainer");
            container.innerHTML = "";
            
            result.data.forEach(function(channel, index) {
                var card = document.createElement("div");
                card.className = "card";
                if (channel.logo) {
                    card.style.backgroundImage = "url('" + channel.logo + "')";
                }
                card.innerHTML = '<div class="card-info"><div class="channel-name">' + channel.name + '</div></div>';
                card.onclick = function() {
                    localStorage.setItem("selectedChannelIndex", index);
                    localStorage.setItem("channelName", channel.name);
                    localStorage.setItem("channelLogo", channel.logo);
                    localStorage.setItem("streamUrl", channel.stream_url);
                    localStorage.setItem("genreName", result.genre);
                    window.location.href = "../../index1.html";
                };
                container.appendChild(card);
            });
            
            cards = document.querySelectorAll("#channelContainer .card");
            currentCardIndex = 0;
            if (cards.length > 0) {
                cards[0].classList.add("focused-card");
            }
        })
        .catch(function(error) {
            console.log("Genre Channel Error:", error);
        });
}

// ======================== OPEN CATEGORIES ========================
function openCategories(genreId) {
    var genre = null;
    genresData.forEach(function(g) {
        if (g.id == genreId) {
            genre = g;
        }
    });
    if (!genre) {
        console.log("Genre Not Found:", genreId);
        return;
    }
    
    document.getElementById("modalTitle").innerHTML = genre.name;
    var list = document.getElementById("categoryList");
    list.innerHTML = "";
    
    genre.categories.forEach(function(cat) {
        var item = document.createElement("div");
        item.className = "category-item";
        item.innerHTML = cat.name;
        item.setAttribute("data-id", cat.id);
        list.appendChild(item);
    });
    
    document.getElementById("categoryModal").style.display = "flex";
    categoryItems = document.querySelectorAll(".category-item");
    currentCategoryIndex = 0;
    if (categoryItems.length > 0) {
        categoryItems[0].classList.add("active");
    }
    focusArea = "category";
}

// ======================== KEYBOARD HANDLER ========================  
document.addEventListener("keydown", function(e) {
    var keyCode = e.keyCode;
    var pageTitle = document.getElementById("pageTitle").innerHTML;
    
    console.log("🔑 Key pressed:", keyCode, "Page:", pageTitle, "Focus:", focusArea, "Index:", currentIndex);
    
    // ===== GLOBAL BACK BUTTON =====
    if (keyCode === 27 || keyCode === 10002 || keyCode === 10009 || keyCode === 8) {
        e.preventDefault();
        e.stopPropagation();
        
        console.log("⬅ BACK pressed - Current page:", pageTitle);
        
        if (pageTitle === "Account" || pageTitle === "Payment" || pageTitle === "Help") {
            console.log("⬅ Going back to Dashboard from:", pageTitle);
            goToDashboard();
            return;
        }
        
        var sidebar = document.getElementById("sidebar");
        if (sidebar && sidebar.classList.contains("collapsed")) {
            sidebar.classList.remove("collapsed");
            focusArea = "menu";
            return;
        }
        
        return;
    }
    
    // ===== Let help.js handle Help page completely =====
    if (pageTitle === "Help") {
        console.log("📄 Help page - letting help.js handle keys");
        loadHelpPage();
        return;
    }

    // ===== Account check - Let account.js handle everything =====
    if (pageTitle === "Account") {
        console.log("🔒 Account page active - letting account.js handle keys");
        return;
    }

    // ===== Modal checks =====
    var editModal = document.getElementById("editModal");
    var deleteModal = document.getElementById("deleteModal");
    if (editModal && editModal.style.display === "flex") {
        return;
    }
    if (deleteModal && deleteModal.style.display === "flex") {
        return;
    }

    // ===== MAIN NAVIGATION =====
    switch (keyCode) {
        case 38: // UP
            e.preventDefault();
            if (focusArea === "submenu") {
                submenuItems.forEach(function(item) {
                    item.classList.remove("active");
                });
                currentSubmenuIndex--;
                if (currentSubmenuIndex < 0) {
                    currentSubmenuIndex = submenuItems.length - 1;
                }
                submenuItems[currentSubmenuIndex].classList.add("active");
                break;
            }
            if (focusArea === "menu") {
                if (currentIndex > 0) {
                    currentIndex--;
                    updateFocus();
                } else {
                    // Wrap to last item
                    currentIndex = menuItems.length - 1;
                    updateFocus();
                }
            } else if (focusArea === "category") {
                if (categoryItems.length > 0) {
                    categoryItems[currentCategoryIndex].classList.remove("active");
                    currentCategoryIndex--;
                    if (currentCategoryIndex < 0) {
                        currentCategoryIndex = 0;
                    }
                    categoryItems[currentCategoryIndex].classList.add("active");
                }
            } else {
                if (cards.length > 0) {
                    clearCardFocus();
                    currentCardIndex -= 4;
                    if (currentCardIndex < 0) {
                        currentCardIndex = 0;
                    }
                    if (currentCardIndex < cards.length) {
                        cards[currentCardIndex].classList.add("focused-card");
                    }
                }
            }
            break;

        case 40: // DOWN
            e.preventDefault();
            if (focusArea === "submenu") {
                submenuItems.forEach(function(item) {
                    item.classList.remove("active");
                });
                currentSubmenuIndex++;
                if (currentSubmenuIndex >= submenuItems.length) {
                    currentSubmenuIndex = 0;
                }
                submenuItems[currentSubmenuIndex].classList.add("active");
                break;
            }
            if (focusArea === "menu") {
                if (currentIndex < menuItems.length - 1) {
                    currentIndex++;
                    updateFocus();
                } else {
                    // Wrap to first item
                    currentIndex = 0;
                    updateFocus();
                }
            } else if (focusArea === "category") {
                if (categoryItems.length > 0) {
                    categoryItems[currentCategoryIndex].classList.remove("active");
                    currentCategoryIndex++;
                    if (currentCategoryIndex >= categoryItems.length) {
                        currentCategoryIndex = categoryItems.length - 1;
                    }
                    categoryItems[currentCategoryIndex].classList.add("active");
                }
            } else {
                if (cards.length > 0) {
                    clearCardFocus();
                    currentCardIndex += 4;
                    if (currentCardIndex >= cards.length) {
                        currentCardIndex = cards.length - 1;
                    }
                    cards[currentCardIndex].classList.add("focused-card");
                }
            }
            break;

        case 39: // RIGHT
            e.preventDefault();
            if (isElementVisible('genreContainer')) {
                focusArea = "cards";
                document.getElementById("sidebar").classList.add("collapsed");
                cards = document.querySelectorAll("#genreContainer .card");
                if (cards.length > 0) {
                    currentCardIndex = 0;
                    cards[0].classList.add("focused-card");
                }
                break;
            }
            if (focusArea === "menu") {
                var selectedMenu = menuItems[currentIndex].querySelector(".title").innerText;
                if (selectedMenu === "OTT") {
                    showElement('channelContainer', 'hidden');
                    showElement('genreContainer', 'hidden');
                    showElement('ottContainer', 'flex');
                    document.getElementById("ottContainer").innerHTML = "<h2>🎬 OTT</h2><p>Coming Soon...</p>";
                    return;
                }
                document.getElementById("sidebar").classList.add("collapsed");
                focusArea = "cards";
                menuItems[currentMenuIndex].classList.remove("active");
                cards = document.querySelectorAll(".card");
                if (cards.length > 0) {
                    currentCardIndex = 0;
                    cards[currentCardIndex].classList.add("focused-card");
                }
            } else {
                if (cards.length > 0) {
                    clearCardFocus();
                    currentCardIndex++;
                    if (currentCardIndex >= cards.length) {
                        currentCardIndex = cards.length - 1;
                    }
                    cards[currentCardIndex].classList.add("focused-card");
                }
            }
            break;

        case 37: // LEFT
            e.preventDefault();
            if (pageTitle === "Account" || pageTitle === "Payment") {
                goToDashboard();
                return;
            }
            if (focusArea === "cards") {
                if (currentCardIndex % 4 === 0) {
                    clearCardFocus();
                    focusArea = "menu";
                    document.getElementById("sidebar").classList.remove("collapsed");
                    menuItems[currentMenuIndex].classList.add("active");
                } else {
                    clearCardFocus();
                    currentCardIndex--;
                    if (currentCardIndex < 0) {
                        currentCardIndex = 0;
                    }
                    cards[currentCardIndex].classList.add("focused-card");
                }
            }
            break;

        case 13: // ENTER
            e.preventDefault();
            if (focusArea === "submenu") {
                var activeSubmenuItem = document.querySelector(".submenu-item.active");
                if (activeSubmenuItem) {
                    var selectedSubmenu = activeSubmenuItem.querySelector(".title").innerText.trim();
                    if (selectedSubmenu === "Account") {
                        loadAccountPage();
                    } else if (selectedSubmenu === "Payment") {
                        loadPaymentPage();
                    }
                }
                break;
            }
            if (focusArea === "category") {
                var categoryId = categoryItems[currentCategoryIndex].getAttribute("data-id");
                localStorage.setItem("categoryId", categoryId);
                window.location.href = "../../index1.html";
                break;
            }
            if (focusArea === "menu") {
                var selectedMenu = menuItems[currentIndex].querySelector(".title").innerText;
                console.log("✅ ENTER on menu:", selectedMenu);
                document.getElementById("pageTitle").innerHTML = selectedMenu;
                if (selectedMenu === "Live TV") {
                    loadChannels();
                } else if (selectedMenu === "OTT") {
                    showElement('channelContainer', 'hidden');
                    showElement('genreContainer', 'hidden');
                    showElement('ottContainer', 'flex');
                    document.getElementById("ottContainer").innerHTML = "<h2>🎬 OTT</h2><p>Coming Soon...</p>";
                } else if (selectedMenu === "Genre") {
                    loadGenres();
                } else if (selectedMenu === "Settings") {
                    menuItems[currentIndex].classList.add("open");
                    menuItems[currentIndex].classList.add("active");
                    focusArea = "submenu";
                    submenuItems = document.querySelectorAll(".submenu-item");
                    currentSubmenuIndex = 0;
                    submenuItems.forEach(function(item) {
                        item.classList.remove("active");
                    });
                    if (submenuItems.length > 0) {
                        submenuItems[0].classList.add("active");
                    }
                    break;
                } else if (selectedMenu === "Help") {
                    loadHelpPage();
                } else if (selectedMenu === "Logout") {
                    logoutUser();
                }
            } else if (focusArea === "cards") {
                if (isElementVisible('genreContainer')) {
                    var genreId = cards[currentCardIndex].getAttribute("data-genre-id");
                    var genreName = cards[currentCardIndex].getAttribute("data-genre-name");
                    localStorage.setItem("genreId", genreId);
                    localStorage.setItem("genreName", genreName);
                    loadChannelsByGenre(genreId);
                } else {
                    if (cards[currentCardIndex]) {
                        cards[currentCardIndex].click();
                    }
                }
            }
            break;
    }
});

console.log("✅ Dashboard.js loaded successfully");