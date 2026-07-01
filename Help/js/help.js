var helpItems = [];
var helpIndex = 0;
var modalOpen = false;
var modalButtonIndex = 0;
var contactIndex = 0;
var contactMode = false;
var contactFieldCount = 4;
var isPrivacyModal = false;
var isAboutModal = false;
var isDeviceModal = false;
var isLanguageModal = false; // Add this variable
var languageIndex = 0;
var isMapOpen = false;

function loadHelp() {
    console.log("🔄 loadHelp() called");
    helpItems = document.querySelectorAll(".help-item");
    helpIndex = 0;
    updateHelpFocus();
    console.log("✅ Help Loaded:", helpItems.length, "items found");
}

function updateHelpFocus() {
    helpItems.forEach(function(item) {
        item.classList.remove("active");
    });
    if (helpItems.length > 0 && helpIndex < helpItems.length) {
        helpItems[helpIndex].classList.add("active");
    }
}

// ======================== PRIVACY MODAL ========================
function openPrivacyModal() {
    console.log("🔓 Opening Privacy Modal");
    var modal = document.getElementById("privacyModal");
    if (!modal) return;
    modal.style.display = "flex";
    modalOpen = true;
    isPrivacyModal = true;
    contactMode = false;
    isAboutModal = false;
    isDeviceModal = false;
    isLanguageModal = false;
    modalButtonIndex = 0;
    updateModalFocus();
}

function closePrivacyModal() {
    console.log("🔒 Closing Privacy Modal");
    var modal = document.getElementById("privacyModal");
    if (modal) {
        modal.style.display = "none";
    }
    modalOpen = false;
    isPrivacyModal = false;
    contactMode = false;
    isAboutModal = false;
    isDeviceModal = false;
    isLanguageModal = false;
    setTimeout(function() {
        updateHelpFocus();
    }, 100);
}

function updateModalFocus() {
    var backBtn = document.getElementById("privacyBack");
    var acceptBtn = document.getElementById("privacyAccept");
    
    if (backBtn) {
        backBtn.classList.remove("active");
        backBtn.style.borderBottom = "none";
        backBtn.style.color = "#fff";
    }
    if (acceptBtn) {
        acceptBtn.classList.remove("active");
        acceptBtn.style.borderBottom = "none";
        acceptBtn.style.color = "#fff";
    }

    if (modalButtonIndex === 0) {
        if (backBtn) {
            backBtn.classList.add("active");
            backBtn.style.borderBottom = "3px solid #ff0000";
            backBtn.style.color = "#ff4444";
            try { backBtn.focus(); } catch(e) {}
        }
    } else {
        if (acceptBtn) {
            acceptBtn.classList.add("active");
            acceptBtn.style.borderBottom = "3px solid #ff0000";
            acceptBtn.style.color = "#ff4444";
            try { acceptBtn.focus(); } catch(e) {}
        }
    }
}

// ======================== CONTACT MODAL ========================
function openContactModal() {
    console.log("📧 Opening Contact Modal");
    var modal = document.getElementById("contactModal");
    if (!modal) return;
    modal.style.display = "flex";
    modalOpen = true;
    contactMode = true;
    isPrivacyModal = false;
    isAboutModal = false;
    isDeviceModal = false;
    isLanguageModal = false;
    contactIndex = 0;
    modalButtonIndex = 0;
    isMapOpen = false;
    
    var mapContainer = document.getElementById("mapContainer");
    if (mapContainer) {
        mapContainer.style.display = "none";
    }
    
    updateContactFocus();
}

function closeContactModal() {
    console.log("📧 Closing Contact Modal");
    var modal = document.getElementById("contactModal");
    if (modal) {
        modal.style.display = "none";
    }
    modalOpen = false;
    contactMode = false;
    isPrivacyModal = false;
    isAboutModal = false;
    isDeviceModal = false;
    isLanguageModal = false;
    isMapOpen = false;
    
    var mapContainer = document.getElementById("mapContainer");
    if (mapContainer) {
        mapContainer.style.display = "none";
    }
    
    setTimeout(function() {
        updateHelpFocus();
    }, 100);
}

