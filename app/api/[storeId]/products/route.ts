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
        const {name, price,categoryId,sizeId,colorId,images,isFeatured,isArchived} = body;

        //what happens if we don't have enough information to create our store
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
        if(!images || !images.length){
            return new NextResponse("images is required", {status:400});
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

    const product = await prismadb.product.create({
        data:{name, price,categoryId,sizeId,colorId,isFeatured,isArchived, 
            images:{createMany:{data:[...images.map((image:{url:string}) => image)

            ]}},
             storeId:storeId,
         },
    }); // this is gonna create our store

    return NextResponse.json(product);
    }catch (error){
        console.log('[PRODUCTS_POST]',error);
        return new NextResponse("Internal error",{status:500});
    }
};
//our api is ready - why is this an api


export async function GET(
  req: Request,
  context: { params: Promise<{ storeId: string }> }
) {
    try{

        const {searchParams} = new URL(req.url);
        const categoryId = searchParams.get("categoryId") || undefined;
        const colorId = searchParams.get("colorId") || undefined;
        const sizeId = searchParams.get("sizeId") || undefined;
        const isFeatured = searchParams.get("isFeatured");

        const { params } = context;
        const { storeId } = await params;

        if (!storeId ){ 
            return new NextResponse("store id is required",{status:400})
        };

        const products = await prismadb.product.findMany({
            where: { 
                storeId,
                categoryId,
                colorId,
                sizeId,
                isFeatured: isFeatured ? true : undefined,
                isArchived: false
            },
            include :{
                images:true,
                category:true,
                color:true,
                size:true,
            },
            orderBy: {createdAt:'desc' }
    }); // this is gonna create our store

    return NextResponse.json(products);
    }catch (error){
        console.log('[PRODUCTS_GET]',error);
        return new NextResponse("Internal error",{status:500});
    }
}
//our api is ready - why is this an api