import { createAuthClient } from "better-auth/react";

export const authClent = createAuthClient({
    baseURL: process.env.BETTER_AUTH_URL,
})

export const {
     signIn, 
    signUp, 
    signOut,
    updateUser,
    changeEmail,
    changePassword,
    sendVerificationEmail,  
    useSession } = createAuthClient()