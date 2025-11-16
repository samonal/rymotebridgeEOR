"use client";

import { useState } from "react";
// Dynamically import ReactApexChart with SSR disabled
const ReactApexChart = dynamic(() => import('react-apexcharts'), { ssr: false });
import { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";

const LeadsStageChart = () => {
  const [leadsStage] = useState<{ options: ApexOptions; series: any[] }>({
    series: [
      { name: "Income", data: [80, 40, 60, 40] },
      { name: "Expenses", data: [100, 100, 100, 100] },
    ],
    options: {
      chart: {
        type: "bar",
        height: 355,
        stacked: true,
        toolbar: { show: false },
      },
      colors: ["#FF6F28", "#F8F9FA"],
      plotOptions: {
        bar: {
          borderRadius: 5,
          borderRadiusWhenStacked: "all",
          horizontal: false,
          borderRadiusApplication: 'end',
        },
      },
      xaxis: {
        categories: ["Competitor", "Budget", "Unresponsie", "Timing"],
        labels: {
          style: { colors: "#6B7280", fontSize: "9px" },
        },
      },
      yaxis: {
        labels: {
          offsetX: -15,
          style: { colors: "#6B7280", fontSize: "10px" },
        },
      },
      grid: {
        borderColor: "#E5E7EB",
        strokeDashArray: 5,
      },
      legend: { show: false },
      dataLabels: { enabled: false },
      fill: { opacity: 1 },
      responsive: [
        {
          breakpoint: 480,
          options: { legend: { position: "bottom", offsetX: -10, offsetY: 0 } },
        },
      ],
    },
  });

  return (
    <div className="w-full">
      <ReactApexChart
        options={leadsStage.options}
        series={leadsStage.series}
        type="bar"
        height={355}
      />
    </div>
  );
};

export default LeadsStageChart;
