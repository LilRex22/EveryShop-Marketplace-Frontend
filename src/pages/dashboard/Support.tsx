
import { MessageCircle, Mail, Store, Package, Share2, ArrowUpRight, Headphones, AlertCircle } from "lucide-react";
import { Accordion } from "../../components/dashboard/Accordion";


const faqs = [
    {
        question: "How do I create my shop?",
        answer: "Navigate to Shop Profile in your dashboard and complete your business information. Once saved, your online storefront will be available to customers."
    },
    {
        question: "How do I add a new product?",
        answer: "Go to Products in your dashboard and click Create Product. Add your product name, category, description, price and images, then save your listing."
    },
    {
        question: "How can customers contact me?",
        answer: "Customers can visit your storefront, browse your products and contact you directly through your WhatsApp or business contact number."
    },
    {
        question: "Can I edit my shop information?",
        answer: "Yes. Visit Shop Profile to update your shop name, description, address, contact information and other business details."
    },
    {
        question: "Does EveryShop charge commission?",
        answer: "No! EveryShop currently allows traders to list their products and connect with potential customers without paying platform transaction commissions."
    },
    {
        question: "How do I share my shop link?",
        answer: "Visit your Shop Profile, copy your public storefront link and share it with customers through WhatsApp, social media or other platforms."
    },
    {
        question: "Can I remove a product from my shop?",
        answer: "Yes. Navigate to Products, select the product you want to remove and use the available product management options."
    },
];

const guides = [
    {
        title: "Setting up your shop",
        description: "Learn how to create your storefront and add your business information.",
        icon: Store,
    },
    {
        title: "Managing your products",
        description: "Learn how to upload, edit and manage your product listings.",
        icon: Package,
    },
    {
        title: "Getting customers",
        description: "Learn how buyers discover your shop and contact you.",
        icon: Share2,
    },
];

export function Support() {

    // Replace these with your actual support contact details.
    const WHATSAPP_NUMBER = "234XXXXXXXXXX";
    const SUPPORT_EMAIL = "your-support-email@example.com";

    return (
        <main className="min-h-full bg-[#fbf8fc] p-3 sm:p-5 lg:p-7 font-jakarta text-gray-900">

            {/* Page Header */}
            <div className="mb-6">
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight tracking-tight">
                    Help & Support
                </h1>
                <p className="text-md text-gray-500 mt-1">
                    Need help? We're here to make your EveryShop experience easier.
                </p>
            </div>

            {/* Welcome Banner */}
            <section className="bg-[#D95D28] rounded-xl p-5 sm:p-7 text-white mb-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="max-w-lg">
                    <span className="text-sm font-semibold bg-white/20 px-3 py-1 rounded-full">
                        EVERYSHOP SUPPORT
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold mt-4">
                        How can we help you?
                    </h2>
                    <p className="text-md text-white/90 mt-2 leading-relaxed">
                        Find answers to common questions, learn how to manage
                        your shop, or reach out to our support team.
                    </p>
                </div>

                <div className="hidden sm:flex items-center justify-center bg-white/15 rounded-full w-24 h-24 shrink-0">
                    <Headphones size={48} />
                </div>
            </section>

            {/* Contact Support */}
            <section className="mb-8">
                <div className="mb-4">
                    <h2 className="font-extrabold text-xl">Contact Support</h2>
                    <p className="text-md text-gray-500 mt-1">
                        Can't find what you're looking for? Talk to us.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                    {/* WhatsApp */}
                    <div className="bg-white border border-gray-200 rounded-xl p-5">
                        <div className="flex items-center gap-3">
                            <div className="bg-green-50 text-green-600 p-3 rounded-lg">
                                <MessageCircle size={23} />
                            </div>
                            <div>
                                <h3 className="font-extrabold text-md">
                                    WhatsApp Support
                                </h3>
                                <p className="text-sm text-gray-500 mt-1">
                                    Chat with our support team.
                                </p>
                            </div>
                        </div>

                        <a
                            href={`https://wa.me/${WHATSAPP_NUMBER}`}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-5 flex items-center justify-center gap-2 w-full bg-green-600 hover:bg-green-700 text-white text-md font-semibold p-3 rounded-lg transition-colors"
                        >
                            Chat on WhatsApp
                            <ArrowUpRight size={16} />
                        </a>
                    </div>

                    {/* Email */}
                    <div className="bg-white border border-gray-200 rounded-xl p-5">
                        <div className="flex items-center gap-3">
                            <div className="bg-orange-50 text-[#D95D28] p-3 rounded-lg">
                                <Mail size={23} />
                            </div>
                            <div>
                                <h3 className="font-extrabold text-md">
                                    Email Support
                                </h3>
                                <p className="text-sm text-gray-500 mt-1">
                                    Send us a detailed message.
                                </p>
                            </div>
                        </div>

                        <a
                            href={`mailto:${SUPPORT_EMAIL}`}
                            className="mt-5 flex items-center justify-center gap-2 w-full bg-[#D95D28] hover:bg-[#bd4e20] text-white text-md font-semibold p-3 rounded-lg transition-colors"
                        >
                            Send an Email
                            <ArrowUpRight size={16} />
                        </a>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="mb-8">
                <div className="mb-4">
                    <h2 className="font-bold text-lg">
                        Frequently Asked Questions
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                        Quick answers to questions you might have.
                    </p>
                </div>

                <Accordion items={faqs} />
            </section>

            {/* Getting Started */}
            <section className="mb-8">
                <div className="mb-4">
                    <h2 className="font-bold text-lg">Getting Started</h2>
                    <p className="text-md text-gray-500 mt-1">
                        Learn how to get the most out of EveryShop.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {guides.map((guide) => {
                        const Icon = guide.icon;

                        return (
                            <div
                                key={guide.title}
                                className="bg-white border border-gray-200 rounded-xl p-5 hover:border-[#D95D28]/50 transition-colors"
                            >
                                <div className="bg-orange-50 text-[#D95D28] w-11 h-11 rounded-lg flex items-center justify-center">
                                    <Icon size={22} />
                                </div>

                                <h3 className="font-bold text-md mt-4">
                                    {guide.title}
                                </h3>

                                <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                                    {guide.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Report a Problem */}
            <section className="bg-white border border-gray-200 rounded-xl p-5 sm:p-6">
                <div className="flex items-start gap-3">
                    <div className="bg-orange-50 text-[#D95D28] p-3 rounded-lg">
                        <AlertCircle size={22} />
                    </div>

                    <div className="flex-1">
                        <h2 className="font-bold text-base">
                            Having a problem?
                        </h2>
                        <p className="text-md text-gray-500 mt-1 leading-relaxed">
                            Experiencing a technical issue or something
                            isn't working as expected? Let us know and
                            we'll help you resolve it.
                        </p>

                        <a
                            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello EveryShop Support, I need help with a problem on my account.")}`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 mt-4 text-md font-bold text-[#D95D28] hover:text-[#bd4e20]"
                        >
                            Report a Problem
                            <ArrowUpRight size={16} />
                        </a>
                    </div>
                </div>
            </section>

        </main>
    );
}
