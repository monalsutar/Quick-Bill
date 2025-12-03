"use client";

import { useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../globals.css";

export default function ForgotPassword() {
    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("");
    const [serverOtp, setServerOtp] = useState(null);
    const [newPass, setNewPass] = useState("");
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);


    // STEP 1 — Verify email & send OTP
    const handleEmailSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await axios.post("/api/auth/send-otp", { email });

            if (res.data.success) {
                setServerOtp(res.data.otp);
                setStep(2);
                toast.success("OTP sent to your email 📩");
            } else {
                toast.error("This email is not registered ❌");
            }
        } catch (err) {
            toast.error("Error sending OTP ❌");
        } finally {
            setLoading(false);
        }
    };

    // STEP 2 — Verify OTP
    const handleVerifyOtp = (e) => {
        e.preventDefault();
        setLoading(true);

        setTimeout(() => {
            if (otp == serverOtp) {
                toast.success("OTP verified ✔️");
                setStep(3);
            } else {
                toast.error("Invalid OTP ❌");
            }
            setLoading(false);
        }, 500);
    };

    // STEP 3 — Set new password
    const handleSetNewPassword = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await axios.post("/api/auth/reset-password", {
                email,
                newPass,
            });

            if (res.status === 200) {
                toast.success("Password updated successfully 🎉");

                setTimeout(() => {
                    window.location.href = "/login";
                }, 1200);
            }
        } catch (err) {
            toast.error("Failed to update password ❌");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            style={{
                maxWidth: "400px",
                margin: "50px auto",
                background: "#fff",
                padding: "25px",
                borderRadius: "10px",
                boxShadow: "0 0 12px #ddd",
            }}
        >
            {loading && (
                <div style={{
                    position: "fixed",
                    top: 0, left: 0,
                    width: "100%",
                    height: "100%",
                    background: "rgba(0,0,0,0.4)",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    zIndex: 9999
                }}>
                    <div className="loader"></div>
                </div>
            )}

            <ToastContainer />
            <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
                Forgot Password
            </h2>

            {/* STEP 1: ENTER EMAIL */}
            {step === 1 && (
                <form onSubmit={handleEmailSubmit} className="login-form">
                    <input
                        type="email"
                        placeholder="Enter registered email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <button type="submit">Send OTP</button>
                </form>
            )}

            {/* STEP 2: ENTER OTP */}
            {step === 2 && (
                <form onSubmit={handleVerifyOtp} className="login-form">
                    <input
                        type="password"
                        placeholder="Enter 6-digit OTP"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        maxLength={6}
                        required
                    />

                    <button type="submit">Verify OTP</button>
                </form>
            )}

            {/* STEP 3: SET NEW PASSWORD */}
            {step === 3 && (
                <form onSubmit={handleSetNewPassword} className="login-form">
                    <input
                        type="password"
                        placeholder="Enter new password"
                        value={newPass}
                        onChange={(e) => setNewPass(e.target.value)}
                        required
                    />

                    <button type="submit">Update Password</button>
                </form>
            )}
        </div>
    );
}
