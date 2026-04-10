import { useQuery } from "@tanstack/react-query";
import React, { useState } from "react";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { FaMagnifyingGlass, FaTrashCan } from "react-icons/fa6";
import { MdOutlineAttachMoney } from "react-icons/md";
import Swal from "sweetalert2";
import ParcelDetailsModal from "../ParcelDetailsModal/ParcelDetailsModal";

const AllParcels = () => {
  const [selectedId, setSelectedId] = useState(null);
  const axiosSecure = useAxiosSecure();

  // Admin fetches ALL parcels
  const { data: parcels = [], refetch } = useQuery({
    queryKey: ["all-parcels"],
    queryFn: async () => {
      const res = await axiosSecure.get(`/parcels`);
      return res.data;
    },
  });

  // Delete Parcel
  const handleParcelDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        axiosSecure.delete(`/parcels/${id}`).then((res) => {
          if (res.data.deletedCount) {
            refetch();
            Swal.fire({
              title: "Deleted!",
              text: "The parcel record has been deleted.",
              icon: "success",
            });
          }
        });
      }
    });
  };

  // Admin Process Refund
  const handleProcessRefund = (id) => {
    Swal.fire({
      title: "Approve Refund?",
      text: "Have you manually refunded the amount to the user?",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#10B981",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Mark as Refunded",
    }).then((result) => {
      if (result.isConfirmed) {
        axiosSecure.patch(`/parcels/${id}/refund`).then((res) => {
          if (res.data.modifiedCount > 0) {
            refetch();
            Swal.fire({
              title: "Refunded!",
              text: "Parcel status updated to refunded.",
              icon: "success",
            });
          }
        });
      }
    });
  };

  return (
    <div className="bg-base-100 p-6 rounded-2xl shadow-lg relative">
      <h2 className="text-2xl font-bold mb-8">All System Parcels ({parcels.length})</h2>
      
      <div className="overflow-x-auto border border-gray-100 rounded-lg">
        <table className="table table-zebra">
          {/* head */}
          <thead>
            <tr className="bg-[#F9FAFB]">
              <th>#</th>
              <th>User Email</th>
              <th>Parcel Name</th>
              <th>Cost</th>
              <th>Payment Info</th>
              <th>Delivery Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {parcels.map((parcel, index) => (
              <tr key={parcel._id}>
                <th>{index + 1}</th>
                <td className="font-medium text-gray-700">{parcel.senderEmail}</td>
                <td>{parcel.parcelName}</td>
                <td className="font-mono text-green-700 font-semibold">Tk {parcel.cost}</td>
                
                {/* Payment & Refund Status Display */}
                <td>
                  {parcel.paymentStatus === "refunded" ? (
                    <span className="badge badge-success badge-sm text-white font-bold px-2 py-3">Refunded</span>
                  ) : parcel.refundStatus === "requested" ? (
                    <span className="badge badge-warning badge-sm font-bold px-2 py-3">Refund Req.</span>
                  ) : parcel.paymentStatus === "paid" ? (
                    <span className="badge badge-info badge-sm font-bold px-2 py-3 text-white">Paid</span>
                  ) : (
                    <span className="badge badge-ghost badge-sm text-gray-500 font-bold px-2 py-3">Unpaid</span>
                  )}
                </td>

                {/* Delivery Status */}
                <td>
                  <span className={`badge badge-sm font-bold px-3 py-3 capitalize ${
                    parcel.deliveryStatus === 'cancelled' ? 'badge-error text-white' : 
                    parcel.deliveryStatus === 'cancelled-refunded' ? 'badge-ghost text-gray-500' : 'badge-primary text-white'
                  }`}>
                    {parcel.deliveryStatus?.replace("-", " ")}
                  </span>
                </td>

                {/* Actions */}
                <td>
                  <div className="flex items-center gap-2">
                    {/* View Details Button */}
                    <button
                      onClick={() => setSelectedId(parcel._id)}
                      className="btn btn-square btn-sm hover:bg-primary text-gray-600 hover:text-white"
                      title="View Details"
                    >
                      <FaMagnifyingGlass />
                    </button>

                    {/* Process Refund Button (Shudhu jodi user refund chay) */}
                    {parcel.refundStatus === "requested" && (
                      <button
                        onClick={() => handleProcessRefund(parcel._id)}
                        className="btn btn-square btn-sm btn-warning text-white"
                        title="Process Refund"
                      >
                        <MdOutlineAttachMoney size={18} />
                      </button>
                    )}

                    {/* Delete Parcel */}
                    <button
                      onClick={() => handleParcelDelete(parcel._id)}
                      className="btn btn-square btn-sm hover:bg-red-500 text-gray-600 hover:text-white"
                      title="Delete Record"
                    >
                      <FaTrashCan />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* View Details Modal */}
      {selectedId && (
        <ParcelDetailsModal
          parcelId={selectedId}
          setParcelId={setSelectedId}
        />
      )}
    </div>
  );
};

export default AllParcels;