import { NextResponse } from "next/server";
import { auth } from '@clerk/nextjs/server';
import prismadb from "@/lib/prismadb";

export async function POST(
    req: Request,
){
    try{
        //const {userId} = await auth();
        const userId = "temp-user-123";
        const body = await req.json();
        const {name} = body;

        //what happens if we don't have enough information to create our store
        if (!userId){
            return new NextResponse("unauthoraized", {status:401});
        }
        if (!name){
            return new NextResponse("name is required", {status:400});
        }
    const store = await prismadb.store.create({
        data:{name,userId }
    }); // this is gonna create our store
    return NextResponse.json(store);
    }catch (error){
        console.log('[STORES_POST]',error);
        return new NextResponse("Internal error",{status:500});
    }
}
//our api is ready - why is this an api