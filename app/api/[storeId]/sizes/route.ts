import { NextResponse } from "next/server";
import { auth } from '@clerk/nextjs/server';
import prismadb from "@/lib/prismadb";

export async function POST(req: Request, context: { params: Promise<{ storeId: string }> }) {
    const { params } = context;
    const { storeId } = await params;

    try{
        //const {userId} = await auth();
        const userId = "temp-user-123";
        const body = await req.json();
        const {name , value} = body;

        //what happens if we don't have enough information to create our store
        if(!userId){
            return new NextResponse("unauthenicated", {status:401});
        }
        if(!name){
            return new NextResponse("name is required", {status:400});
        }
        if(!value){
            return new NextResponse("value is required", {status:400});
        }
        if (!storeId ){ return new NextResponse("store id is required",{status:400})};

        const storeByUserId = await prismadb.store.findFirst ({
            where: {
                id: storeId,
                userId
            }
        });
        if(!storeByUserId) {
            return new NextResponse("unauthorized",{status:403});
        }

    const size = await prismadb.size.create({
        data:{name , value, 
             storeId:storeId
         },
    }); // this is gonna create our store

    return NextResponse.json(size);
    }catch (error){
        console.log('[SIZES_POST]',error);
        return new NextResponse("Internal error",{status:500});
    }
};
//our api is ready - why is this an api


export async function GET(
  req: Request,
  context: { params: Promise<{ storeId: string }> }
) {
    try{
        const { params } = context;
        const { storeId } = await params;

        if (!storeId ){ 
            return new NextResponse("store id is required",{status:400})
        };

        const sizes = await prismadb.size.findMany({
            where: { 
                storeId
            },
    }); // this is gonna create our store

    return NextResponse.json(sizes);
    }catch (error){
        console.log('[SIZES_GET]',error);
        return new NextResponse("Internal error",{status:500});
    }
}
//our api is ready - why is this an api