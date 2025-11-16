"use client";

import dynamic from "next/dynamic";

const LeafletComponent = dynamic(() => import("@/components/uiInterface/map/leaflet"), { ssr: false });

export default function MapLeaflet(){
    return(
        <>
        <LeafletComponent/>
        </>
    )
}