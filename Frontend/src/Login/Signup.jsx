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
            setError(err.response?.data?.message || "Unable to create your account. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="w-screen min-h-screen flex justify-center items-center bg-zinc-900 px-4 text-white">
            <form onSubmit={handleSubmit} className="w-full max-w-md rounded-xl border border-zinc-800 bg-zinc-950 p-8 shadow-xl">
                <h1 className="mb-6 text-2xl font-bold">Create a Bookify account</h1>
                {error && <p role="alert" className="mb-4 text-sm text-red-400">{error}</p>}
                <label className="mb-4 block text-sm">
                    Name
                    <input
                        type="text"
                        autoComplete="name"
                        required
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        className="mt-1 w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2"
                    />
                </label>
                <label className="mb-4 block text-sm">
                    Email
                    <input
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        className="mt-1 w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2"
                    />
                </label>
                <label className="mb-6 block text-sm">
                    Password
                    <input
                        type="password"
                        autoComplete="new-password"
                        minLength={8}
                        maxLength={72}
                        required
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        className="mt-1 w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2"
                    />
                </label>
                <button
                    type="submit"
                    disabled={!isLoaded || isSubmitting}
                    className="w-full rounded-md bg-purple-600 py-2 font-semibold hover:bg-purple-700 disabled:opacity-60"
                >
                    {isSubmitting ? "Creating account..." : "Create account"}
                </button>
                <p className="mt-5 text-sm text-zinc-400">
                    Already registered? <Link className="text-orange-400 hover:underline" to="/signin">Sign in</Link>
                </p>
            </form>
        </div>
    );
};

export default Signup;
