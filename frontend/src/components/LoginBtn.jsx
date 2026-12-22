import { useState } from "react";
import { CircleUserRound, UserRound, LogOut, Package } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";

function LoginBtn() {
    const { user, logout } = useAuthStore();
    const [isOpen, setIsOpen] = useState(false);

    const handleSignIn = () => {
        document.getElementById("sign-in-modal").showModal();
    };

    if (!user) {
        return (
            <button
                aria-label="Sign in"
                className="btn btn-ghost btn-circle"
                onClick={handleSignIn}
            >
                <UserRound className="size-5" />
            </button>
        );
    }

    return (
        <div className="relative">
            <button
                aria-label="Open user menu"
                className="btn btn-ghost btn-circle"
                onClick={() => setIsOpen(!isOpen)}
            >
                <CircleUserRound className="size-5" />
            </button>

            <div className={`
                    absolute right-0 top-full mt-2 w-52
                    rounded-box bg-base-100 shadow-lg
                    border border-base-300 z-50 p-2
                    origin-top-right
                    transition-all duration-200 ease-out
                    ${isOpen
                        ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
                        : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
                    }
                `}
            >
                <div className="px-3 py-2 font-semibold">
                    {user.username}
                </div>

                <div className="divider my-1" />

                <Link
                    to="/my-products"
                    className="btn btn-ghost btn-sm justify-start w-full"
                    onClick={() => setIsOpen(false)}
                >
                    <Package className="size-4" />
                    My Products
                </Link>

                <button
                    className="btn btn-ghost btn-sm justify-start w-full text-error"
                    onClick={() => {
                        logout();
                        setIsOpen(false);
                    }}
                >
                    <LogOut className="size-4" />
                    Log Out
                </button>
            </div>
        </div>
    );
}

export default LoginBtn