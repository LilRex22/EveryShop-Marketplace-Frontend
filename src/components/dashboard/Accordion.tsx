
import { useState } from "react";
import { ChevronDown } from "lucide-react";

type AccordionItem = {
    question: string;
    answer: string;
};

type AccordionProps = {
    items: AccordionItem[];
};

export function Accordion({ items }: AccordionProps) {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    return (
        <div className="bg-white border border-gray-200 rounded-xl divide-y divide-gray-100">
            {items.map((item, index) => {
                const isOpen = activeIndex === index;

                return (
                    <div key={index} className="p-4 sm:p-5">
                        <button
                            type="button"
                            onClick={() =>
                                setActiveIndex(isOpen ? null : index)
                            }
                            aria-expanded={isOpen}
                            className="w-full flex items-center justify-between gap-4 text-left"
                        >
                            <span className="text-md font-semibold">
                                {item.question}
                            </span>

                            <ChevronDown
                                size={19}
                                className={`shrink-0 text-gray-400 transition-transform duration-300 ease-in-out ${
                                    isOpen ? "rotate-180 text-[#D95D28]" : ""
                                }`}
                            />
                        </button>

                        {/* Animated answer */}
                        <div
                            className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                            }`}
                        >
                            <div className="overflow-hidden">
                                <p className="text-sm text-gray-500 leading-relaxed pt-3">
                                    {item.answer}
                                </p>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
