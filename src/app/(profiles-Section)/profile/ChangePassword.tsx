"use client";

import { useState } from "react";
import { Eye, EyeOff, LockKeyhole, ShieldCheck } from "lucide-react";
import { Button, Description, Label, TextField, InputGroup } from "@heroui/react";
import Link from "next/link";
export default function ChangePassword() {
    const [isCurrentVisible, setIsCurrentVisible] = useState(false);
    const [isNewVisible, setIsNewVisible] = useState(false);
    const [isConfirmVisible, setIsConfirmVisible] = useState(false);

    return (
        <section className="w-full space-y-6 mt-7 shadow-2xl px-7 py-4 rounded-2xl">
            {/* Header */}
            <div className="flex items-start gap-3">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <LockKeyhole className="size-5" />
                </div>

                <div>
                    <h2 className="text-lg font-semibold tracking-tight">
                        Change Password
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Update your password to keep your account secure.
                    </p>
                </div>
            </div>

            {/* Form */}
            <div className="space-y-5">

                {/* Current Password */}
                <TextField isRequired name="currentPassword">
                    <Label>Current Password</Label>

                    <InputGroup>
                        <InputGroup.Input
                            type={isCurrentVisible ? "text" : "password"}
                            placeholder="Enter current password"
                        />

                        <InputGroup.Suffix className="pe-1">
                            <Button
                                isIconOnly
                                size="sm"
                                variant="ghost"
                                aria-label="Toggle current password visibility"
                                onPress={() => setIsCurrentVisible(!isCurrentVisible)}
                            >
                                {isCurrentVisible
                                    ? <EyeOff className="size-4 text-muted-foreground" />
                                    : <Eye className="size-4 text-muted-foreground" />
                                }
                            </Button>
                        </InputGroup.Suffix>
                    </InputGroup>
                </TextField>

                {/* New Password */}
                <TextField
                    isRequired
                    minLength={8}
                    name="newPassword"
                    validate={(value) => {
                        if (value.length < 8)
                            return "At least 8 characters required";

                        if (!/[A-Z]/.test(value))
                            return "At least one uppercase letter required";

                        if (!/[0-9]/.test(value))
                            return "At least one number required";

                        return null;
                    }}
                >
                    <Label>New Password</Label>

                    <InputGroup>
                        <InputGroup.Input
                            type={isNewVisible ? "text" : "password"}
                            placeholder="Enter new password"
                        />

                        <InputGroup.Suffix className="pe-1">
                            <Button
                                isIconOnly
                                size="sm"
                                variant="ghost"
                                aria-label="Toggle new password visibility"
                                onPress={() => setIsNewVisible(!isNewVisible)}
                            >
                                {isNewVisible
                                    ? <EyeOff className="size-4 text-muted-foreground" />
                                    : <Eye className="size-4 text-muted-foreground" />
                                }
                            </Button>
                        </InputGroup.Suffix>
                    </InputGroup>

                    <Description>
                        Minimum 8 characters, 1 uppercase letter and 1 number.
                    </Description>
                </TextField>

                {/* Confirm Password */}
                <TextField
                    isRequired
                    name="confirmPassword"
                >
                    <Label>Confirm New Password</Label>

                    <InputGroup>
                        <InputGroup.Input
                            type={isConfirmVisible ? "text" : "password"}
                            placeholder="Confirm new password"
                        />

                        <InputGroup.Suffix className="pe-1">
                            <Button
                                isIconOnly
                                size="sm"
                                variant="ghost"
                                aria-label="Toggle confirm password visibility"
                                onPress={() => setIsConfirmVisible(!isConfirmVisible)}
                            >
                                {isConfirmVisible
                                    ? <EyeOff className="size-4 text-muted-foreground" />
                                    : <Eye className="size-4 text-muted-foreground" />
                                }
                            </Button>
                        </InputGroup.Suffix>
                    </InputGroup>

                    <Description>
                        Re-enter your new password.
                    </Description>
                </TextField>
            </div>

            {/* Security Notice */}
            <div className="flex items-start gap-3 rounded-xl border bg-muted/30 p-4">
                <ShieldCheck className="mt-0.5 size-5 shrink-0 text-muted-foreground" />

                <div>
                    <p className="text-sm font-medium">
                        Keep your account secure
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        Use a strong password that you don&apos;t use on other websites.
                    </p>
                </div>
            </div>

            {/* Action */}
            <div className="flex justify-between">
                <Link
                    href="/forgot-password"
                    className="text-sm font-medium text-primary transition-colors hover:underline"
                >
                    Forgot password?
                </Link>
                <Button type="submit" className="min-w-36">
                    Update Password
                </Button>
            </div>

        </section>
    );
}
