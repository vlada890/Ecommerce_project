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
        const {label, imageUrl} = body;

        //what happens if we don't have enough information to create our store
        if(!userId){
            return new NextResponse("unauthenicated", {status:401});
        }
        if(!label){
            return new NextResponse("laebl is required", {status:400});
        }
        if(!imageUrl){
            return new NextResponse("image url is required", {status:400});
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

    const billboard = await prismadb.billboard.create({
        data:{label,imageUrl, 
             storeId:storeId
         },
    }); // this is gonna create our store

    return NextResponse.json(billboard);
    }catch (error){
        console.log('[STORES_POST]',error);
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

        const billboards = await prismadb.billboard.findMany({
            where: { 
                storeId
            },
    }); // this is gonna create our store

    return NextResponse.json(billboards);
    }catch (error){
        console.log('[BILLBOARDS_GET]',error);
        return new NextResponse("Internal error",{status:500});
    }
}
//our api is ready - why is this an api