import { ProductClient } from "./components/client";
import prismadb from "@/lib/prismadb";
import { ProductColumn } from "./components/columns";
import { format } from "date-fns";
import { formatter } from "@/lib/utils";

const ProductsPage = async ({
    params
}: {params:Promise<{ storeId: string }> }) => {
     const { storeId } = await params;

        const products =await prismadb.product.findMany({
            where:{storeId:storeId},
            orderBy: {createdAt:'desc'},
            include:{
                category:true,size:true,color:true,
            },
        });


        const formattedProducts: ProductColumn[] = products.map((item)=>({
            id:item.id,
            name: item.name,
            isFeatured: item.isFeatured,
            isArchived: item.isArchived,
            price: formatter.format(item.price.toNumber()),
            category: item.category.name,
            size : item.size.name,
            color: item.color.value,
            createdAt:format(item.createdAt,"MMMM do, yyyy")
        }))

    return (
        <div className="flex-col">
            <div className="flex-1 space-y pt-6 p-8">
                <ProductClient data={formattedProducts}/>
            </div>
        </div>
    );
}
export default ProductsPage;