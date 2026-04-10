import React, { useState, useEffect, useContext, use } from "react";
import { useNavigate, useLocation } from "react-router";
import { AuthContext } from "../../../contexts/AuthContext/AuthContext";

const ResetPassword = () => {
  const { resetPasswordWithOtp } = use(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Aager page theke asha Email o OTP
  const email = location.state?.email;
  const otp = location.state?.otp;

  // Security check
  useEffect(() => {
    if (!email || !otp) {
      navigate("/forgot-password");
    }
  }, [email, otp, navigate]);

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    setLoading(true);
    
    // 👉 Final Backend hit!
    const result = await resetPasswordWithOtp(email, otp, newPassword);

    if (result.success) {
      setSuccessMsg("Password reset successful! Redirecting...");
      setLoading(false);
      setTimeout(() => navigate("/login"), 2000); 
    } else {
      setError(result.data?.message || result.error || "Invalid OTP or Error occurred.");
      setLoading(false);
    }
  };

  return (
    <div className="card w-full mx-auto max-w-sm shrink-0 py-10">
      <h3 className="text-3xl text-center mb-2">Reset Password</h3>
      <p className="text-center text-sm text-gray-500 px-4 mb-4">
        Create a strong, new password for your account.
      </p>

      {error && <p className="text-red-500 text-center text-sm mb-2 font-semibold">{error}</p>}
      {successMsg && <p className="text-green-500 text-center text-sm mb-2 font-semibold">{successMsg}</p>}

      <div className="card-body p-4">
        <form onSubmit={handlePasswordSubmit}>
          <fieldset className="fieldset flex flex-col gap-2">
            <label className="label font-semibold">New Password</label>
            <input
              type="password"
              className="input input-bordered w-full"
              placeholder="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
            
            <label className="label font-semibold mt-2">Confirm Password</label>
            <input
              type="password"
              className="input input-bordered w-full"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />

            <button disabled={loading} className="btn btn-primary text-black mt-4 w-full">
              {loading ? "Updating..." : "Reset Password"}
            </button>
          </fieldset>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;