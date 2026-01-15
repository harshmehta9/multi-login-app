import NextAuth from "next-auth";
import Google from "next-auth/providers/google";


export const {handlers, auth, signIn, signOut} = NextAuth({
    providers: [
        Google({
            clientId: process.env.CLIENT_ID as string,
            clientSecret: process.env.CLIENT_SECRET as string,
        }),
    ],
    secret: "kasjdfljwoiejoijeoifje"
})