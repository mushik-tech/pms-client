import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  FaPlus,
  FaFilter,
  FaRegCalendarAlt,
  FaBoxOpen,
  FaShippingFast,
  FaCheckCircle,
  FaUsers,
  FaExclamationTriangle,
} from "react-icons/fa";
import { HiOutlineDotsHorizontal } from "react-icons/hi";
import { FiEdit3 } from "react-icons/fi";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const AdminDashboardHome = () => {
  const axiosSecure = useAxiosSecure();
  const [chartType, setChartType] = useState("income");

  // 1. Fetch Top Cards Data
  const { data: topStats = {} } = useQuery({
    queryKey: ["admin-top-stats"],
    queryFn: async () => {
      const res = await axiosSecure.get("/admin/stats/top-cards");
      return res.data;
    },
  });

  // 2. Fetch Chart Data
  const { data: chartData = [] } = useQuery({
    queryKey: ["admin-chart-stats"],
    queryFn: async () => {
      const res = await axiosSecure.get("/admin/stats/income-packages-chart");
      return res.data;
    },
  });

  // 3. Fetch Shipping Reports
  const { data: reports = [] } = useQuery({
    queryKey: ["admin-shipping-reports"],
    queryFn: async () => {
      const res = await axiosSecure.get("/admin/shipping-reports-all");
      return res.data;
    },
  });

  // 4. Fetch Alerts & Invoices
  const { data: extraStats = {} } = useQuery({
    queryKey: ["admin-extra-stats"],
    queryFn: async () => {
      const res = await axiosSecure.get("/admin/stats/alerts-invoices");
      return res.data;
    },
  });

  return (
    <div className="bg-base-100 min-h-screen p-4 md:p-8 font-sans text-[#113230]">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-bold">Dashboard Overview</h1>
          <p className="text-gray-500 text-sm mt-1">
            Real-time system data across all shipments.
          </p>
        </div>
        <button className="bg-[#D9F96B] text-[#113230] font-bold py-3 px-6 rounded-xl flex items-center gap-2 shadow-sm">
          <FaPlus size={14} /> Create Shipment
        </button>
      </div>

      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {[
          {
            label: "New Packages",
            val: topStats.newPackages,
            icon: <FaBoxOpen />,
          },
          {
            label: "Ready for Shipping",
            val: topStats.readyShipping,
            icon: <FaShippingFast />,
          },
          {
            label: "Completed",
            val: topStats.completed,
            icon: <FaCheckCircle />,
          },
          { label: "New Clients", val: topStats.newClients, icon: <FaUsers /> },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-base-300 p-6 rounded-2xl flex items-center gap-5 border border-gray-100"
          >
            <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-gray-400">
              {item.icon}
            </div>
            <div>
              <p className="text-gray-400 text-xs font-semibold mb-1">
                {item.label}
              </p>
              <h3 className="text-2xl font-black">{item.val || 0}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Statistics Chart */}
      <div className="bg-white p-8 rounded-2xl border border-gray-300 mb-10 shadow-lg">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-xl font-bold">Shipment Statistics</h2>
          <div className="flex items-center gap-4">
            <div className="bg-gray-100 p-1 rounded-full flex gap-1">
              {["income", "packages"].map((type) => (
                <button
                  key={type}
                  onClick={() => setChartType(type)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold capitalize ${chartType === type ? "bg-[#D9F96B]" : "text-gray-400"}`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#D9F96B" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#D9F96B" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#F0F0F0"
              />
              <XAxis dataKey="_id" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip />
              <Area
                type="monotone"
                dataKey={chartType}
                stroke="#D9F96B"
                strokeWidth={3}
                fill="url(#chartGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Reports Table */}
      <div className="bg-base-300 shadow-lg p-8 rounded-2xl border border-gray-300 mb-10 overflow-hidden">
        <h2 className="text-xl font-bold mb-8">Shipping Reports</h2>
        <div className="overflow-x-auto border border-gray-300">
          <table className="table w-full table-zebra">
            <thead className="text-gray-400 text-[10px] uppercase">
              <tr>
                <th>ID</th>
                <th>Client</th>
                <th>Date</th>
                <th>Weight</th>
                <th>Price</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody className="text-xs">
              {reports.map((row) => (
                <tr key={row._id} className="hover:bg-gray-50">
                  <td className="text-gray-400">{row.trackingId}</td>
                  <td className="font-bold">{row.receiverName}</td>
                  <td>{new Date(row.createdAt).toLocaleDateString()}</td>
                  <td>{row.parcelWeight} kg</td>
                  <td className="font-bold">৳{row.cost}</td>
                  <td>
                    <span
                      className={`px-4 py-1.5 rounded-full text-[10px] font-bold ${
                        row.deliveryStatus === "parcel_delivered"
                          ? "bg-[#E5F9E0] text-green-600"
                          : "bg-blue-50 text-blue-500"
                      }`}
                    >
                      {row.deliveryStatus}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Late Invoices */}
        <div className="bg-base-200 p-8 rounded-2xl border border-gray-300 shadow-lg">
          <h2 className="text-xl font-bold mb-6">Late Invoices</h2>
          <div className="space-y-4">
            {extraStats.lateInvoices?.map((inv) => (
              <div
                key={inv._id}
                className="flex justify-between text-xs py-2 border-b border-gray-50"
              >
                <span className="text-gray-400">{inv.trackingId}</span>
                <span className="font-bold">৳{inv.cost}</span>
                <span className="text-gray-400">
                  {new Date(inv.createdAt).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Shipment Alerts */}
        <div className="bg-base-200 shadow-lg p-8 rounded-2xl border border-gray-300">
          <h2 className="text-xl font-bold mb-6">Shipment Alerts</h2>
          <div className="bg-gray-50 rounded-2xl p-6 flex justify-around mb-6">
            <div className="text-center">
              <p className="text-2xl font-black text-red-500">
                {extraStats.damagedCount || 0}
              </p>
              <p className="text-[10px] font-bold text-gray-400">Damaged</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-black text-[#113230]">
                {extraStats.delayedCount || 0}
              </p>
              <p className="text-[10px] font-bold text-gray-400">Delayed</p>
            </div>
          </div>
          <div className="flex gap-4 items-center">
            <div className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center text-red-400">
              <FaExclamationTriangle size={14} />
            </div>
            <div>
              <h4 className="text-sm font-bold">System Alert</h4>
              <p className="text-[10px] text-gray-400">
                Check detailed reports for damaged shipments.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardHome;
