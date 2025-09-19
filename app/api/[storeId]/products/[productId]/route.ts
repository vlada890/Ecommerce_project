import { NextResponse } from "next/server";
import prismadb from "@/lib/prismadb";


export async function GET(req: Request, context: { params: Promise<{ productId: string }> }) {
    try {
        const { params } = context;
        const { productId } = await params;

        if(!productId){
            return new NextResponse("productId is required", {status:400});
        }
        const product = await prismadb.product.findUnique({
            where:{
                id:productId
            },
            include:{
                images:true,
                category:true,
                size:true,
                color:true,
            }
        });
        return NextResponse.json(product);
        
    }catch (error){
        console.log('[PRODUCT_GET]',error);
        return new NextResponse("Internal error",{status:500});
    }
};

export async function PATCH(req: Request, context: { params: Promise<{ storeId: string, productId: string }> }) {
    try {
        const { params } = context;
        const { storeId, productId } = await params;

        //const {userId} =await auth();
        const userId = "temp-user-123";
        const body = await req.json();
        const {name, price,categoryId,sizeId,colorId,images,isFeatured,isArchived} = body;

        if(!userId){
            return new NextResponse("unauthenicated", {status:401});
        }
        if(!name){
            return new NextResponse("name is required", {status:400});
        }
        if(!price){
            return new NextResponse("price is required", {status:400});
        }
        if(!categoryId){
            return new NextResponse("categoryId required", {status:400});
        }
        if(!sizeId){
            return new NextResponse("sizeId is required", {status:400});
        }
        if(!colorId){
            return new NextResponse("colorId is required", {status:400});
        }
        if(!productId){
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
        await prismadb.product.update({
            where:{
                id:productId,
            },
            data:{
                name, price,categoryId,sizeId,colorId,
                images:{deleteMany:{}},
                isFeatured,isArchived
            }
        });

        const product = await prismadb.product.update({
            where:{
                id: productId
            },
            data:{
                images:{
                    createMany:{
                        data:[...images.map((image: {url:string}) => image),]
                    }
                }
            }
        })
        return NextResponse.json(product);
        
    }catch (error){
        console.log('[PRODUCT_PATCH]',error);
        return new NextResponse("Internal error",{status:500});
    }
};

export async function DELETE(req: Request, context: { params: Promise<{ storeId: string, productId: string }> }) {
    try {
        const { params } = context;
        const { storeId, productId } = await params;

        //const {userId} =await auth();
        const userId = "temp-user-123";

        if(!userId){
            return new NextResponse("unauthenicated", {status:401});
        }
        if(!productId){
            return new NextResponse("productId is required", {status:400});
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


        const product = await prismadb.product.deleteMany({
            where:{
                id:productId,
            }
        });
        return NextResponse.json(product);
        
    }catch (error){
        console.log('[PRODUCT_DELETE]',error);
        return new NextResponse("Internal error",{status:500});
    }
};