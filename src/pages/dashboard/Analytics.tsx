
import { useState } from "react";

import {
    Eye,
    MessageCircle,
    Phone,
    TrendingUp,
    Download,
    Lightbulb,
    Clock,
    Camera,
    Share2
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";


// TYPES

type TimeRange = "7d" | "30d" | "90d";

interface Stat {
    title: string;
    value: string;
    change: string;
    description: string;
    icon: LucideIcon;
}

interface Traffic {
    day: string;
    views: number;
    enquiries: number;
}

interface Product {
    id: number;
    name: string;
    price: number;
    views: number;
    enquiries: number;
    rate: string;
}

interface AnalyticsData {
    stats: Stat[];
    traffic: Traffic[];
    products: Product[];
    whatsapp: number;
    phone: number;
    whatsappPercentage: number;
    phonePercentage: number;
}


// TEMPORARY ANALYTICS DATA

const analyticsData: Record<TimeRange, AnalyticsData> = {

    "7d": {
        stats: [
            {
                title: "Storefront Views",
                value: "1,180",
                change: "+12.1%",
                description: "Visits to your shop and products",
                icon: Eye
            },
            {
                title: "WhatsApp Clicks",
                value: "84",
                change: "+16.0%",
                description: "Clicks on your WhatsApp button",
                icon: MessageCircle
            },
            {
                title: "Phone Clicks",
                value: "39",
                change: "+5.4%",
                description: "Clicks on your phone number",
                icon: Phone
            },
            {
                title: "Contact Rate",
                value: "10.4%",
                change: "+0.8 pts",
                description: "Visitors who clicked to contact you",
                icon: TrendingUp
            }
        ],

        traffic: [
            { day: "Mon", views: 120, enquiries: 12 },
            { day: "Tue", views: 180, enquiries: 16 },
            { day: "Wed", views: 145, enquiries: 14 },
            { day: "Thu", views: 230, enquiries: 22 },
            { day: "Fri", views: 190, enquiries: 19 },
            { day: "Sat", views: 260, enquiries: 31 },
            { day: "Sun", views: 115, enquiries: 9 }
        ],

        products: [
            { id: 1, name: "Mvule Dining Table", price: 68500, views: 320, enquiries: 30, rate: "9.4%" },
            { id: 2, name: "Olivewood Coffee Console", price: 34000, views: 250, enquiries: 24, rate: "9.6%" },
            { id: 3, name: "Woven Wooden Bench", price: 22500, views: 190, enquiries: 16, rate: "8.4%" },
            { id: 4, name: "Hand-Carved Bowls", price: 4800, views: 120, enquiries: 10, rate: "8.3%" }
        ],

        whatsapp: 84,
        phone: 39,
        whatsappPercentage: 68,
        phonePercentage: 32
    },

    "30d": {
        stats: [
            {
                title: "Storefront Views",
                value: "4,820",
                change: "+18.4%",
                description: "Visits to your shop and products",
                icon: Eye
            },
            {
                title: "WhatsApp Clicks",
                value: "312",
                change: "+24.1%",
                description: "Clicks on your WhatsApp button",
                icon: MessageCircle
            },
            {
                title: "Phone Clicks",
                value: "59",
                change: "+9.2%",
                description: "Clicks on your phone number",
                icon: Phone
            },
            {
                title: "Contact Rate",
                value: "7.7%",
                change: "+1.3 pts",
                description: "Visitors who clicked to contact you",
                icon: TrendingUp
            }
        ],

        traffic: [
            { day: "Mon", views: 540, enquiries: 42 },
            { day: "Tue", views: 610, enquiries: 51 },
            { day: "Wed", views: 690, enquiries: 60 },
            { day: "Thu", views: 650, enquiries: 56 },
            { day: "Fri", views: 840, enquiries: 78 },
            { day: "Sat", views: 980, enquiries: 104 },
            { day: "Sun", views: 510, enquiries: 39 }
        ],

        products: [
            { id: 1, name: "Mvule Dining Table", price: 68500, views: 1240, enquiries: 118, rate: "9.5%" },
            { id: 2, name: "Olivewood Coffee Console", price: 34000, views: 980, enquiries: 94, rate: "9.6%" },
            { id: 3, name: "Woven Wooden Bench", price: 22500, views: 765, enquiries: 64, rate: "8.4%" },
            { id: 4, name: "Hand-Carved Bowls", price: 4800, views: 612, enquiries: 49, rate: "8.0%" }
        ],

        whatsapp: 312,
        phone: 59,
        whatsappPercentage: 84,
        phonePercentage: 16
    },

    "90d": {
        stats: [
            {
                title: "Storefront Views",
                value: "13,940",
                change: "+31.2%",
                description: "Visits to your shop and products",
                icon: Eye
            },
            {
                title: "WhatsApp Clicks",
                value: "890",
                change: "+28.5%",
                description: "Clicks on your WhatsApp button",
                icon: MessageCircle
            },
            {
                title: "Phone Clicks",
                value: "180",
                change: "+14.0%",
                description: "Clicks on your phone number",
                icon: Phone
            },
            {
                title: "Contact Rate",
                value: "7.7%",
                change: "+1.9 pts",
                description: "Visitors who clicked to contact you",
                icon: TrendingUp
            }
        ],

        traffic: [
            { day: "Mon", views: 1800, enquiries: 150 },
            { day: "Tue", views: 1950, enquiries: 170 },
            { day: "Wed", views: 2100, enquiries: 185 },
            { day: "Thu", views: 1900, enquiries: 160 },
            { day: "Fri", views: 2200, enquiries: 210 },
            { day: "Sat", views: 2450, enquiries: 245 },
            { day: "Sun", views: 1540, enquiries: 120 }
        ],

        products: [
            { id: 1, name: "Mvule Dining Table", price: 68500, views: 3500, enquiries: 290, rate: "8.3%" },
            { id: 2, name: "Olivewood Coffee Console", price: 34000, views: 2900, enquiries: 245, rate: "8.4%" },
            { id: 3, name: "Woven Wooden Bench", price: 22500, views: 2100, enquiries: 168, rate: "8.0%" },
            { id: 4, name: "Hand-Carved Bowls", price: 4800, views: 1650, enquiries: 130, rate: "7.9%" }
        ],

        whatsapp: 890,
        phone: 180,
        whatsappPercentage: 83,
        phonePercentage: 17
    }
};


// MAIN ANALYTICS COMPONENT

export function Analytics() {

    // Keeps track of the selected date range.

    const [selectedRange, setSelectedRange] = useState<TimeRange>("30d");

    // Gets the analytics data for the selected date range.

    const currentData = analyticsData[selectedRange];

    // Exports the currently displayed data as a CSV file.

    function exportCSV() {

        const csvRows = [
            ["Product", "Price", "Views", "Contact Clicks", "Contact Rate"],

            ...currentData.products.map((product) => [
                product.name,
                product.price,
                product.views,
                product.enquiries,
                product.rate
            ])
        ];

        const csvContent = csvRows
            .map((row) => row.join(","))
            .join("\n");

        const file = new Blob([csvContent], {
            type: "text/csv;charset=utf-8;"
        });

        const downloadLink = document.createElement("a");

        const fileURL = URL.createObjectURL(file);

        downloadLink.href = fileURL;
        downloadLink.download = "everyshop-analytics.csv";

        downloadLink.click();

        URL.revokeObjectURL(fileURL);
    }


    return (

        <main className="min-h-full bg-[#eae7eb] p-4 sm:p-6 font-jakarta">

            <div className="max-w-6xl mx-auto flex flex-col gap-7">


                {/* PAGE HEADING AND FILTERS */}

                <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">

                    <div>

                        <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-green-100 text-green-700 text-sm font-semibold mb-3">
                            <TrendingUp size={14} />
                            Shop Performance
                        </span>

                        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight tracking-tight">
                            Shop Analytics & Buyer Insights
                        </h1>

                        <p className="text-md text-gray-500 mt-2 max-w-2xl">
                            Understand how customers discover your shop,
                            which products attract attention and how buyers
                            contact your business.
                        </p>

                    </div>


                    <div className="flex flex-wrap items-center gap-3">

                        {/* DATE RANGE BUTTONS */}

                        <div className="flex items-center gap-1 p-1 rounded-xl bg-white shadow-sm">

                            <button
                                type="button"
                                onClick={() => setSelectedRange("7d")}
                                className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                                    selectedRange === "7d"
                                        ? "bg-[#D95D28] text-white"
                                        : "text-gray-500 hover:bg-gray-100"
                                }`}
                            >
                                7 Days
                            </button>

                            <button
                                type="button"
                                onClick={() => setSelectedRange("30d")}
                                className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                                    selectedRange === "30d"
                                        ? "bg-[#D95D28] text-white"
                                        : "text-gray-500 hover:bg-gray-100"
                                }`}
                            >
                                30 Days
                            </button>

                            <button
                                type="button"
                                onClick={() => setSelectedRange("90d")}
                                className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                                    selectedRange === "90d"
                                        ? "bg-[#D95D28] text-white"
                                        : "text-gray-500 hover:bg-gray-100"
                                }`}
                            >
                                90 Days
                            </button>

                        </div>


                        {/* EXPORT BUTTON */}

                        <button
                            type="button"
                            onClick={exportCSV}
                            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-gray-700 text-sm font-semibold shadow-sm hover:bg-gray-50 transition-colors"
                        >
                            <Download size={16} />
                            Export CSV
                        </button>

                    </div>

                </section>



                {/* STATISTICS CARDS */}

                <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

                    {currentData.stats.map((stat) => {

                        const Icon = stat.icon;

                        return (

                            <div
                                key={stat.title}
                                className="p-5 rounded-2xl bg-white shadow-sm flex flex-col gap-4"
                            >

                                <div className="flex items-center justify-between">

                                    <span className="text-md font-semibold text-gray-600">
                                        {stat.title}
                                    </span>

                                    <div className="w-10 h-10 rounded-xl bg-[#fff0e9] text-[#D95D28] flex items-center justify-center">
                                        <Icon size={20} />
                                    </div>

                                </div>


                                <div className="flex items-center gap-2">

                                    <h2 className="text-2xl font-bold text-gray-900 tabular-nums">
                                        {stat.value}
                                    </h2>

                                    <span className="px-2 py-1 rounded-full bg-green-100 text-green-700 text-sm font-semibold">
                                        {stat.change}
                                    </span>

                                </div>


                                <p className="text-sm text-gray-500">
                                    {stat.description}
                                </p>

                            </div>

                        );

                    })}

                </section>



                {/* CHART AND CONTACT BREAKDOWN */}

                <section className="grid grid-cols-1 xl:grid-cols-12 gap-5">


                    {/* TRAFFIC CHART */}

                    <div className="xl:col-span-8 bg-white rounded-2xl p-5 sm:p-7 shadow-sm">

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">

                            <div>

                                <h2 className="font-bold text-gray-900">
                                    Daily Views vs. Buyer Contact Clicks
                                </h2>

                                <p className="text-sm text-gray-500 mt-1">
                                    Compare shop traffic against customer contact activity.
                                </p>

                            </div>


                            {/* CHART LEGEND */}

                            <div className="flex items-center gap-4">

                                <div className="flex items-center gap-2">
                                    <span className="w-3 h-3 rounded-sm bg-[#D95D28]"></span>
                                    <span className="text-sm text-gray-500">Views</span>
                                </div>

                                <div className="flex items-center gap-2">
                                    <span className="w-3 h-3 rounded-sm bg-green-600"></span>
                                    <span className="text-sm text-gray-500">Contact clicks</span>
                                </div>

                            </div>

                        </div>


                        {/* RECHARTS GRAPH */}

                        <div className="w-full h-72">

                            <ResponsiveContainer width="100%" height="100%">

                                <BarChart data={currentData.traffic}>

                                    <CartesianGrid
                                        strokeDasharray="3 3"
                                        vertical={false}
                                        stroke="#E5E7EB"
                                    />

                                    <XAxis
                                        dataKey="day"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fontSize: 12, fill: "#6B7280" }}
                                    />

                                    <YAxis
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fontSize: 12, fill: "#6B7280" }}
                                        width={40}
                                    />

                                    <Tooltip
                                        contentStyle={{
                                            borderRadius: "10px",
                                            border: "1px solid #E5E7EB",
                                            fontSize: "12px"
                                        }}
                                    />

                                    <Bar
                                        dataKey="views"
                                        name="Views"
                                        fill="#D95D28"
                                        radius={[5, 5, 0, 0]}
                                        barSize={14}
                                    />

                                    <Bar
                                        dataKey="enquiries"
                                        name="Contact clicks"
                                        fill="#16A34A"
                                        radius={[5, 5, 0, 0]}
                                        barSize={14}
                                    />

                                </BarChart>

                            </ResponsiveContainer>

                        </div>


                        <div className="mt-5 p-4 rounded-xl bg-green-50 flex items-start gap-3">

                            <TrendingUp size={20} className="text-green-700 shrink-0 mt-0.5" />

                            <p className="text-sm text-gray-700">
                                <strong>Traffic insight:</strong> Saturday has the highest
                                shop traffic in this sample dataset.
                            </p>

                        </div>

                    </div>



                    {/* CONTACT CHANNEL BREAKDOWN */}

                    <div className="xl:col-span-4 bg-white rounded-2xl p-5 sm:p-7 shadow-sm flex flex-col gap-7">

                        <div>

                            <h2 className="font-bold text-gray-900">
                                How Buyers Reach You
                            </h2>

                            <p className="text-sm text-gray-500 mt-1">
                                Customer contact button clicks.
                            </p>

                        </div>


                        <div className="flex flex-col gap-6">


                            {/* WHATSAPP */}

                            <div className="flex flex-col gap-2">

                                <div className="flex items-center justify-between">

                                    <span className="text-md font-semibold text-gray-700">
                                        WhatsApp
                                    </span>

                                    <span className="text-sm text-green-700 font-semibold">
                                        {currentData.whatsappPercentage}% · {currentData.whatsapp}
                                    </span>

                                </div>

                                <div className="w-full h-2.5 rounded-full bg-gray-100 overflow-hidden">

                                    <div
                                        className="h-full bg-green-600 rounded-full transition-all"
                                        style={{
                                            width: `${currentData.whatsappPercentage}%`
                                        }}
                                    />

                                </div>

                            </div>



                            {/* PHONE */}

                            <div className="flex flex-col gap-2">

                                <div className="flex items-center justify-between">

                                    <span className="text-md font-semibold text-gray-700">
                                        Phone Calls
                                    </span>

                                    <span className="text-sm text-[#D95D28] font-semibold">
                                        {currentData.phonePercentage}% · {currentData.phone}
                                    </span>

                                </div>

                                <div className="w-full h-2.5 rounded-full bg-gray-100 overflow-hidden">

                                    <div
                                        className="h-full bg-[#D95D28] rounded-full transition-all"
                                        style={{
                                            width: `${currentData.phonePercentage}%`
                                        }}
                                    />

                                </div>

                            </div>

                        </div>


                        <div className="mt-auto pt-5 border-t border-gray-100">

                            <p className="text-sm text-gray-500">
                                Total contact clicks
                            </p>

                            <h3 className="text-2xl font-bold mt-1">
                                {(currentData.whatsapp + currentData.phone).toLocaleString()}
                            </h3>

                        </div>

                    </div>

                </section>



                {/* TOP PRODUCTS AND GROWTH TIPS */}

                <section className="grid grid-cols-1 xl:grid-cols-12 gap-5">


                    {/* TOP PRODUCTS TABLE */}

                    <div className="xl:col-span-7 bg-white rounded-2xl p-5 sm:p-7 shadow-sm">

                        <div className="flex items-center justify-between gap-3 mb-6">

                            <div>

                                <h2 className="font-bold text-gray-900">
                                    Top Performing Products
                                </h2>

                                <p className="text-sm text-gray-500 mt-1">
                                    Products attracting the most customer attention.
                                </p>

                            </div>

                        </div>


                        <div className="overflow-x-auto">

                            <table className="w-full text-left border-collapse min-w-137.5">

                                <thead>

                                    <tr className="border-b border-gray-200">

                                        <th className="pb-3 text-sm text-gray-500 font-semibold">
                                            Product
                                        </th>

                                        <th className="pb-3 text-sm text-gray-500 font-semibold text-right">
                                            Views
                                        </th>

                                        <th className="pb-3 text-sm text-gray-500 font-semibold text-right">
                                            Contacts
                                        </th>

                                        <th className="pb-3 text-sm text-gray-500 font-semibold text-right">
                                            Rate
                                        </th>

                                    </tr>

                                </thead>


                                <tbody>

                                    {currentData.products.map((product) => (

                                        <tr
                                            key={product.id}
                                            className="border-b border-gray-100 last:border-0"
                                        >

                                            <td className="py-4 pr-3">

                                                <p className="text-md font-semibold text-gray-800">
                                                    {product.name}
                                                </p>

                                                <p className="text-sm text-gray-500 mt-1">
                                                    ₦{product.price.toLocaleString()}
                                                </p>

                                            </td>


                                            <td className="py-4 text-right text-md text-gray-700 tabular-nums">
                                                {product.views.toLocaleString()}
                                            </td>


                                            <td className="py-4 text-right text-md font-semibold text-green-700 tabular-nums">
                                                {product.enquiries}
                                            </td>


                                            <td className="py-4 text-right">

                                                <span className="px-2 py-1 rounded-full bg-green-100 text-green-700 text-sm font-semibold">
                                                    {product.rate}
                                                </span>

                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                    </div>



                    {/* GROWTH TIPS */}

                    <div className="xl:col-span-5 bg-white rounded-2xl p-5 sm:p-7 shadow-sm">

                        <div className="flex items-center gap-3 mb-6">

                            <div className="w-10 h-10 rounded-xl bg-[#fff0e9] text-[#D95D28] flex items-center justify-center">
                                <Lightbulb size={22} />
                            </div>

                            <div>

                                <h2 className="font-bold text-gray-900">
                                    Simple Ways to Grow
                                </h2>

                                <p className="text-sm text-gray-500 mt-1">
                                    Tips to improve your shop visibility.
                                </p>

                            </div>

                        </div>


                        <div className="flex flex-col gap-3">


                            <div className="p-4 rounded-xl bg-gray-50 flex items-start gap-3">

                                <Clock size={19} className="text-green-700 shrink-0 mt-0.5" />

                                <div>

                                    <h3 className="text-md font-semibold text-gray-800">
                                        Respond to Customer Messages
                                    </h3>

                                    <p className="text-sm text-gray-500 mt-1 leading-relaxed">
                                        Try to respond to WhatsApp enquiries promptly
                                        so interested buyers can get the information
                                        they need.
                                    </p>

                                </div>

                            </div>



                            <div className="p-4 rounded-xl bg-gray-50 flex items-start gap-3">

                                <Camera size={19} className="text-[#D95D28] shrink-0 mt-0.5" />

                                <div>

                                    <h3 className="text-md font-semibold text-gray-800">
                                        Improve Your Product Photos
                                    </h3>

                                    <p className="text-sm text-gray-500 mt-1 leading-relaxed">
                                        Use clear, well-lit images that show your
                                        products from different angles.
                                    </p>

                                </div>

                            </div>



                            <div className="p-4 rounded-xl bg-gray-50 flex items-start gap-3">

                                <Share2 size={19} className="text-green-700 shrink-0 mt-0.5" />

                                <div>

                                    <h3 className="text-md font-semibold text-gray-800">
                                        Share Your Storefront
                                    </h3>

                                    <p className="text-sm text-gray-500 mt-1 leading-relaxed">
                                        Share your EveryShop storefront link on
                                        WhatsApp Status and with potential customers.
                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>

                </section>


                <p className="text-sm text-gray-400 text-center">
                    Sample analytics data for demonstration purposes.
                </p>

            </div>

        </main>

    );

}
