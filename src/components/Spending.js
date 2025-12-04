import { expenseData } from "@/data";
import React from "react";

function Spending() {
  const maxAmount = Math.max(...expenseData.map(d => d.amount));
  return (
    <section className="mt-5 bg-white p-5 sm:p-8 rounded-2xl">
      <h2 className="text-brown-950 text-[20px] sm:text-[22px] md:text-[25px] font-bold">
        Spending - Last 7 days
      </h2>
      <div className="grid h-60 border-b-2 border-red-100 grid-cols-7 gap-3 sm:gap-5 mt-12 sm:mt-16 pb-6 sm:pb-8">
        {expenseData.map((item, i) => {
          const height = (item.amount / maxAmount) * 100;


          return (
            <div key={i}
              className="flex w-full flex-col items-center justify-end gap-2"
            >
              <div className={`relative ${item.day === "wed" ? "bg-blue-300 hover:bg-blue-200" : " bg-red-500 hover:bg-red-300"} group w-full rounded-[5px] transition`}
               style={{ height: `${height}%` }}>
              <span className="hidden group-hover:flex absolute text-[8px] sm:text-[15px] w-full rounded-[5px] -top-8 sm:-top-12 bg-brown-950 text-white px-3 py-1.5 items-center justify-center">${item.amount}</span>
              </div>
              <p className="text-[12px] sm:text-[15px] text-brown-400">{item.day}</p>
            </div>
          );
        })}
      </div>
      <div className="flex items-center justify-between mt-6 sm:mt-8">
        <div>
          <p className="text-brown-400 text-[15px] ">Total this month</p>
          <h3 className="text-[30px] sm:text-[38px] text-brown-950 font-bold">$478.33</h3>
        </div>
        <div className="flex items-end flex-col">
          <span className="text-brown-950 font-bold text-[15px]">+2.4%</span>
          <p className="text-brown-400 text-[15px]">from last month</p>
        </div>
      </div>
    </section>
  );
}

export default Spending;