function updateContactFocus() {
    document.querySelectorAll(".form-field").forEach(function(el) {
        el.classList.remove("active");
    });

    var backBtn = document.getElementById("contactBack");
    var sendBtn = document.getElementById("contactSend");
    var mapBtn = document.getElementById("mapBtn");
    
    if (backBtn) {
        backBtn.classList.remove("active");
        backBtn.style.borderBottom = "none";
        backBtn.style.color = "#fff";
    }
    if (sendBtn) {
        sendBtn.classList.remove("active");
        sendBtn.style.borderBottom = "none";
        sendBtn.style.color = "#fff";
    }
    if (mapBtn) {
        mapBtn.classList.remove("active");
    }

    if (contactIndex >= 0 && contactIndex < contactFieldCount) {
        var field = document.getElementById("field" + contactIndex);
        if (field) {
            field.classList.add("active");
            try { field.focus(); } catch(e) {}
        }
    } 
    else if (contactIndex === contactFieldCount) {
        if (backBtn) {
            backBtn.classList.add("active");
            backBtn.style.borderBottom = "3px solid #ff0000";
            backBtn.style.color = "#ff4444";
            try { backBtn.focus(); } catch(e) {}
        }
    } else if (contactIndex === contactFieldCount + 1) {
        if (sendBtn) {
            sendBtn.classList.add("active");
            sendBtn.style.borderBottom = "3px solid #ff0000";
            sendBtn.style.color = "#ff4444";
            try { sendBtn.focus(); } catch(e) {}
        }
    } else if (contactIndex === contactFieldCount + 2) {
        if (mapBtn) {
            mapBtn.classList.add("active");
            try { mapBtn.focus(); } catch(e) {}
        }
    }
}

// ======================== ABOUT MODAL ========================
function openAboutModal() {
    console.log("ℹ️ Opening About Modal");
    var modal = document.getElementById("aboutModal");
    if (!modal) return;
    
    modal.style.display = "flex";
    modalOpen = true;
    isAboutModal = true;
    contactMode = false;
    isPrivacyModal = false;
    isDeviceModal = false;
    isLanguageModal = false;
    
    var aboutBack = document.getElementById("aboutBack");
    if (aboutBack) {
        aboutBack.classList.add("active");
        try { aboutBack.focus(); } catch(e) {}
    }
}

function closeAboutModal() {
    console.log("ℹ️ Closing About Modal");
    var modal = document.getElementById("aboutModal");
    if (modal) {
        modal.style.display = "none";
    }
    
    modalOpen = false;
    isAboutModal = false;
    contactMode = false;
    isPrivacyModal = false;
    isDeviceModal = false;
    isLanguageModal = false;
    
    setTimeout(function() {
        updateHelpFocus();
    }, 100);
}

// ======================== DEVICE INFO MODAL ========================
function openDeviceModal() {
    console.log("📱 Opening Device Info Modal");
    var modal = document.getElementById("deviceModal");
    if (!modal) return;
    
    modal.style.display = "flex";
    modalOpen = true;
    isDeviceModal = true;
    isPrivacyModal = false;
    isAboutModal = false;
    contactMode = false;
    isLanguageModal = false;
    
    var deviceClose = document.getElementById("deviceClose");
    if (deviceClose) {
        deviceClose.classList.add("active");
        try { deviceClose.focus(); } catch(e) {}
    }
}

function closeDeviceModal() {
    console.log("📱 Closing Device Info Modal");
    var modal = document.getElementById("deviceModal");
    if (modal) {
        modal.style.display = "none";
    }
    
    modalOpen = false;
    isDeviceModal = false;
    isPrivacyModal = false;
    isAboutModal = false;
    contactMode = false;
    isLanguageModal = false;
    
    setTimeout(function() {
        updateHelpFocus();
    }, 100);
}

// ======================== LANGUAGE MODAL ========================
function openLanguageModal() {
    console.log("🌐 Opening Language Modal");
    var modal = document.getElementById("languageModal");
    if (!modal) return;
    
    modal.style.display = "flex";
    modalOpen = true;
    isLanguageModal = true;
    isPrivacyModal = false;
    isAboutModal = false;
    isDeviceModal = false;
    contactMode = false;
    
    // Get saved language from localStorage
    var savedLang = localStorage.getItem("language") || "English";
    
    var items = document.querySelectorAll(".language-item");
    languageIndex = 0;
    items.forEach(function(item, index) {
        if (item.getAttribute("data-lang") === savedLang) {
            languageIndex = index;
        }
    });
    
    updateLanguageFocus();
}

function closeLanguageModal() {
    console.log("🌐 Closing Language Modal");
    var modal = document.getElementById("languageModal");
    if (modal) {
        modal.style.display = "none";
    }
    
    modalOpen = false;
    isLanguageModal = false;
    isPrivacyModal = false;
    isAboutModal = false;
    isDeviceModal = false;
    contactMode = false;
    
    setTimeout(function() {
        updateHelpFocus();
    }, 100);
}

