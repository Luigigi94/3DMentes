'use client';

import { useState } from 'react';

export default function GreenNodeAuth() {
    const [showPassword, setShowPassword] = useState(false);
    const [isRegister, setIsRegister] = useState(false);

    return (
        <div className="min-h-screen antialiased flex items-center justify-center text-neutral-100 bg-neutral-950 px-4">
            {/* Background */}
            <div
                className="aura-background-component fixed top-0 w-full h-screen -z-10 saturate-0 brightness-50"
                style={{
                    maskImage: 'linear-gradient(to bottom, transparent, black 0%, black 80%, transparent)',
                    WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 0%, black 80%, transparent)'
                }}
            >
                {/* Aquí iría tu componente de fondo animado */}
                <div className="absolute w-full h-full left-0 top-0 -z-10 bg-neutral-900" />
            </div>

            <div className="w-full max-w-5xl mx-auto my-8 relative">
                {/* Outer circuit-style nodes with lines connected to card */}
                <div className="pointer-events-none hidden md:block absolute top-0 right-0 bottom-0 left-0">
                    {/* Left upper node */}
                    <div className="absolute left-4 top-1/4 flex items-center gap-2 text-neutral-700">
                        <div className="h-px flex-1 bg-neutral-800 translate-x-2"></div>
                        <div className="relative h-9 w-16 rounded-xl bg-neutral-900/80 shadow-[0_0_0_1px_rgba(82,82,91,0.4)] flex items-center justify-center">
                            <div className="h-1 w-10 rounded-full bg-neutral-700"></div>
                            {/* Pulsing chip dots */}
                            <span className="absolute -left-1 h-1 w-1 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.65)] animate-pulse"></span>
                        </div>
                        {/* Line to card */}
                        <div className="h-px w-12 bg-neutral-800"></div>
                    </div>

                    {/* Left bottom node */}
                    <div className="absolute left-10 bottom-10 flex items-center gap-2 text-neutral-700">
                        <div className="h-px flex-1 bg-neutral-800 translate-x-2"></div>
                        <div className="relative h-9 w-20 rounded-xl bg-neutral-900/80 shadow-[0_0_0_1px_rgba(82,82,91,0.4)] flex items-center justify-center">
                            <div className="flex gap-1">
                                <span className="h-1 w-2 rounded bg-neutral-700"></span>
                                <span className="h-1 w-2 rounded bg-neutral-700/60"></span>
                                <span className="h-1 w-2 rounded bg-neutral-700/40"></span>
                            </div>
                            {/* Pulsing chip dots */}
                            <span className="absolute -left-1 h-1 w-1 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.65)] animate-pulse"></span>
                        </div>
                        {/* Line to card */}
                        <div className="h-px w-16 bg-neutral-800"></div>
                    </div>

                    {/* Right upper node */}
                    <div className="absolute right-4 top-1/5 flex items-center gap-2 text-neutral-700">
                        {/* Line to card (now pointing left) */}
                        <div className="h-px w-16 bg-neutral-800"></div>
                        <div className="relative h-9 w-20 rounded-xl bg-neutral-900/80 shadow-[0_0_0_1px_rgba(82,82,91,0.4)] flex items-center justify-center">
                            <div className="flex gap-1">
                                <span className="h-1 w-6 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.65)]"></span>
                            </div>
                            {/* Pulsing chip dots */}
                            <span className="absolute -right-1 h-1 w-1 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.65)] animate-pulse"></span>
                        </div>
                        <div className="h-px flex-1 bg-neutral-800 -translate-x-2"></div>
                    </div>

                    {/* Right bottom node */}
                    <div className="absolute right-8 bottom-16 flex items-center gap-2 text-neutral-700">
                        {/* Line to card (now pointing left) */}
                        <div className="h-px w-10 bg-neutral-800"></div>
                        <div className="relative h-9 w-16 rounded-xl bg-neutral-900/80 shadow-[0_0_0_1px_rgba(82,82,91,0.4)] flex items-center justify-center">
                            <div className="h-1 w-8 rounded-full bg-neutral-700"></div>
                            {/* Pulsing chip dots */}
                            <span className="absolute -right-1 h-1 w-1 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.65)] animate-pulse"></span>
                        </div>
                        <div className="h-px flex-1 bg-neutral-800 -translate-x-2"></div>
                    </div>
                </div>

                {/* Card */}
                <div className="sm:px-10 sm:py-10 bg-linear-to-b from-neutral-900 via-neutral-900 to-neutral-800 max-w-md border-neutral-800 border rounded-3xl mx-auto pt-8 px-6 pb-8 relative shadow-xl">
                    {/* Top glow dots */}
                    <div className="absolute left-10 top-5 hidden h-1.5 w-16 rounded-full bg-neutral-700/60 sm:block"></div>
                    <div className="absolute right-10 top-5 hidden h-1.5 w-10 rounded-full bg-neutral-700/30 sm:block"></div>

                    {/* Logo */}
                    <div className="flex justify-center">
                        <div className="flex bg-neutral-900 w-14 h-14 rounded-2xl relative shadow-[0_0_0_1px_rgba(82,82,91,0.7)] items-center justify-center">
                            <div className="flex bg-neutral-950 w-10 h-10 rounded-2xl relative items-center justify-center">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="24"
                                    height="24"
                                    viewBox="0 0 24 24"
                                    className="w-6 h-6 text-emerald-400"
                                    aria-hidden="true"
                                    role="img"
                                >
                                    <path
                                        fill="currentColor"
                                        d="M2.535 11.916c0 5.267 4.238 9.537 9.465 9.537s9.465-4.27 9.465-9.537a9.54 9.54 0 0 0-5.335-8.584a.776.776 0 0 1-.355-1.033a.765.765 0 0 1 1.026-.358A11.09 11.09 0 0 1 23 11.916C23 18.038 18.075 23 12 23S1 18.038 1 11.916C1 6.548 4.787 2.073 9.815 1.051c1.689-.343 2.952 1.104 2.952 2.617v2.134c1.894.364 3.326 2.05 3.326 4.076V14c0 2.291-1.832 4.148-4.093 4.148c-2.26 0-4.093-1.857-4.093-4.148V9.878c0-2.025 1.432-3.711 3.326-4.075V3.668c0-.766-.588-1.208-1.115-1.101c-4.326.879-7.583 4.732-7.583 9.35"
                                        opacity="0.5"
                                    />
                                    <path
                                        fill="currentColor"
                                        d="M7.907 13.954c0 2.29 1.833 4.148 4.093 4.148s4.093-1.857 4.093-4.148v-3.37H7.907zm4.861-4.616h3.253c-.312-1.667-1.608-3.292-3.253-3.609zm-1.535 0V5.73c-1.645.317-2.942 1.942-3.254 3.61z"
                                    />
                                </svg>
                            </div>
                        </div>
                    </div>

                    {/* Heading */}
                    <div className="mt-6 text-center">
                        <h1 className="text-[22px] leading-tight tracking-tight font-semibold text-neutral-50">
                            {isRegister ? 'Create an account' : 'Sign in'}
                        </h1>
                        <p className="mt-2 text-sm font-normal text-neutral-400">
                            {isRegister ? 'Already have an account?' : 'New to the workspace?'}
                            <button
                                type="button"
                                onClick={() => setIsRegister(!isRegister)}
                                className="font-medium text-emerald-400 hover:text-emerald-300 ml-1 cursor-pointer"
                            >
                                {isRegister ? 'Sign in' : 'Create an account'}
                            </button>
                        </p>
                    </div>

                    {/* Form */}
                    <form className="mt-8 space-y-5">
                        {isRegister && (
                            <div className="space-y-2">
                                <label htmlFor="name" className="block text-xs font-medium uppercase tracking-[0.16em] text-neutral-400">
                                    Full Name
                                </label>
                                <div className="flex items-center rounded-xl border border-neutral-800 bg-neutral-950/60 px-3 py-2.5 text-sm text-neutral-100 shadow-inner shadow-black/40 focus-within:border-emerald-500 focus-within:ring-1 focus-within:ring-emerald-500/70">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="16"
                                        height="16"
                                        viewBox="0 0 24 24"
                                        className="w-4 h-4 text-neutral-500"
                                        aria-hidden="true"
                                        role="img"
                                    >
                                        <path fill="currentColor" d="M12 12a5 5 0 1 0 0-10a5 5 0 0 0 0 10" />
                                        <path fill="currentColor" d="M12 14c-5.01 0-9.09 3.36-9.09 7.5c0 .28.22.5.5.5h17.18c.28 0 .5-.22.5-.5c0-4.14-4.08-7.5-9.09-7.5" opacity="0.5" />
                                    </svg>
                                    <input
                                        id="name"
                                        type="text"
                                        placeholder="John Doe"
                                        className="ml-3 flex-1 bg-transparent text-sm font-normal text-neutral-100 placeholder:text-neutral-600 focus:outline-none"
                                    />
                                </div>
                            </div>
                        )}

                        <div className="space-y-2">
                            <label htmlFor="email" className="block text-xs font-medium uppercase tracking-[0.16em] text-neutral-400">
                                Email
                            </label>
                            <div className="flex items-center rounded-xl border border-neutral-800 bg-neutral-950/60 px-3 py-2.5 text-sm text-neutral-100 shadow-inner shadow-black/40 focus-within:border-emerald-500 focus-within:ring-1 focus-within:ring-emerald-500/70">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    aria-hidden="true"
                                    role="img"
                                    width="16"
                                    height="16"
                                    viewBox="0 0 24 24"
                                    className="w-4 h-4 text-neutral-500"
                                >
                                    <path fill="currentColor" d="M22 5a3 3 0 1 1-6 0a3 3 0 0 1 6 0" />
                                    <path fill="currentColor" d="M15.612 2.038C14.59 2 13.399 2 12 2C7.286 2 4.929 2 3.464 3.464C2 4.93 2 7.286 2 12s0 7.071 1.464 8.535C4.93 22 7.286 22 12 22s7.071 0 8.535-1.465C22 19.072 22 16.714 22 12c0-1.399 0-2.59-.038-3.612a4.5 4.5 0 0 1-6.35-6.35" opacity="0.5" />
                                    <path fill="currentColor" d="M3.465 20.536C4.929 22 7.286 22 12 22s7.072 0 8.536-1.465C21.893 19.179 21.993 17.056 22 13h-3.16c-.905 0-1.358 0-1.755.183c-.398.183-.693.527-1.282 1.214l-.605.706c-.59.687-.884 1.031-1.282 1.214s-.85.183-1.755.183h-.321c-.905 0-1.358 0-1.756-.183s-.692-.527-1.281-1.214l-.606-.706c-.589-.687-.883-1.031-1.281-1.214S6.066 13 5.16 13H2c.007 4.055.107 6.179 1.465 7.535" />
                                </svg>
                                <input
                                    id="email"
                                    type="email"
                                    placeholder="you@studio.dev"
                                    className="ml-3 flex-1 bg-transparent text-sm font-normal text-neutral-100 placeholder:text-neutral-600 focus:outline-none"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <label htmlFor="password" className="block text-xs font-medium uppercase tracking-[0.16em] text-neutral-400">
                                    Password
                                </label>
                                {!isRegister && (
                                    <a href="#" className="text-xs font-medium text-neutral-400 hover:text-neutral-100">
                                        Forgot Password?
                                    </a>
                                )}
                            </div>
                            <div className="flex shadow-black/40 focus-within:border-emerald-500 focus-within:ring-1 focus-within:ring-emerald-500/70 text-sm text-neutral-100 bg-neutral-950/60 border-neutral-800 border rounded-xl py-2.5 px-3 shadow-inner items-center">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="16"
                                    height="16"
                                    viewBox="0 0 24 24"
                                    className="w-4 h-4 text-neutral-500"
                                    aria-hidden="true"
                                    role="img"
                                >
                                    <path fill="currentColor" d="M2 16c0-2.828 0-4.243.879-5.121C3.757 10 5.172 10 8 10h8c2.828 0 4.243 0 5.121.879C22 11.757 22 13.172 22 16s0 4.243-.879 5.121C20.243 22 18.828 22 16 22H8c-2.828 0-4.243 0-5.121-.879C2 20.243 2 18.828 2 16" opacity="0.5" />
                                    <path fill="currentColor" d="M6.75 8a5.25 5.25 0 0 1 10.5 0v2.004c.567.005 1.064.018 1.5.05V8a6.75 6.75 0 0 0-13.5 0v2.055a24 24 0 0 1 1.5-.051z" />
                                </svg>
                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter your password"
                                    className="ml-3 flex-1 bg-transparent text-sm font-normal text-neutral-100 placeholder:text-neutral-600 focus:outline-none"
                                />
                                <button
                                    type="button"
                                    className="ml-2 rounded-full px-2 py-1 text-[11px] font-medium text-neutral-400 hover:bg-neutral-800/80 hover:text-neutral-100 transition"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                            </div>
                        </div>

                        {/* Primary button */}
                        <button
                            type="submit"
                            className="cursor-pointer mt-2 inline-flex w-full items-center justify-center rounded-full bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-neutral-900 shadow-[0_14px_35px_rgba(16,185,129,0.55)] hover:bg-emerald-400 focus:outline-none focus-visible:outline focus-visible:outline-emerald-500/80 transition"
                        >
                            {isRegister ? 'Create Account' : 'Sign In'}
                        </button>



                        {!isRegister && (
                            <>
                                {/* Divider */}
                                <div className="flex items-center gap-4 text-xs text-neutral-500">
                                    <div className="h-px flex-1 bg-neutral-800/80"></div>
                                    <span className="font-medium">OR</span>
                                    <div className="h-px flex-1 bg-neutral-800/80"></div>
                                </div>

                                {/* Social buttons */}
                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        type="button"
                                        className="cursor-pointer flex items-center justify-center rounded-xl border border-neutral-800 bg-neutral-900 px-2 py-2.5 text-xs font-medium text-neutral-200 hover:border-neutral-700 hover:bg-neutral-800/80 transition"
                                    >
                                        {/* Google Icon */}
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="20"
                                            height="20"
                                            viewBox="0 0 24 24"
                                            className="w-5 h-5 text-emerald-400"
                                        >
                                            <path fill="currentColor" d="M12 5a7 7 0 1 0 6.93 8H13a1 1 0 1 1 0-2h7a1 1 0 0 1 1 1a9 9 0 1 1-2.654-6.381a1 1 0 0 1-1.41 1.418A6.98 6.98 0 0 0 12 5" />
                                        </svg>
                                    </button>

                                    <button
                                        type="button"
                                        className="cursor-pointer flex items-center justify-center rounded-xl border border-neutral-800 bg-neutral-900 px-2 py-2.5 text-xs font-medium text-neutral-200 hover:border-neutral-700 hover:bg-neutral-800/80 transition"
                                    >
                                        {/* GitHub Icon */}
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="20"
                                            height="20"
                                            viewBox="0 0 24 24"
                                            className="w-5 h-5 text-emerald-400"
                                        >
                                            <path fill="currentColor" d="M12.593 23.258l-.011.002l-.071.035l-.02.004l-.014-.004l-.071-.035q-.016-.005-.024.005l-.004.01l-.017.428l.005.02l.01.013l.104.074l.015.004l.012-.004l.104-.074l.012-.016l.004-.017l-.017-.427q-.004-.016-.017-.018m.265-.113l-.013.002l-.185.093l-.01.01l-.003.011l.018.43l.005.012l.008.007l.201.093q.019.005.029-.008l.004-.014l-.034-.614q-.005-.018-.02-.022m-.715.002a.02.02 0 0 0-.027.006l-.006.014l-.034.614q.001.018.017.024l.015-.002l.201-.093l.01-.008l.004-.011l.017-.43l-.003-.012l-.01-.01z" />
                                            <path fill="currentColor" d="M6.315 6.176c-.25-.638-.24-1.367-.129-2.034a6.8 6.8 0 0 1 2.12 1.07c.28.214.647.283.989.18A9.3 9.3 0 0 1 12 5c.961 0 1.874.14 2.703.391c.342.104.709.034.988-.18a6.8 6.8 0 0 1 2.119-1.07c.111.667.12 1.396-.128 2.033c-.15.384-.075.826.208 1.14C18.614 8.117 19 9.04 19 10c0 2.114-1.97 4.187-5.134 4.818c-.792.158-1.101 1.155-.495 1.726c.389.366.629.882.629 1.456v3a1 1 0 0 0 2 0v-3c0-.57-.12-1.112-.334-1.603C18.683 15.35 21 12.993 21 10c0-1.347-.484-2.585-1.287-3.622c.21-.82.191-1.646.111-2.28c-.071-.568-.17-1.312-.57-1.756c-.595-.659-1.58-.271-2.28-.032a9 9 0 0 0-2.125 1.045A11.4 11.4 0 0 0 12 3c-.994 0-1.953.125-2.851.356a9 9 0 0 0-2.125-1.045c-.7-.24-1.686-.628-2.281.031c-.408.452-.493 1.137-.566 1.719l-.005.038c-.08.635-.098 1.462.112 2.283C3.484 7.418 3 8.654 3 10c0 2.992 2.317 5.35 5.334 6.397A4 4 0 0 0 8 17.98l-.168.034c-.717.099-1.176.01-1.488-.122c-.76-.322-1.152-1.133-1.63-1.753c-.298-.385-.732-.866-1.398-1.088a1 1 0 0 0-.632 1.898c.558.186.944 1.142 1.298 1.566c.373.448.869.916 1.58 1.218c.682.29 1.483.393 2.438.276V21a1 1 0 0 0 2 0v-3c0-.574.24-1.09.629-1.456c.607-.572.297-1.568-.495-1.726C6.969 14.187 5 12.114 5 10c0-.958.385-1.881 1.108-2.684c.283-.314.357-.756.207-1.14" />
                                        </svg>
                                    </button>
                                </div>

                            </>


                        )}



                        {/* Subtext */}
                        <p className="pt-1 text-[11px] leading-relaxed text-neutral-500">
                            By continuing, you agree to the NeonGrid
                            <a href="#" className="font-medium text-neutral-200 hover:text-emerald-400 mx-1">
                                Terms
                            </a>
                            and
                            <a href="#" className="font-medium text-neutral-200 hover:text-emerald-400 mx-1">
                                Privacy Policy
                            </a>.
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
}