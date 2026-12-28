import { useState } from "react";
import logo from '../assets/everyshop-logo-lockup.svg';
import {
    MapPin,
    Clock,
    Phone,
    MessageCircle,
    Check,
    Package,
    Share2,
    ArrowUpRight,
} from "lucide-react";

// These types describe the information each product needs.
type Product = {
    id: number;
    name: string;
    category: string;
    description: string;
    price: number;
    status: "Available" | "Limited";
    image?: string;
};

// Sample shop information.
// Replace these values with information coming from your API later.
const shop = {
    name: "Zawadi Studio & Woodworks",
    description: "Quality wooden furniture and home decor items.",
    location: "12 Main Street, Onitsha, Anambra State",
    marketArea: "Onitsha",
    phone: "2348000000000", // Replace with the seller's WhatsApp number.
    workingHours: "Monday - Saturday, 8:00 AM - 6:00 PM",
    shopUrl: "https://everyshop.ng/shops/zawadi-studio",
    about:
        "Welcome to Zawadi Studio & Woodworks. We make and supply quality wooden furniture and home decor items. Browse our available products and contact us directly to ask questions, confirm availability or discuss your order.",
};

// Sample products for the storefront.
// The image field is optional. If a product has no image, a placeholder is shown.
const products: Product[] = [
    {
        id: 1,
        name: "Modern Wooden Centre Table",
        category: "Furniture",
        description: "A simple and durable centre table for your living room.",
        price: 85000,
        status: "Available",
    },
    {
        id: 2,
        name: "Wooden Dining Chair",
        category: "Chairs",
        description: "Comfortable wooden chair with a clean, simple finish.",
        price: 45000,
        status: "Available",
    },
    {
        id: 3,
        name: "Classic Wardrobe",
        category: "Furniture",
        description: "A spacious wardrobe made for everyday use.",
        price: 180000,
        status: "Limited",
    },
    {
        id: 4,
        name: "Wooden TV Console",
        category: "Home Decor",
        description: "A neat TV stand with useful storage space.",
        price: 95000,
        status: "Available",
    },
];

// Format prices as Nigerian naira.
function formatPrice(price: number) {
    return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 0,
    }).format(price);
}

// Build a WhatsApp link with a message about a particular product.
function getWhatsAppLink(message: string) {
    return `https://wa.me/${shop.phone}?text=${encodeURIComponent(message)}`;
}


// NOTE: this page should be unique for every user's shop using their uuid as url: www.EveryShop.com/storefront/adfbi-3-40nlcadf