function updateLanguageFocus() {
    var items = document.querySelectorAll(".language-item");
    items.forEach(function(item) {
        item.classList.remove("active");
    });
    if (items.length > 0 && languageIndex < items.length) {
        items[languageIndex].classList.add("active");
        try { items[languageIndex].focus(); } catch(e) {}
    }
}

// ======================== OPEN MAP ========================
function openMap() {
    console.log("🗺️ Opening Map Image");
    var mapContainer = document.getElementById("mapContainer");
    var mapImage = document.getElementById("mapImage");
    
    if (!mapContainer) return;
    
    if (isMapOpen) {
        mapContainer.style.display = "none";
        isMapOpen = false;
        return;
    }
    
    var img = document.getElementById("mapImage");
    if (img) {
        img.onerror = function() {
            console.log("⚠️ Map image not found, showing fallback");
            this.style.display = "none";
            mapContainer.innerHTML = `
                <div style="color:#fff;text-align:center;padding:50px;font-size:24px;">
                    <p>📍 Location</p>
                    <p style="font-size:18px;color:#888;margin-top:10px;">
                        29/2C, Chandra Nath Chatterjee Street<br>
                        Bhowanipore, Kolkata 700025
                    </p>
                </div>
            `;
        };
    }
    
    mapContainer.style.display = "block";
    isMapOpen = true;
}

// ======================== EVENT LISTENERS ========================
document.addEventListener("DOMContentLoaded", function() {
    loadHelp();

    // Language modal close button
    var languageClose = document.getElementById("languageClose");
    if (languageClose) {
        languageClose.addEventListener("click", closeLanguageModal);
    }

    // Device modal close button
    var deviceClose = document.getElementById("deviceClose");
    if (deviceClose) {
        deviceClose.addEventListener("click", closeDeviceModal);
    }

    // About modal close button
    var aboutBack = document.getElementById("aboutBack");
    if (aboutBack) {
        aboutBack.addEventListener("click", closeAboutModal);
    }

    // Map button
    var mapBtn = document.getElementById("mapBtn");
    if (mapBtn) {
        mapBtn.addEventListener("click", function() {
            openMap();
        });
    }

    // Privacy modal buttons
    var privacyBack = document.getElementById("privacyBack");
    if (privacyBack) {
        privacyBack.addEventListener("click", closePrivacyModal);
    }

    var privacyAccept = document.getElementById("privacyAccept");
    if (privacyAccept) {
        privacyAccept.addEventListener("click", function() {
            alert("✅ Privacy Policy Accepted");
            closePrivacyModal();
        });
    }

    // Contact modal buttons
    var contactBack = document.getElementById("contactBack");
    if (contactBack) {
        contactBack.addEventListener("click", closeContactModal);
    }

    var contactSend = document.getElementById("contactSend");
    if (contactSend) {
        contactSend.addEventListener("click", function() {
            alert("📧 Message Sent Successfully!");
            closeContactModal();
        });
    }

    // Language item click handlers
    var languageItems = document.querySelectorAll(".language-item");
    languageItems.forEach(function(item, index) {
        item.addEventListener("click", function() {
            var lang = this.getAttribute("data-lang");
            localStorage.setItem("language", lang);
            alert("🌐 Language changed to: " + lang);
            closeLanguageModal();
        });
    });
});

