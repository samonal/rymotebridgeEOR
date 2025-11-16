"use client";

import { useState } from "react";
import ReactApexChart from "react-apexcharts";
import { ApexOptions } from "apexcharts";

const DonutChart2 = () => {
  const [donutChart] = useState<{ series: number[]; options: ApexOptions }>({
    series: [25, 30, 10, 35],
    options: {
      chart: { type: "donut", height: 185 },
      labels: ["Paid", "Google", "Referals", "Campaigns"],
      colors: ["#FFC107", "#0C4B5E", "#AB47BC", "#FD3995"] as string[],
      plotOptions: {
        pie: {
          donut: {
            size: "60%",
            labels: {
              show: true,
              total: {
                show: true,
                label: "Google",
                formatter: () => "40%",
              },
            },
          },
        },
      },
      stroke: {
        lineCap: "round",
        show: true,
        width: 0,
      },
      legend: { show: false },
      dataLabels: { enabled: false },
    },
  });

  return (
    <div className="w-full">
      <ReactApexChart
        options={donutChart.options}
        series={donutChart.series}
        type="donut"
        height={185}
      />
    </div>
  );
};

export default DonutChart2;
