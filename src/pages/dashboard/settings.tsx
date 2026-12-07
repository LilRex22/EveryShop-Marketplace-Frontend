import { Bell, CircleCheck, CircleUserIcon, ShieldKeyholeIcon, ShieldLock, Trash2, TriangleAlert } from "lucide-react"
import { ToggleSwitch } from "../../components/ToggleSwitch"
import { useState } from "react";

export function Settings() {
    const [enabled1, setEnabled1] = useState(true);
    const [enabled2, setEnabled2] = useState(false);
    const [enabled3, setEnabled3] = useState(false);


    return (
        <main className="font-jakarta p-4 sm:p-5 overflow-x-hidden">
            <form action="">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="w-full sm:w-2/3 lg:w-1/2">
                        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight tracking-tight">Account & Platform Settings</h1>
                        <p className="text-sm sm:text-md font-medium text-gray-500">Manage your account credentials, security and shop preferences here.</p>
                    </div>

                    <div className="flex flex-col gap-2 sm:flex-row">
                            <a href="" className="shadow-md rounded-lg bg-[#f3f0f4] px-3 py-3 font-medium text-black hover:bg-[#dcd9dd] transition-colors w-full sm:w-auto text-center whitespace-nowrap">
                                <Trash2 className="inline-block mr-2" />
                                Discard Changes
                            </a>

                        <button type="submit" className="shadow-md rounded-lg bg-[#D95D28] px-3 py-3 font-medium text-white hover:bg-[#BD4D20] transition-colors w-full sm:w-auto text-center whitespace-nowrap">
                            <CircleCheck className="inline-block mr-2" />   
                            Save Settings
                        </button>
                    </div>
                </div>

                <div className="flex flex-col gap-5 mt-6 sm:mt-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                        <div className="rounded-lg h-fit shadow-md border border-gray-100 p-3 sm:p-4 flex flex-col gap-4 w-full min-w-0">
                            <div className="mb-3 sm:mb-5 flex items-center gap-2">
                                <span className="inline-flex shrink-0 items-center justify-center p-2 rounded-lg bg-[#ffb59a]"><CircleUserIcon size={20} className="inline-block"/></span>
                                <div className="min-w-0">
                                    <h2 className="text-lg sm:text-2xl font-extrabold flex items-center">Account Details</h2>
                                    <p className="text-gray-500 -mt-1 text-sm">Primary merchant credentials.</p>
                                </div>
                            </div>

                            <div className="bg-[#e4e1e6] p-3 sm:p-4 rounded-lg flex items-center gap-2">
                                <div className="bg-[#c54f1a] shrink-0 p-2 rounded-lg text-center text-white text-lg font-extrabold">
                                    AO
                                </div>
                                <div className="min-w-0">
                                    <h2 className="font-extrabold flex flex-wrap items-center gap-x-3 gap-y-1">Amina Ochieng <span className="p-1 text-gray-500 text-sm rounded-2xl bg-[#f6f2f7]">Owner</span></h2>
                                    <p className="text-sm text-gray-600">Member since March 2024.</p>
                                </div>
                            </div>

                            <div className="flex flex-col gap-4">
                                <div className="flex flex-col">
                                    <label htmlFor="fullname" className="font-extrabold text-md text-gray-500">Fullname</label>
                                    <input type="text" className="w-full p-3 sm:p-4 bg-[#e4e1e6] rounded-lg"/>
                                </div>
                            
                                <div className="flex flex-col">
                                    <label htmlFor="phone" className="font-extrabold text-md text-gray-500">Phone Number</label>
                                    <input type="number" className="w-full p-3 sm:p-4 bg-[#e4e1e6] rounded-lg"/>
                                </div>

                                <div className="flex flex-col">
                                    <label htmlFor="email" className="font-extrabold text-md text-gray-500">Email</label>
                                    <input type="email" className="w-full p-3 sm:p-4 bg-[#e4e1e6] rounded-lg"/>
                                </div>
                            </div>
                        </div>
                        
                        <div className="flex flex-col gap-4 min-w-0">
                            <div className="rounded-lg shadow-md border border-gray-100 p-3 sm:p-4 flex flex-col gap-4 w-full">
                                <div className="mb-3 sm:mb-5 flex items-center gap-2">
                                    <span className="inline-flex shrink-0 items-center justify-center p-2 rounded-lg bg-[#e4e1e6]"><ShieldLock size={20} className="inline-block"/></span>
                                    <div className="min-w-0">
                                        <h2 className="text-lg sm:text-2xl font-extrabold flex items-center">Security & Authentication</h2>
                                        <p className="text-gray-500 -mt-1 text-sm">Protect your merchant storefront and account.</p>
                                    </div>
                                </div>

                                <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-2 bg-[#e4e1e6] p-3 sm:p-4 rounded-lg">
                                    <div className="bg-[#f7fff3] shrink-0 p-2 rounded-lg text-center text-gray-600 text-lg font-extrabold">
                                        <ShieldKeyholeIcon size={18}/>
                                    </div>
                                    <div className="min-w-0 sm:flex-1">
                                        <h2 className="font-extrabold flex flex-wrap items-center gap-x-3 gap-y-1">Account Password <span className="p-1 text-[#005322] text-sm rounded-2xl bg-[#95f8a7]">strong</span></h2>
                                        <p className="text-sm text-gray-600">Updated 2days ago.</p>
                                    </div>
                                    <div className="w-full sm:w-auto shrink-0">
                                        <a href="" className="block sm:inline-block text-center text-sm p-2 rounded-lg bg-[#D95D28] text-white w-full sm:w-auto hover:bg-[#BD4D20] transition-colors whitespace-nowrap">Change Password</a>
                                    </div>
                                </div>

                                <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-2 bg-[#e4e1e6] p-3 sm:p-4 rounded-lg">
                                    <div className="bg-[#f7fff3] shrink-0 p-2 rounded-lg text-center text-gray-600 text-lg font-extrabold">
                                        <ShieldKeyholeIcon size={18}/>
                                    </div>
                                    <div className="min-w-0 sm:flex-1">
                                        <h2 className="font-extrabold">Delete Account <span className="p-1"><TriangleAlert size={18} className="inline-block fill-amber-400"/></span></h2>
                                        <p className="text-sm text-gray-500">Deactivate and delete your account. </p>
                                    </div>
                                    <div className="w-full sm:w-auto shrink-0">
                                        <a href="" className="block sm:inline-block text-center text-sm p-2 rounded-lg bg-[#ba1a1a] text-white w-full sm:w-auto hover:bg-[#f34e4eb6] transition-colors whitespace-nowrap">Delete Account</a>
                                    </div>
                                </div>
                            </div>
                        
                            <div className="rounded-lg shadow-md border border-gray-100 p-3 sm:p-4 flex flex-col gap-4 w-full">
                                <div className="mb-3 sm:mb-5 flex items-center gap-2">
                                    <span className="inline-flex shrink-0 items-center justify-center p-2 rounded-lg bg-[#95f8a7]"><Bell size={20} className="inline-block"/></span>
                                    <div className="min-w-0">
                                        <h2 className="text-lg sm:text-2xl font-extrabold flex items-center">Notification Channels</h2>
                                        <p className="text-gray-500 -mt-1 text-sm">Choose how you recieve important updates from EveryShop.</p>
                                    </div>
                                </div>

                                {/* whatsapp notification */}
                                <div className="">
                                    <div className="flex justify-between items-center gap-3">
                                        <div className="min-w-0">
                                            <h2 className="font-extrabold">WhatsApp Notification</h2>
                                            <p className="text-sm text-gray-600">Recieve important updates through whatsapp</p>
                                        </div>
                                        <div className="shrink-0">
                                            <ToggleSwitch enabled={enabled1} setEnabled={setEnabled1}/>
                                        </div>
                                    </div>
                                    {enabled1 ? 
                                            <p className="text-sm px-2 py-1 mt-1 rounded-lg w-fit bg-[#66ff8e] text-black">On</p>
                                        :
                                        <p className="text-sm px-2 py-1 mt-1 w-fit rounded-lg bg-[#e4e1e6] text-gray-500">Off</p>    
                                    }
                                </div>

                                {/* sms notification */}
                                <div className="">
                                    <div className="flex justify-between items-center gap-3">
                                        <div className="min-w-0">
                                            <h2 className="font-extrabold">SMS Notification</h2>
                                            <p className="text-sm text-gray-600">Recieve important updates through SMS</p>
                                        </div>
                                        <div className="shrink-0">
                                            <ToggleSwitch enabled={enabled2} setEnabled={setEnabled2}/>
                                        </div>
                                    </div>
                                    {enabled2 ? 
                                            <p className="text-sm px-2 py-1 mt-1 rounded-lg w-fit bg-[#66ff8e] text-black">On</p>
                                        :
                                        <p className="text-sm px-2 py-1 mt-1 w-fit rounded-lg bg-[#e4e1e6] text-gray-500">Off</p>    
                                    }
                                </div>

                                {/* weekly shop insights */}
                                <div className="">
                                    <div className="flex justify-between items-center gap-3">
                                        <div className="min-w-0">
                                            <h2 className="font-extrabold">Weekly Shop Insights</h2>
                                            <p className="text-sm text-gray-600">Recieve insights on how your shop performed weekly.</p>
                                        </div>
                                        <div className="shrink-0">
                                            <ToggleSwitch enabled={enabled3} setEnabled={setEnabled3}/>
                                        </div>
                                    </div>
                                    {enabled3 ? 
                                            <p className="text-sm px-2 py-1 mt-1 rounded-lg w-fit bg-[#66ff8e] text-black">On</p>
                                        :
                                        <p className="text-sm px-2 py-1 mt-1 w-fit rounded-lg bg-[#e4e1e6] text-gray-500">Off</p>    
                                    }
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </main>
    )
}