// ======================== MAIN KEYBOARD HANDLER ========================
document.addEventListener("keydown", function(e) {
    var pageTitle = document.getElementById("pageTitle");
    if (!pageTitle || pageTitle.innerHTML !== "Help") {
        return;
    }

    var keyCode = e.keyCode;
    console.log("🎮 Help Key:", keyCode, "Modal:", modalOpen, "Language:", isLanguageModal, "Device:", isDeviceModal, "About:", isAboutModal, "Privacy:", isPrivacyModal, "Contact:", contactMode);

    e.stopPropagation();
    e.preventDefault();

    // ===== BACK BUTTON =====
    if (keyCode === 27 || keyCode === 10002 || keyCode === 10009 || keyCode === 8) {
        console.log("⬅ BACK pressed in Help");
        if (modalOpen) {
            console.log("🔒 Closing modal via BACK");
            if (isPrivacyModal) {
                closePrivacyModal();
            } else if (contactMode) {
                if (isMapOpen) {
                    var mapContainer = document.getElementById("mapContainer");
                    if (mapContainer) {
                        mapContainer.style.display = "none";
                        isMapOpen = false;
                    }
                    contactIndex = 0;
                    updateContactFocus();
                    return;
                }
                closeContactModal();
            } else if (isAboutModal) {
                closeAboutModal();
            } else if (isDeviceModal) {
                closeDeviceModal();
            } else if (isLanguageModal) {
                closeLanguageModal();
            }
        } else {
            console.log("⬅ Going back to Dashboard from Help");
            if (typeof goToDashboard === "function") {
                goToDashboard();
            } else if (typeof window.goToDashboard === "function") {
                window.goToDashboard();
            } else {
                try {
                    var parentGoToDashboard = window.parent ? window.parent.goToDashboard : null;
                    if (typeof parentGoToDashboard === "function") {
                        parentGoToDashboard();
                    } else {
                        console.log("⚠️ goToDashboard not found, reloading page");
                        window.location.reload();
                    }
                } catch(e) {
                    console.log("⚠️ Error calling goToDashboard:", e);
                    window.location.reload();
                }
            }
        }
        return;
    }

    // ===== MODAL CONTROLS =====
    if (modalOpen) {
        // ===== LANGUAGE MODAL CONTROLS =====
        if (isLanguageModal) {
            var items = document.querySelectorAll(".language-item");
            var totalItems = items.length;

            switch (keyCode) {
                case 38: // Up
                    languageIndex--;
                    if (languageIndex < 0) {
                        languageIndex = totalItems - 1;
                    }
                    updateLanguageFocus();
                    break;

                case 40: // Down
                    languageIndex++;
                    if (languageIndex >= totalItems) {
                        languageIndex = 0;
                    }
                    updateLanguageFocus();
                    break;

                case 13: // Enter - Select language
                    var lang = items[languageIndex].getAttribute("data-lang");
                    localStorage.setItem("language", lang);
                    alert("🌐 Language changed to: " + lang);
                    closeLanguageModal();
                    break;
            }
            return;
        }

        // ===== DEVICE MODAL CONTROLS =====
        if (isDeviceModal) {
            switch (keyCode) {
                case 13:
                    closeDeviceModal();
                    break;
                case 37:
                case 38:
                case 39:
                case 40:
                    break;
            }
            return;
        }

        // ===== ABOUT MODAL CONTROLS =====
        if (isAboutModal) {
            switch (keyCode) {
                case 13:
                    closeAboutModal();
                    break;
                case 37:
                case 38:
                case 39:
                case 40:
                    break;
            }
            return;
        }

        // ===== PRIVACY MODAL CONTROLS =====
        if (isPrivacyModal) {
            switch (keyCode) {
                case 37:
                    modalButtonIndex = 0; 
                    updateModalFocus(); 
                    break;
                case 39:
                    modalButtonIndex = 1; 
                    updateModalFocus(); 
                    break;
                case 13:
                    if (modalButtonIndex === 0) {
                        closePrivacyModal();
                    } else {
                        alert("✅ Privacy Policy Accepted");
                        closePrivacyModal();
                    }
                    break;
            }
            return;
        }

        // ===== CONTACT MODAL CONTROLS =====
        if (contactMode) {
            var totalItems = contactFieldCount + 3;

            switch (keyCode) {
                case 38:
                    contactIndex = (contactIndex - 1 + totalItems) % totalItems;
                    updateContactFocus();
                    break;

                case 40:
                    contactIndex = (contactIndex + 1) % totalItems;
                    updateContactFocus();
                    break;

                case 13:
                    if (contactIndex === contactFieldCount) {
                        closeContactModal();
                    } else if (contactIndex === contactFieldCount + 1) {
                        alert("📧 Message Sent Successfully!");
                        closeContactModal();
                    } else if (contactIndex === contactFieldCount + 2) {
                        openMap();
                    } else {
                        console.log("📝 Field selected:", contactIndex);
                        alert("Field " + (contactIndex + 1) + " selected");
                    }
                    break;
            }
            return;
        }
    }

    // ===== HELP LIST CONTROLS =====
    switch (keyCode) {
        case 38:
            if (helpItems.length === 0) return;
            helpIndex = (helpIndex - 1 + helpItems.length) % helpItems.length;
            updateHelpFocus();
            break;

        case 40:
            if (helpItems.length === 0) return;
            helpIndex = (helpIndex + 1) % helpItems.length;
            updateHelpFocus();
            break;

        case 13:
            if (helpIndex === 0) {
                openPrivacyModal();
            } else if (helpIndex === 1) {
                openContactModal();
            } else if (helpIndex === 2) {
                openAboutModal();
            } else if (helpIndex === 3) {
                openDeviceModal();
            } else if (helpIndex === 4) {
                openLanguageModal(); // Language - helpIndex 4
            } else if (helpItems.length > 0 && helpIndex < helpItems.length) {
                alert("Selected: " + helpItems[helpIndex].innerText);
            }
            break;
    }
}, true);

console.log("✅ Help JS Loaded");