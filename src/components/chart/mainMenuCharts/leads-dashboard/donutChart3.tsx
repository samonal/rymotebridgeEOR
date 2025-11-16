"use client";

import { useState } from "react";
import ReactApexChart from "react-apexcharts";
import { ApexOptions } from "apexcharts";

const DonutChart3 = () => {
  const [donutChart] = useState<{ series: number[]; options: ApexOptions }>({
    series: [15, 10, 5, 10, 60],
    options: {
      chart: { type: "donut", height: 167 },
      labels: ["Paid", "Google", "Referals", "Campaigns", "Campaigns"],
      colors: ["#F26522", "#FFC107", "#E70D0D", "#1B84FF", "#0C4B5E"],
      plotOptions: {
        pie: {
          donut: {
            size: "60%",
            labels: {
              show: true,
              total: {
                show: true,
                label: "Leads",
                formatter: () => "589",
              },
            },
          },
        },
      },
      dataLabels: { enabled: false },
      legend: { show: false },
    },
  });

  return (
    <div className="w-full">
      <ReactApexChart
        options={donutChart.options}
        series={donutChart.series}
        type="donut"
        height={167}
      />
    </div>
  );
};

export default DonutChart3;
