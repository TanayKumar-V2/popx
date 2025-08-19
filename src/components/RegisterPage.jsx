import React from "react";

function RegisterPage() {
    const [isAgency, setIsAgency] = React.useState(true);
    
    const handleSubmit = (e) => {
        e.preventDefault();
        window.location.hash = '#/account';
    };

    return (
        <div className="py-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Create your PopX account</h1>
            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                 {/* Full Name Input */}
                <div className="relative">
                    <label className="absolute -top-2.5 left-2 bg-white px-1 text-sm text-purple-600">Full Name<span className="text-red-500">*</span></label>
                    <input type="text" placeholder="Marry Doe" className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500" required />
                </div>
                 {/* Phone Number Input */}
                <div className="relative">
                    <label className="absolute -top-2.5 left-2 bg-white px-1 text-sm text-purple-600">Phone number<span className="text-red-500">*</span></label>
                    <input type="tel" placeholder="Marry Doe" className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500" required />
                </div>
                {/* Email Address Input */}
                <div className="relative">
                    <label className="absolute -top-2.5 left-2 bg-white px-1 text-sm text-purple-600">Email address<span className="text-red-500">*</span></label>
                    <input type="email" placeholder="Marry Doe" className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500" required />
                </div>
                {/* Password Input */}
                <div className="relative">
                    <label className="absolute -top-2.5 left-2 bg-white px-1 text-sm text-purple-600">Password<span className="text-red-500">*</span></label>
                    <input type="password" placeholder="Marry Doe" className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500" required />
                </div>
                {/* Company Name Input */}
                <div className="relative">
                    <label className="absolute -top-2.5 left-2 bg-white px-1 text-sm text-purple-600">Company name</label>
                    <input type="text" placeholder="Marry Doe" className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500" />
                </div>
                {/* Agency Radio Buttons */}
                <div>
                    <p className="text-sm text-gray-700 mb-2">Are you an Agency?<span className="text-red-500">*</span></p>
                    <div className="flex items-center space-x-4">
                        <label className="flex items-center cursor-pointer">
                            <input type="radio" name="agency" className="hidden" checked={isAgency} onChange={() => setIsAgency(true)} />
                            <span className={`w-5 h-5 rounded-full border-2 ${isAgency ? 'border-purple-600' : 'border-gray-400'} flex items-center justify-center`}>
                                {isAgency && <span className="w-2.5 h-2.5 bg-purple-600 rounded-full"></span>}
                            </span>
                            <span className="ml-2">Yes</span>
                        </label>
                        <label className="flex items-center cursor-pointer">
                            <input type="radio" name="agency" className="hidden" checked={!isAgency} onChange={() => setIsAgency(false)} />
                            <span className={`w-5 h-5 rounded-full border-2 ${!isAgency ? 'border-purple-600' : 'border-gray-400'} flex items-center justify-center`}>
                                {!isAgency && <span className="w-2.5 h-2.5 bg-purple-600 rounded-full"></span>}
                            </span>
                            <span className="ml-2">No</span>
                        </label>
                    </div>
                </div>
                 {/* Submit Button */}
                <div className="pt-4">
                    <button type="submit" className="w-full bg-purple-600 text-white py-3 rounded-md font-semibold hover:bg-purple-700 transition duration-300">
                        Create Account
                    </button>
                </div>
            </form>
        </div>
    );
}

export default RegisterPage