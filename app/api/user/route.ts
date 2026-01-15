import { auth } from "@/auth/auth";
import { NextResponse } from "next/server";

export const GET = async() => {
    const session = await auth();
    console.log(session);
    return NextResponse.json(session); 
}