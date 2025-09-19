
import {auth} from "@clerk/nextjs/server";
import {redirect} from "next/navigation";
import prismadb from "@/lib/prismadb";

export default async function SetupLayout({children}:
    {children: React.ReactNode;}) 
    {
        //const {userId} = await auth();
    
    const userId = "temp-user-123";
    if(!userId) {
        redirect('/sign-in');
    }

    const store = await prismadb.store.findFirst({
        where:{userId}
    });
        // Debug: Let's see what we found
    console.log("Found store:", store);
    
    if (store){
        const redirectUrl = `${store.id}`;
        console.log("About to redirect to:", redirectUrl);
        console.log("Store ID is:", store.id);
        console.log("Redirect URL length:", redirectUrl.length);
        console.log("Redirect URL characters:", redirectUrl.split('').map(c => `'${c}' (${c.charCodeAt(0)})`));
        redirect(redirectUrl);
    }
 
    return (
        <>
        {children}
        </>
    );
};