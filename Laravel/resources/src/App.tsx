import { useState, Suspense, lazy, useEffect } from "react";
import {
    BrowserRouter as Router,
    Routes,
    Route,
    useNavigate,
    useLocation,
} from "react-router-dom";
import { ThemeProvider } from "./components/ui/theme-provider";
import { motion, AnimatePresence } from "framer-motion";

const CustomerApp = lazy(() =>
    import("./components/CustomerApp").then((module) => ({
        default: module.CustomerApp,
    }))
);
const PhotographerApp = lazy(() =>
    import("./components/PhotographerApp").then((module) => ({
        default: module.PhotographerApp,
    }))
);
const LandingPage = lazy(() =>
    import("./components/LandingPage").then((module) => ({
        default: module.LandingPage,
    }))
);
const PhotographerDiscovery = lazy(() =>
    import("./components/PhotographerDiscovery").then((module) => ({
        default: module.PhotographerDiscovery,
    }))
);
const AllPhotographers = lazy(() =>
    import("./components/AllPhotographers").then((module) => ({
        default: module.AllPhotographers,
    }))
);
const CustomerAuth = lazy(() =>
    import("./components/customer/CustomerAuth").then((module) => ({
        default: module.CustomerAuth,
    }))
);
const PhotographerAuth = lazy(() =>
    import("./components/photographer/PhotographerAuth").then((module) => ({
        default: module.PhotographerAuth,
    }))
);
const BookingDetailDemo = lazy(() =>
    import("./components/BookingDetailDemo").then((module) => ({
        default: module.BookingDetailDemo,
    }))
);
const SidebarDemo = lazy(() =>
    import("./components/SidebarDemo").then((module) => ({
        default: module.SidebarDemo,
    }))
);

function Loading() {
    return (
        <div className="min-h-screen bg-background flex items-center justify-center">
            <div className="text-center">
                <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-muted-foreground">Đang tải...</p>
            </div>
        </div>
    );
}
function OverlayLoading({ show }: { show: boolean }) {
    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="
            fixed inset-0
            bg-black/70 dark:bg-black/80
            backdrop-blur-md
            flex items-center justify-center
            z-50
          "
                >
                    <div className="w-10 h-10 border-4 border-white dark:border-primary border-t-transparent rounded-full animate-spin"></div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

function AppContent() {
    const navigate = useNavigate();
    const location = useLocation();

    const [isNavigating, setIsNavigating] = useState(false);
    const [customerAuthenticated, setCustomerAuthenticated] = useState(false);
    const [photographerAuthenticated, setPhotographerAuthenticated] =
        useState(false);

    const handleNavigate = (path: string) => {
        setIsNavigating(true);
        navigate(path);
    };

    const handleCustomerLogin = () => {
        setCustomerAuthenticated(true);
        navigate("/customer");
    };

    const handlePhotographerLogin = () => {
        setPhotographerAuthenticated(true);
        navigate("/photographer");
    };

    useEffect(() => {
        if (isNavigating) {
            const timeout = setTimeout(() => setIsNavigating(false), 400);
            return () => clearTimeout(timeout);
        }
    }, [location]);

    return (
        <>
            <OverlayLoading show={isNavigating} />
            <AnimatePresence mode="wait">
                <motion.div
                    key={location.pathname}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="min-h-screen"
                >
                    <Suspense fallback={<Loading />}>
                        <Routes location={location} key={location.pathname}>
                            <Route
                                path="/"
                                element={
                                    <LandingPage
                                        onBookPhotographer={() =>
                                            handleNavigate(
                                                "/customer-auth-login"
                                            )
                                        }
                                        onDiscoverPhotographers={() =>
                                            handleNavigate("/discovery")
                                        }
                                        onViewAllPhotographers={() =>
                                            handleNavigate("/all-photographers")
                                        }
                                    />
                                }
                            />
                            <Route
                                path="/customer"
                                element={
                                    <CustomerApp
                                        onLogin={handleCustomerLogin}
                                        isAuthenticated={customerAuthenticated}
                                        onBack={() => handleNavigate("/")}
                                    />
                                }
                            />
                            <Route
                                path="/customer-auth-login"
                                element={
                                    <CustomerAuth
                                        onLogin={() =>
                                            handleNavigate("/customer")
                                        }
                                        onBack={() => handleNavigate("/")}
                                    />
                                }
                            />
                            <Route
                                path="/customer-auth-register"
                                element={
                                    <CustomerAuth
                                        onLogin={() =>
                                            handleNavigate(
                                                "/customer-auth-login"
                                            )
                                        }
                                        onBack={() => handleNavigate("/")}
                                    />
                                }
                            />
                            <Route
                                path="/photographer"
                                element={
                                    <PhotographerApp
                                        onLogin={handlePhotographerLogin}
                                        isAuthenticated={
                                            photographerAuthenticated
                                        }
                                        onBack={() => handleNavigate("/")}
                                    />
                                }
                            />
                            <Route
                                path="/photographer-auth-login"
                                element={
                                    <PhotographerAuth
                                        onLogin={() =>
                                            handleNavigate("/photographer")
                                        }
                                        onBack={() => handleNavigate("/")}
                                    />
                                }
                            />
                            <Route
                                path="/photographer-auth-register"
                                element={
                                    <PhotographerAuth
                                        onLogin={() =>
                                            handleNavigate(
                                                "/photographer-auth-login"
                                            )
                                        }
                                        onBack={() => handleNavigate("/")}
                                    />
                                }
                            />
                            <Route
                                path="/discovery"
                                element={
                                    <PhotographerDiscovery
                                        onBookPhotographer={() =>
                                            handleNavigate(
                                                "/customer-auth-login"
                                            )
                                        }
                                        onBack={() => handleNavigate("/")}
                                    />
                                }
                            />
                            <Route
                                path="/all-photographers"
                                element={
                                    <AllPhotographers
                                        onBookPhotographer={() =>
                                            handleNavigate(
                                                "/customer-auth-login"
                                            )
                                        }
                                        onBack={() => handleNavigate("/")}
                                    />
                                }
                            />
                            <Route
                                path="/booking-detail-demo"
                                element={
                                    <BookingDetailDemo
                                        onBack={() => handleNavigate("/")}
                                    />
                                }
                            />
                            <Route
                                path="/sidebar-demo"
                                element={
                                    <SidebarDemo
                                        onBack={() => handleNavigate("/")}
                                    />
                                }
                            />
                        </Routes>
                    </Suspense>
                </motion.div>
            </AnimatePresence>
        </>
    );
}

export default function App() {
    return (
        <ThemeProvider>
            <Router>
                <AppContent />
            </Router>
        </ThemeProvider>
    );
}
