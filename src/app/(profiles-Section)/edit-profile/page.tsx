
"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { changeEmail, updateUser, useSession } from "@/lib/auth-client";
import toast from "react-hot-toast";
import {
    UserRound,
    Mail,
    Camera,
    ArrowLeft,
    Save,
    Loader2,
    ShieldCheck,
} from "lucide-react";

const EditProfilePage = () => {
    const router = useRouter();
    const { data: session, isPending } = useSession();

    const fileInputRef = useRef<HTMLInputElement>(null);

    const [editedName, setEditedName] = useState<string | null>(null);
    const [editedEmail, setEditedEmail] = useState<string | null>(null);
    const [editedImage, setEditedImage] = useState<string | null>(null);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);

    const [isSaving, setIsSaving] = useState(false);
    const name = editedName ?? session?.user.name ?? "";
    const email = editedEmail ?? session?.user.email ?? "";
    const image = editedImage ?? session?.user.image ?? "";

    // Preview selected image
    const handleImageChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const file = e.target.files?.[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            toast.error("Please select a valid image.");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            toast.error("Image size must be less than 5MB.");
            return;
        }

        setSelectedFile(file);

        const previewURL = URL.createObjectURL(file);
        setEditedImage(previewURL);
    };

    // Upload image to Cloudinary
    // const uploadImage = async (file: File): Promise<string> => {
    //     const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
    //     const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

    //     if (!cloudName || !uploadPreset) {
    //         throw new Error("Cloudinary configuration is missing.");
    //     }

    //     const formData = new FormData();

    //     formData.append("file", file);
    //     formData.append("upload_preset", uploadPreset);

    //     const response = await fetch(
    //         `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    //         {
    //             method: "POST",
    //             body: formData,
    //         }
    //     );

    //     const result = await response.json();

    //     if (!response.ok) {
    //         throw new Error(result.error?.message || "Image upload failed.");
    //     }

    //     return result.secure_url;
    // };

    // Save profile information
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!name.trim() || !email.trim()) {
            toast.error("Name and email are required.");
            return;
        }

        if (!session?.user) {
            toast.error("Please login first.");
            return;
        }

        setIsSaving(true);

        try {
            // let imageURL = session.user.image || "";

            // Upload image if a new file is selected
            // if (selectedFile) {
            //     imageURL = await uploadImage(selectedFile);
            // }

            // Update name and image
            const updateResult = await updateUser({
                name: name.trim(),  
                // ...(selectedFile ? { image: imageURL } : {}),
            });

            if (updateResult.error) {
                throw new Error(updateResult.error.message || "Profile update failed.");
            }

            // Change email separately
            // if (email.trim().toLowerCase() !== session.user.email.toLowerCase()) {
            //     const emailResult = await changeEmail({
            //         newEmail: email.trim(),
            //         callbackURL: "/profile",
            //     });

            //     if (emailResult.error) {
            //         throw new Error(emailResult.error.message || "Email change failed.");
            //     }

            //     toast.success("Profile updated. Please verify your new email address.");
            // } else {
            //     toast.success("Profile updated successfully!");
            // }

            router.push("/profile");
            router.refresh();

        } catch (error) {
            const message = error instanceof Error
                ? error.message
                : "Something went wrong.";

            toast.error(message);
        } finally {
            setIsSaving(false);
        }
    };

    if (isPending) {
        return (
            <div className="min-h-[60vh] flex justify-center items-center">
                <Loader2 className="animate-spin" size={32} />
            </div>
        );
    }

    if (!session?.user) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3">
                <p>Please login to edit your profile.</p>
                <button
                    onClick={() => router.push("/sign-in")}
                    className="btn btn-primary"
                >
                    Login
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto px-4 py-10">

            {/* Header */}
            <div className="mb-8">
                <button
                    onClick={() => router.push("/profile")}
                    className="btn btn-ghost btn-sm mb-4"
                >
                    <ArrowLeft size={17} />
                    Back to Profile
                </button>

                <h1 className="text-3xl font-bold">
                    Edit Profile
                </h1>

                <p className="text-base-content/60 mt-2">
                    Update your personal information and profile picture.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

                {/* Profile Image */}
                {/* <div className="card bg-base-100 border border-base-300 shadow-sm">
                    <div className="card-body items-center text-center">

                        <h2 className="card-title self-start mb-4">
                            Profile Picture
                        </h2>

                        <div className="relative">
                            <div className="avatar">
                                <div className="w-28 rounded-full ring ring-primary ring-offset-base-100 ring-offset-4">
                                    {image ? (
                                        <Image
                                            src={image}
                                            alt="Profile preview"
                                            width={112}
                                            height={112}
                                            unoptimized
                                            className="object-cover"
                                        />
                                    ) : (
                                        <div className="bg-base-300 flex items-center justify-center">
                                            <UserRound size={45} />
                                        </div>
                                    )}
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                className="absolute bottom-0 right-0 btn btn-circle btn-primary btn-sm"
                                aria-label="Change profile picture"
                            >
                                <Camera size={17} />
                            </button>
                        </div>

                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={handleImageChange}
                        />

                        <p className="text-sm text-base-content/60 mt-4">
                            JPG, PNG or WEBP. Maximum 5MB.
                        </p>

                        {selectedFile && (
                            <p className="text-xs text-success mt-1">
                                {selectedFile.name}
                            </p>
                        )}

                    </div>
                </div> */}

                {/* Personal Information */}
                <div className="card bg-base-100 border border-base-300 shadow-sm">
                    <div className="card-body">

                        <h2 className="card-title mb-5">
                            Personal Information
                        </h2>

                        {/* Name */}
                        <div className="form-control w-full">
                            <label className="label">
                                <span className="label-text font-semibold">
                                    Full Name
                                </span>
                            </label>

                            <label className="input input-bordered flex items-center gap-3 w-full">
                                <UserRound size={18} className="opacity-50" />

                                <input
                                    type="text"
                                    className="grow"
                                    placeholder="Enter your full name"
                                    value={name}
                                    onChange={(e) => setEditedName(e.target.value)}
                                    required
                                    maxLength={100}
                                />
                            </label>
                        </div>

                        {/* Email
                        <div className="form-control w-full mt-3">
                            <label className="label">
                                <span className="label-text font-semibold">
                                    Email Address
                                </span>
                            </label>

                            <label className="input input-bordered flex items-center gap-3 w-full">
                                <Mail size={18} className="opacity-50" />

                                <input
                                    type="email"
                                    className="grow"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEditedEmail(e.target.value)}
                                    required
                                />
                            </label>

                            <label className="label">
                                <span className="label-text-alt text-base-content/60">
                                    Changing your email requires verification.
                                </span>
                            </label>
                        </div> */}

                        {/* Current Email Status */}
                        <div className="alert mt-3">
                            <ShieldCheck size={20} />

                            <span className="text-sm">
                                Current email status:{" "}
                                <strong>
                                    {session.user.emailVerified
                                        ? "Verified"
                                        : "Not Verified"}
                                </strong>
                            </span>
                        </div>

                    </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col-reverse sm:flex-row justify-end gap-3">

                    <button
                        type="button"
                        onClick={() => router.push("/profile")}
                        className="btn btn-ghost"
                        disabled={isSaving}
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={isSaving}
                    >
                        {isSaving ? (
                            <>
                                <Loader2 className="animate-spin" size={18} />
                                Saving...
                            </>
                        ) : (
                            <>
                                <Save size={18} />
                                Save Changes
                            </>
                        )}
                    </button>

                </div>

            </form>
        </div>
    );
};

export default EditProfilePage;
