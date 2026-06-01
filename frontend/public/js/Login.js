import { useState } from "react";
import { setupRecaptcha, sendOTP, verifyOTP } from "../auth";

export default function Login() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");

  const handleSend = async () => {
    setupRecaptcha();
    await sendOTP("+91" + phone);
    alert("OTP sent");
  };

  const handleVerify = async () => {
    await verifyOTP(otp);
    alert("Login successful");
  };

  return (
    <div>
      <input onChange={(e) => setPhone(e.target.value)} placeholder="Phone" />
      <button onClick={handleSend}>Send OTP</button>

      <input onChange={(e) => setOtp(e.target.value)} placeholder="OTP" />
      <button onClick={handleVerify}>Verify</button>

      <div id="recaptcha-container"></div>
    </div>
  );
}