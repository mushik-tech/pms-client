import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import successAnimation from "../../../assets/json/Success.json";
import Lottie from "react-lottie";

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const [paymentInfo, setPaymentInfo] = useState({});
  const sessionId = searchParams.get("session_id");
  const axiosSecure = useAxiosSecure();

  // console.log(sessionId);

  useEffect(() => {
    if (sessionId) {
      axiosSecure
        .patch(`/payment-success?session_id=${sessionId}`)
        .then((res) => {
          console.log(res.data);
          setPaymentInfo({
            transactionId: res.data.transactionId,
            trackingId: res.data.trackingId,
          });
        });
    }
  }, [sessionId, axiosSecure]);

  return (
    <div className="bg-base-100 p-6 rounded-2xl shadow-lg">
      <Lottie
        options={{
          loop: true,
          autoplay: true,
          animationData: successAnimation,
        }}
        height={100}
        width={100}
      ></Lottie>
      <div className="text-center">
        <h2 className="text-4xl">Payment successful</h2>
        <div className="bg-primary font-semibold p-7 mt-5 w-1/2 mx-auto rounded-2xl">
          <p className="flex gap-15">
            TransactionId: <span>{paymentInfo.transactionId}</span>
          </p>
          <p className="flex gap-8">
            Parcel Tracking id: <span>{paymentInfo.trackingId}</span>
          </p>
        </div>
        <Link
          to="/dashboard/my-parcels"
          className="btn mt-4 btn-primary text-black"
        >
          See Your Bookings
        </Link>
      </div>
    </div>
  );
};

export default PaymentSuccess;
