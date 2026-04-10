import React, { useState, useContext, use } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../../../contexts/AuthContext/AuthContext";

const ForgotPassword = () => {
  const { sendOtpToEmail } = use(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await sendOtpToEmail(email);

    if (result.success) {
      setLoading(false);
      // 👉 Magic ekhane: Porer page e jachhe ebong sathe email tao diye dicche
      navigate("/verify-otp", { state: { email: email } });
    } else {
      setError(result.error || result.data?.message || "Failed to send OTP.");
      setLoading(false);
    }
  };

  return (
    <div className="card w-full mx-auto max-w-sm shrink-0 py-10">
      <h3 className="text-3xl text-center mb-2 font-bold">Forget Password</h3>
      <p className="text-center text-sm text-gray-500 px-4 mb-4">
        Enter your email address and we’ll send you a reset link.{" "}
      </p>

      {error && (
        <p className="text-red-500 text-center text-sm mb-2 font-semibold">
          {error}
        </p>
      )}

      <div className="card-body p-2">
        <form onSubmit={handleEmailSubmit}>
          <fieldset className="fieldset flex flex-col gap-2">
            <label className="label font-semibold">Email</label>
            <input
              type="email"
              className="input input-bordered w-full"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button
              disabled={loading}
              className="btn btn-primary text-black mt-4 w-full"
            >
              {loading ? "Sending OTP..." : "Send OTP"}
            </button>
          </fieldset>
        </form>

        <p className="text-center mt-6">
          Remember your password?{" "}
          <Link
            state={location.state}
            className="text-blue-500 hover:underline"
            to="/login"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;
