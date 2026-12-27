
"use client";

import { useSession } from "@/lib/auth-client";
import React, { useState } from "react";
import Image from "next/image";
import { UserRound, Mail, ShieldCheck, CalendarDays, Pencil, Lock } from "lucide-react";
import Link from "next/link";
import { setPassword } from "better-auth/api";
import ChangePassword from "./ChangePassword";

const ProfilePage = () => {
    const { data: session, isPending, error } = useSession();
    const [changePassword , setChangePassword] = useState(false);

    if (isPending) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <span className="loading loading-spinner loading-lg"></span>
            </div>
        );
    }

    if (error || !session) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <p className="text-red-500">
                    {error?.message || "Unable to load profile"}
                </p>
            </div>
        );
    }

    const user = session.user;

    return (
        <div className="max-w-5xl mx-auto px-4 py-10 space-y-8">

            {/* Page Heading */}
            <div>
                <h1 className="text-3xl font-bold">My Profile</h1>
                <p className="text-base-content/60 mt-2">
                    Manage your personal information and account settings.
                </p>
            </div>

            {/* Profile Overview */}
            <div className="bg-base-100 border border-base-300 rounded-2xl p-6 shadow-sm">

                <div className="flex flex-col sm:flex-row items-center gap-5">

                    <div className="avatar">
                        <div className="w-24 rounded-full ring ring-primary ring-offset-base-100 ring-offset-4">
                            {user.image ? (
                                <Image
                                    src={user.image}
                                    alt={user.name}
                                    width={96}
                                    height={96}
                                    className="object-cover"
                                />
                            ) : (
                                <div className="bg-base-300 flex items-center justify-center">
                                    <UserRound size={40} />
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="flex-1 text-center sm:text-left">
                        <h2 className="text-2xl font-bold">
                            {user.name}
                        </h2>

                        <p className="text-base-content/60 mt-1">
                            {user.email}
                        </p>

                        <div className="mt-3">
                            {user.emailVerified ? (
                                <span className="badge badge-success gap-1">
                                    <ShieldCheck size={14} />
                                    Verified Account
                                </span>
                            ) : (
                                <span className="badge badge-warning">
                                    Email Not Verified
                                </span>
                            )}
                        </div>
                    </div>

                    <Link href={`/edit-profile`} className="btn btn-primary btn-outline">
                        <Pencil size={16} />
                        Edit Profile
                    </Link>

                </div>
            </div>

            {/* Personal Information */}
            <div className="bg-base-100 border border-base-300 rounded-2xl p-6 shadow-sm">

                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-xl font-bold">
                            Personal Information
                        </h2>
                        <p className="text-sm text-base-content/60 mt-1">
                            Your account information.
                        </p>
                    </div>

                    <UserRound className="text-primary" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    <div>
                        <label className="text-sm text-base-content/60">
                            Full Name
                        </label>
                        <div className="flex items-center gap-3 mt-2">
                            <UserRound size={18} className="text-base-content/50" />
                            <p className="font-medium">{user.name}</p>
                        </div>
                    </div>

                    <div>
                        <label className="text-sm text-base-content/60">
                            Email Address
                        </label>
                        <div className="flex items-center gap-3 mt-2">
                            <Mail size={18} className="text-base-content/50" />
                            <p className="font-medium break-all">{user.email}</p>
                        </div>
                    </div>

                </div>
            </div>

            {/* Account Security */}
            <div className="bg-base-100 border border-base-300 rounded-2xl p-6 shadow-sm">

                <div className="flex items-center gap-3 mb-5">
                    <Lock className="text-primary" />
                    <div>
                        <h2 className="text-xl font-bold">
                            Account Security
                        </h2>
                        <p className="text-sm text-base-content/60">
                            Manage your account security.
                        </p>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <h3 className="font-semibold">Password</h3>
                        <p className="text-sm text-base-content/60">
                            Keep your account secure with a strong password.
                        </p>
                    </div>

                    <button 
                    onClick={()=>setChangePassword(!changePassword)}
                    className="btn btn-outline btn-sm">
                        Change Password
                    </button>
                    
                </div>
                    {
                        changePassword && <>
                            <ChangePassword/>
                        </>
                    }
            </div>

        </div>
    );
};

export default ProfilePage;
