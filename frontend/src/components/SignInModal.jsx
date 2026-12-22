
import { useState } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { Mail, Lock, X, User } from 'lucide-react';

function SignInModal() {
    const [isRegistering, setIsRegistering] = useState(false);

    const { formData, setFormData, login, register, loading } = useAuthStore();

    return (
        <dialog
            id="sign-in-modal"
            className="modal"
            aria-labelledby="sign-in-title"
        >
            <div className="modal-box">

                {/* Close button */}
                <form method="dialog">
                    <button
                        type="submit"
                        className="btn btn-sm btn-circle btn-ghost absolute right-3 top-3"
                        aria-label="Close authentication modal"
                    >
                        <X className="size-4" />
                    </button>
                </form>

                {/* Modal header */}
                <h3
                    id="sign-in-title"
                    className="text-lg font-bold mb-2"
                >
                    {isRegistering ? 'Create Account' : 'Sign In'}
                </h3>

                <p className="text-base-content/60 mb-6">
                    {isRegistering
                        ? 'Create an account to get started!'
                        : 'Good to have you back!'
                    }
                </p>

                {/* Auth mode toggle */}
                <div className="grid grid-cols-2 p-1 bg-base-200 rounded-xl mb-6">
                    <button
                        type="button"
                        className={`btn btn-sm border-0 ${!isRegistering
                                ? 'btn-primary'
                                : 'btn-ghost'
                            }`}
                        onClick={() => setIsRegistering(false)}
                    >
                        Sign In
                    </button>

                    <button
                        type="button"
                        className={`btn btn-sm border-0 ${isRegistering
                                ? 'btn-primary'
                                : 'btn-ghost'
                            }`}
                        onClick={() => setIsRegistering(true)}
                    >
                        Register
                    </button>
                </div>

                {/* Authentication Form */}
                <form
                    className="space-y-6"
                    onSubmit={ isRegistering? register: login }
                >
                    <div className="space-y-4">

                        {/* Username */}
                        {isRegistering && (
                            <div className="form-control">
                                <label
                                    htmlFor="register-username"
                                    className="label"
                                >
                                    <span className="label-text text-base font-medium">
                                        Username
                                    </span>
                                </label>

                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 z-1 pl-3 flex items-center pointer-events-none text-base-content/50">
                                        <User className="size-5" />
                                    </div>

                                    <input
                                        id="register-username"
                                        type="text"
                                        placeholder="Choose a username"
                                        className="input input-bordered w-full pl-10 focus:input-primary transition-colors duration-200"
                                        value={formData.username}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                username: e.target.value
                                            })
                                        }
                                        autoComplete="username"
                                        maxLength={50}
                                        required
                                    />
                                </div>
                            </div>
                        )}

                        {/* Email */}
                        <div className="form-control">
                            <label
                                htmlFor="auth-email"
                                className="label"
                            >
                                <span className="label-text text-base font-medium">
                                    Email
                                </span>
                            </label>

                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 z-1 pl-3 flex items-center pointer-events-none text-base-content/50">
                                    <Mail className="size-5" />
                                </div>

                                <input
                                    id="auth-email"
                                    type="email"
                                    placeholder="Enter email"
                                    className="input input-bordered w-full pl-10 focus:input-primary transition-colors duration-200"
                                    value={formData.email}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            email: e.target.value
                                        })
                                    }
                                    autoComplete="email"
                                    required
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div className="form-control">
                            <label
                                htmlFor="auth-password"
                                className="label"
                            >
                                <span className="label-text text-base font-medium">
                                    Password
                                </span>
                            </label>

                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 z-1 pl-3 flex items-center pointer-events-none text-base-content/50">
                                    <Lock className="size-5" />
                                </div>

                                <input
                                    id="auth-password"
                                    type="password"
                                    placeholder="Enter password"
                                    className="input input-bordered w-full pl-10 focus:input-primary transition-colors duration-200"
                                    value={formData.password}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            password: e.target.value
                                        })
                                    }
                                    autoComplete={
                                        isRegistering
                                            ? 'new-password'
                                            : 'current-password'
                                    }
                                    required
                                />
                            </div>
                        </div>

                        {/* Submit */}
                        <div className="form-control pt-2">
                            <button
                                type="submit"
                                className="btn btn-primary w-full"
                                disabled={loading}
                            >
                                {loading ? (
                                    <>
                                        <span className="loading loading-spinner loading-sm" />
                                        {isRegistering
                                            ? 'Creating Account...'
                                            : 'Signing In...'
                                        }
                                    </>
                                ) : (
                                    isRegistering
                                        ? 'Create Account'
                                        : 'Sign In'
                                )}
                            </button>
                        </div>

                    </div>
                </form>
            </div>

            {/* Click outside to close */}
            <form method="dialog" className="modal-backdrop">
                <button type="submit" aria-label="Close modal">
                    Close
                </button>
            </form>
        </dialog>
    );
}

export default SignInModal;