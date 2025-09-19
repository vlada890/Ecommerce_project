import { NextResponse } from "next/server";
import prismadb from "@/lib/prismadb";


export async function GET(req: Request, context: { params: Promise<{ sizeId: string }> }) {
    try {
        const { params } = context;
        const { sizeId } = await params;

        if(!sizeId){
            return new NextResponse("sizeId is required", {status:400});
        }
        const size = await prismadb.size.findUnique({
            where:{
                id:sizeId
            }
        });
        return NextResponse.json(size);
        
    }catch (error){
        console.log('[SIZE_GET]',error);
        return new NextResponse("Internal error",{status:500});
    }
};

export async function PATCH(req: Request, context: { params: Promise<{ storeId: string, sizeId: string }> }) {
    try {
        const { params } = context;
        const { storeId, sizeId } = await params;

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
        if(!sizeId){
            return new NextResponse("size id is required", {status:400});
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
        const size = await prismadb.size.updateMany({
            where:{
                id:sizeId,
            },
            data:{
            name,
            value,
            }
        });
        return NextResponse.json(size);
        
    }catch (error){
        console.log('[SIZE_PATCH]',error);
        return new NextResponse("Internal error",{status:500});
    }
};

export async function DELETE(req: Request, context: { params: Promise<{ storeId: string, sizeId: string }> }) {
    try {
        const { params } = context;
        const { storeId, sizeId } = await params;

        //const {userId} =await auth();
        const userId = "temp-user-123";

        if(!userId){
            return new NextResponse("unauthenicated", {status:401});
        }
        if(!sizeId){
            return new NextResponse("bbrd id is required", {status:400});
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
        const size = await prismadb.size.deleteMany({
            where:{
                id:sizeId,
            }
        });
        return NextResponse.json(size);
        
    }catch (error){
        console.log('[SIZE_DELETE]',error);
        return new NextResponse("Internal error",{status:500});
    }
};