"use client";

import { Heading } from "@/components/ui/heading";
import { Separator } from "@radix-ui/react-separator";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useParams,useRouter } from "next/navigation";
import { Billboard } from "@prisma/client";
import { SizesColumn,columns } from "./columns";
import { DataTable } from "@/components/ui/data-table";
import { ApiList } from "@/components/ui/api-list";

interface SizesClientProps {
    data: SizesColumn[]
}

export const SizesClient :React.FC<SizesClientProps> = ({
    data
}) => {
    const router = useRouter();
    const params = useParams();
    return (
        <>
            <div className="flex items-center justify-between">
                <Heading 
                title={`Sizes (${data.length})`}
                description="manage Sizes of your store"
                />
                <Button onClick={()=> router.push(`/${params.storeId}/sizes/new`)}>
                    <Plus className="mr-2 h-4 w-4"/>
                    Add new
                </Button>
            </div>
            <Separator />
            <DataTable searchKey="name" columns={columns} data={data} />
            <Heading title="API" description="api calls for sizes" />
            <Separator />
            <ApiList entityIdName="sizeId" entityName="sizes" />
        </>
    )
}