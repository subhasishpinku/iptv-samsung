// ======================== TIZEN TV ACCOUNT MANAGER ========================
// Fixed version - Samsung Tizen TV Optimized

(function() {
    'use strict';
    
    // Check if already initialized
    if (window.accountInitialized) {
        console.log("Account already initialized");
        return;
    }
    window.accountInitialized = true;
    
    // ======================== DOM REFERENCES ========================
    var accountCards = []; // Array, not NodeList
    var accountIndex = 0;
    var modalOpen = false;
    var modalIndex = 0;
    var editModalOpen = false;
    var editModalIndex = 0;
    var isInitialLoad = false;
    var isEditModalOpening = false;
    var isAccountReady = false;
    
    // Debouncing
    var navigationLock = false;
    var navigationTimer = null;
    var selectionLock = false;
    var selectionTimer = null;
    var enterKeyTimer = null;
    var isEnterKeyProcessing = false;
    var currentInputIndex = 0;
    // Grid
    var COLS = 4;

    // ======================== CONTROLS ARRAY ========================
    function getControls() {
        return [
            document.getElementById("editPhone"),        // 0
            document.getElementById("editEmail"),        // 1
            document.getElementById("editFirstName"),    // 2
            document.getElementById("editLastName"),     // 3
            document.getElementById("editAddress"),      // 4
            document.getElementById("editPartnerRefId"), // 5
            document.getElementById("editZone"),         // 6
            document.getElementById("editServiceNo"),    // 7
            document.getElementById("editStateCode"),    // 8
            document.getElementById("editCancelBtn"),    // 9
            document.getElementById("editSaveBtn")       // 10
        ];
    }

    // ======================== LOAD SESSION DATA ========================
    function loadSessionData() {
        var fields = {
            'mobile': 'mobile',
            'device_id': 'device_id',
            'tvModel': 'tvModel',
            'device_name': 'device_name',
            'platformVersion': 'platformVersion',
            'firmware': 'firmware',
            'ipAddress': 'ipAddress',
            'macAddress': 'macAddress'
        };

        var keys = Object.keys(fields);
        for (var i = 0; i < keys.length; i++) {
            var id = keys[i];
            var element = document.getElementById(id);
            if (element) {
                var value = sessionStorage.getItem(fields[id]);
                element.innerHTML = value || "N/A";
            }
        }
    }

    // ======================== FOCUS FUNCTIONS ========================
    function updateAccountFocus() {
        for (var i = 0; i < accountCards.length; i++) {
            var card = accountCards[i];
            if (card) {
                card.classList.remove("focused");
                card.style.border = "3px solid transparent";
                card.style.outline = "none";
                card.style.boxShadow = "none";
                card.style.transform = "scale(1)";
            }
        }

        if (accountIndex >= 0 && accountIndex < accountCards.length) {
            var focusedCard = accountCards[accountIndex];
            if (focusedCard) {
                focusedCard.classList.add("focused");
                focusedCard.style.border = "3px solid #ff0000";
                focusedCard.style.outline = "3px solid #ff0000";
                focusedCard.style.boxShadow = "0 0 30px rgba(255,0,0,0.3)";
                focusedCard.style.transform = "scale(1.03)";
                
                try {
                    focusedCard.scrollIntoView({ block: 'center', behavior: 'smooth' });
                } catch(e) {
                    focusedCard.scrollIntoView();
                }
                
                try {
                    focusedCard.setAttribute('tabindex', '0');
                    focusedCard.focus();
                } catch(e) {}
                
                console.log("Focus on card:", accountIndex, "Title:", getCardTitle(accountIndex));
            }
        }
    }

    function getCardTitle(index) {
        if (index >= 0 && index < accountCards.length) {
            var card = accountCards[index];
            if (card) {
                var h3 = card.querySelector("h3");
                return h3 ? h3.innerText.trim() : "Unknown";
            }
        }
        return "None";
    }

    function getCardAction(index) {
        if (index >= 0 && index < accountCards.length) {
            var card = accountCards[index];
            if (card) {
                return card.getAttribute("data-action") || "";
            }
        }
        return "";
    }

    function updateModalFocus() {
        var cancelBtn = document.getElementById("cancelBtn");
        var deleteBtn = document.getElementById("deleteBtn");
        
        if (cancelBtn) {
            cancelBtn.style.borderBottom = "none";
            cancelBtn.style.color = "#fff";
            cancelBtn.style.background = "transparent";
        }
        if (deleteBtn) {
            deleteBtn.style.borderBottom = "none";
            deleteBtn.style.color = "#fff";
            deleteBtn.style.background = "transparent";
        }

        if (modalIndex === 0) {
            if (cancelBtn) {
                cancelBtn.style.borderBottom = "3px solid #ff0000";
                cancelBtn.style.color = "#ff4444";
                cancelBtn.style.background = "rgba(255,68,68,0.1)";
                try { cancelBtn.focus(); } catch(e) {}
            }
        } else {
            if (deleteBtn) {
                deleteBtn.style.borderBottom = "3px solid #ff0000";
                deleteBtn.style.color = "#ff4444";
                deleteBtn.style.background = "rgba(255,68,68,0.1)";
                try { deleteBtn.focus(); } catch(e) {}
            }
        }
    }

    function updateEditFocus() {
        var controls = getControls();
        var cancelBtn = controls[9];
        var saveBtn = controls[10];
        
        if (cancelBtn) {
            cancelBtn.style.borderBottom = "none";
            cancelBtn.style.color = "#fff";
            cancelBtn.style.background = "transparent";
        }
        if (saveBtn) {
            saveBtn.style.borderBottom = "none";
            saveBtn.style.color = "#fff";
            saveBtn.style.background = "transparent";
        }

        if (editModalIndex === 0) {
            if (cancelBtn) {
                cancelBtn.style.borderBottom = "3px solid #ff0000";
                cancelBtn.style.color = "#ff4444";
                cancelBtn.style.background = "rgba(255,68,68,0.1)";
                try { cancelBtn.focus(); } catch(e) {}
            }
        } else {
            if (saveBtn) {
                saveBtn.style.borderBottom = "3px solid #ff0000";
                saveBtn.style.color = "#ff4444";
                saveBtn.style.background = "rgba(255,68,68,0.1)";
                try { saveBtn.focus(); } catch(e) {}
            }
        }
    }

    // ======================== NAVIGATION ========================
    function executeNavigation(direction) {
        if (navigationLock) {
            return;
        }
        
        navigationLock = true;
        
        if (navigationTimer) {
            clearTimeout(navigationTimer);
            navigationTimer = null;
        }
        
        var oldIndex = accountIndex;
        
        switch(direction) {
            case 'left':
                if (accountIndex > 0) {
                    accountIndex--;
                }
                break;
            case 'right':
                if (accountIndex < accountCards.length - 1) {
                    accountIndex++;
                }
                break;
            case 'up':
                var newIndexUp = accountIndex - COLS;
                if (newIndexUp >= 0) {
                    accountIndex = newIndexUp;
                }
                break;
            case 'down':
                var newIndexDown = accountIndex + COLS;
                if (newIndexDown < accountCards.length) {
                    accountIndex = newIndexDown;
                } else {
                    accountIndex = accountCards.length - 1;
                }
                break;
        }
        
        if (oldIndex !== accountIndex) {
            updateAccountFocus();
            console.log("Moved", direction, "to:", accountIndex, getCardTitle(accountIndex));
        }
        
        navigationTimer = setTimeout(function() {
            navigationLock = false;
            navigationTimer = null;
        }, 300);
    }

    // ======================== SAVE PROFILE ========================
    function saveProfile() {
        console.log("💾 Saving profile...");
        var controls = getControls();
        
        var phone = controls[0];
        var email = controls[1];
        var firstName = controls[2];
        var lastName = controls[3];
        var address = controls[4];
        var partnerRefId = controls[5];
        var zone = controls[6];
        var serviceNo = controls[7];
        var stateCode = controls[8];

        if (!address || !partnerRefId || !zone || !serviceNo) {
            alert("❌ Error: Missing form fields");
            return;
        }

        var addressVal = address.value ? address.value.trim() : "";
        var partnerRefVal = partnerRefId.value ? partnerRefId.value.trim() : "";
        var zoneVal = zone.value ? zone.value.trim() : "";
        var serviceVal = serviceNo.value ? serviceNo.value.trim() : "";
        var stateVal = stateCode && stateCode.value ? stateCode.value.trim() : "";
        var phoneVal = phone && phone.value ? phone.value.trim() : "";
        var emailVal = email && email.value ? email.value.trim() : "";
        var firstNameVal = firstName && firstName.value ? firstName.value.trim() : "";
        var lastNameVal = lastName && lastName.value ? lastName.value.trim() : "";

        var addressElement = document.getElementById("address");
        if (addressElement) addressElement.innerText = addressVal || "N/A";
        
        var partnerRefElement = document.getElementById("partnerRefId");
        if (partnerRefElement) partnerRefElement.innerText = partnerRefVal || "Not Set";
        
        var zoneElement = document.getElementById("zone");
        if (zoneElement) zoneElement.innerText = zoneVal || "SSSSS";
        
        var serviceNoElement = document.getElementById("serviceNo");
        if (serviceNoElement) serviceNoElement.innerText = serviceVal || "123";
        
        var mobileElement = document.getElementById("mobile");
        if (mobileElement) mobileElement.innerText = phoneVal || "N/A";
        
        var emailElement = document.getElementById("email");
        if (emailElement) emailElement.innerText = emailVal || "N/A";
        
        var firstNameElement = document.getElementById("firstName");
        if (firstNameElement) firstNameElement.innerText = firstNameVal || "N/A";
        
        var lastNameElement = document.getElementById("lastName");
        if (lastNameElement) lastNameElement.innerText = lastNameVal || "N/A";
        
        var stateCodeElement = document.getElementById("stateCode");
        if (stateCodeElement) {
            stateCodeElement.innerText = stateVal || "zxcq";
        }

        closeEditModal();
        alert("✅ Profile Saved Successfully!");
    }

    // ======================== DELETE ACCOUNT ========================
    function deleteAccount() {
        console.log("🗑️ Deleting account...");
        var mobile = sessionStorage.getItem("mobile");
        var deviceId = sessionStorage.getItem("device_id");
        var otp = sessionStorage.getItem("otp");

        if (!mobile || !deviceId) {
            alert("❌ Missing account information. Please login again.");
            return;
        }

        var url = "https://iptv.yogayog.net/api/verify-otp-and-delete" +
            "?otp=" + encodeURIComponent(otp || "") +
            "&device_id=" + encodeURIComponent(deviceId) +
            "&mobile=" + encodeURIComponent(mobile);

        fetch(url)
            .then(function(response) {
                if (!response.ok) {
                    throw new Error("Network response was not ok");
                }
                return response.json();
            })
            .then(function(data) {
                alert(data.message || "✅ Account Deleted Successfully");
                localStorage.clear();
                sessionStorage.clear();
                window.location.href = "../../Splash.html";
            })
            .catch(function(error) {
                alert("❌ Error deleting account: " + error.message);
            });
    }

    // ======================== MODAL CONTROLS ========================
    function openDeleteModal() {
        console.log("🔄 Opening DELETE modal");
        modalOpen = true;
        modalIndex = 0;
        var modal = document.getElementById("deleteModal");
        if (modal) {
            modal.style.display = "flex";
            modal.classList.add("show");
            setTimeout(function() {
                updateModalFocus();
            }, 100);
        }
    }

    function closeDeleteModal() {
        console.log("🔄 Closing DELETE modal");
        modalOpen = false;
        modalIndex = 0;
        var modal = document.getElementById("deleteModal");
        if (modal) {
            modal.style.display = "none";
            modal.classList.remove("show");
        }
        setTimeout(function() {
            updateAccountFocus();
        }, 100);
    }

    // ======================== FIXED OPEN EDIT MODAL ========================
    function openEditModal() {
        console.log("OPEN EDIT MODAL");
        editModalOpen = true;
        editModalIndex = 0;
        currentInputIndex = 0;

        var modal = document.getElementById("editModal");
        if (!modal) {
            console.log("editModal not found");
            return;
        }

        modal.style.display = "flex";
        modal.style.visibility = "visible";
        modal.style.opacity = "1";

        var address = document.getElementById("address");
        var partnerRefId = document.getElementById("partnerRefId");
        var zone = document.getElementById("zone");
        var serviceNo = document.getElementById("serviceNo");
        var stateCode = document.getElementById("stateCode");
        var mobile = document.getElementById("mobile");
        var email = document.getElementById("email");
        var firstName = document.getElementById("firstName");
        var lastName = document.getElementById("lastName");

        var controls = getControls();
        if (controls[4]) controls[4].value = address ? address.innerText : "";
        if (controls[5]) controls[5].value = partnerRefId ? partnerRefId.innerText : "";
        if (controls[6]) controls[6].value = zone ? zone.innerText : "";
        if (controls[7]) controls[7].value = serviceNo ? serviceNo.innerText : "";
        if (controls[8]) controls[8].value = stateCode ? stateCode.innerText : "";
        if (controls[0]) controls[0].value = mobile ? mobile.innerText : "";
        if (controls[1]) controls[1].value = email ? email.innerText : "";
        if (controls[2]) controls[2].value = firstName ? firstName.innerText : "";
        if (controls[3]) controls[3].value = lastName ? lastName.innerText : "";

        setTimeout(function() {
            var controls = getControls();
            if (controls[0]) {
                controls[0].focus();
                console.log("Focus set to editPhone (index 0)");
            }
        }, 300);

        updateEditFocus();
    }

    function closeEditModal() {
        console.log("🔄 Closing EDIT modal");
        editModalOpen = false;
        editModalIndex = 0;
        currentInputIndex = 0;
        isEditModalOpening = false;
        var modal = document.getElementById("editModal");
        if (modal) {
            modal.style.display = "none";
            modal.classList.remove("show");
        }
        setTimeout(function() {
            updateAccountFocus();
        }, 100);
    }

    // ======================== SHOW INFO ========================
    function showInfo(title) {
        var infoMap = {
            "Mobile": "mobile",
            "Device ID": "device_id",
            "TV Model": "tvModel",
            "Device Name": "device_name",
            "Platform Version": "platformVersion",
            "Firmware": "firmware",
            "IP Address": "ipAddress",
            "MAC Address": "macAddress"
        };

        if (infoMap[title]) {
            var value = sessionStorage.getItem(infoMap[title]) || "N/A";
            alert(title + ": " + value);
            return true;
        }
        return false;
    }

    // ======================== SELECT CARD ========================
    function selectCurrentCard() {
        console.log("========== SELECT CARD ==========");
        
        if (isEnterKeyProcessing) {
            console.log("Enter key already processing - ignoring");
            return;
        }
        
        if (navigationLock) {
            console.log("Navigation locked - ignoring selection");
            return;
        }
        
        if (selectionLock) {
            console.log("Selection locked - ignoring");
            return;
        }
        
        if (accountIndex < 0 || accountIndex >= accountCards.length) {
            console.log("Invalid account index:", accountIndex);
            return;
        }

        var selectedCard = accountCards[accountIndex];
        if (!selectedCard) {
            console.log("Selected card not found");
            return;
        }
        
        var action = selectedCard.getAttribute("data-action");
        var title = selectedCard.querySelector("h3") ? selectedCard.querySelector("h3").innerText.trim() : "";

        console.log("🔹 SELECTED CARD:", title);
        console.log("🔹 Action attribute:", action);
        console.log("🔹 Index:", accountIndex);

        isEnterKeyProcessing = true;
        selectionLock = true;
        
        if (selectionTimer) {
            clearTimeout(selectionTimer);
        }
        selectionTimer = setTimeout(function() {
            selectionLock = false;
            isEnterKeyProcessing = false;
            selectionTimer = null;
        }, 800);

        if (action === "edit-profile" || title === "Edit Profile") {
            console.log("EDIT PROFILE CLICKED");
            openEditModal();
            return;
        }

        if (action === "delete-account" || title === "Delete Account") {
            console.log("➡️ Opening Delete Account modal");
            openDeleteModal();
            return;
        }

        if (showInfo(title)) {
            console.log("Info card detected");
            return;
        }

        if (title === "Change Password") {
            console.log("➡️ Change Password selected");
            alert("🔐 Redirecting to Change Password page...");
            return;
        }

        if (title === "View Subscriptions") {
            console.log("➡️ View Subscriptions selected");
            alert("💳 Redirecting to Subscriptions page...");
            return;
        }

        if (title === "Log Out") {
            console.log("➡️ Log Out selected");
            if (confirm("Are you sure you want to logout?")) {
                localStorage.clear();
                sessionStorage.clear();
                window.location.href = "../../Splash.html";
            }
            return;
        }

        console.log("➡️ Default action for:", title);
        alert("Selected: " + title);
    }

    // ======================== TIZEN KEYBOARD HANDLER ========================
    function handleTizenKeys(e) {
        if (e.type === 'keyup') {
            return;
        }
        
        var key = e.key || '';
        var keyCode = e.keyCode || e.which || 0;
        
        // Tizen specific
        var TIZEN_KEY_LEFT = 10009;
        var TIZEN_KEY_RIGHT = 10010;
        var TIZEN_KEY_UP = 10007;
        var TIZEN_KEY_DOWN = 10008;
        var TIZEN_KEY_ENTER = 10000;
        var TIZEN_KEY_EXIT = 10001;
        var TIZEN_KEY_RETURN = 10002;
        
        // ===== EDIT MODAL =====
        if (editModalOpen) {
            var controls = getControls();
            
            if (key === "Enter" || key === "OK" || keyCode === 13 || keyCode === TIZEN_KEY_ENTER) {
                e.preventDefault();
                e.stopPropagation();

                if (currentInputIndex === 9) {
                    closeEditModal();
                    return;
                }

                if (currentInputIndex === 10) {
                    saveProfile();
                    return;
                }

                if (currentInputIndex < controls.length - 1) {
                    currentInputIndex++;
                    if (controls[currentInputIndex]) {
                        controls[currentInputIndex].focus();
                    }

                    if (currentInputIndex === 9) {
                        editModalIndex = 0;
                        updateEditFocus();
                    } else if (currentInputIndex === 10) {
                        editModalIndex = 1;
                        updateEditFocus();
                    }
                    return;
                }
                return;
            }

            if (key === "ArrowUp" || keyCode === 38 || keyCode === TIZEN_KEY_UP) {
                e.preventDefault();
                if (currentInputIndex > 0) {
                    currentInputIndex--;
                    if (controls[currentInputIndex]) {
                        controls[currentInputIndex].focus();
                    }
                    if (currentInputIndex < 9) {
                        var actionBtns = document.querySelectorAll("#editModal .action-btn");
                        for (var i = 0; i < actionBtns.length; i++) {
                            actionBtns[i].style.borderBottom = "none";
                        }
                    }
                }
                return;
            }

            if (key === "ArrowDown" || keyCode === 40 || keyCode === TIZEN_KEY_DOWN) {
                e.preventDefault();
                if (currentInputIndex < controls.length - 1) {
                    currentInputIndex++;
                    if (controls[currentInputIndex]) {
                        controls[currentInputIndex].focus();
                    }
                    if (currentInputIndex === 9) {
                        editModalIndex = 0;
                        updateEditFocus();
                    } else if (currentInputIndex === 10) {
                        editModalIndex = 1;
                        updateEditFocus();
                    }
                }
                return;
            }

            if (key === "ArrowLeft" || keyCode === 37 || keyCode === TIZEN_KEY_LEFT) {
                e.preventDefault();
                if (currentInputIndex >= 9) {
                    currentInputIndex = 9;
                    editModalIndex = 0;
                    if (controls[9]) {
                        controls[9].focus();
                    }
                    updateEditFocus();
                }
                return;
            }

            if (key === "ArrowRight" || keyCode === 39 || keyCode === TIZEN_KEY_RIGHT) {
                e.preventDefault();
                if (currentInputIndex >= 9) {
                    currentInputIndex = 10;
                    editModalIndex = 1;
                    if (controls[10]) {
                        controls[10].focus();
                    }
                    updateEditFocus();
                }
                return;
            }

            if (key === "Escape" || keyCode === 27 || keyCode === TIZEN_KEY_RETURN) {
                e.preventDefault();
                closeEditModal();
                return;
            }

            return;
        }

        // ===== DELETE MODAL =====
        if (modalOpen) {
            if (key === "ArrowLeft" || key === "Left" || keyCode === 37 || keyCode === TIZEN_KEY_LEFT) {
                e.preventDefault();
                e.stopPropagation();
                modalIndex = 0;
                updateModalFocus();
                return;
            }
            if (key === "ArrowRight" || key === "Right" || keyCode === 39 || keyCode === TIZEN_KEY_RIGHT) {
                e.preventDefault();
                e.stopPropagation();
                modalIndex = 1;
                updateModalFocus();
                return;
            }
            if (key === "Enter" || key === "OK" || keyCode === 13 || keyCode === TIZEN_KEY_ENTER) {
                e.preventDefault();
                e.stopPropagation();
                if (modalIndex === 0) {
                    closeDeleteModal();
                } else {
                    deleteAccount();
                }
                return;
            }
            if (key === "Escape" || key === "Exit" || key === "Back" || keyCode === 27 || keyCode === TIZEN_KEY_EXIT || keyCode === TIZEN_KEY_RETURN) {
                e.preventDefault();
                e.stopPropagation();
                closeDeleteModal();
                return;
            }
            return;
        }

        // ===== EXIT ACCOUNT PAGE TO DASHBOARD =====
        if (
            (key === "ArrowLeft" || keyCode === 37 || keyCode === TIZEN_KEY_LEFT) &&
            !modalOpen &&
            !editModalOpen
        ) {
            console.log("⬅ Exit Account Page");

            window.accountInitialized = false;

            var sidebar = document.getElementById("sidebar");
            if (sidebar) {
                sidebar.classList.remove("collapsed");
            }

            if (typeof focusArea !== "undefined") {
                focusArea = "menu";
            }

            document.removeEventListener("keydown", handleTizenKeys);

            return;
        }

        // ===== MAIN NAVIGATION =====
        if (key === "ArrowLeft" || key === "Left" || keyCode === 37 || keyCode === TIZEN_KEY_LEFT) {
            e.preventDefault();
            e.stopPropagation();
            executeNavigation('left');
            return;
        }
        
        if (key === "ArrowRight" || key === "Right" || keyCode === 39 || keyCode === TIZEN_KEY_RIGHT) {
            e.preventDefault();
            e.stopPropagation();
            executeNavigation('right');
            return;
        }
        
        if (key === "ArrowUp" || key === "Up" || keyCode === 38 || keyCode === TIZEN_KEY_UP) {
            e.preventDefault();
            e.stopPropagation();
            executeNavigation('up');
            return;
        }
        
        if (key === "ArrowDown" || key === "Down" || keyCode === 40 || keyCode === TIZEN_KEY_DOWN) {
            e.preventDefault();
            e.stopPropagation();
            executeNavigation('down');
            return;
        }
        
        if (key === "Enter" || key === "OK" || keyCode === 13 || keyCode === TIZEN_KEY_ENTER) {
            e.preventDefault();
            e.stopPropagation();
            console.log("🔴 ENTER PRESSED on card");
            
            setTimeout(function() {
                selectCurrentCard();
            }, 50);
            return;
        }
        
        if (key === "Escape" || key === "Exit" || key === "Back" || keyCode === 27 || keyCode === TIZEN_KEY_EXIT || keyCode === TIZEN_KEY_RETURN) {
            e.preventDefault();
            e.stopPropagation();
            if (accountIndex !== -1) {
                accountIndex = -1;
                updateAccountFocus();
            }
            return;
        }
    }

    // ======================== SETUP EVENTS ========================
    function setupAccountEvents() {
        document.removeEventListener("keydown", handleTizenKeys);
        document.removeEventListener("keyup", handleTizenKeys);
        document.addEventListener("keydown", handleTizenKeys);

        // Edit Modal Buttons
        var editCancelBtn = document.getElementById("editCancelBtn");
        if (editCancelBtn) {
            var newCancelBtn = editCancelBtn.cloneNode(true);
            editCancelBtn.parentNode.replaceChild(newCancelBtn, editCancelBtn);
            newCancelBtn.addEventListener("click", function(e) {
                e.preventDefault();
                e.stopPropagation();
                closeEditModal();
            });
            newCancelBtn.addEventListener("touchend", function(e) {
                e.preventDefault();
                e.stopPropagation();
                closeEditModal();
            });
        }

        var editSaveBtn = document.getElementById("editSaveBtn");
        if (editSaveBtn) {
            var newSaveBtn = editSaveBtn.cloneNode(true);
            editSaveBtn.parentNode.replaceChild(newSaveBtn, editSaveBtn);
            newSaveBtn.addEventListener("click", function(e) {
                e.preventDefault();
                e.stopPropagation();
                saveProfile();
            });
            newSaveBtn.addEventListener("touchend", function(e) {
                e.preventDefault();
                e.stopPropagation();
                saveProfile();
            });
        }

        // Delete Modal Buttons
        var cancelBtn = document.getElementById("cancelBtn");
        if (cancelBtn) {
            var newCancelBtn = cancelBtn.cloneNode(true);
            cancelBtn.parentNode.replaceChild(newCancelBtn, cancelBtn);
            newCancelBtn.addEventListener("click", function(e) {
                e.preventDefault();
                closeDeleteModal();
            });
        }

        var deleteBtn = document.getElementById("deleteBtn");
        if (deleteBtn) {
            var newDeleteBtn = deleteBtn.cloneNode(true);
            deleteBtn.parentNode.replaceChild(newDeleteBtn, deleteBtn);
            newDeleteBtn.addEventListener("click", function(e) {
                e.preventDefault();
                deleteAccount();
            });
        }

        // Card click events - FIXED: Use array
        for (var i = 0; i < accountCards.length; i++) {
            (function(index) {
                var card = accountCards[index];
                if (!card) return;
                
                var newCard = card.cloneNode(true);
                card.parentNode.replaceChild(newCard, card);
                accountCards[index] = newCard;
                
                newCard.addEventListener("click", function(e) {
                    e.preventDefault();
                    e.stopPropagation();
                    console.log("🖱️ Card clicked:", index);
                    if (navigationLock) return;
                    if (selectionLock) return;
                    accountIndex = index;
                    updateAccountFocus();
                    selectCurrentCard();
                });
                
                newCard.addEventListener("touchend", function(e) {
                    e.preventDefault();
                    e.stopPropagation();
                    console.log("🖱️ Card touched:", index);
                    if (navigationLock) return;
                    if (selectionLock) return;
                    accountIndex = index;
                    updateAccountFocus();
                    selectCurrentCard();
                });
            })(i);
        }

        // Modal backdrop
        var deleteModal = document.getElementById("deleteModal");
        if (deleteModal) {
            deleteModal.addEventListener("click", function(e) {
                if (e.target === this) {
                    closeDeleteModal();
                }
            });
        }

        var editModal = document.getElementById("editModal");
        if (editModal) {
            editModal.addEventListener("click", function(e) {
                if (e.target === this) {
                    closeEditModal();
                }
            });
        }
    }

    // ======================== INITIALIZE ========================
    function initAccount() {
        // FIXED: Convert NodeList to Array
        var cardNodes = document.querySelectorAll(".account-card");
        accountCards = Array.from(cardNodes);
        
        var totalCards = accountCards.length;
        
        if (totalCards === 0) {
            console.log("No account cards found, retrying...");
            setTimeout(initAccount, 300);
            return;
        }
        
        loadSessionData();
        accountIndex = 0;
        updateAccountFocus();
        setupAccountEvents();
        
        console.log("✅ Account Management Loaded Successfully!");
        console.log("📊 Total cards:", totalCards);
        console.log("📐 Grid columns:", COLS);
        console.log("=====================================");
        console.log("📋 ALL CARDS:");
        for (var i = 0; i < accountCards.length; i++) {
            var title = getCardTitle(i);
            var action = getCardAction(i);
            console.log("  Card " + i + ":", title, "| data-action:", action || "(none)");
        }
        console.log("=====================================");
        
        isAccountReady = true;
        console.log("🔓 Ready for navigation");
    }

    // Start
    if (document.readyState === "complete" || document.readyState === "interactive") {
        setTimeout(initAccount, 200);
    } else {
        document.addEventListener("DOMContentLoaded", function() {
            setTimeout(initAccount, 200);
        });
    }

    // Safety - hide modals
    setTimeout(function() {
        var editModal = document.getElementById("editModal");
        if (editModal) {
            editModal.style.display = "none";
            editModal.classList.remove("show");
        }
        var deleteModal = document.getElementById("deleteModal");
        if (deleteModal) {
            deleteModal.style.display = "none";
            deleteModal.classList.remove("show");
        }
        console.log("🛡️ Safety check - All modals hidden");
    }, 500);

    console.log("📌 Tizen TV Navigation:");
    console.log("  ← → ↑ ↓  : Navigate cards");
    console.log("  OK/ENTER : Select card (Edit Profile opens modal)");
    console.log("  EXIT/BACK: Close modal");
    console.log("  In Modal: ← → switch buttons, OK to confirm");

})();