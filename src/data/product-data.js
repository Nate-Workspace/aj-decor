// Import product images
const productImports = import.meta.glob(
	"/src/assets/products/**/*.{jpg,jpeg,png,webp}",
	{ eager: true }
);

// Product categories
export const productCategories = [
	{ id: "all", name: "All Products" },
	{ id: "flowers", name: "Flower Shop" },
	{ id: "home-materials", name: "Home Materials" },
	{ id: "decor", name: "Home Decor" },
	{ id: "seasonal", name: "Seasonal Items" },
];

// Flower products
export const flowerProducts = [
	{
		id: "fl-001",
		name: "Premium Rose Bouquet",
		category: "flowers",
		price: 45.99,
		description:
			"Elegant bouquet of fresh premium roses, perfect for weddings and special occasions.",
		features: [
			"Fresh-cut roses",
			"Elegant wrapping",
			"Long-lasting",
			"Multiple color options",
		],
		image:
			productImports["/src/assets/products/flowers/rose-bouquet.JPG"]
				?.default || "/images/placeholder.jpg",
		inStock: true,
		popular: true,
	},
	{
		id: "fl-002",
		name: "Mixed Seasonal Flowers",
		category: "flowers",
		price: 35.5,
		description:
			"Beautiful arrangement of seasonal flowers for any event decoration.",
		features: [
			"Seasonal selection",
			"Colorful mix",
			"Fresh daily",
			"Customizable",
		],
		image:
			productImports["/src/assets/products/flowers/mixed-seasonal.jpg"]
				?.default || "/images/placeholder.jpg",
		inStock: true,
		popular: false,
	},
	{
		id: "fl-003",
		name: "Orchid Arrangement",
		category: "flowers",
		price: 55.0,
		description: "Exotic orchid arrangements that add elegance to any space.",
		features: [
			"Exotic orchids",
			"Modern vase",
			"Long-lasting",
			"Low maintenance",
		],
		image:
			productImports["/src/assets/products/flowers/orchid-arrangement.jpg"]
				?.default || "/images/placeholder.jpg",
		inStock: true,
		popular: true,
	},
	{
		id: "fl-004",
		name: "Wedding Flower Package",
		category: "flowers",
		price: 299.99,
		description:
			"Complete wedding flower package including bouquets, centerpieces, and ceremony flowers.",
		features: [
			"Complete package",
			"Custom design",
			"Delivery included",
			"Setup service",
		],
		image:
			productImports["/src/assets/products/flowers/wedding-package.jpg"]
				?.default || "/images/placeholder.jpg",
		inStock: true,
		popular: true,
	},
	{
		id: "fl-005",
		name: "Succulent Collection",
		category: "flowers",
		price: 28.75,
		description: "Low-maintenance succulent arrangements for modern decor.",
		features: [
			"Low maintenance",
			"Modern look",
			"Various sizes",
			"Indoor/outdoor",
		],
		image:
			productImports["/src/assets/products/flowers/succulent-collection.jpg"]
				?.default || "/images/placeholder.jpg",
		inStock: true,
		popular: false,
	},
	{
		id: "fl-006",
		name: "Event Centerpieces",
		category: "flowers",
		price: 65.0,
		description:
			"Stunning floral centerpieces for corporate events and celebrations.",
		features: [
			"Elegant design",
			"Various sizes",
			"Custom colors",
			"Rental available",
		],
		image:
			productImports["/src/assets/products/flowers/event-centerpieces.jpg"]
				?.default || "/images/placeholder.jpg",
		inStock: true,
		popular: true,
	},
];

// Home material products
export const homeMaterialProducts = [
	{
		id: "hm-001",
		name: "Premium Fabric Collection",
		category: "home-materials",
		price: 12.99,
		unit: "per yard",
		description:
			"High-quality fabrics for curtains, upholstery, and home decor projects.",
		features: [
			"Various textures",
			"Multiple colors",
			"Durable",
			"Easy to clean",
		],
		image:
			productImports[
				"/src/assets/products/home-materials/fabric-collection.jpg"
			]?.default || "/images/placeholder.jpg",
		inStock: true,
		popular: true,
	},
	{
		id: "hm-002",
		name: "Decorative Pillows",
		category: "decor",
		price: 24.99,
		description:
			"Handcrafted decorative pillows with elegant patterns and premium filling.",
		features: [
			"Premium filling",
			"Washable covers",
			"Various sizes",
			"Designer patterns",
		],
		image:
			productImports[
				"/src/assets/products/home-materials/decorative-pillows.jpg"
			]?.default || "/images/placeholder.jpg",
		inStock: true,
		popular: true,
	},
	{
		id: "hm-003",
		name: "Wall Art & Frames",
		category: "decor",
		price: 45.0,
		description:
			"Beautiful wall art and custom framing services for your home or event.",
		features: [
			"Custom framing",
			"Various styles",
			"Professional installation",
			"Rental options",
		],
		image:
			productImports["/src/assets/products/home-materials/wall-art.jpg"]
				?.default || "/images/placeholder.jpg",
		inStock: true,
		popular: false,
	},
	{
		id: "hm-004",
		name: "Table Linens Collection",
		category: "home-materials",
		price: 18.5,
		description:
			"Elegant table linens for events, available in various colors and textures.",
		features: [
			"Premium materials",
			"Stain-resistant",
			"Multiple sizes",
			"Rental available",
		],
		image:
			productImports["/src/assets/products/home-materials/table-linens.jpg"]
				?.default || "/images/placeholder.jpg",
		inStock: true,
		popular: true,
	},
	{
		id: "hm-005",
		name: "Seasonal Wreaths",
		category: "seasonal",
		price: 32.0,
		description: "Beautiful handmade wreaths for all seasons and occasions.",
		features: [
			"Handmade",
			"Seasonal designs",
			"Durable materials",
			"Custom orders",
		],
		image:
			productImports["/src/assets/products/home-materials/seasonal-wreaths.jpg"]
				?.default || "/images/placeholder.jpg",
		inStock: true,
		popular: false,
	},
	{
		id: "hm-006",
		name: "Lighting Fixtures",
		category: "decor",
		price: 89.99,
		description:
			"Elegant lighting fixtures to create the perfect ambiance for any event.",
		features: [
			"LED options",
			"Dimmable",
			"Various styles",
			"Professional installation",
		],
		image:
			productImports[
				"/src/assets/products/home-materials/lighting-fixtures.jpg"
			]?.default || "/images/placeholder.jpg",
		inStock: true,
		popular: true,
	},
];

// src/data/product-services.js

export const productServices = [
	{
		name: "Custom Orders",
		description:
			"Tailor-made decorations crafted exactly to your vision and theme.",
		href: "/services#custom-orders",
		icon: "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
	},
	{
		name: "Delivery Service",
		description: "Safe, timely delivery and professional setup at your venue.",
		href: "/services#delivery",
		icon: "M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z M3.27 6.96 12 12.01 20.73 6.96 M12 22.08 12 12",
	},
	{
		name: "Premium Rentals",
		description:
			"High-quality props, backdrops, lighting and furniture rental.",
		href: "/services#rentals",
		icon: "M20 7h-3V4a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2v3H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z",
	},
];

// Combine all products
export const allProducts = [...flowerProducts, ...homeMaterialProducts];

// Statistics
export const productStats = [
	{ number: "50+", label: "Product Varieties" },
	{ number: "1000+", label: "Happy Customers" },
	{ number: "24/7", label: "Customer Support" },
	{ number: "Free", label: "Local Delivery" },
];
