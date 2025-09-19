import { NextResponse } from "next/server";
import prismadb from "@/lib/prismadb";


export async function GET(req: Request, context: { params: Promise<{ categoryId: string }> }) {
    try {
        const { params } = context;
        const { categoryId } = await params;

        if(!categoryId){
            return new NextResponse("category id is required", {status:400});
        }
        const category = await prismadb.category.findUnique({
            where:{
                id:categoryId
            }
        });
        return NextResponse.json(category);
        
    }catch (error){
        console.log('[CATEGORY_GET]',error);
        return new NextResponse("Internal error",{status:500});
    }
};

export async function PATCH(req: Request, context: { params: Promise<{ storeId: string, categoryId: string }> }) {
    try {
        const { params } = context;
        const { storeId, categoryId } = await params;

        //const {userId} =await auth();
        const userId = "temp-user-123";
        const body = await req.json();
        const {name,billboardId} = body;

        if(!userId){
            return new NextResponse("unauthenicated", {status:401});
        }
        if(!name){
            return new NextResponse("naem is required", {status:400});
        }
        if(!billboardId){
            return new NextResponse("billboardId is required", {status:400});
        }
        if(!categoryId){
            return new NextResponse("categoryId is required", {status:400});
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
        const category = await prismadb.category.updateMany({
            where:{
                id:categoryId,
            },
            data:{
                name,
                billboardId
            }
        });
        return NextResponse.json(category);
        
    }catch (error){
        console.log('[CATEGORY_PATCH]',error);
        return new NextResponse("Internal error",{status:500});
    }
};

export async function DELETE(req: Request, context: { params: Promise<{ storeId: string, categoryId: string }> }) {
    try {
        const { params } = context;
        const { storeId, categoryId } = await params;

        //const {userId} =await auth();
        const userId = "temp-user-123";

        if(!userId){
            return new NextResponse("unauthenicated", {status:401});
        }
        if(!categoryId){
            return new NextResponse("categoryId is required", {status:400});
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
        const category = await prismadb.category.deleteMany({
            where:{
                id:categoryId,
            }
        });
        return NextResponse.json(category);
        
    }catch (error){
        console.log('[CATEGORY_DELETE]',error);
        return new NextResponse("Internal error",{status:500});
    }
};