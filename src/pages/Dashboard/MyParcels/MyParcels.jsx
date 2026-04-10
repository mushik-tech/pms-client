import { useQuery } from "@tanstack/react-query";
import React, { useState } from "react";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { FiEdit } from "react-icons/fi";
import { FaMagnifyingGlass, FaTrashCan } from "react-icons/fa6";
import Swal from "sweetalert2";
import { Link } from "react-router"; // react-router-dom hobe ki na check koro
import ParcelDetailsModal from "../ParcelDetailsModal/ParcelDetailsModal";

const MyParcels = () => {
  const [selectedId, setSelectedId] = useState(null);
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const { data: parcels = [], refetch } = useQuery({
    queryKey: ["my-parcels", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/parcels?email=${user.email}`);
      return res.data;
    },
  });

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
              text: "Your parcel request has been deleted.",
              icon: "success",
            });
          }
        });
      }
    });
  };

  const handleCancel = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "Do you want to cancel this parcel delivery?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, cancel it!",
    }).then((result) => {
      if (result.isConfirmed) {
        axiosSecure
          .patch(`/parcels/${id}/cancel`)
          .then((res) => {
            if (res.data.modifiedCount > 0) {
              refetch();
              Swal.fire({
                title: "Cancelled!",
                text: "Your parcel delivery has been cancelled. If paid, refund is processing.",
                icon: "success",
              });
            }
          })
          .catch((error) => {
            Swal.fire({
              title: "Error!",
              text: error.response?.data?.message || "Something went wrong!",
              icon: "error",
            });
          });
      }
    });
  };

  const handlePayment = async (parcel) => {
    const parcelInfo = {
      cost: parcel.cost,
      parcelId: parcel._id,
      senderEmail: parcel.senderEmail,
      parcelName: parcel.parcelName,
      trackingId: parcel.trackingId,
    };
    const res = await axiosSecure.post("/payment-checkout-session", parcelInfo);
    window.location.assign(res.data.url);
  };

  return (
    <div className="bg-base-100 p-6 rounded-2xl shadow-lg relative">
      <h2 className="text-2xl font-bold mb-8">
        All of my parcels ({parcels.length})
      </h2>
      <div className="overflow-x-auto border border-gray-100 rounded-lg">
        <table className="table table-zebra">
          {/* head */}
          <thead>
            <tr className="bg-[#F9FAFB]">
              <th>#</th>
              <th>Name</th>
              <th>Cost</th>
              <th>Payment</th>
              <th>Tracking Id</th>
              <th>Delivery Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {parcels.map((parcel, index) => (
              <tr key={parcel._id}>
                <th>{index + 1}</th>
                <td>{parcel.parcelName}</td>
                <td>{parcel.cost}</td>

                {/* --- Payment Column Update --- */}
                <td>
                  {parcel.paymentStatus === "refunded" ? (
                    <span className="badge badge-success badge-sm text-white font-bold px-3 py-2">
                      Refunded
                    </span>
                  ) : parcel.refundStatus === "requested" ? (
                    <span className="badge badge-warning badge-sm font-bold px-3 py-2">
                      Refund Processing
                    </span>
                  ) : parcel.paymentStatus === "paid" ? (
                    <span className="text-green-600 font-bold">Paid</span>
                  ) : parcel.deliveryStatus === "cancelled" ? (
                    <span className="text-gray-400 font-medium">N/A</span>
                  ) : (
                    <button
                      onClick={() => handlePayment(parcel)}
                      className="btn btn-sm btn-primary text-white"
                    >
                      Pay
                    </button>
                  )}
                </td>

                {/* --- Tracking ID Column --- */}
                <td>
                  <Link
                    to={`/parcel-track/${parcel.trackingId}`}
                    className="text-blue-600 hover:underline font-medium"
                  >
                    {parcel.trackingId}
                  </Link>
                </td>

                {/* --- Delivery Status Column Update --- */}
                <td>
                  {parcel.deliveryStatus === "cancelled-refunded" ? (
                    <span className="badge badge-ghost text-gray-600 font-bold px-3 py-2">
                      Paid Return
                    </span>
                  ) : parcel.deliveryStatus === "cancelled" ? (
                    <span className="text-red-500 font-bold">Cancelled</span>
                  ) : (
                    <span className="capitalize font-medium text-gray-700">
                      {parcel.deliveryStatus?.replace("-", " ")}
                    </span>
                  )}
                </td>

                {/* --- Actions Column Update --- */}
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

                    {/* Cancel Button */}
                    <button
                      onClick={() => handleCancel(parcel._id)}
                      className="btn btn-error btn-sm text-white"
                      title="Cancel Delivery"
                      disabled={
                        parcel.deliveryStatus === "pending-payment" ||
                        parcel.deliveryStatus === "cancelled" ||
                        parcel.deliveryStatus === "parcel_delivered"
                      }
                    >
                      Cancel
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* --- Modal loop er baire anlaam --- */}
      {selectedId && (
        <ParcelDetailsModal parcelId={selectedId} setParcelId={setSelectedId} />
      )}
    </div>
  );
};

export default MyParcels;
