import { useQuery } from "@tanstack/react-query";
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";
import { FaMagnifyingGlass, FaCheck } from "react-icons/fa6";
import Loading from "../../components/Loading/Loading";

const ParcelTrack = () => {
  const { trackingId } = useParams();
  const [searchInput, setSearchInput] = useState(trackingId || "");

  const navigate = useNavigate();
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();

  // Search bar state

  // Fetch Tracking Logs
  const { data: trackings = [], isLoading: isLoadingLogs } = useQuery({
    queryKey: ["tracking", trackingId],
    queryFn: async () => {
      const res = await axiosSecure.get(`/trackings/${trackingId}/logs`);
      return res.data;
    },
    enabled: !!trackingId,
  });

  // Fetch Parcel Details
  const { data: parcel, isLoading: isLoadingParcel } = useQuery({
    queryKey: ["parcel", trackingId],
    queryFn: async () => {
      const res = await axiosSecure.get(`/parcels/tracking/${trackingId}`);
      return res.data;
    },
    enabled: !!user?.email && !!trackingId,
  });

  // Handle Search
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      navigate(`/dashboard/parcel-track/${searchInput.trim()}`);
    }
  };

  // Filter duplicate tracking logs
  const filteredTrackings = trackings.filter((log, index, array) => {
    if (index === 0) return true;
    return log.status !== array[index - 1].status;
  });

  if (isLoadingLogs || isLoadingParcel) {
    return <Loading></Loading>;
  }

  return (
    <div className=" p-4 md:p-8 bg-base-100 rounded-2xl shadow-2xl">
      {/* Header Section */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold mt-5">Track Your Consignment</h1>
        <p className="text-gray-500 text-sm">
          Now you can easily track your consignment
        </p>

        {/* Search Bar */}
        <form
          onSubmit={handleSearch}
          className="mt-6 flex max-w-md bg-gray-100 rounded-full  border border-gray-200"
        >
          <div className="flex items-center pl-4 text-gray-500">
            <FaMagnifyingGlass />
          </div>
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search tracking code here"
            className="flex-1 bg-transparent border-none outline-none px-4 text-sm w-full"
            required
          />
          <button
            type="submit"
            className="bg-[#C8F35B] hover:bg-[#b5df4c] text-[#113230] font-bold py-3 px-8 rounded-full transition-colors"
          >
            Search
          </button>
        </form>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Card: Product Details */}
        <div className="bg-[#F4F6F9] p-8 md:p-10 rounded-3xl">
          <h2 className="text-2xl font-bold text-[#113230] mb-6">
            Product details
          </h2>

          {parcel ? (
            <div className="space-y-6 text-sm text-gray-600">
              <div className="space-y-1 ">
                <p className="font-bold">
                  {new Date(parcel.createdAt).toLocaleString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
                <p className="text-black">
                  Id : <span className="text-gray-400">{parcel._id}</span>
                </p>
                <p className="text-black">
                  Invoice : <span className="text-gray-400">N/A</span>
                </p>
                <p className="text-black">
                  Tracking Code :{" "}
                  <span className="font-bold">{parcel.trackingId}</span>
                </p>
              </div>

              <div className="space-y-1 pt-4">
                <p className="text-black">
                  Name :{" "}
                  <span className="text-gray-400">{parcel.receiverName}</span>
                </p>
                <p className="text-black">
                  Address :{" "}
                  <span className="text-gray-400">
                    {parcel.receiverAddress}
                  </span>
                </p>
              </div>

              <div className="space-y-1 pt-4">
                <p className="text-black">
                  Approved :{" "}
                  <span className="font-bold uppercase">{parcel.status}</span>
                </p>
                <p className="text-black">
                  Weight :{" "}
                  <span className="text-gray-400">
                    {parcel.parcelWeight} KG
                  </span>
                </p>
                <p className="text-black">
                  Cost : <span className="text-gray-400">৳ {parcel.cost}</span>
                </p>
                <p className="font-bold pt-2">
                  <span
                    className={
                      parcel.deliveryStatus === "cancelled"
                        ? "text-red-500"
                        : "text-yellow-500 capitalize"
                    }
                  >
                    {parcel.deliveryStatus?.replace("-", " ")}
                  </span>
                </p>
              </div>
            </div>
          ) : (
            <p className="text-red-500">Parcel details not found.</p>
          )}
        </div>

        {/* Right Card: Tracking Updates */}
        <div className="bg-[#F4F6F9] p-8 md:p-10 rounded-3xl">
          <h2 className="text-2xl font-bold text-[#113230] mb-8">
            Tracking Updates
          </h2>

          {filteredTrackings.length === 0 ? (
            <p className="text-gray-500">No updates available yet.</p>
          ) : (
            <div className="space-y-0">
              {filteredTrackings.map((log, index) => (
                <div key={log._id} className="flex gap-4 md:gap-6 min-h-20">
                  {/* Left: Date & Time */}
                  <div className="w-24 text-right flex flex-col justify-start pt-1 text-sm text-[#113230] font-medium">
                    <span>
                      {new Date(log.createdAt).toLocaleString("en-US", {
                        month: "short",
                        day: "2-digit",
                        year: "numeric",
                      })}
                    </span>
                    <span className="text-xs text-gray-500">
                      {new Date(log.createdAt).toLocaleString("en-US", {
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: true,
                      })}
                    </span>
                  </div>

                  {/* Middle: Icon & Line */}
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-[#E5F9E0] border border-[#C8F35B] flex items-center justify-center text-green-600 z-10 shadow-sm">
                      <FaCheck size={12} />
                    </div>
                    {/* Line (Don't show for the last item) */}
                    {index !== filteredTrackings.length - 1 && (
                      <div className="w-px h-full bg-gray-200 my-1"></div>
                    )}
                  </div>

                  {/* Right: Status Text */}
                  <div className="flex-1 pt-1.5 pb-8 text-sm text-gray-700 font-medium capitalize">
                    {log.details?.replace(/_/g, " ")}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ParcelTrack;
