const buton = document.getElementById("detay-buton");
const metin = document.getElementById("detay-metin");

buton.addEventListener("click", function () {
  if (metin.style.display === "none") {
    metin.style.display = "block";
  } else {
    metin.style.display = "none";
  }
});