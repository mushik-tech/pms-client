import React from "react";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import Loading from "../../../components/Loading/Loading";

const ParcelDetailsModal = ({ parcelId, setParcelId }) => {
  const axiosSecure = useAxiosSecure();

  const { data: parcel = {}, isLoading } = useQuery({
    queryKey: ["parcel", parcelId],
    queryFn: async () => {
      const res = await axiosSecure.get(`/parcels/${parcelId}`);
      return res.data;
    },
    enabled: !!parcelId,
  });

  return (
    <dialog id="my_modal_3" className="modal modal-open">
      <div className="modal-box w-11/12 max-w-5xl bg-base-100">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-[#1A4D4A]">Parcel Details</h2>
          <form method="dialog">
            <button
              onClick={() => setParcelId(null)}
              className="btn btn-sm btn-circle btn-ghost"
            >
              ✕
            </button>
          </form>
        </div>

        {isLoading ? <Loading></Loading> 
        : 
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Sender Info Card */}
          <div className="bg-base-300 p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold mb-4 text-gray-800">
              Sender Info
            </h3>
            <div className="space-y-2 text-sm">
              <p className="grid grid-cols-2">
                {" "}
                <span className="text-gray-500">Name</span>{" "}
                <span className="font-medium">{parcel.senderName}</span>{" "}
              </p>
              <p className="grid grid-cols-2">
                {" "}
                <span className="text-gray-500">Email</span>{" "}
                <span className="font-medium text-blue-600">
                  {parcel.senderEmail}
                </span>{" "}
              </p>
              <p className="grid grid-cols-2">
                {" "}
                <span className="text-gray-500">Region</span>{" "}
                <span className="font-medium">
                  {parcel.senderRegion}, {parcel.senderDistrict}
                </span>{" "}
              </p>
              <p className="grid grid-cols-2">
                {" "}
                <span className="text-gray-500">Address</span>{" "}
                <span className="font-medium">{parcel.senderAddress}</span>{" "}
              </p>
            </div>
          </div>

          {/* Receiver Info Card */}
          <div className="bg-base-300  p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold mb-4 text-gray-800">
              Receiver Info
            </h3>
            <div className="space-y-2 text-sm">
              <p className="grid grid-cols-2">
                {" "}
                <span className="text-gray-500">Name</span>{" "}
                <span className="font-medium">{parcel.receiverName}</span>{" "}
              </p>
              <p className="grid grid-cols-2">
                {" "}
                <span className="text-gray-500">Email</span>{" "}
                <span className="font-medium text-blue-600">
                  {parcel.receiverEmail}
                </span>{" "}
              </p>
              <p className="grid grid-cols-2">
                {" "}
                <span className="text-gray-500">Region</span>{" "}
                <span className="font-medium">
                  {parcel.receiverRegion}, {parcel.receiverDistrict}
                </span>{" "}
              </p>
              <p className="grid grid-cols-2">
                {" "}
                <span className="text-gray-500">Address</span>{" "}
                <span className="font-medium">
                  {parcel.receiverAddress}
                </span>{" "}
              </p>
            </div>
          </div>

          {/* Parcel Details Card */}
          <div className="bg-base-300  p-6 rounded-2xl shadow-sm border border-gray-100 md:col-span-2 lg:col-span-1">
            <h3 className="text-xl font-bold mb-4 text-gray-800">
              Parcel details
            </h3>
            <div className="space-y-2 text-sm">
              <p className="grid grid-cols-2">
                {" "}
                <span className="text-gray-500">Title</span>{" "}
                <span className="font-medium">{parcel.parcelName}</span>{" "}
              </p>
              <p className="grid grid-cols-2">
                {" "}
                <span className="text-gray-500">Type</span>{" "}
                <span className="font-medium">{parcel.parcelType}</span>{" "}
              </p>
              <p className="grid grid-cols-2">
                {" "}
                <span className="text-gray-500">Weight</span>{" "}
                <span className="font-medium">
                  {parcel.parcelWeight} KG
                </span>{" "}
              </p>
              <p className="grid grid-cols-2">
                {" "}
                <span className="text-gray-500">Charge</span>{" "}
                <span className="font-medium font-mono text-green-700">
                  Tk {parcel.cost}
                </span>{" "}
              </p>
              <p className="grid grid-cols-2">
                {" "}
                <span className="text-gray-500">Status</span>{" "}
                <span className="badge badge-sm badge-warning">
                  {parcel.status || "Pending"}
                </span>{" "}
              </p>
              <p className="grid grid-cols-2">
                {" "}
                <span className="text-gray-500">Tracking Number</span>{" "}
                <span className="font-bold ">
                  {parcel.trackingId}
                </span>{" "}
              </p>
            </div>
          </div>
        </div>
        }
      </div>
    </dialog>
  );
};

export default ParcelDetailsModal;
