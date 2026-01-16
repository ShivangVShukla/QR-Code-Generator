const text = document.getElementById("text");
const btn = document.getElementById("generate");
const qrBox = document.getElementById("qr");

btn.addEventListener("click", () => {

    // Clear old QR
    qrBox.innerHTML = "";

    // Generate new QR
    new QRCode(qrBox, {
        text: text.value,
        width: 256,
        height: 256,
        colorDark: "#000000",
        colorLight: "#ffffff"
    });
});
