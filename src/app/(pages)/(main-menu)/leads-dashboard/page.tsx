"use client";

import dynamic from "next/dynamic";

const LeadsDasboardComponent = dynamic(() => import("@/components/mainMenu/leadsDashboard"), { ssr: false });

export default function LeadsDashboard(){
    return(
        <><LeadsDasboardComponent/></>
    )
}