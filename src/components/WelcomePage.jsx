function WelcomePage() {
    return (
        <div className="flex flex-col items-start justify-end h-[80vh] sm:h-auto py-8">
            <div className="w-full">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome to PopX</h1>
                <p className="text-gray-500 mb-6">Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
                <a
                    href="#/register"
                    className="block text-center w-full bg-purple-600 text-white py-3 rounded-md font-semibold hover:bg-purple-700 transition duration-300 mb-3"
                >
                    Create Account
                </a>
                <a
                    href="#/login"
                    className="block text-center w-full bg-purple-200 text-purple-800 py-3 rounded-md font-semibold hover:bg-purple-300 transition duration-300"
                >
                    Already Registered? Login
                </a>
            </div>
        </div>
    );
}

export default WelcomePage;