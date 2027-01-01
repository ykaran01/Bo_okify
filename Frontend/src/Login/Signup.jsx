
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/useAuth";

const Signup = () => {
    const { isLoaded, isSignedIn, signup } = useAuth();
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    useEffect(() => {
        if (isLoaded && isSignedIn) navigate("/", { replace: true });
    }, [isLoaded, isSignedIn, navigate]);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");
        setIsSubmitting(true);

        try {
            await signup({ name, email, password });
            navigate("/", { replace: true });
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to create your account. Please try again."
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen w-full bg-zinc-900 text-white lg:grid lg:grid-cols-2">

            {/* LEFT HERO SECTION */}
            <section className="relative flex min-h-[380px] flex-col justify-between overflow-hidden bg-zinc-950 px-6 py-8 sm:px-12 lg:min-h-screen lg:px-16 lg:py-12">

                <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-purple-700/20 blur-[100px]" />
                <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-purple-600/10 blur-[100px]" />

                {/* Brand */}
                <Link to="/" className="relative z-10 flex w-fit items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-600 shadow-lg shadow-purple-900/40">
                        <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M4 5.5A2.5 2.5 0 016.5 3H20v16H6.5A2.5 2.5 0 014 16.5v-11zM4 16.5A2.5 2.5 0 016.5 14H20" />
                        </svg>
                    </div>
                    <span className="text-2xl font-bold tracking-tight">Bookify</span>
                </Link>

                {/* Hero */}
                <div className="relative z-10 my-10 max-w-xl lg:my-0">

                    

                    <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl xl:text-6xl">
                        A new chapter
                        <span className="block text-purple-400">starts with</span>
                        one book.
                    </h1>

                    <p className="mt-6 max-w-md text-base leading-7 text-zinc-400">
                        Create your Bookify account and discover a place
                        where every story has something special to offer.
                    </p>

                    {/* Book Illustration */}
                    <div className="relative mt-12 flex h-52 items-end justify-center gap-3 sm:h-64">

                        <div className="absolute bottom-3 h-44 w-44 rounded-full border border-purple-500/20 sm:h-56 sm:w-56" />
                        <div className="absolute bottom-8 h-36 w-36 rounded-full bg-purple-600/10 blur-2xl sm:h-44 sm:w-44" />

                        <div className="relative z-10 h-32 w-20 -rotate-12 rounded-r-md border-l-4 border-purple-300/40 bg-gradient-to-br from-purple-500 to-purple-950 p-3 shadow-2xl sm:h-44 sm:w-24">
                            <div className="flex h-full flex-col justify-between border border-white/20 p-2">
                                <span className="text-[9px] font-bold text-purple-100">BOOK 01</span>
                                <span className="text-center text-xs font-bold text-white">DREAM<br />BIG</span>
                                <div className="mx-auto h-1 w-8 rounded-full bg-purple-200/50" />
                            </div>
                        </div>

                        <div className="relative z-20 h-40 w-24 rounded-r-md border-l-4 border-orange-300/40 bg-gradient-to-br from-orange-500 to-orange-950 p-3 shadow-2xl sm:h-52 sm:w-28">
                            <div className="flex h-full flex-col justify-between border border-white/20 p-2">
                                <span className="text-[9px] font-bold text-orange-100">BOOK 02</span>
                                <span className="text-center text-sm font-bold text-white">THE<br />ART OF<br />READING</span>
                                <div className="mx-auto h-1 w-8 rounded-full bg-orange-200/50" />
                            </div>
                        </div>

                        <div className="relative z-10 h-36 w-20 rotate-12 rounded-r-md border-l-4 border-purple-300/40 bg-gradient-to-br from-purple-700 to-indigo-950 p-3 shadow-2xl sm:h-48 sm:w-24">
                            <div className="flex h-full flex-col justify-between border border-white/20 p-2">
                                <span className="text-[9px] font-bold text-purple-100">BOOK 03</span>
                                <span className="text-center text-xs font-bold text-white">EXPLORE<br />MORE</span>
                                <div className="mx-auto h-1 w-8 rounded-full bg-purple-200/50" />
                            </div>
                        </div>

                    </div>

                </div>

              
            </section>

            {/* RIGHT SIGNUP SECTION */}
            <section className="flex min-h-screen items-center justify-center px-5 py-14 sm:px-10 lg:px-16">

                <div className="w-full max-w-md">

                    <div className="mb-9">
                        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-purple-500/20 bg-purple-500/10 text-purple-400 lg:hidden">
                            <span className="text-xl font-bold">B</span>
                        </div>

                        <p className="mb-3 text-sm font-semibold tracking-widest text-purple-400">
                            CREATE YOUR ACCOUNT
                        </p>

                        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                            Join Bookify today
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-zinc-400">
                            Create your account and start your reading journey with us.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-2xl sm:p-8">

                        {error && (
                            <div role="alert" className="mb-5 rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-5">

                            <div>
                                <label htmlFor="name" className="mb-2 block text-sm font-medium text-zinc-300">
                                    Full name
                                </label>
                                <input
                                    id="name"
                                    type="text"
                                    autoComplete="name"
                                    placeholder="Enter your full name"
                                    required
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3.5 text-sm outline-none transition-all placeholder:text-zinc-600 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="mb-2 block text-sm font-medium text-zinc-300">
                                    Email address
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    autoComplete="email"
                                    placeholder="you@example.com"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3.5 text-sm outline-none transition-all placeholder:text-zinc-600 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
                                />
                            </div>

                            <div>
                                <label htmlFor="password" className="mb-2 block text-sm font-medium text-zinc-300">
                                    Password
                                </label>

                                <div className="relative">
                                    <input
                                        id="password"
                                        type={showPassword ? "text" : "password"}
                                        autoComplete="new-password"
                                        placeholder="Create a strong password"
                                        minLength={8}
                                        maxLength={72}
                                        required
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3.5 pr-16 text-sm outline-none transition-all placeholder:text-zinc-600 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-purple-400 hover:text-purple-300"
                                    >
                                        {showPassword ? "Hide" : "Show"}
                                    </button>
                                </div>

                                <p className="mt-2 text-xs text-zinc-500">
                                    Use at least 8 characters.
                                </p>
                            </div>

                            <button
                                type="submit"
                                disabled={!isLoaded || isSubmitting}
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 py-3.5 text-sm font-bold transition-all duration-200 hover:bg-purple-700 hover:shadow-lg hover:shadow-purple-900/30 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {isSubmitting ? (
                                    <>
                                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                                        Creating account...
                                    </>
                                ) : "Create your account"}
                            </button>

                        </form>

                        <div className="mt-6 border-t border-zinc-800 pt-6 text-center">
                            <p className="text-sm text-zinc-400">
                                Already have an account?{" "}
                                <Link to="/signin" className="font-semibold text-orange-400 transition hover:text-orange-300 hover:underline">
                                    Sign in
                                </Link>
                            </p>
                        </div>
                    </div>

                    <p className="mt-8 text-center text-xs text-zinc-600">
                        Your next favorite book is waiting for you.
                    </p>
                </div>
            </section>
        </div>
    );
};

export default Signup;
