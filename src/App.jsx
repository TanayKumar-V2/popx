import LoginPage from './components/LoginPage'
import AccountPage from './components/AccountPage'
import RegisterPage from './components/RegisterPage'
import WelcomePage from './components/WelcomePage'
import React from 'react'

export default function App() {

    const [route, setRoute] = React.useState(window.location.hash);

    React.useEffect(() => {
        const handleHashChange = () => {
            setRoute(window.location.hash);
        };

        window.addEventListener('hashchange', handleHashChange)

        return () => {
            window.removeEventListener('hashchange', handleHashChange);
        };
    }, []);

    const renderPage = () => {
        switch (route) {
            case '#/login':
                return <LoginPage />;
            case '#/register':
                return <RegisterPage />;
            case '#/account':
                return <AccountPage />;
            case '#/':
            default:
                return <WelcomePage />;
        }
    };

    return (
        <div className="font-sans bg-gray-50 min-h-screen flex items-center justify-center">
            <div className="relative w-full max-w-sm mx-auto bg-white shadow-lg rounded-lg p-6 md:p-8">
                {renderPage()}
            </div>
        </div>
    );
}