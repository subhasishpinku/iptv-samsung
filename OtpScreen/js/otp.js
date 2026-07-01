window.onload = function () {
    // Get phone number from Login Screen
    var phoneNumber =
        localStorage.getItem("phoneNumber");

    var mobileNumberDiv =
        document.getElementById("mobileNumber");

    if (phoneNumber) {

        mobileNumberDiv.innerHTML =
            phoneNumber;

    } else {

        mobileNumberDiv.innerHTML =
            "No Number Found";
    }
    var inputs = document.querySelectorAll(".otp-input");

    var backBtn = document.querySelector(".back-btn");
    var verifyBtn = document.querySelector(".verify-btn");

    var exitDialog = document.getElementById("exitDialog");
    var yesBtn = document.getElementById("yesBtn");
    var noBtn = document.getElementById("noBtn");

    var dialogOpen = false;
    var selectedDialog = 1;

    var focusItems = [];

    focusItems.push(backBtn);

    for (var i = 0; i < inputs.length; i++) {
        focusItems.push(inputs[i]);
    }

    focusItems.push(verifyBtn);

    var currentFocus = 0;

    function updateFocus() {

        for (var i = 0; i < focusItems.length; i++) {

            focusItems[i].classList.remove("focused");
        }

        focusItems[currentFocus].classList.add("focused");

        if (focusItems[currentFocus].focus) {
            focusItems[currentFocus].focus();
        }
    }

    updateFocus();

    function openExitDialog() {

        dialogOpen = true;

        exitDialog.classList.remove("hidden");

        selectedDialog = 1;

        updateDialogFocus();
    }

    function closeExitDialog() {

        dialogOpen = false;

        exitDialog.classList.add("hidden");

        updateFocus();
    }

    function updateDialogFocus() {

        yesBtn.classList.remove("selected");
        noBtn.classList.remove("selected");

        if (selectedDialog === 0) {

            noBtn.classList.add("selected");

        } else {

            yesBtn.classList.add("selected");
        }
    }

    // OTP Input Handling
    for (var i = 0; i < inputs.length; i++) {

        (function(index){

            inputs[index].addEventListener("input", function () {

                this.value =
                    this.value.replace(/[^0-9]/g, "");

                if (this.value.length > 1) {

                    this.value =
                        this.value.substring(0, 1);
                }

                if (
                    this.value.length === 1 &&
                    index < inputs.length - 1
                ) {

                    currentFocus = index + 2;
                    updateFocus();
                }

            });

        })(i);

    }

    // Timer
    var timeLeft = 20;

    var timerElement =
        document.getElementById("timer");

    var interval = setInterval(function () {

        var minutes = String(
            Math.floor(timeLeft / 60)
        ).padStart(2, "0");

        var seconds = String(
            timeLeft % 60
        ).padStart(2, "0");

        timerElement.textContent =
            minutes + ":" + seconds;

        if (timeLeft <= 0) {

            clearInterval(interval);

            timerElement.innerHTML =
                "<span style='color:red'>OTP Expired</span>";
        }

        timeLeft--;

    }, 1000);

    // Verify OTP
    window.verifyOTP = function () {

        var otp = "";

        for (var i = 0; i < inputs.length; i++) {
            otp += inputs[i].value;
        }

        if (otp.length !== 4) {
            alert("Please enter complete OTP");
            return;
        }

        var mobile = localStorage.getItem("phoneNumber");
        var device_id = sessionStorage.getItem("device_id");
        var device_name = sessionStorage.getItem("device_name");

        fetch("https://iptv.yogayog.net/api/verifyOtp", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                mobile: mobile,
                otp: otp,
                device_id: device_id,
                device_name: device_name
            })
        })
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {

            if (data.status === true) {

                sessionStorage.setItem("token", data.token);
                sessionStorage.setItem("token_type", data.token_type);

                sessionStorage.setItem("user_id", data.user.id);
                sessionStorage.setItem("user_mobile", data.user.mobile);
                sessionStorage.setItem("user_email", data.user.email || "");
                sessionStorage.setItem("user_name", data.user.name || "");

                localStorage.setItem("token", data.token);
                localStorage.setItem("isLoggedIn", "true");
//            	console.log("isLoggedIn =", isLoggedIn);
//            	console.log("token =", token);
                window.location.href = "../Dashboard/Dashboard.html";

            } else {

                alert(data.message);

            }

        })
        //.catch(function(error) {
//
//            console.log(error);
//            alert("Verification Failed");
//
//        });
    };

    backBtn.addEventListener("click", function () {

        openExitDialog();
    });

    // Remote Keys
    document.addEventListener("keydown", function (e) {

        var key = e.keyCode;

        // Back key
        if (
            key === 461 ||
            key === 8 ||
            e.key === "GoBack" ||
            e.key === "Back"
        ) {

            e.preventDefault();

            if (dialogOpen) {

                closeExitDialog();

            } else {

                openExitDialog();
            }

            return;
        }

        // Dialog Navigation
        if (dialogOpen) {

            if (key === 37) {

                selectedDialog = 0;
                updateDialogFocus();
            }

            if (key === 39) {

                selectedDialog = 1;
                updateDialogFocus();
            }

            if (key === 13) {

                if (selectedDialog === 1) {

                    history.back();

                } else {

                    closeExitDialog();
                }
            }

            return;
        }

        // LEFT
        if (key === 37) {

            if (currentFocus > 0) {

                currentFocus--;
                updateFocus();
            }
        }

        // RIGHT
        if (key === 39) {

            if (
                currentFocus <
                focusItems.length - 1
            ) {

                currentFocus++;
                updateFocus();
            }
        }

        // ENTER / OK
        if (key === 13) {

            var item =
                focusItems[currentFocus];

            if (
                item.classList.contains(
                    "back-btn"
                )
            ) {

                openExitDialog();
            }

//            else if (
//                item.classList.contains(
//                    "verify-btn"
//                )
//            ) {
//
//                verifyOTP();
//            }
            else if (
            	    item.classList.contains("otp-input")
            	) {

            	    item.focus();

            	    try {
            	        item.select();
            	    } catch (err) {}

            	}
        }
    });

    yesBtn.addEventListener("click", function () {

        history.back();
    });

    noBtn.addEventListener("click", function () {

        closeExitDialog();
    });

};