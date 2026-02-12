class HeroCarousel {
	constructor(container) {
		this.container = container;
		this.slides = container.querySelectorAll(".carousel-slide");
		this.dots = container.querySelectorAll(".carousel-dot");
		this.prevBtn = container.querySelector(".carousel-prev");
		this.nextBtn = container.querySelector(".carousel-next");
		this.currentIndex = 0;
		this.interval = null;
		this.autoPlayDelay = 5000; // 5 seconds

		this.init();
	}

	init() {
		this.prevBtn.addEventListener("click", () => this.prev());
		this.nextBtn.addEventListener("click", () => this.next());

		this.dots.forEach((dot) => {
			dot.addEventListener("click", (e) => {
				const index = parseInt(e.target.dataset.index);
				this.goToSlide(index);
			});
		});

		this.startAutoPlay();

		// Pause on hover
		this.container.addEventListener("mouseenter", () => this.stopAutoPlay());
		this.container.addEventListener("mouseleave", () => this.startAutoPlay());
	}

	goToSlide(index) {
		this.slides[this.currentIndex].classList.remove("active");
		this.dots[this.currentIndex].classList.remove("active");

		this.currentIndex = index;

		this.slides[this.currentIndex].classList.add("active");
		this.dots[this.currentIndex].classList.add("active");
	}

	next() {
		const nextIndex = (this.currentIndex + 1) % this.slides.length;
		this.goToSlide(nextIndex);
	}

	prev() {
		const prevIndex =
			(this.currentIndex - 1 + this.slides.length) % this.slides.length;
		this.goToSlide(prevIndex);
	}

	startAutoPlay() {
		this.interval = setInterval(() => this.next(), this.autoPlayDelay);
	}

	stopAutoPlay() {
		if (this.interval) {
			clearInterval(this.interval);
			this.interval = null;
		}
	}
}

// Initialize carousel when component loads
document.addEventListener("DOMContentLoaded", () => {
	const carousel = document.querySelector(".hero-carousel");
	if (carousel) {
		new HeroCarousel(carousel);
	}
});
