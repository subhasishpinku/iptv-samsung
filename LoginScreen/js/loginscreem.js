window.onload = function () {
    var isLoggedIn = localStorage.getItem("isLoggedIn");
    var token = localStorage.getItem("token");

    console.log("isLoggedIn =", isLoggedIn);
    console.log("token =", token);
    
    // Check if already logged in
    if (isLoggedIn === "true" && token) {
        console.log("Already Logged In - Redirecting to Dashboard");
        window.location.href = "../Dashboard/Dashboard.html";
        return;
    }
    
    var phoneInput = document.getElementById("phoneInput");
    var signInBtn = document.getElementById("signInBtn");
    var refreshBtn = document.getElementById("refreshBtn");

    var focusables = [
        phoneInput,
        signInBtn,
        refreshBtn
    ];

    var currentFocus = 0;

    function setFocus(index) {
        currentFocus = index;
        if (focusables[currentFocus]) {
            focusables[currentFocus].focus();
        }
    }

    setFocus(0);

    phoneInput.addEventListener("input", function () {
        this.value = this.value.replace(/[^0-9]/g, "");
        if (this.value.length > 10) {
            this.value = this.value.substring(0, 10);
        }
    });

    // Unique Device ID function
    async function getTVUniqueId() {
        let duid = "N/A";
        
        try {
            if (typeof webapis !== 'undefined') {
                if (webapis.productinfo) {
                    try {
                        duid = webapis.productinfo.getDuid();
                        if (duid && duid !== "undefined" && duid !== "") {
                            console.log("DUID found:", duid);
                            return duid;
                        }
                    } catch(e) {
                        console.log("Error getting DUID:", e);
                    }
                }
                
                if (webapis.smarthub) {
                    try {
                        const smartHubId = webapis.smarthub.getDeviceId();
                        if (smartHubId) {
                            duid = smartHubId;
                            return duid;
                        }
                    } catch(e) {
                        console.log("Error getting SmartHub ID:", e);
                    }
                }
            }
            
            if (typeof tizen !== 'undefined') {
                duid = await new Promise((resolve) => {
                    tizen.systeminfo.getPropertyValue("DEVICE", function(device) {
                        if (device && device.uniqueId) {
                            resolve(device.uniqueId);
                        } else if (device && device.id) {
                            resolve(device.id);
                        } else {
                            resolve("N/A");
                        }
                    }, function() {
                        resolve("N/A");
                    });
                });
            }
            
        } catch(e) {
            console.error("Error in getTVUniqueId:", e);
            duid = "ERROR";
        }
        
        return duid;
    }

    async function loginUser() {
        var phone = phoneInput.value.trim();
        
        if (phone === "") {
            alert("Enter Mobile Number");
            return;
        }
        
        if (phone.length !== 10) {
            alert("Please enter a valid 10 digit mobile number");
            return;
        }
        
        localStorage.setItem("phoneNumber", phone);
        
        var modelName = "N/A";
        var platformVersion = "N/A";
        var firmware = "N/A";
        var ipAddress = "N/A";
        var macAddress = "N/A";
        var duid = "N/A";
        
        try {
            try {
                platformVersion = tizen.systeminfo.getCapability(
                    "http://tizen.org/feature/platform.version"
                );
            } catch(e) {}
            
            try {
                modelName = tizen.systeminfo.getCapability(
                    "http://tizen.org/system/model_name"
                );
            } catch(e) {}
            
            duid = await getTVUniqueId();
            
            if (typeof webapis !== "undefined" && webapis.productinfo) {
                try {
                    firmware = webapis.productinfo.getFirmware();
                } catch(e) {
                    firmware = "Permission Denied";
                }
            }
            
            tizen.systeminfo.getPropertyValue("NETWORK", function(network) {
                ipAddress = network.ipAddress || "N/A";
                macAddress = network.macAddress || "N/A";
                
                localStorage.setItem("tvModel", modelName);
                localStorage.setItem("platformVersion", platformVersion);
                localStorage.setItem("firmware", firmware);
                localStorage.setItem("ipAddress", ipAddress);
                localStorage.setItem("macAddress", macAddress);
                localStorage.setItem("duid", duid);
                
                console.log("===== TV INFO =====");
                console.log("PHONE    : " + phone);
                console.log("MODEL    : " + modelName);
                console.log("PLATFORM : " + platformVersion);
                console.log("FIRMWARE : " + firmware);
                console.log("IP       : " + ipAddress);
                console.log("MAC      : " + macAddress);
                console.log("UNIQUE ID: " + duid);
                console.log("===================");
                
                var apiUrl = "https://iptv.yogayog.net/api/sendOtp";

                fetch(apiUrl, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        mobile: phone,
                        device_id: duid,
                        device_name: modelName
                    })
                })
                .then(function(response) {
                    if (!response.ok) {
                        throw new Error('Network response was not ok');
                    }
                    return response.json();
                })
                .then(function(data) {
                    if (data.status === true) {
                        sessionStorage.setItem("mobile", phone);
                        sessionStorage.setItem("otp", data.otp);
                        sessionStorage.setItem("device_id", duid);
                        sessionStorage.setItem("device_name", modelName);
                        sessionStorage.setItem("tvModel", modelName);
                        sessionStorage.setItem("platformVersion", platformVersion);
                        sessionStorage.setItem("firmware", firmware);
                        sessionStorage.setItem("ipAddress", ipAddress);
                        sessionStorage.setItem("macAddress", macAddress);
                        localStorage.setItem("mobile", phone);
                        window.location.href = "../OtpScreen/OtpScreen.html";
                    } else {
                        alert(data.message);
                    }
                })
                .catch(function(error) {
                    console.log(error);
                    alert("API Error: " + error.message);
                });
            });
            
        } catch(e) {
            alert("ERROR : " + e.message);
            console.error("Login error:", e);
        }
    }

    document.addEventListener("keydown", function (e) {
        switch (e.keyCode) {
            case 38:
                currentFocus--;
                if (currentFocus < 0) {
                    currentFocus = focusables.length - 1;
                }
                setFocus(currentFocus);
                e.preventDefault();
                break;

            case 40:
                currentFocus++;
                if (currentFocus >= focusables.length) {
                    currentFocus = 0;
                }
                setFocus(currentFocus);
                e.preventDefault();
                break;

            case 13:
                var active = document.activeElement;
                if (active === phoneInput) {
                    try {
                        phoneInput.click();
                    } catch (err) {}
                    phoneInput.focus();
                } else if (active === signInBtn) {
                    loginUser();
                } else if (active === refreshBtn) {
                    alert("Refresh QR Clicked");
                }
                break;
        }
    });

    refreshBtn.addEventListener("click", function () {
        alert("Refresh QR Clicked");
    });
};