function toggleDesc(element) {
	const desc = element.nextElementSibling;
	desc.style.display = desc.style.display === "block" ? "none" : "block";
}
const scrollBtn = document.getElementById("scrollTopBtn");
window.onscroll = () => {
	scrollBtn.style.display = window.scrollY > 200 ? "block" : "none";
};

function scrollToTop() {
	window.scrollTo({ top: 0, behavior: "smooth" });
}
