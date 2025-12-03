"use client";

import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import Image from "next/image";
import Logo from "../logo4.png";
import "./CustomerPage.css";
import { ToastContainer, toast } from "react-toastify";

export default function CustomerPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [popupData, setPopupData] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);



  const handleKeepOldName = () => {
    setShowPopup(false);
    router.push(`/proceed?customerId=${popupData.customerId}`);
  };

  const handleUpdateName = async () => {
    setProcessing(true);

    try {
      const res = await axios.post("/api/customers", {
        name,
        email,
        phone,
        address,
        forceUpdate: true,
      });

      toast(res.data.message);
      router.push(`/proceed?customerId=${res.data.customerId}`);

    } catch (e) {
      toast.error("Update failed!");
    } finally {
      setProcessing(false);
      setShowPopup(false);
    }
  };

  const handleNameChange = async (val) => {
    setName(val);

    if (val.length < 1) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    try {
      const res = await axios.get(`/api/customers/search?search=${val}`);
      setSuggestions(res.data);

      if (res.data.length > 0) {
        setShowSuggestions(true);
      } else {
        setShowSuggestions(false);
      }
    } catch {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };


  const handleSuggestionClick = (cust) => {
    setName(cust.name);
    setEmail(cust.email);
    setPhone(cust.phone);
    setAddress(cust.address);

    setShowSuggestions(false);
  };



  const handleAddAndProceed = async () => {
    if (!name || !email || !phone || !address) {
      toast("Please fill all fields!");
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post("/api/customers", {
        name,
        email,
        phone,
        address,
      });

      toast(res.data.message);
      router.push(`/proceed?customerId=${res.data.customerId}`);

    } catch (err) {
      const data = err.response?.data;

      // 🛑 Phone exists but name different → show popup
      if (err.response?.status === 409 && data?.askChoice) {
        setPopupData(data);
        setShowPopup(true);
        return;
      }

      toast.error("Error adding customer!");
    } finally {
      setLoading(false);
    }
  };





  return (
    <>
      <ToastContainer />
      <div className="customer-layout">
        {/* Topbar */}
        <header className="topbar">
          <div className="topbar-left">
            <Image src={Logo} alt="QuickBill Logo" />
          </div>


          <button className="back-btn" onClick={() => router.push("/userDashboard")}>
            ← <span>Back to Dashboard</span>
          </button>

          <div className="topbar-right">
            <div className="user-info">
              <span className="user-name">{session?.user?.name || "User"}</span>
              <span className="user-role">{session?.user?.email || "user@quickbill.com"}</span>
            </div>
            <img
              src={session?.user?.image || "/user.png"}
              alt="User"
              className="user-avatar"
            />
          </div>
        </header>


        {/* Main */}
        <main className="customer-main">
          <div className="customer-card">
            <div className="image-section">
              <img
                // src="\customer.png"
                src="https://img.freepik.com/free-vector/hand-drawn-flat-design-sales-representative-illustration_23-2149347412.jpg?semt=ais_hybrid&w=740&q=80"
                alt="Customer Illustration"
                className="customer-image"
              />
            </div>
            <div className="form-section">
              <h1>Add New <span>Customer</span></h1>
              <p>Save your customer details to generate bills easily.</p>

              <div className="input-group">

                <div className="autocomplete-wrapper">
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={name}
                    onChange={(e) => handleNameChange(e.target.value)}
                  />

                  {showSuggestions && (
                    <ul className="suggestions-list">
                      {suggestions.map((cust) => (
                        <li key={cust._id} onClick={() => handleSuggestionClick(cust)}>
                          {cust.name} — {cust.phone}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>


                <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} />
                <input
                  type="text"
                  placeholder="Phone Number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  maxLength={10}
                />
                <input type="text" placeholder="Address" value={address} onChange={(e) => setAddress(e.target.value)} />
              </div>

              <button className="customer-submit-btn" onClick={handleAddAndProceed}>
                ➕ Add Customer & Proceed
              </button>
            </div>


          </div>
        </main>

        {loading && (
          <div className="loader-overlay">
            <div className="loader"></div>
          </div>
        )}

        {showPopup && (
          <div className="popup-overlay">
            <div className="popup-card">
              <h2>Phone Number Already Exists</h2>

              <p>
                This phone number is already registered with: <br />
                <strong className="highlight-blue">{popupData.existingName}</strong>
              </p>

              <p>
                You entered a new name: <br />
                <strong className="highlight-green">{popupData.newName}</strong>
              </p>

              <p className="question-text">What do you want to do?</p>

              <div className="popup-buttons">
                <button className="keep-btn" onClick={handleKeepOldName}>
                  Keep Existing Name
                </button>

                <button
                  className="update-btn"
                  onClick={handleUpdateName}
                  disabled={processing}
                >
                  {processing ? "Updating..." : "Update to New Name"}
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </>
  );
}
