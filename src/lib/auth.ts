import EmailVerificationPage from "@/Components/EmailVerification";
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";
import { Resend } from "resend";

const client = new MongoClient(process.env.MONGODB_URL as string);
const db = client.db("Bangla_news_i");
const resend = new Resend(process.env.RESEND_API_KEY as string);


export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL as string,
  database: mongodbAdapter(db, {
    client,
  }),
  
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
    github: {
      clientId: process.env.GITHUB_CLIENT_ID as string,
      clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
    }
  },
  emailAndPassword: {
    requireEmailVerification:true,
    enabled: true,
  },

  emailVerification:{
    sendVerificationEmail: async({user, url}) =>{
      void resend.emails.send({
        from: 'Acme <onboarding@resend.dev>',
        to: user.email,
        subject: 'Reset your password',
        react:EmailVerificationPage({url, name:user.name}),
      })
    },
    sendOnSignUp: true,
		autoSignInAfterVerification: true,
		expiresIn: 3600 //1 h
  },


})