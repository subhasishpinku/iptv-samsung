function loadQRCode(){

    console.log("Loading QR");

    var loading =
    document.getElementById("qrLoading");

    var qrImg =
    document.getElementById("paymentQr");

    var error =
    document.getElementById("qrError");

    fetch(
        "https://iptv.yogayog.net/api/payment/qr"
    )
    .then(function(response){
        return response.text();
    })
    .then(function(svg){

        loading.style.display = "none";

        var blob =
        new Blob(
            [svg],
            {
                type:"image/svg+xml"
            }
        );

        qrImg.src =
        URL.createObjectURL(blob);

        qrImg.style.display =
        "block";
    })
    .catch(function(){

        loading.style.display =
        "none";

        error.style.display =
        "block";
    });
}