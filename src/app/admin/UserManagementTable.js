"use client";

import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export default function UserManagementTable({ users, refreshUsers }) {
    const [selected, setSelected] = useState(null);
    
    // -------- Pagination --------
    const rowsPerPage = 10;
    const [page, setPage] = useState(1);

    const startIndex = (page - 1) * rowsPerPage;
    const visibleUsers = users.slice(startIndex, startIndex + rowsPerPage);

    const totalPages = Math.ceil(users.length / rowsPerPage);

    // -------- SELECT / UNSELECT ROW --------
    const handleRowClick = (user) => {
        // 🚫 Prevent selecting admin rows
        if (user.role === "admin") {
            toast.info("Admin user cannot be selected");
            return;
        }

        if (selected && selected._id === user._id) {
            setSelected(null);
        } else {
            setSelected(user);
        }
    };

    // -------- DELETE USER --------
    const deleteUser = async () => {
        if (!selected) return;

        try {
            const res = await axios.delete(`/api/admin/deleteUser/${selected._id}`);
            if (res.data.success) {
                toast.success("User deleted!");
                refreshUsers();
                setSelected(null);
            }
        } catch (err) {
            toast.error("Failed to delete user");
        }
    };

    return (
        <>
            {/* Delete Button */}
            <div className="table-actions">
                {selected && (
                    <button className="delete-btn" onClick={deleteUser}>
                        🗑 Delete Selected User
                    </button>
                )}
            </div>

            {/* User Table */}
            <table className="user-table">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Role</th>
                        <th>Last Login</th>
                        <th>Created At</th>
                    </tr>
                </thead>

                <tbody>
                    {visibleUsers.map((u, index) => (
                        <tr
                            key={u._id}
                            className={
                                (selected?._id === u._id ? "selected-row " : "") +
                                (u.role === "admin" ? "admin-row" : "")
                            }
                            onClick={() => handleRowClick(u)}
                        >
                            <td>{index + 1}</td>
                            <td>{u.email}</td>
                            <td>{u.phone || "Google"}</td>
                            <td>{u.role}</td>
                            <td>{u.lastLogin ? new Date(u.lastLogin).toLocaleString() : "—"}</td>
                            <td>{u.createdAt ? new Date(u.createdAt).toLocaleString() : "—"}</td>
                        </tr>
                    ))}

                    {visibleUsers.length === 0 && (
                        <tr>
                            <td colSpan="6" style={{ textAlign: "center" }}>
                                No users found.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>

            {/* Pagination */}
            <div className="pagination">
                <button disabled={page === 1} onClick={() => setPage(page - 1)}>
                    ⬅ Prev
                </button>

                <span>
                    Page {page} / {totalPages}
                </span>

                <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>
                    Next ➡
                </button>
            </div>
        </>
    );
}
