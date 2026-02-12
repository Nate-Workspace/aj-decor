// Products filtering functionality
document.addEventListener("DOMContentLoaded", function () {
	const categoryItems = document.querySelectorAll(".category-item");
	const productCards = document.querySelectorAll(".product-card");
	const productsGrid = document.getElementById("products-grid");
	const noProducts = document.getElementById("no-products");

	console.log("Product script loaded. Found:", {
		categoryItems: categoryItems.length,
		productCards: productCards.length,
		productsGrid: !!productsGrid,
		noProducts: !!noProducts,
	});

	// Filter functionality
	categoryItems.forEach((item) => {
		item.addEventListener("click", () => {
			const category = item.getAttribute("data-category");

			console.log("Category clicked:", category);

			// Update active category item
			categoryItems.forEach((i) => i.classList.remove("active"));
			item.classList.add("active");

			// Filter products
			let visibleCount = 0;
			productCards.forEach((card) => {
				const cardCategory = card.getAttribute("data-category");

				if (category === "all" || cardCategory === category) {
					card.style.display = "block";
					visibleCount++;
					console.log(
						"Showing product:",
						card.querySelector(".product-name").textContent
					);
				} else {
					card.style.display = "none";
				}
			});

			console.log("Visible products:", visibleCount);

			// Show/hide no products message
			if (visibleCount === 0) {
				productsGrid.style.display = "none";
				noProducts.style.display = "block";
			} else {
				productsGrid.style.display = "grid";
				noProducts.style.display = "none";
			}
		});
	});

	// Quick view functionality
	const quickViewBtns = document.querySelectorAll(".quick-view-btn");
	quickViewBtns.forEach((btn) => {
		btn.addEventListener("click", function (e) {
			e.stopPropagation();
			const productCard = this.closest(".product-card");
			const productName =
				productCard.querySelector(".product-name").textContent;

			console.log("Quick view:", productName);
			// You can implement a modal or redirect to product detail page here
			showNotification(`Quick view: ${productName}`);
		});
	});

	// Add to cart functionality
	const addToCartBtns = document.querySelectorAll(".btn-primary");
	addToCartBtns.forEach((btn) => {
		btn.addEventListener("click", function () {
			if (this.disabled) {
				console.log("Product is out of stock");
				return;
			}

			const productCard = this.closest(".product-card");
			const productName =
				productCard.querySelector(".product-name").textContent;
			const productPrice =
				productCard.querySelector(".product-price").textContent;

			console.log("Adding to cart:", productName, productPrice);
			showNotification(`Added to cart: ${productName} - ${productPrice}`);
		});
	});

	// Wishlist functionality
	const wishlistBtns = document.querySelectorAll(".btn-secondary");
	wishlistBtns.forEach((btn) => {
		btn.addEventListener("click", function () {
			const productCard = this.closest(".product-card");
			const productName =
				productCard.querySelector(".product-name").textContent;

			console.log("Added to wishlist:", productName);
			showNotification(`Added to wishlist: ${productName}`);

			// Toggle heart icon color
			const heartIcon = this.querySelector("svg");
			if (heartIcon) {
				heartIcon.style.fill = "currentColor";
				heartIcon.style.stroke = "currentColor";
			}
		});
	});

	// Notification function
	function showNotification(message) {
		// Remove existing notifications
		const existingNotifications = document.querySelectorAll(
			".product-notification"
		);
		existingNotifications.forEach((notification) => notification.remove());

		const notification = document.createElement("div");
		notification.className = "product-notification";
		notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--color-accent);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 12px;
            box-shadow: 0 8px 25px rgba(0,0,0,0.15);
            z-index: 10000;
            animation: slideIn 0.3s ease;
            font-family: var(--font-garnetta);
            font-size: 0.9rem;
            border: 1px solid rgba(255,255,255,0.2);
            max-width: 300px;
        `;
		notification.innerHTML = `
            <div style="display: flex; align-items: center; gap: 0.5rem;">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
                <span>${message}</span>
            </div>
        `;

		document.body.appendChild(notification);

		// Remove notification after 3 seconds
		setTimeout(() => {
			notification.style.animation = "slideOut 0.3s ease";
			setTimeout(() => {
				if (notification.parentNode) {
					notification.parentNode.removeChild(notification);
				}
			}, 300);
		}, 3000);
	}

	// Add CSS for animations if not already present
	if (!document.querySelector("#product-animations")) {
		const style = document.createElement("style");
		style.id = "product-animations";
		style.textContent = `
            @keyframes slideIn {
                from { 
                    transform: translateX(100%); 
                    opacity: 0; 
                }
                to { 
                    transform: translateX(0); 
                    opacity: 1; 
                }
            }
            @keyframes slideOut {
                from { 
                    transform: translateX(0); 
                    opacity: 1; 
                }
                to { 
                    transform: translateX(100%); 
                    opacity: 0; 
                }
            }
            
            /* Ensure out-of-stock buttons are properly styled */
            .btn-primary:disabled {
                background: #ccc !important;
                color: #666 !important;
                cursor: not-allowed !important;
                transform: none !important;
            }
            
            .btn-primary:disabled:hover {
                background: #ccc !important;
                color: #666 !important;
                transform: none !important;
            }
        `;
		document.head.appendChild(style);
	}

	// Initialize first category as active
	if (categoryItems.length > 0) {
		categoryItems[0].classList.add("active");
	}

	console.log("Product script initialized successfully");
});
