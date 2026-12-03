import { useRef, useEffect, useState } from "react";
import { ImagePlus, X } from "lucide-react";

type ProductImageUploadProps = {
    image: File | null;
    setImage: (file: File | null) => void;
    name: string;
};

export function ProductImageUpload({ image, setImage, name }: ProductImageUploadProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [preview, setPreview] = useState<string | null>(null);

    useEffect(() => {
        if (!image) {
            setPreview(null);
            return;
        }

        const imageUrl = URL.createObjectURL(image);
        setPreview(imageUrl);

        return () => URL.revokeObjectURL(imageUrl);
    }, [image]);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];

        if (file && file.type.startsWith("image/")) {
            setImage(file);
        }

        e.target.value = "";
    };

    return (
        <div className="w-full">
            <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleImageChange}
                className="hidden"
            />

            {preview ? (
                <div className="relative w-full h-48 rounded-lg overflow-hidden border">
                    <img
                        src={preview}
                        alt="Product preview"
                        className="w-full h-full object-cover"
                    />

                    <button
                        type="button"
                        onClick={() => setImage(null)}
                        className="absolute top-2 right-2 bg-white rounded-full p-1 shadow"
                    >
                        <X size={18} />
                    </button>
                </div>
            ) : (
                <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full h-48 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center gap-2 hover:border-[#D95D28] transition"
                >
                    <ImagePlus size={32} className="text-gray-400" />
                    <span className="text-sm text-gray-500">
                        {`Upload ${name} image`}
                    </span>
                    <span className="text-xs text-gray-400">
                        PNG, JPG or WEBP
                    </span>
                </button>
            )}
        </div>
    );
}