"use client";

import dynamic from "next/dynamic";

const LeadsGridComponent = dynamic(() => import("@/components/crm/leads/leadsGrid"), { ssr: false });

export default function LeadsGrid(){
    return(
        <><LeadsGridComponent/></>
    )
}