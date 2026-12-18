import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        email: "",
        password: "",
    });

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await fetch("http://localhost:5000/api/admin/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify(form),
            });

            const result = await response.json().catch(() => ({}));

            if (!response.ok) {
                throw new Error(result.message || "Invalid email or password.");
            }

            navigate("/admin/dashboard", { replace: true });
        } catch (err) {
            setError(err.message || "Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen bg-[#f8f6f2]">

            {/* LEFT PANEL */}
            <div className="relative hidden w-1/2 overflow-hidden bg-[#211f1b] lg:flex">
                <img
                    src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1400&q=90"
                    alt="Ekostay property interior"
                    className="absolute inset-0 h-full w-full object-cover opacity-40"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/20" />

                <div className="relative z-10 flex flex-col justify-between p-14 text-white">
                    <h1 className="text-3xl font-bold tracking-[0.2em]">
                        EKOSTAY
                    </h1>

                    <div className="max-w-lg">
                        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.35em] text-amber-300">
                            Administration Portal
                        </p>

                        <h2 className="text-5xl font-semibold leading-tight">
                            Manage your stays.
                            <br />
                            <span className="font-light italic">
                                Welcome back.
                            </span>
                        </h2>

                        <p className="mt-6 max-w-md leading-8 text-gray-300">
                            Access your dashboard to manage guest enquiries and
                            keep everything running smoothly.
                        </p>
                    </div>

                    <p className="text-xs tracking-wider text-gray-400">
                        © {new Date().getFullYear()} EKOSTAY
                    </p>
                </div>
            </div>

            {/* RIGHT PANEL */}
            <div className="flex w-full items-center justify-center px-6 py-12 lg:w-1/2">
                <div className="w-full max-w-md">

                    <div className="mb-10 lg:hidden">
                        <h1 className="text-2xl font-bold tracking-[0.2em] text-gray-900">
                            EKOSTAY
                        </h1>
                    </div>

                    <div className="mb-10">
                        <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-amber-800">
                            Admin Access
                        </p>

                        <h2 className="text-4xl font-semibold text-gray-900">
                            Welcome back
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-gray-500">
                            Sign in to access your Ekostay administration dashboard.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">

                        {/* EMAIL */}
                        <div>
                            <label
                                htmlFor="email"
                                className="mb-2 block text-sm font-medium text-gray-700"
                            >
                                Email Address
                            </label>

                            <input
                                id="email"
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                placeholder="Enter Admin email"
                                className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-amber-700 focus:ring-1 focus:ring-amber-700"
                                autoComplete="username"
                                required
                            />
                        </div>

                        {/* PASSWORD */}
                        <div>
                            <div className="mb-2 flex items-center justify-between">
                                <label
                                    htmlFor="password"
                                    className="block text-sm font-medium text-gray-700"
                                >
                                    Password
                                </label>
                            </div>

                            <div className="relative">
                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    value={form.password}
                                    onChange={handleChange}
                                    placeholder="Enter Admin password"
                                    className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3.5 pr-20 text-sm outline-none transition focus:border-amber-700 focus:ring-1 focus:ring-amber-700"
                                    autoComplete="current-password"
                                    required
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-amber-800 hover:text-amber-950"
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                            </div>
                        </div>

                        {/* ERROR */}
                        {error && (
                            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                                {error}
                            </div>
                        )}

                        {/* SUBMIT */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex w-full items-center justify-center rounded-lg bg-amber-800 px-6 py-4 text-sm font-semibold text-white transition hover:bg-amber-900 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? "Signing in..." : "Sign In"}
                        </button>

                    </form>

                    <p className="mt-10 text-center text-xs text-gray-400">
                        Restricted access. Authorized personnel only.
                    </p>

                    <div className="mt-6 text-center">
                        <a
                            href="/"
                            className="text-sm font-medium text-amber-800 hover:text-amber-950"
                        >
                            ← Back to Website
                        </a>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default AdminLogin;