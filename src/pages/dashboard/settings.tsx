import { CircleCheck, CircleUserIcon, ShieldKeyholeIcon, ShieldLock, Trash2 } from "lucide-react"

export function Settings() {
    return (
        <main className="font-jakarta p-4 sm:p-5">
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

                <div className="flex flex-col gap-5 mt-10">
                    <div className="grid grid-cols-2">
                        <div className="rounded-lg shadow-md border border-gray-100 p-4 flex flex-col gap-4">
                            <div className="mb-5 flex items-center gap-1">
                                <span className="inline-flex items-center justify-center p-2 rounded-lg bg-[#ffb59a]"><CircleUserIcon size={20} className="inline-block"/></span>
                                <div className="">
                                    <h2 className="text-xl sm:text-2xl font-extrabold flex items-center">Account Details</h2>
                                    <p className="text-gray-500 -mt-2">Primary merchant credentials.</p>
                                </div>
                            </div>

                            <div className="bg-[#e4e1e6] p-4 rounded-lg flex items-center gap-2">
                                <div className="bg-[#c54f1a] p-2 rounded-lg text-center text-white text-lg font-extrabold">
                                    AO
                                </div>
                                <div className="">
                                    <h2 className="font-extrabold">Amina Ochieng <span className="p-1 ms-3 text-gray-500 text-sm rounded-2xl bg-[#f6f2f7]">Owner</span></h2>
                                    <p className="text-sm text-gray-600">Member since March 2024.</p>
                                </div>
                            </div>

                            <div className="flex flex-col gap-4">
                                <div className="flex flex-col">
                                    <label htmlFor="fullname" className="font-extrabold text-md">Fullname</label>
                                    <input type="text" className="p-4 bg-[#e4e1e6] rounded-lg"/>
                                </div>
                            
                                <div className="flex flex-col">
                                    <label htmlFor="email" className="font-extrabold text-md">Email</label>
                                    <input type="email" className="p-4 bg-[#e4e1e6] rounded-lg"/>
                                </div>
                            </div>
                        </div>
                        
                        <div className="">
                            
                        </div>
                    </div>
                </div>
            
                <div className="rounded-lg shadow-md border border-gray-100 p-4 flex flex-col gap-4 w-fit mt-10">
                    <div className="mb-5 flex items-center gap-1">
                        <span className="inline-flex items-center justify-center p-2 rounded-lg bg-[#95f8a7]"><ShieldLock size={20} className="inline-block"/></span>
                        <div className="">
                            <h2 className="text-xl sm:text-2xl font-extrabold flex items-center">Security & Authentication</h2>
                            <p className="text-gray-500 -mt-2">Protect your merchant storefront and account.</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 bg-[#e4e1e6] p-4 rounded-lg">
                        <div className="bg-[#f7fff3] p-2 rounded-lg text-center text-gray-600 text-lg font-extrabold">
                            <ShieldKeyholeIcon size={18}/>
                        </div>
                        <div className="">
                            <h2 className="font-extrabold">Account Password <span className="p-1 ms-3 text-[#005322] text-sm rounded-2xl bg-[#95f8a7]">strong</span></h2>
                            <p className="text-sm text-gray-600">Updated 2days ago.</p>
                        </div>
                        <div className="">
                            <a href="" className="text-sm p-2 rounded-lg bg-[#D95D28] text-white w-full hover:bg-[#BD4D20] transition-colors">Change Password</a>
                        </div>
                    </div>
                </div>
            </form>
        </main>
    )
}