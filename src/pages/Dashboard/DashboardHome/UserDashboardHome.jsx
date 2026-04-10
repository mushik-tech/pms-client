import React from "react";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import useAuth from "../../../hooks/useAuth";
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
  FaEllipsisV,
  FaBoxOpen,
  FaTruck,
  FaCheckDouble,
  FaExclamationTriangle,
  FaRegCalendarAlt,
} from "react-icons/fa";
import { MdOutlinePayment, MdOutlineLocalShipping } from "react-icons/md";
import { Link } from "react-router";

const UserDashboardHome = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const { data: stats = {} } = useQuery({
    queryKey: ["user-stats", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get("/users/stats/overview");
      return res.data;
    },
  });

  const { data: reports = [] } = useQuery({
    queryKey: ["shipping-reports", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get("/users/shipping-reports");
      return res.data;
    },
  });

  const { data: chartData = [] } = useQuery({
    queryKey: ["chart-data", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get("/users/stats/chart");
      return res.data;
    },
  });

  return (
    <div className="p-6 bg-base-100 rounded-2xl shadow-md min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-[#113230]">
            Dashboard Overview
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Access all your data and information from anywhere.
          </p>
        </div>
        <Link to={'/send-parcel'} className="flex items-center gap-2 bg-[#C8F35B] hover:bg-[#b5df4c] text-[#113230] font-bold py-3 px-6 rounded-xl shadow-sm">
          <FaPlus /> Add Parcel
        </Link>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-8">
        {[
          { label: "To Pay", val: stats.toPay, icon: <MdOutlinePayment /> },
          {
            label: "Ready Pick UP",
            val: stats.readyPickup,
            icon: <FaBoxOpen />,
          },
          { label: "In Transit", val: stats.inTransit, icon: <FaTruck /> },
          {
            label: "Ready to Deliver",
            val: stats.readyDeliver,
            icon: <MdOutlineLocalShipping />,
          },
          { label: "Delivered", val: stats.delivered, icon: <FaCheckDouble /> },
        ].map((item, idx) => (
          <div
            key={idx}
            className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center"
          >
            <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 mb-2 border border-gray-100">
              {item.icon}
            </div>
            <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">
              {item.label}
            </p>
            <h3 className="text-2xl font-black text-[#113230]">
              {item.val || 0}
            </h3>
          </div>
        ))}
      </div>

      {/* Overall Statistics Chart */}
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 mb-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-[#113230]">
            Overall Statistics
          </h2>
          <div className="flex items-center gap-2 text-sm text-gray-500 bg-gray-50 px-3 py-1 rounded-lg border border-gray-100">
            <FaRegCalendarAlt /> This Week
          </div>
        </div>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#C8F35B" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#C8F35B" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#F0F0F0"
              />
              <XAxis
                dataKey="_id"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#9CA3AF", fontSize: 12 }}
              />
              <YAxis hide={true} />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="count"
                stroke="#C8F35B"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorValue)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Shipping Reports Table */}
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 mb-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-[#113230]">Shipping Reports</h2>
          <FaEllipsisV className="text-gray-400 cursor-pointer" />
        </div>
        <div className="overflow-x-auto">
          <table className="table w-full">
            <thead>
              <tr className="text-gray-400 border-b border-gray-50 text-xs uppercase">
                <th>Tracking ID</th>
                <th>Client</th>
                <th>Date</th>
                <th>Price</th>
                <th>Status</th>
                <th className="text-right">Action</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {reports.map((report) => (
                <tr key={report._id} className="border-b border-gray-50">
                  <td className="font-bold text-gray-600">
                    {report.trackingId}
                  </td>
                  <td className="font-medium">{report.receiverName}</td>
                  <td className="text-gray-500">
                    {new Date(report.createdAt).toLocaleDateString()}
                  </td>
                  <td className="font-bold text-[#113230]">৳{report.cost}</td>
                  <td>
                    <span
                      className={`badge badge-sm font-bold px-3 py-3 border-none ${
                        report.deliveryStatus === "parcel_delivered"
                          ? "bg-[#E5F9E0] text-green-700"
                          : report.deliveryStatus === "cancelled"
                            ? "bg-red-50 text-red-600"
                            : "bg-blue-50 text-blue-600"
                      }`}
                    >
                      {report.deliveryStatus.replace("_", " ")}
                    </span>
                  </td>
                  <td className="text-right">
                    <button className="btn btn-ghost btn-xs text-gray-400">
                      <FaEllipsisV />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom Grid: Late Invoices & Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-[#113230]">Late Invoices</h2>
            <button className="text-xs font-bold bg-[#C8F35B] px-3 py-1 rounded-full">
              View All
            </button>
          </div>
          <div className="space-y-4">
            {/* Static Placeholder items based on UI */}
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="flex justify-between items-center py-2 border-b border-gray-50"
              >
                <span className="text-gray-500 font-medium">#INV-98234{i}</span>
                <span className="font-bold text-[#113230]">৳4,500.00</span>
                <span className="text-xs text-gray-400">10 days ago</span>
                <FaEllipsisV className="text-gray-300" />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-[#113230]">
              Shipment Alerts
            </h2>
            <button className="text-xs font-bold bg-[#C8F35B] px-3 py-1 rounded-full">
              View All
            </button>
          </div>
          <div className="bg-gray-50 p-4 rounded-xl flex justify-around mb-6 text-center">
            <div>
              <p className="text-xl font-black text-red-500">2</p>
              <p className="text-[10px] text-gray-400 uppercase font-bold">
                Damaged
              </p>
            </div>
            <div className="w-px bg-gray-200 h-full"></div>
            <div>
              <p className="text-xl font-black text-[#113230]">10</p>
              <p className="text-[10px] text-gray-400 uppercase font-bold">
                Weather Delays
              </p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center text-red-500">
                <FaExclamationTriangle size={14} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#113230]">Damaged</h4>
                <p className="text-xs text-gray-500">
                  Shipment #SPY1251C — 2 hours ago
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboardHome;
