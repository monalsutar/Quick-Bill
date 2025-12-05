"use client";

import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "./stock.css";

export default function AddUserForm({ onUserAdded }) {
    const [form, setForm] = useState({
        name: "",
        phone: "",
        email: "",
        pass: "",
        role: "worker",
        googleId: "",
        image: ""
    });

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleAdd = async () => {
        if (!form.name || !form.email) {
            toast.error("Name & Email are required");
            return;
        }

        try {
            const res = await axios.post("/api/admin/addUser", form);
            if (res.data.success) {
                toast.success("User added successfully!");
                setForm({
                    name: "",
                    phone: "",
                    email: "",
                    pass: "",
                    role: "worker",
                    googleId: "",
                    image: ""
                });
                onUserAdded();
            }
        } catch (error) {
            toast.error("Failed to add user");
        }
    };

    return (
        <div className="add-user-box">
            <h3>Add New User</h3>

            <input name="name" placeholder="Full Name" value={form.name} onChange={handleChange} />
            <input name="phone"
                placeholder="Phone"
                value={form.phone}
                onChange={handleChange}
                maxLength={10}
            />
            <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
            <input name="pass" placeholder="Password" type="password" value={form.pass} onChange={handleChange} />

            <select name="role" value={form.role} onChange={handleChange}>
                <option value="worker">Worker</option>
                <option value="admin">Admin</option>
            </select>

            {/* <input name="googleId" placeholder="Google ID (optional)" value={form.googleId} onChange={handleChange} /> */}
            {/* <input name="image" placeholder="Profile Image URL" value={form.image} onChange={handleChange} /> */}

            <button onClick={handleAdd}>Add User</button>
        </div>
    );
}
