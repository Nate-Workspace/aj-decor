import package1Image from "../assets/packages/engaged.jpg";
import package2Image from "../assets/packages/stress-free.jpg";
import package3Image from "../assets/packages/guidance.jpg";

import image1 from "../assets/gallery/image1.jpg";
import image2 from "../assets/gallery/image2.jpg";
import image3 from "../assets/gallery/image3.jpg";
import image4 from "../assets/gallery/image4.jpg";
import image5 from "../assets/gallery/image5.jpg";
import image6 from "../assets/gallery/image6.jpg";
import image7 from "../assets/gallery/image7.jpg";
import image8 from "../assets/gallery/image8.jpg";

export const differentiatorsData = {
	sectionTitle: "What Makes Us Different?",
	sectionDesc:
		"AJ Decor stands out by blending creativity with personalized designs, transforming every space into a unique expression of style and elegance.",
	ctaButton: {
		text: "BOOK A CONSULTATION",
		href: "/contact",
	},
	items: [
		{
			number: "01",
			title: "BESPOKE DESIGN",
			description:
				"Your event is unique. We start with a blank canvas and design every detail around your personal story and style.",
		},
		{
			number: "02",
			title: "METICULOUS PLANNING",
			description:
				"We handle all the logistics, from vendor coordination to timeline management, ensuring a seamless and stress-free process.",
		},
		{
			number: "03",
			title: "FLAWLESS EXECUTION",
			description:
				"On the day of your event, our team is on-site to manage every moment, allowing you to be fully present and enjoy it.",
		},
	],
};

export const servicesData = {
	sectionHeader: {
		decorativeTitle: "OUR",
		preTitle: "SERVICES",
		subTitle: "WHAT WE OFFER",
		description:
			"With the young leading the charge against giant corporations, the appeal of small labels with big visions will only grow.",
	},
	services: [
		{
			title: "Weddings",
			href: "/services/weddings",
			image: {
				src: "/images/services/wedding.jpg", // You'll import this in your component
				alt: "A beautiful wedding event setup",
			},
			year: "Weddings",
		},
		{
			title: "Bride",
			href: "/services/corporate",
			image: {
				src: "/images/services/bride.jpg",
				alt: "A professional corporate event",
			},
			year: "Bride",
		},
		{
			title: "Birthdays",
			href: "/services/social",
			image: {
				src: "/images/services/birthday.jpg",
				alt: "A fun social event",
			},
			year: "Birthdays",
		},
	],
	viewAll: {
		text: "VIEW ALL SERVICES",
		href: "/services",
	},
};

export const packagesData = {
	sectionTitle: "Packages",
	sectionDesc:
		"Choose the perfect package to transform your space into a stylish reflection of your personality, with curated designs, thoughtful details, and a seamless experience that brings comfort and elegance to every corner of your home.",
	packages: [
		{
			title: "Recently Engaged?",
			description:
				"Full Stage Décor, Program Scheduling and Counseling, Full Event Organizing",
			buttonText: "MORE",
			href: "/packages",
			image: {
				asset: package1Image,
				alt: "Recently engaged couple",
				fallback:
					"https://placehold.co/600x800/a69b91/ffffff?text=Recently+Engaged",
			},
		},
		{
			title: "Stressed?",
			description:
				"Vendor Coordination, Timeline Management, Budget Planning, Stress-Free Experience",
			buttonText: "MORE",
			href: "/packages",
			image: {
				asset: package2Image,
				alt: "Relaxing event planning",
				fallback: "https://placehold.co/600x600/dcd1c7/ffffff?text=Stress+Free",
			},
		},
		{
			title: "What to Do?",
			description:
				"Concept Development, Design Planning, Layout Optimization, Complete Guidance",
			buttonText: "MORE",
			href: "/packages",
			image: {
				asset: package3Image,
				alt: "Event planning guidance",
				fallback: "https://placehold.co/600x800/8c7a72/ffffff?text=Guidance",
			},
		},
	],
};

export const galleryData = [
	// Row 1
	{
		type: "image",
		asset: image1,
		alt: "Gallery 1",
		span: "row-2",
	}, // 2r 1c
	{
		type: "image",
		asset: image2,
		alt: "Gallery 2",
		span: "",
	}, // 1r 1c
	{
		type: "image",
		asset: image3,
		alt: "Gallery 3",
		span: "col-2",
	}, // 1r 2c

	// Row 2 (Visual flow)
	{
		type: "image",
		asset: image4,
		alt: "Gallery 4",
		span: "",
	}, // 1r 1c
	{
		type: "image",
		asset: image5,
		alt: "Gallery 5",
		span: "row-2",
	}, // 2r 1c

	// Row 3 (Visual flow)
	{
		type: "image",
		asset: image6,
		alt: "Gallery 6",
		span: "",
	}, // 1r 1c
	{
		type: "image",
		asset: image7,
		alt: "Gallery 7",
		span: "col-2",
	}, // 1r 2c
	{
		type: "image",
		asset: image8,
		alt: "Gallery 8",
		span: "row-2",
	}, // 2r 1c

	// Row 4 (Text Blocks)
	{
		type: "text",
		title: "Works",
		desc: "Intimate gatherings",
		asset: null,
		span: "",
	}, // 1r 1c
	{
		type: "text",
		title: "desc",
		desc: "Grand celebrations",
		asset: null,
		span: "row-2",
	}, // 2r 1c
];

export const testimonials = [
	{
		quote:
			"The team transformed our wedding vision into a seamless, stress-free reality. Every detail was perfect, elegant, and uniquely us. We couldn't have asked for a better experience!",
		name: "Eleanor & James V.",
		role: "Newlyweds, Private Event",
		image: "https://placehold.co/100x100/645852/ffffff?text=E&J",
	},
	{
		quote:
			"From concept development to execution, the guidance package saved us countless hours. The design optimization was brilliant and perfectly matched our brand aesthetic.",
		name: "Marcus A.",
		role: "CEO, Corporate Client",
		image: "https://placehold.co/100x100/8c7a72/ffffff?text=MA",
	},
	{
		quote:
			"The personalized counseling and program scheduling made our engagement period truly special. It felt less like planning and more like a magical journey. Highly recommend!",
		name: "Sarah T.",
		role: "Bride-to-be, Engaged Client",
		image: "https://placehold.co/100x100/a69b91/ffffff?text=ST",
	},
];
