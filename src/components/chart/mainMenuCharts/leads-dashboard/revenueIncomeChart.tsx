"use client";

import { useState } from "react";
// Dynamically import ReactApexChart with SSR disabled
const ReactApexChart = dynamic(() => import('react-apexcharts'), { ssr: false });
import { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";

const RevenueIncomeChart = () => {
  const [revenueIncome] = useState<{ options: ApexOptions; series: any[] }>({
    series: [
      {
        name: "Income",
        data: [40, 30, 45, 80, 85, 90, 80, 80, 80, 85, 20, 80],
      },
      {
        name: "Expenses",
        data: [60, 70, 55, 20, 15, 10, 20, 20, 20, 15, 80, 20],
      },
    ],
    options: {
      chart: {
        type: "bar",
        height: 230,
        stacked: true,
        toolbar: { show: false },
      },
      colors: ["#FF6F28", "#F8F9FA"],
      plotOptions: {
        bar: {
          borderRadius: 5,
          borderRadiusWhenStacked: "all",
          horizontal: false,
        },
      },
      xaxis: {
        categories: [
          "Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"
        ],
        labels: {
          style: { colors: "#6B7280", fontSize: "13px" },
        },
      },
      yaxis: {
        min: 0,
        max: 100,
        labels: {
          offsetX: -15,
          style: { colors: "#6B7280", fontSize: "13px" },
          formatter: (value: number) => `${value}K`,
        },
      },
      grid: {
        borderColor: "transparent",
        strokeDashArray: 5,
        padding: { left: -8 },
      },
      legend: { show: false },
      dataLabels: { enabled: false },
      tooltip: {
        y: {
          formatter: (val: number) => `${val / 10} k`,
        },
      },
      fill: { opacity: 1 },
      responsive: [
        {
          breakpoint: 480,
          options: {
            legend: {
              position: "bottom",
              offsetX: -10,
              offsetY: 0,
            },
          },
        },
      ],
    },
  });

  return (
    <div className="w-full">
      <ReactApexChart
        options={revenueIncome.options}
        series={revenueIncome.series}
        type="bar"
        height={230}
      />
    </div>
  );
};

export default RevenueIncomeChart;
