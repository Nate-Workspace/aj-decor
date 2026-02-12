// Gallery filtering and lightbox functionality - Enhanced
document.addEventListener("DOMContentLoaded", function () {
	const filterBtns = document.querySelectorAll(".filter-btn");
	const galleryItems = document.querySelectorAll(".gallery-item");
	const galleryGrid = document.getElementById("gallery-grid");
	const noResults = document.getElementById("no-results");

	const lightbox = document.getElementById("lightbox");
	const lightboxImg = document.getElementById("lightbox-img");
	const lightboxTitle = document.getElementById("lightbox-title");
	const lightboxDesc = document.getElementById("lightbox-desc");
	const lightboxCategory = document.getElementById("lightbox-category");
	const lightboxClose = document.getElementById("lightbox-close");
	const lightboxPrev = document.getElementById("lightbox-prev");
	const lightboxNext = document.getElementById("lightbox-next");

	let currentImageIndex = 0;
	let filteredImages = [];

	// Initialize with all images
	updateFilteredImages("all");

	// Add scroll animation
	const observerOptions = {
		threshold: 0.1,
		rootMargin: "0px 0px -50px 0px",
	};

	const observer = new IntersectionObserver((entries) => {
		entries.forEach((entry) => {
			if (entry.isIntersecting) {
				entry.target.style.opacity = "1";
				entry.target.style.transform = "translateY(0)";
			}
		});
	}, observerOptions);

	galleryItems.forEach((item) => {
		item.style.opacity = "0";
		item.style.transform = "translateY(30px)";
		item.style.transition = "all 0.6s ease";
		observer.observe(item);
	});

	// Filter functionality
	filterBtns.forEach((btn) => {
		btn.addEventListener("click", () => {
			const filter = btn.getAttribute("data-filter");

			// Update active button
			filterBtns.forEach((b) => b.classList.remove("active"));
			btn.classList.add("active");

			// Filter items with animation
			let visibleCount = 0;
			galleryItems.forEach((item, index) => {
				const category = item.getAttribute("data-category");
				const shouldShow = filter === "all" || category === filter;

				setTimeout(() => {
					if (shouldShow) {
						item.style.display = "block";
						setTimeout(() => {
							item.style.opacity = "1";
							item.style.transform = "translateY(0)";
						}, 50);
						visibleCount++;
					} else {
						item.style.opacity = "0";
						item.style.transform = "translateY(30px)";
						setTimeout(() => {
							item.style.display = "none";
						}, 300);
					}
				}, index * 30);
			});

			// Show/hide no results message
			setTimeout(() => {
				if (visibleCount === 0) {
					noResults.style.display = "block";
				} else {
					noResults.style.display = "none";
				}
			}, galleryItems.length * 30 + 300);

			// Update filtered images for lightbox navigation
			updateFilteredImages(filter);
		});
	});

	function updateFilteredImages(filter) {
		filteredImages = Array.from(galleryItems).filter((item) => {
			return filter === "all" || item.getAttribute("data-category") === filter;
		});
	}

	// Lightbox functionality
	galleryItems.forEach((item) => {
		item.addEventListener("click", () => {
			const imgSrc = item.querySelector("img").src;
			const imgAlt = item.querySelector("img").alt;
			const title = item.querySelector(".gallery-title").textContent;
			const desc = item.querySelector(".gallery-description").textContent;
			const categoryBadge = item.querySelector(".category-badge").textContent;

			currentImageIndex = filteredImages.findIndex((img) => img === item);

			openLightbox(imgSrc, imgAlt, title, desc, categoryBadge);
		});
	});

	function openLightbox(src, alt, title, desc, category) {
		lightboxImg.src = src;
		lightboxImg.alt = alt;
		lightboxTitle.textContent = title;
		lightboxDesc.textContent = desc;
		lightboxCategory.textContent = category;
		lightbox.classList.add("active");
		document.body.style.overflow = "hidden";

		// Preload next and previous images
		preloadAdjacentImages();
	}

	function closeLightbox() {
		lightbox.classList.remove("active");
		document.body.style.overflow = "auto";
	}

	function navigateLightbox(direction) {
		if (direction === "prev") {
			currentImageIndex =
				(currentImageIndex - 1 + filteredImages.length) % filteredImages.length;
		} else {
			currentImageIndex = (currentImageIndex + 1) % filteredImages.length;
		}

		const item = filteredImages[currentImageIndex];
		const imgSrc = item.querySelector("img").src;
		const imgAlt = item.querySelector("img").alt;
		const title = item.querySelector(".gallery-title").textContent;
		const desc = item.querySelector(".gallery-description").textContent;
		const categoryBadge = item.querySelector(".category-badge").textContent;

		// Add fade transition
		lightboxImg.style.opacity = "0";
		setTimeout(() => {
			openLightbox(imgSrc, imgAlt, title, desc, categoryBadge);
			lightboxImg.style.opacity = "1";
		}, 200);
	}

	function preloadAdjacentImages() {
		const prevIndex =
			(currentImageIndex - 1 + filteredImages.length) % filteredImages.length;
		const nextIndex = (currentImageIndex + 1) % filteredImages.length;

		[prevIndex, nextIndex].forEach((index) => {
			const img = new Image();
			img.src = filteredImages[index].querySelector("img").src;
		});
	}

	// Event listeners for lightbox controls
	lightboxClose.addEventListener("click", closeLightbox);
	lightboxPrev.addEventListener("click", () => navigateLightbox("prev"));
	lightboxNext.addEventListener("click", () => navigateLightbox("next"));

	// Close lightbox on backdrop click
	lightbox.addEventListener("click", (e) => {
		if (
			e.target === lightbox ||
			e.target.classList.contains("lightbox-backdrop")
		) {
			closeLightbox();
		}
	});

	// Keyboard navigation
	document.addEventListener("keydown", (e) => {
		if (!lightbox.classList.contains("active")) return;

		switch (e.key) {
			case "Escape":
				closeLightbox();
				break;
			case "ArrowLeft":
				navigateLightbox("prev");
				break;
			case "ArrowRight":
				navigateLightbox("next");
				break;
		}
	});

	// Touch swipe support for mobile
	let touchStartX = 0;
	let touchEndX = 0;

	lightbox.addEventListener("touchstart", (e) => {
		touchStartX = e.changedTouches[0].screenX;
	});

	lightbox.addEventListener("touchend", (e) => {
		touchEndX = e.changedTouches[0].screenX;
		handleSwipe();
	});

	function handleSwipe() {
		const swipeThreshold = 50;
		const diff = touchStartX - touchEndX;

		if (Math.abs(diff) > swipeThreshold) {
			if (diff > 0) {
				// Swipe left - next image
				navigateLightbox("next");
			} else {
				// Swipe right - previous image
				navigateLightbox("prev");
			}
		}
	}

	// Animate stats on scroll
	const statsSection = document.querySelector(".gallery-stats");
	const statNumbers = document.querySelectorAll(".stat-number");
	let hasAnimated = false;

	const statsObserver = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting && !hasAnimated) {
					hasAnimated = true;
					animateStats();
				}
			});
		},
		{ threshold: 0.5 }
	);

	if (statsSection) {
		statsObserver.observe(statsSection);
	}

	function animateStats() {
		statNumbers.forEach((stat) => {
			const target = stat.getAttribute("data-count");
			const number = parseInt(target.replace(/\D/g, ""));
			const suffix = target.replace(/\d/g, "");
			const duration = 2000;
			const increment = number / (duration / 16);
			let current = 0;

			const timer = setInterval(() => {
				current += increment;
				if (current >= number) {
					stat.textContent = target;
					clearInterval(timer);
				} else {
					stat.textContent = Math.floor(current) + suffix;
				}
			}, 16);
		});
	}
});
