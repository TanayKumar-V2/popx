function LoginPage() {
    const handleSubmit = (e) => {
        e.preventDefault();
        window.location.hash = '#/account';
    };

    return (
        <div className="py-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Signin to your PopX account</h1>
            <p className="text-gray-500 mb-8">Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
            <form onSubmit={handleSubmit}>
                <div className="mb-6 relative">
                    <label className="absolute -top-2.5 left-2 bg-white px-1 text-sm text-purple-600">Email Address</label>
                    <input
                        type="email"
                        placeholder="Enter email address"
                        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                        required
                    />
                </div>
                <div className="mb-8 relative">
                    <label className="absolute -top-2.5 left-2 bg-white px-1 text-sm text-purple-600">Password</label>
                    <input
                        type="password"
                        placeholder="Enter password"
                        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                        required
                    />
                </div>
                <button
                    type="submit"
                    className="w-full bg-purple-600 text-white py-3 rounded-md font-semibold hover:bg-purple-700 transition duration-300"
                >
                    Login
                </button>
            </form>
        </div>
    );
}

export default LoginPage