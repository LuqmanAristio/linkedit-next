"use client";

import { CardDashboard } from "@/components/card/card";
import { columns } from "@/components/table/columnProfile";
import { DataTable } from "@/components/table/data-table";
 
import { decodeJWT } from "@/helper/decrypt";
import { fetchProfiles, Profile } from "@/libs/api/getProfiles";
import { useUserStore } from "@/stores/userStores";
import { useEffect, useState } from "react";

const Dashboard = () => {
   const user = useUserStore((state) => state.user);
   const [profile, setProfile] = useState<Profile[]>([]);
 
   useEffect(() => {
     const token = getCookie("authToken");
     if (!token) return;
 
     const decoded = decodeJWT(token);
     const userId = decoded?.user_id;
 
     if (userId) {
       fetchProfiles(userId, token)
         .then((profile) => setProfile([profile]))
         .catch((err) => {
           console.error("❌ Failed to load user profile:", err);
         });
     }
   }, []);
 
   useEffect(() => {
     console.log(profile);
   }, [profile]);
 
   const getCookie = (name: string): string | null => {
     const value = `; ${document.cookie}`;
     const parts = value.split(`; ${name}=`);
     if (parts.length === 2) return parts.pop()?.split(";").shift() || null;
     return null;
   };
 
   return (
     <div>
       <CardDashboard className="mt-6">
         <h1>Welcome, {user?.name}</h1>
 
         <div>
           <DataTable columns={columns} data={profile} />
         </div>
       </CardDashboard>
     </div>
   );
}

export default Dashboard;
