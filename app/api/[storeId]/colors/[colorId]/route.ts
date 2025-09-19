import { NextResponse } from "next/server";
import prismadb from "@/lib/prismadb";


export async function GET(req: Request, context: { params: Promise<{ colorId: string }> }) {
    try {
        const { params } = context;
        const { colorId } = await params;

        if(!colorId){
            return new NextResponse("colorId is required", {status:400});
        }
        const color = await prismadb.color.findUnique({
            where:{
                id:colorId
            }
        });
        return NextResponse.json(color);
        
    }catch (error){
        console.log('[COLOR_GET]',error);
        return new NextResponse("Internal error",{status:500});
    }
};

export async function PATCH(req: Request, context: { params: Promise<{ storeId: string, colorId: string }> }) {
    try {
        const { params } = context;
        const { storeId, colorId } = await params;

        //const {userId} =await auth();
        const userId = "temp-user-123";
        const body = await req.json();
        const {name,value} = body;

        if(!userId){
            return new NextResponse("unauthenicated", {status:401});
        }
        if(!name){
            return new NextResponse("name is required", {status:400});
        }
        if(!value){
            return new NextResponse("value is required", {status:400});
        }
        if(!colorId){
            return new NextResponse("color id is required", {status:400});
        }
        const storeByUserId = await prismadb.store.findFirst({
            where:{
                id: storeId,
                userId
            }
        });
        if (!storeByUserId){
            return new NextResponse("unauthorized", {status:403});

        }
        const color = await prismadb.color.updateMany({
            where:{
                id:colorId,
            },
            data:{
            name,
            value,
            }
        });
        return NextResponse.json(color);
        
    }catch (error){
        console.log('[COLOR_PATCH]',error);
        return new NextResponse("Internal error",{status:500});
    }
};

export async function DELETE(req: Request, context: { params: Promise<{ storeId: string, colorId: string }> }) {
    try {
        const { params } = context;
        const { storeId, colorId } = await params;

        //const {userId} =await auth();
        const userId = "temp-user-123";

        if(!userId){
            return new NextResponse("unauthenicated", {status:401});
        }
        if(!colorId){
            return new NextResponse("color id is required", {status:400});
        }
        const storeByUserId = await prismadb.store.findFirst({
            where:{
                id: storeId,
                userId
            }
        });
        if (!storeByUserId){
            return new NextResponse("unauthorized", {status:403});

        }
        const color = await prismadb.color.deleteMany({
            where:{
                id:colorId,
            }
        });
        return NextResponse.json(color);
        
    }catch (error){
        console.log('[COLOR_DELETE]',error);
        return new NextResponse("Internal error",{status:500});
    }
};