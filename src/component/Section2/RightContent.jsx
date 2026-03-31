import React from 'react'

const data = [
  { year: "2019", value: 41 },
  { year: "2020", value: 56 },
  { year: "2021", value: 71 },
  { year: "2022", value: 92 },
  { year: "2023F", value: 118 },
  { year: "2024F", value: 154 },
  { year: "2025F", value: 269 },
  { year: "2026F", value: 363 },
  { year: "FY 2027", value: 480 },
];

export default function RightContent() {
  const maxValue = Math.max(...data.map(d => d.value));

  return (
    <div className="w-full h-full relative flex items-end justify-between pl-22 pr-2 pb-1">

      {data.map((item, index) => {
        const height = (item.value / maxValue) * 320; // control height here

        return (
          <div key={index} className="flex flex-col items-center">

            {/* Value */}
            <span className="mb-2 text-sm text-gray-700">
              {item.value}
            </span>

            {/* Bar */}
            <div
              className="w-4 bg-black rounded-full transition-all duration-500"
              style={{ height: `${height}px` }}
            ></div>

            {/* Year */}
            <span className="mt-3 text-sm text-gray-500">
              {item.year}
            </span>

          </div>
        );
      })}

      {/* Bottom Line */}
      <div className="absolute bottom-1 left-15 right-15 h-[2px] bg-gray-100"></div>

      {/* CAGR Badge */}
      <div className="absolute top-8 left-80 -translate-x-1/2 bg-black text-white px-6 py-2 rounded-full text-sm">
        26,7% CAGR
      </div>

    </div>
  );
}

