import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { FaBoxOpen, FaTruckFast, FaCheckDouble, FaSackDollar, FaMapLocationDot } from 'react-icons/fa6';
import { MdOutlineReportProblem } from 'react-icons/md';
import useAuth from '../../../hooks/useAuth';
import useAxiosSecure from '../../../hooks/useAxiosSecure'

const RiderDashboardHome = () => {
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();

    // Fetch Rider Stats
    const { data: stats = {}, isLoading: isStatsLoading } = useQuery({
        queryKey: ['rider-stats', user?.email],
        queryFn: async () => {
            const res = await axiosSecure.get('/riders/stats/overview');
            return res.data;
        },
        enabled: !!user?.email
    });

    // Fetch Active Deliveries List
    const { data: activeDeliveries = [], isLoading: isDeliveriesLoading } = useQuery({
        queryKey: ['rider-active-deliveries', user?.email],
        queryFn: async () => {
            const res = await axiosSecure.get('/riders/active-deliveries');
            return res.data;
        },
        enabled: !!user?.email
    });

    if (isStatsLoading || isDeliveriesLoading) {
        return (
            <div className="flex justify-center items-center h-[60vh]">
                <span className="loading loading-spinner loading-lg text-[#C8F35B]"></span>
            </div>
        );
    }

    return (
        <div className="p-6 bg-base-100 rounded-2xl shadow-md">
            
            {/* --- Header Section --- */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-[#113230]">Dashboard Overview</h1>
                    <p className="text-gray-500 text-sm mt-1">Welcome back, {user?.displayName || 'Rider'}. Here is your daily summary.</p>
                </div>
                <button className="btn bg-[#C8F35B] hover:bg-[#b5df4c] text-[#113230] font-bold border-none rounded-full px-6">
                    <MdOutlineReportProblem size={18} /> Report Issue
                </button>
            </div>

            {/* --- Top 4 Stat Cards --- */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {/* Card 1 */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 border border-gray-100">
                        <FaBoxOpen size={24} />
                    </div>
                    <div>
                        <p className="text-gray-500 text-sm font-medium">Assigned Pickups</p>
                        <h3 className="text-3xl font-bold text-[#113230]">{stats.assignedPickups || 0}</h3>
                    </div>
                </div>
                {/* Card 2 */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-gray-50 flex items-center justify-center text-blue-500 border border-gray-100">
                        <FaTruckFast size={24} />
                    </div>
                    <div>
                        <p className="text-gray-500 text-sm font-medium">In Transit</p>
                        <h3 className="text-3xl font-bold text-[#113230]">{stats.currentDeliveries || 0}</h3>
                    </div>
                </div>
                {/* Card 3 */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-gray-50 flex items-center justify-center text-green-500 border border-gray-100">
                        <FaCheckDouble size={24} />
                    </div>
                    <div>
                        <p className="text-gray-500 text-sm font-medium">Delivered Today</p>
                        <h3 className="text-3xl font-bold text-[#113230]">{stats.deliveredTotal || 0}</h3>
                    </div>
                </div>
                {/* Card 4 */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-[#E5F9E0] flex items-center justify-center text-green-700 border border-[#C8F35B]">
                        <FaSackDollar size={24} />
                    </div>
                    <div>
                        <p className="text-gray-500 text-sm font-medium">Today's Earnings</p>
                        <h3 className="text-3xl font-bold text-[#113230]"><span className="text-lg">৳</span>{stats.earnings || 0}</h3>
                    </div>
                </div>
            </div>

            {/* --- Main Content Grid --- */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Active Deliveries Table (Takes 2 columns on large screens) */}
                <div className="lg:col-span-2 bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold text-[#113230]">My Active Delivery List</h2>
                    </div>
                    
                    <div className="overflow-x-auto">
                        <table className="table table-zebra w-full">
                            <thead>
                                <tr className="bg-gray-50 text-gray-600">
                                    <th>Tracking ID</th>
                                    <th>Receiver Info</th>
                                    <th>Address</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {activeDeliveries.length === 0 ? (
                                    <tr><td colSpan="5" className="text-center py-6 text-gray-500">No active deliveries assigned yet.</td></tr>
                                ) : (
                                    activeDeliveries.map((parcel) => (
                                        <tr key={parcel._id}>
                                            <td className="font-medium text-gray-600">{parcel.trackingId}</td>
                                            <td>
                                                <p className="font-bold text-[#113230]">{parcel.receiverName}</p>
                                                <p className="text-xs text-gray-500">{parcel.phoneNumber || 'N/A'}</p>
                                            </td>
                                            <td className="text-sm truncate max-w-[150px]">{parcel.deliveryAddress}</td>
                                            <td>
                                                <span className={`badge badge-sm font-bold px-3 py-3 capitalize ${
                                                    parcel.deliveryStatus === 'driver_assigned' ? 'badge-warning' : 'badge-info text-white'
                                                }`}>
                                                    {parcel.deliveryStatus.replace(/_/g, ' ').replace(/-/g, ' ')}
                                                </span>
                                            </td>
                                            <td>
                                                <button className="btn btn-sm btn-outline text-[#113230]">Update</button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Right Side Cards (Takes 1 column) */}
                <div className="space-y-8">
                    
                    {/* Next Stop Card */}
                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                        <h2 className="text-xl font-bold text-[#113230] mb-4">Current Route Status</h2>
                        <div className="bg-gray-100 h-40 rounded-xl mb-4 flex items-center justify-center text-gray-400">
                            {/* Placeholder for Map/Route */}
                            <FaMapLocationDot size={40} />
                        </div>
                        <div className="space-y-3">
                            <h3 className="font-bold text-gray-700">Next Stop</h3>
                            {activeDeliveries.length > 0 ? (
                                <div className="p-4 bg-[#F8FAFC] border border-gray-200 rounded-lg">
                                    <p className="font-bold text-[#113230]">{activeDeliveries[0].receiverName}</p>
                                    <p className="text-sm text-gray-500 mt-1">{activeDeliveries[0].deliveryAddress}</p>
                                </div>
                            ) : (
                                <p className="text-sm text-gray-500">No route active.</p>
                            )}
                            <button className="btn bg-[#113230] hover:bg-black text-white w-full rounded-xl">Start Navigation</button>
                        </div>
                    </div>

                    {/* Alerts Card */}
                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                        <h2 className="text-xl font-bold text-[#113230] mb-4">Alerts & Notifications</h2>
                        <div className="space-y-4">
                            {/* Dummy Notifications */}
                            <div className="flex gap-3">
                                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-500 shrink-0">
                                    <FaBoxOpen size={16} />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-gray-800">New Pickup Assigned</p>
                                    <p className="text-xs text-gray-500">2 mins ago</p>
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-red-500 shrink-0">
                                    <MdOutlineReportProblem size={16} />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-gray-800">Traffic Alert: Block C Route</p>
                                    <p className="text-xs text-gray-500">1 hour ago</p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default RiderDashboardHome;