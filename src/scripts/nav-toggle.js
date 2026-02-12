const menuButton = document.getElementById("mobile-menu-button");
const mobileMenu = document.getElementById("mobile-menu");

menuButton.addEventListener("click", () => {
	// Check the current state
	const isExpanded = menuButton.getAttribute("aria-expanded") === "true";

	// Toggle aria-expanded attribute
	menuButton.setAttribute("aria-expanded", !isExpanded);

	// Toggle the 'is-open' class on the mobile menu
	mobileMenu.classList.toggle("is-open");

	// Optional: Prevent the body from scrolling when the menu is open
	document.body.classList.toggle("noscroll");
});
