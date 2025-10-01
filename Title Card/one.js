<script>
const favIcon = document.querySelector(".favorite");
const menuIcon = document.querySelector(".menu");
const contactBtn = document.querySelector(".contact");
const hireBtn = document.querySelector(".hire");

favIcon.addEventListener("click", () => {
  favIcon.classList.toggle("active");
  favIcon.style.color = favIcon.classList.contains("active") ? "red" : "yellow";
});

menuIcon.addEventListener("click", () => {
  alert("Menu clicked!");
});

contactBtn.addEventListener("click", () => {
  alert("Thank you for contacting Kushwanth reddy ✨");
});

hireBtn.addEventListener("click", () => {
  alert("You want to hire Kushwanth reddy 🚀🔥");
});

</script>
