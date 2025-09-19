import { NextResponse } from "next/server";
import prismadb from "@/lib/prismadb";


export async function GET(req: Request, context: { params: Promise<{ billboardId: string }> }) {
    try {
        const { params } = context;
        const { billboardId } = await params;

        if(!billboardId){
            return new NextResponse("bbrd id is required", {status:400});
        }
        const billboard = await prismadb.billboard.findUnique({
            where:{
                id:billboardId
            }
        });
        return NextResponse.json(billboard);
        
    }catch (error){
        console.log('[BILLBOARD_GET]',error);
        return new NextResponse("Internal error",{status:500});
    }
};

export async function PATCH(req: Request, context: { params: Promise<{ storeId: string, billboardId: string }> }) {
    try {
        const { params } = context;
        const { storeId, billboardId } = await params;

        //const {userId} =await auth();
        const userId = "temp-user-123";
        const body = await req.json();
        const {label,imageUrl} = body;

        if(!userId){
            return new NextResponse("unauthenicated", {status:401});
        }
        if(!label){
            return new NextResponse("laebl is required", {status:400});
        }
        if(!imageUrl){
            return new NextResponse("image url is required", {status:400});
        }
        if(!billboardId){
            return new NextResponse("bbrd is required", {status:400});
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
        const billboard = await prismadb.billboard.updateMany({
            where:{
                id:billboardId,
            },
            data:{
                label,
                imageUrl
            }
        });
        return NextResponse.json(billboard);
        
    }catch (error){
        console.log('[BILLBOARDS_PATCH]',error);
        return new NextResponse("Internal error",{status:500});
    }
};

export async function DELETE(req: Request, context: { params: Promise<{ storeId: string, billboardId: string }> }) {
    try {
        const { params } = context;
        const { storeId, billboardId } = await params;

        //const {userId} =await auth();
        const userId = "temp-user-123";

        if(!userId){
            return new NextResponse("unauthenicated", {status:401});
        }
        if(!billboardId){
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


        const billboard = await prismadb.billboard.deleteMany({
            where:{
                id:billboardId,
            }
        });
        return NextResponse.json(billboard);
        
    }catch (error){
        console.log('[BILLBOARD_DELETE]',error);
        return new NextResponse("Internal error",{status:500});
    }
};