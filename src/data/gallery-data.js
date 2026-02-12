// Discover all files in the all-images directory
const allFiles = import.meta.glob(
	"../assets/all-images/**/*.{jpg,jpeg,png,webp,gif,avif,JPG,JPEG,PNG,WEBP,GIF,AVIF}",
	{ eager: true, query: "?url" }
);

// Flexible category mapping that handles typos and variations
function getCategoryFromPath(path) {
	const normalizedPath = path.toLowerCase();
	const segments = normalizedPath.split("/");
	const folderIndex =
		segments.findIndex((segment) => segment === "all-images") + 1;

	if (folderIndex === 0 || folderIndex >= segments.length) return "other";

	const folderName = segments[folderIndex];

	// Handle common variations and typos
	if (folderName.includes("wedding")) return "wedding";
	if (folderName.includes("birthday")) return "birthday";
	if (folderName.includes("engagement")) return "engagement";
	if (folderName.includes("corporate") || folderName.includes("coporate"))
		return "corporate";
	if (folderName.includes("event")) return "events";

	return "other";
}

// Category configuration
const categoryConfig = {
	wedding: {
		id: "wedding",
		name: "Wedding Décor",
		description:
			"Elegant and romantic wedding decorations that create the perfect atmosphere for your special day.",
	},
	engagement: {
		id: "engagement",
		name: "Engagement",
		description:
			"Beautiful setups to celebrate your engagement and the beginning of your journey together.",
	},
	birthday: {
		id: "birthday",
		name: "Birthday",
		description:
			"Creative and festive birthday decorations for all ages and themes.",
	},
	corporate: {
		id: "corporate",
		name: "Corporate Events",
		description:
			"Professional and sophisticated setups for corporate conferences and business events.",
	},
	events: {
		id: "events",
		name: "Traditional Events",
		description:
			"Traditional cultural events with authentic decorations that honor heritage and celebration.",
	},
};

// Generate human-readable title from filename
function generateTitle(filename, category) {
	// Remove extension
	const nameWithoutExt = filename.replace(/\.[^/.]+$/, "");

	// Remove date patterns (like 2020_09_14_21_10_)
	let cleanName = nameWithoutExt.replace(/^\d{4}_\d{2}_\d{2}_\d{2}_\d{2}_/, "");

	// Remove category name if it appears at start
	cleanName = cleanName.replace(new RegExp(`^${category}`, "i"), "");

	// Replace underscores and dashes with spaces
	cleanName = cleanName.replace(/[-_]/g, " ").trim();

	// If we have nothing left, use a generic title
	if (!cleanName) {
		return `${categoryConfig[category].name} Setup`;
	}

	// Capitalize first letter of each word
	const words = cleanName.split(/\s+/);
	const formattedWords = words.map(
		(word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
	);

	return formattedWords.join(" ");
}

// Process all discovered files
const generatedImages = Object.entries(allFiles)
	.map(([path, module], index) => {
		try {
			const filename = path.split("/").pop();
			const category = getCategoryFromPath(path);

			// Skip unknown categories
			if (category === "other") {
				return null;
			}

			// Get image source - handle different Astro import formats
			let imageSrc;
			if (typeof module === "string") {
				imageSrc = module;
			} else if (module.default) {
				imageSrc = module.default;
			} else if (module.src) {
				imageSrc = module.src;
			} else {
				return null;
			}

			const title = generateTitle(filename, category);

			return {
				id: String(index + 1).padStart(4, "0"),
				src: imageSrc,
				alt: `${categoryConfig[category].name} - ${title}`,
				category: category,
				title: title,
				description: categoryConfig[category].description,
			};
		} catch (error) {
			console.error(`❌ Error processing ${path}:`, error);
			return null;
		}
	})
	.filter(Boolean); // Remove null entries

// Export gallery data
export const galleryCategories = [
	{ id: "all", name: "All Works" },
	...Object.values(categoryConfig).map(({ id, name }) => ({ id, name })),
];

export const galleryImages = generatedImages.filter((img) => img !== null);

export const galleryStats = [
	{ number: `${galleryImages.length}+`, label: "Events Captured" },
	{ number: "6+", label: "Years Experience" },
	{ number: "150+", label: "Happy Clients" },
	{ number: `${galleryCategories.length - 1}+`, label: "Event Types" },
];
