import {auth} from "@clerk/nextjs/server";
import {redirect} from "next/navigation";
import prismadb from "@/lib/prismadb";
import Navbar from "@/components/navbar";

export default async function DashboardLayout({children,params}:
    {children: React.ReactNode;
     params: Promise<{storeId: string}>;
    }
) {




    //const {userId} = await auth();
    const userId = "temp-user-123";
    if(!userId) {
        redirect('/sign-in');
    }


    const {storeId} = await params;
    const store = await prismadb.store.findFirst({
        where:{
        id : storeId,
        userId}
    });
    if (!store){
        redirect('/');
    }
    return (
        <>
        <Navbar />
        <div>This will be a navbar</div>
        {children}
        </>
    );
};