export function Storefront() {
    // This state keeps track of the selected product category.
    const [selectedCategory, setSelectedCategory] = useState("All");

    // This state changes the copy button label after the shop link is copied.
    const [copied, setCopied] = useState(false);

    // Get all the different categories from the products array.
    const categories = [
        "All",
        ...new Set(products.map((product) => product.category)),
    ];

    // Only show products that belong to the selected category.
    const filteredProducts =
        selectedCategory === "All"
            ? products
            : products.filter(
                  (product) => product.category === selectedCategory
              );

    // Copy the shop's public link to the visitor's clipboard.
    async function copyShopLink() {
        try {
            await navigator.clipboard.writeText(shop.shopUrl);
            setCopied(true);

            // Change the button back after a short time.
            window.setTimeout(() => {
                setCopied(false);
            }, 2000);
        } catch {
            alert("Unable to copy the link. Please copy it manually.");
        }
    }

    return (
        <main className="min-h-screen bg-[#fbf8fc] font-jakarta text-[#1b1b1e]">
            {/* SHOP COVER */}
            <section className="w-full">
                <div className="relative h-56 sm:h-72 lg:h-80 bg-[#eae7eb]">
                    <div className="absolute inset-0 bg-linear-to-r from-[#1b1b1e]/70 to-transparent" />

                    <a href="/" className="absolute left-4 top-4 bg-white rounded-lg shadow-sm"><img src={logo} alt="logo" className='h-8 sm:h-10 w-auto'/></a>

                    <div className="absolute bottom-6 left-4 sm:left-8 lg:left-12">
                        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-white/80">
                            Welcome to
                        </p>
                        <h1 className="max-w-2xl text-2xl font-extrabold text-white sm:text-4xl">
                            {shop.name}
                        </h1>
                        <p className="mt-2 max-w-lg text-sm text-white/90 sm:text-base">
                            {shop.description}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={copyShopLink}
                        className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-semibold text-gray-800 shadow-sm transition hover:bg-gray-100 sm:right-8"
                    >
                        {copied ? (
                            <Check size={16} />
                        ) : (
                            <Share2 size={16} />
                        )}
                        {copied ? "Copied!" : "Share Shop"}
                    </button>
                </div>

                {/* SHOP INFORMATION */}
                <div className="mx-auto -mt-5 w-full max-w-7xl px-4 sm:px-6 lg:px-10">
                    <div className="relative flex flex-col gap-6 rounded-xl bg-white p-5 shadow-sm sm:p-7 lg:flex-row lg:items-center lg:justify-between">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-[#fff0e9] text-3xl font-extrabold text-[#D95D28]">
                                {shop.name.charAt(0)}
                            </div>

                            <div>
                                <h2 className="text-xl font-bold sm:text-2xl">
                                    {shop.name}
                                </h2>

                                <p className="mt-1 text-sm text-gray-500">
                                    {shop.description}
                                </p>

                                <div className="mt-3 flex flex-col gap-2 text-sm text-gray-600 sm:flex-row sm:flex-wrap sm:gap-x-5">
                                    <span className="flex items-center gap-2">
                                        <MapPin
                                            size={16}
                                            className="text-[#D95D28]"
                                        />
                                        {shop.location}
                                    </span>

                                    <span className="flex items-center gap-2">
                                        <Clock
                                            size={16}
                                            className="text-[#D95D28]"
                                        />
                                        {shop.workingHours}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* CONTACT BUTTONS */}
                        <div className="flex w-full flex-col gap-2 sm:flex-row lg:w-auto">
                            <a
                                href={getWhatsAppLink(
                                    `Hello ${shop.name}, I found your shop on EveryShop and would like to make an enquiry.`
                                )}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#168447] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#116b39] lg:flex-none"
                            >
                                <MessageCircle size={18} />
                                WhatsApp
                            </a>

                            <a
                                href={`tel:+${shop.phone}`}
                                className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                            >
                                <Phone size={17} />
                                Call Seller
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* ABOUT THE SHOP */}
            <section className="mx-auto mt-10 w-full max-w-7xl px-4 sm:px-6 lg:px-10">
                <div className="rounded-xl border border-gray-100 bg-white p-5 sm:p-7">
                    <div className="mb-3 flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#D95D28]" />
                        <h2 className="text-lg font-bold">About this shop</h2>
                    </div>

                    <p className="max-w-4xl text-sm leading-7 text-gray-600 sm:text-base">
                        {shop.about}
                    </p>

                    <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                        <div className="rounded-lg bg-[#fbf8fc] p-4">
                            <p className="text-2xl font-extrabold text-[#D95D28]">
                                {products.length}
                            </p>
                            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                                Listed products
                            </p>
                        </div>

                        <div className="rounded-lg bg-[#fbf8fc] p-4">
                            <p className="text-lg font-bold text-gray-800">
                                {shop.marketArea}
                            </p>
                            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                                Shop location
                            </p>
                        </div>

                        <div className="col-span-2 rounded-lg bg-[#fbf8fc] p-4 sm:col-span-1">
                            <p className="text-lg font-bold text-gray-800">
                                Direct contact
                            </p>
                            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                                Speak with the seller
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* PRODUCT LISTINGS */}
            <section className="mx-auto mt-12 w-full max-w-7xl px-4 pb-12 sm:px-6 lg:px-10">
                <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <h2 className="text-xl font-bold sm:text-2xl">
                            Products from this shop
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Browse the seller's listings and contact them
                            directly.
                        </p>
                    </div>

                    {/* CATEGORY FILTERS */}
                    <div className="flex max-w-full gap-2 overflow-x-auto pb-1">
                        {categories.map((category) => (
                            <button
                                key={category}
                                type="button"
                                onClick={() => setSelectedCategory(category)}
                                className={`shrink-0 rounded-lg px-4 py-2 text-sm font-semibold transition ${
                                    selectedCategory === category
                                        ? "bg-[#D95D28] text-white"
                                        : "bg-white text-gray-600 hover:bg-[#fff0e9] hover:text-[#D95D28]"
                                }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                {/* PRODUCT GRID */}
                {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {filteredProducts.map((product) => (
                            <article
                                key={product.id}
                                className="flex h-full flex-col overflow-hidden rounded-xl border border-gray-100 bg-white transition hover:-translate-y-1 hover:shadow-md"
                            >
                                <div className="relative flex aspect-4/3 items-center justify-center overflow-hidden bg-[#f3f0f4]">
                                    {product.image ? (
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <Package
                                            size={48}
                                            className="text-gray-300"
                                        />
                                    )}

                                    <span
                                        className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold ${
                                            product.status === "Available"
                                                ? "bg-green-100 text-green-700"
                                                : "bg-orange-100 text-orange-700"
                                        }`}
                                    >
                                        {product.status}
                                    </span>
                                </div>

                                <div className="flex flex-1 flex-col justify-between gap-5 p-4">
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-wide text-[#D95D28]">
                                            {product.category}
                                        </p>

                                        <h3 className="mt-2 font-bold text-gray-900">
                                            {product.name}
                                        </h3>

                                        <p className="mt-1 text-sm leading-6 text-gray-500">
                                            {product.description}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="mb-3 text-lg font-extrabold text-gray-900">
                                            {formatPrice(product.price)}
                                        </p>

                                        <a
                                            href={getWhatsAppLink(
                                                `Hello ${shop.name}, I am interested in your ${product.name} listed on EveryShop. Is it still available?`
                                            )}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#168447] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#116b39]"
                                        >
                                            <MessageCircle size={17} />
                                            Contact Seller
                                            <ArrowUpRight size={15} />
                                        </a>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                ) : (
                    <div className="rounded-xl bg-white px-4 py-12 text-center">
                        <Package
                            size={36}
                            className="mx-auto text-gray-300"
                        />
                        <p className="mt-3 font-semibold text-gray-700">
                            No products in this category yet.
                        </p>
                        <button
                            type="button"
                            onClick={() => setSelectedCategory("All")}
                            className="mt-3 text-sm font-semibold text-[#D95D28] hover:underline"
                        >
                            View all products
                        </button>
                    </div>
                )}
            </section>

            {/* SHOP LOCATION AND HOURS */}
            <section className="mx-auto w-full max-w-7xl px-4 pb-14 sm:px-6 lg:px-10">
                <div className="flex flex-col gap-5 rounded-xl bg-[#fff0e9] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
                    <div className="flex items-start gap-3">
                        <div className="rounded-lg bg-white p-3 text-[#D95D28]">
                            <MapPin size={22} />
                        </div>

                        <div>
                            <h2 className="font-bold">Visit this shop</h2>
                            <p className="mt-1 text-sm text-gray-600">
                                {shop.location}
                            </p>
                            <p className="mt-2 text-sm text-gray-500">
                                {shop.workingHours}
                            </p>
                        </div>
                    </div>

                    <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                            shop.location
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#D95D28] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#bd4d20]"
                    >
                        Get directions
                        <ArrowUpRight size={16} />
                    </a>
                </div>
            </section>
        </main>
    );
}
