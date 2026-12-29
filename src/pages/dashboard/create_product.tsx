import { FileText, Tag } from "lucide-react";
import { useState } from "react";
import { ProductImageUpload } from "../../components/ImageUploader";

export function CreateProduct() {
    const [productName, setProductName] = useState('')
    const [category, setCategory] = useState('')
    const [Pstatus, setPstatus] = useState('')
    const [description, setDescription] = useState('')
    const [retailPrice, setretailPrice] = useState('')
    const [wholesalePrice, setwholesalePrice] = useState('')
    const [pricingType, setpricingType] = useState('')
    const [image, setImage] = useState<File | null>(null);
    const pricingOptions = [
        {value: 'retail', label: 'Retail'},
        {value: 'wholesale', label: 'Wholesale'},
        {value: 'both', label: 'Retail and Wholesale'},
    ]
    const statusOptions = [
        {value: 'in stock', lable: 'In Stock'},
        {value: 'out of stock', label: 'Out of Stock'}
    ]


    return (
        <main className="min-h-full text-black bg-[#eae7eb] font-jakarta overflow-x-hidden p-2 sm:p-5 flex justify-center">
            <form onSubmit={(e) => { e.preventDefault(); }} className="bg-white rounded-lg p-4 sm:p-5 shadow-md w-full max-w-220 min-w-0">
                <div className="flex flex-col gap-3 border-b border-gray-300 pb-5">
                    <p className="px-2 py-1 rounded-full font-bold bg-[#92f5a4] w-fit flex items-center text-sm">
                        Zero Commission
                    </p>
                    <h1 className="text-2xl sm:text-4xl font-bold tracking-tight leading-tight">Create A New Product</h1>
                    <p className="text-gray-500 text-sm sm:text-base">Publish a high-visibility listing to Onitsha buyers. Inquiries route directly to
                        your Whatsapp or workshop hotline with zero platform transaction fee.
                    </p>
                </div>

                <div className="mt-6 sm:mt-10">
                    {/* basic info */}
                    <h2 className="text-xl sm:text-2xl font-bold flex items-center mb-6 sm:mb-8">
                        <span className="px-2 me-2 rounded-lg text-lg sm:text-xl bg-[#ffdad6] py-1"><FileText size={20}/></span>    
                        Basic Information
                    </h2>

                    <div className="flex flex-col gap-6 sm:gap-10 w-full min-w-0">
                        {/* product image */}
                        <div className="w-full min-w-0">
                            {<ProductImageUpload image={image} setImage={setImage} name='product'/>}
                        </div>


                        {/* product name */}
                        <div className="w-full min-w-0">
                            <label htmlFor="name" className="font-extrabold text-base sm:text-lg">Product Name <span className="text-[#D95D28]">*</span></label>
                            <input 
                                type="text"
                                id="name"
                                className="w-full min-w-0 p-3 rounded-lg outline-none bg-[#f6f2f7] mt-1"
                                placeholder="E.g. 20000MAH Power bank."
                                value={productName}
                                onChange={e => setProductName(e.target.value)}
                            />
                            <p className="text-xs sm:text-sm text-gray-500">*Use a clear name that let's the buyer know what the product is.*</p>
                        </div>

                        
                        <div className="flex flex-col sm:flex-row gap-6 sm:gap-3 w-full min-w-0">
                            <div className="w-full sm:w-1/2 min-w-0">
                                <label htmlFor="category" className="font-extrabold text-base sm:text-lg">Product Category <span className="text-[#D95D28]">*</span></label>
                                <select 
                                    id="category"
                                    className="w-full min-w-0 p-3 rounded-lg outline-none bg-[#f6f2f7] mt-1"
                                    value={category}
                                    onChange={e => setCategory(e.target.value)}
                                >
                                    <option value="" className="">Category</option>
                                    <option value="Electronics">Electronics</option>
                                    <option value="Fashion">Fashion</option>
                                    <option value="Food">Food</option>
                                </select>
                                <p className="text-xs sm:text-sm text-gray-500">*Category where customers browse for the products*</p>
                            </div>

                            <div className="w-full sm:w-1/2 min-w-0">
                                <label htmlFor="status" className="font-extrabold text-base sm:text-lg">Product Status <span className="text-[#D95D28]">*</span></label>
                                <select 
                                    id="status"
                                    className="w-full min-w-0 p-3 rounded-lg outline-none bg-[#f6f2f7] mt-1"
                                    value={Pstatus}
                                    onChange={e => setPstatus(e.target.value)}
                                >
                                    {statusOptions.map((option)=>{
                                        return (
                                            <option key={option.value} value={option.value}>{option.label}</option>
                                        )
                                    })}
                                </select>
                                <p className="text-xs sm:text-sm text-gray-500">*Select whether the product is in stock or out of stock.*</p>
                            </div>
                        </div>

                        <div className="w-full min-w-0">
                            <label htmlFor="description" className="font-extrabold text-base sm:text-lg">Product Description.</label>
                            <textarea
                                name="description"
                                id="description"
                                placeholder="describe your product here."
                                onChange={(e) => setDescription(e.target.value)}
                                rows={4}
                                value={description}
                                className="mt-2 w-full min-w-0 bg-[#f6f2f7] border border-gray-100 rounded-lg p-3 resize-y"
                            />
                        </div>
                    </div>

                    {/* pricing info */}
                    <h2 className="mt-8 sm:mt-10 text-xl sm:text-2xl font-bold flex items-center mb-6 sm:mb-8">
                        <span className="px-2 me-2 rounded-lg text-lg sm:text-xl bg-[#ffdad6] py-1"><Tag size={20}/></span>    
                        Pricing Information
                    </h2>

                    <div className="flex flex-col gap-6 sm:gap-10 w-full min-w-0">
                        <div className="w-full min-w-0">
                            <label htmlFor="pricingType" className="font-extrabold text-base sm:text-lg">Pricing Type <span className="text-[#D95D28]">*</span></label>
                            <select 
                                id="pricingType"
                                className="w-full min-w-0 p-3 rounded-lg outline-none bg-[#f6f2f7] mt-1"
                                value={pricingType}
                                onChange={e => setpricingType(e.target.value)}
                            >
                                {pricingOptions.map((option)=>{
                                    return(
                                        <option key={option.value} value={option.value}>{option.label}</option>
                                    )
                                })}
                            </select>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-6 sm:gap-3 w-full min-w-0">
                            <div className="w-full sm:w-1/2 min-w-0">
                                <label htmlFor="retailPrice" className="font-extrabold text-base sm:text-lg">Product Retail Price(&#8358;) </label>
                                <input 
                                    type="number"
                                    id="retailPrice"
                                    className="w-full min-w-0 p-3 rounded-lg outline-none bg-[#f6f2f7] mt-1"
                                    placeholder="Enter retail price"
                                    value={retailPrice}
                                    onChange={e => setretailPrice(e.target.value)}
                                />
                                <p className="text-xs sm:text-sm text-gray-500">*Specify the product price per unit if selling as a retailer.*</p>
                            </div>
                        
                            <div className="w-full sm:w-1/2 min-w-0">
                                <label htmlFor="wholesalePrice" className="font-extrabold text-base sm:text-lg">Product Wholesale Price(&#8358;) </label>
                                <input 
                                    type="number"
                                    id="wholesalePrice"
                                    className="w-full min-w-0 p-3 rounded-lg outline-none bg-[#f6f2f7] mt-1"
                                    placeholder="Enter wholesale price"
                                    value={wholesalePrice}
                                    onChange={e => setwholesalePrice(e.target.value)}
                                />
                                <p className="text-xs sm:text-sm text-gray-500">*Specify the product price per unit if selling as a wholesaler.*</p>
                            </div>
                        </div>
                    <button type="submit" className="p-3 rounded-lg bg-[#D95D28] text-white w-full hover:bg-[#BD4D20] transition-colors">Publish Product</button>
                    </div>
                </div>
            </form>
        </main>
    )
}