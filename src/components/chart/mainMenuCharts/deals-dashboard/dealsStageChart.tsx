"use client";

import dynamic from "next/dynamic";
import { ApexOptions } from "apexcharts";
import { useState } from "react";

// Dynamically import ApexCharts to avoid SSR issues
const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

interface DealsStageOptions extends ApexOptions {}

export default function DealsStageChart() {
  const [deals_stage] = useState<DealsStageOptions>({
    chart: {
      height: 310,
      type: "bar",
      stacked: true,
      toolbar: { show: false },
    },
    colors: ["#FF6F28", "#F8F9FA"],
    responsive: [
      {
        breakpoint: 480,
        options: {
          legend: { position: "bottom", offsetX: -10, offsetY: 0 },
        },
      },
    ],
    plotOptions: {
      bar: {
        borderRadius: 5,
        horizontal: false,
        dataLabels: {
          position: 'top',
        },
      },
    },
    series: [
      { name: "Income", data: [80, 40, 100, 20] },
      { name: "Expenses", data: [100, 100, 100, 100] },
    ],
    xaxis: {
      categories: ["Inpipeline", "Follow Up", "Schedule", "Conversion"],
      labels: { style: { colors: "#6B7280", fontSize: "13px" } },
    },
    yaxis: {
      labels: { offsetX: -15, style: { colors: "#6B7280", fontSize: "13px" } },
    },
    grid: {
      borderColor: "#E5E7EB",
      strokeDashArray: 5,
    },
    legend: { show: false },
    dataLabels: { enabled: false },
    fill: { opacity: 1 },
  });

  return (
    <div className="w-full">
      <ReactApexChart
        options={deals_stage}
        series={deals_stage.series as ApexOptions["series"]}
        type="bar"
        height={310}
      />
    </div>
  );
}
