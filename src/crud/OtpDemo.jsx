import React, { useState } from "react";
import axios from "axios";

const OtpDemo = () => {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1);
  const [msg, setMsg] = useState("");

  // SEND OTP (FAKE)
  const sendOtp = async () => {
    const fakeOtp = "123456"; // demo OTP

    await axios.post("http://localhost:3001/otp", {
      email,
      otp: fakeOtp,
    });

    setMsg("OTP sent successfully (Demo OTP: 123456)");
    setStep(2);
  };

  // VERIFY OTP
  const verifyOtp = async () => {
    const res = await axios.get(
      `http://localhost:3001/otp?email=${email}&otp=${otp}`
    );

    if (res.data.length > 0) {
        setMsg("OTP Verified ✅");
         // RESET FORM AFTER VERIFICATION
    setTimeout(() => {
      setStep(1);
      setEmail("");
      setOtp("");
      setMsg("");
    }, 1500); 
    } else {
      setMsg("Invalid OTP ❌");
    }
  };

  return (
    <div className="pageSection">
      <h3>Email OTP Demo (JSON Server)</h3>

      {step === 1 && (
        <>
          <input
            type="email"
            placeholder="Enter email"
            onChange={e => setEmail(e.target.value)}
          />
          <button onClick={sendOtp}>Send OTP</button>
        </>
      )}

      {step === 2 && (
        <>
          <input
            type="text"
            placeholder="Enter OTP"
            onChange={e => setOtp(e.target.value)}
          />
          <button onClick={verifyOtp}>Verify OTP</button>
        </>
      )}

      <p>{msg}</p>
    </div>
  );
};

export default OtpDemo;
