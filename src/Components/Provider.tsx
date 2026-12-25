"use client";

import { signIn } from "@/lib/auth-client";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { FaGithub, FaGoogle } from "react-icons/fa";

const ProviderPage = () => {
    const [loading, setLoading] = useState<"google" | "github" | null>(null);

    const handleSocialLogin = async (provider: "google" | "github") => {
        try {
            setLoading(provider);

            const { error } = await signIn.social({
                provider,
            });

            if (error) {
                toast.error(error.message || "Login failed.");
            }
        } catch {
            toast.error("Something went wrong. Please try again.");
        } finally {
            setLoading(null);
        }
    };

    return (
        <div className="w-full space-y-4">
            {/* Divider */}
            <div className="flex items-center gap-3">
                <div className="h-px flex-1 bg-base-300" />
                <span className="text-xs font-medium text-base-content/50">
                    OR CONTINUE WITH
                </span>
                <div className="h-px flex-1 bg-base-300" />
            </div>

            {/* Social Login Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                {/* Google */}
                <button
                    type="button"
                    onClick={() => handleSocialLogin("google")}
                    disabled={loading !== null}
                    className="flex items-center justify-center gap-3 
                    w-full rounded-xl border border-base-300 
                    bg-base-100 px-5 py-3.5 text-sm font-semibold
                    text-base-content shadow-sm
                    transition-all duration-200
                    hover:bg-base-200 hover:border-base-content/30
                    active:scale-[0.98]
                    disabled:cursor-not-allowed disabled:opacity-50"
                >
                    <FaGoogle className="text-lg text-[#EA4335]" />

                    <span>
                        {loading === "google" ? "Connecting..." : "Google"}
                    </span>
                </button>

                {/* GitHub */}
                <button
                    type="button"
                    onClick={() => handleSocialLogin("github")}
                    disabled={loading !== null}
                    className="flex items-center justify-center gap-3
                    w-full rounded-xl border border-base-300
                    bg-base-100 px-5 py-3.5 text-sm font-semibold
                    text-base-content shadow-sm
                    transition-all duration-200
                    hover:bg-base-200 hover:border-base-content/30
                    active:scale-[0.98]
                    disabled:cursor-not-allowed disabled:opacity-50"
                >
                    <FaGithub className="text-lg" />

                    <span>
                        {loading === "github" ? "Connecting..." : "GitHub"}
                    </span>
                </button>

            </div>
        </div>
    );
};

export default ProviderPage;
