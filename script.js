const buton = document.getElementById("detay-buton");
const metin = document.getElementById("detay-metin");

buton.addEventListener("click", function () {
  if (metin.style.display === "none") {
    metin.style.display = "block";
  } else {
    metin.style.display = "none";
  }
});

const form = document.getElementById("iletisim-form");
const uyari = document.getElementById("form-uyari");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const ad = document.getElementById("ad").value;
  const eposta = document.getElementById("eposta").value;
  const mesaj = document.getElementById("mesaj").value;

  if (ad === "" || eposta === "" || mesaj === "") {
    uyari.style.display = "block";
  } else {
    uyari.style.display = "none";
    alert("Teşekkürler " + ad + ", mesajınız alındı.");
  }
});