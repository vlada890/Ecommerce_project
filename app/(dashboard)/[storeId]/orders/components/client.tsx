"use client";

import { Heading } from "@/components/ui/heading";
import { Separator } from "@radix-ui/react-separator";
import { useParams,useRouter } from "next/navigation";
import { OrderColumn,columns } from "./columns";
import { DataTable } from "@/components/ui/data-table";

interface OrderClientProps {
    data: OrderColumn[]
}

export const OrderClient :React.FC<OrderClientProps> = ({
    data
}) => {
    const router = useRouter();
    const params = useParams();
    return (
        <>
            <Heading 
           title={`Billboards (${data.length})`}
            description="manage orders of your store"
            />
            <Separator />
            <DataTable searchKey="products" columns={columns} data={data} />
        </>
    )
}