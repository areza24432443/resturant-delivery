import { NextResponse } from "next/server"


export const GET =() => {
    return new NextResponse("Hello from categories API",{status:200})
}

export const POST =() => {
    return new NextResponse("Hello from categories API",{status:200})
}