import { BillboardClient } from "./components/client";
import prismadb from "@/lib/prismadb";
import { BillboardColumn } from "./components/columns";
import { format } from "date-fns";

const BillboardsPage = async ({
    params
}: {params:Promise<{ storeId: string }> }) => {
     const { storeId } = await params;
        const billboards =await prismadb.billboard.findMany({
            where:{storeId:storeId},
            orderBy: {createdAt:'desc'}
        });


        const formattedBillboards: BillboardColumn[] = billboards.map((item)=>({
            id:item.id,
            label: item.label,
            createdAt:format(item.createdAt,"MMMM do, yyyy")
        }))

    return (
        <div className="flex-col">
            <div className="flex-1 space-y pt-6 p-8">
                <BillboardClient data={formattedBillboards}/>
            </div>
        </div>
    );
}
export default BillboardsPage;