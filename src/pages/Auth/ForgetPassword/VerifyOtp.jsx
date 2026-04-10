import React, { useState, useEffect, useContext, useRef, use } from "react";
import { useNavigate, useLocation } from "react-router";
import { AuthContext } from "../../../contexts/AuthContext/AuthContext";

const VerifyOtp = () => {
  const { verifyOtpOnly } = use(AuthContext); 
  const location = useLocation();
  const navigate = useNavigate();

  const [otp, setOtp] = useState(new Array(6).fill(""));
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false); 

  const inputRefs = useRef([]);

  const email = location.state?.email;

  useEffect(() => {
    if (!email) navigate("/forgot-password");
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, [email, navigate]);

  const handleChange = (element, index) => {
    const value = element.value;
    
    if (isNaN(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);

    if (value !== "" && index < 5 && inputRefs.current[index + 1]) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      if (otp[index] === "" && index > 0 && inputRefs.current[index - 1]) {
        inputRefs.current[index - 1].focus();
      }
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text/plain").slice(0, 6);
        if (isNaN(pastedData)) return;

    const newOtp = [...otp];
    for (let i = 0; i < pastedData.length; i++) {
      newOtp[i] = pastedData[i];
    }
    setOtp(newOtp);

    const focusIndex = pastedData.length < 6 ? pastedData.length : 5;
    inputRefs.current[focusIndex].focus();
  };

  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const otpValue = otp.join("");

    if (otpValue.length < 6) {
      setError("Please enter a valid 6-digit OTP.");
      return;
    }

    setLoading(true);
        const result = await verifyOtpOnly(email, otpValue);

    if (result.success) {
      setLoading(false);
      navigate("/reset-password", { state: { email: email, otp: otpValue } });
    } else {
      setLoading(false);
      setError(result.data?.message || "Invalid or expired OTP!");
    }
  };

  return (
    <div className="card w-full mx-auto max-w-sm shrink-0 py-10">
      <h3 className="text-3xl text-center mb-2 font-bold">Enter Code</h3>
      <p className="text-center text-sm text-gray-500 px-4 mb-4">
        Enter 6 digit code that we sent in your email address <br />
      </p>

      {error && <p className="text-red-500 text-center text-sm mb-2 font-semibold">{error}</p>}

      <div className="card-body p-4 pt-0">
        <form onSubmit={handleOtpSubmit}>
          <fieldset className="fieldset flex flex-col gap-4">
            
            {/* 👉 Modern 6-Box Layout */}
            <div className="flex justify-center gap-2 my-2">
              {otp.map((data, index) => {
                return (
                  <input
                    className="w-12 h-12 text-center text-xl font-bold border-gray-300 border rounded-md focus:border-black focus:outline-none focus:ring-1 focus:ring-black transition-all bg-gray-50"
                    type="text"
                    name="otp"
                    maxLength="1"
                    key={index}
                    value={data}
                    ref={(el) => (inputRefs.current[index] = el)}
                    onChange={(e) => handleChange(e.target, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    onPaste={handlePaste}
                  />
                );
              })}
            </div>

            <button disabled={loading} className="btn btn-primary text-black mt-2 w-full">
              {loading ? "Verifying..." : "Verify OTP"}
            </button>

          </fieldset>
        </form>
      </div>
    </div>
  );
};

export default VerifyOtp;