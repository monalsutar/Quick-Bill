<p align="center">
  <img src="https://github.com/user-attachments/assets/8cf6626b-69c7-4dfd-888f-f57f8e780978" width="140" alt="Quick Bill Logo">
</p>

<h1 align="center">Quick Bill</h1>

<p align="center">
  <strong>Modern Billing & Inventory Management System</strong>
</p>

<p align="center">
  Built with Next.js • MongoDB Atlas • Google OAuth • JWT • Razorpay
</p>
<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/JWT-Authentication-black?style=for-the-badge&logo=jsonwebtokens" alt="JWT" />
  <img src="https://img.shields.io/badge/Google-OAuth-4285F4?style=for-the-badge&logo=google&logoColor=white" alt="Google OAuth" />
  <img src="https://img.shields.io/badge/Razorpay-Payment-0C2451?style=for-the-badge&logo=razorpay&logoColor=white" alt="Razorpay" />
</p>

---

# 📖 About

Quick Bill is a full-stack billing and inventory management application designed for retail stores and small businesses. It replaces traditional manual billing with a modern digital workflow, allowing users to manage customers, products, inventory, payments, and invoices from a single platform.

The project demonstrates secure authentication, role-based access, real-time inventory management, invoice generation, and payment gateway integration using modern web technologies.

---

# 📷 Preview

<img src="https://github.com/user-attachments/assets/50f355e1-5e6d-4677-81a7-8616c13a15c2">

---

# 🚀 Tech Stack

| Frontend | Backend | Database | Authentication | Payment |
|-----------|----------|-----------|---------------|----------|
| Next.js | Node.js | MongoDB Atlas | JWT + Google OAuth | Razorpay |

---

# ✨ Application Walkthrough

## 🏠 Landing Page

The landing page introduces Quick Bill with a clean interface and provides secure login options for users and administrators.

<img src="https://github.com/user-attachments/assets/50f355e1-5e6d-4677-81a7-8616c13a15c2">

---

## 🔐 Secure Authentication

Users can register using email credentials or sign in instantly using Google OAuth. JWT-based authentication secures protected routes throughout the application.

| Login | Register |
|-------|----------|
| <img width="1920" height="1080" alt="Screenshot (202)" src="https://github.com/user-attachments/assets/f5af1b00-f41c-4618-8f4e-717c2df17a71" /> | <img width="1920" height="1080" alt="Screenshot (203)" src="https://github.com/user-attachments/assets/e0949fb1-13a3-4964-9d0e-2a98d3555bba" /> |


---

## 📊 Dashboard

The dashboard provides an overview of daily operations, allowing users to quickly access customer management, product inventory, billing, reports, and account settings.

<img width="1920" height="1080" alt="Screenshot (206)" src="https://github.com/user-attachments/assets/2d08f88f-536b-466a-8305-81810eeb7d28" />
<img width="1920" height="1080" alt="Screenshot (205)" src="https://github.com/user-attachments/assets/f863c9a6-09f7-4a80-bf73-ceae02c93c7f" />

<!-- <img width="1920" height="1080" alt="Screenshot (207)" src="https://github.com/user-attachments/assets/5ae41259-3adf-4ee6-a0cf-cc3ecf4715a1" /> -->

---

## 👥 Customer Management

Customer information can be added, updated, searched, and managed from a centralized interface, making repeat billing much faster.

<img src="https://github.com/user-attachments/assets/26cfd271-e43f-48ee-8991-a040042a071a">

---

## 📦 Product & Category Management

Products are organized into categories with pricing and stock information. Inventory is updated automatically after every successful bill generation.

| Categories | Products |
|------------|----------|
| <img src="https://github.com/user-attachments/assets/0dabe33d-a6e7-4b03-ab43-a4f2977713da"> | <img src="https://github.com/user-attachments/assets/8f5a5f5f-d47a-461b-a082-c9efb34d22dc"> |

---

## 💳 Generate Bill

The billing workflow is designed to minimize manual effort. Users simply select a customer, add products, specify quantities, and Quick Bill automatically calculates totals.

<img width="1920" height="1080" alt="Screenshot (217)" src="https://github.com/user-attachments/assets/9fa4ead5-c1fd-4005-8c89-46c8556b3d8c" />
<img width="1920" height="1080" alt="Screenshot (219)" src="https://github.com/user-attachments/assets/bc04bf59-6435-4530-a7b1-6dfcd1c03a63" />
<img width="1920" height="1080" alt="Screenshot (220)" src="https://github.com/user-attachments/assets/5a2ec87c-6227-4dd9-ae2f-82c856eff453" />

---

## 🧾 Invoice Preview

Before finalizing a purchase, users can preview a professional invoice containing customer details, purchased items, GST calculations, and the final payable amount.

<img width="1920" height="1080" alt="Screenshot (213)" src="https://github.com/user-attachments/assets/e2182445-fc06-4e7e-b216-4a32cf327608" />

---

## 💰 Razorpay Payment Integration

Quick Bill integrates Razorpay to provide secure online payment processing. After successful payment, invoices are generated and transaction details are stored.


---

## 📈 Reports & Inventory

Stock reports help monitor available inventory and identify products with low stock, enabling better inventory planning.

<img width="1920" height="1080" alt="Screenshot (224)" src="https://github.com/user-attachments/assets/f587fe33-bfd8-48f6-bcce-25a4f21901fc" />
---

## ⚙️ Additional Features

Quick Bill also includes several utility modules that improve day-to-day operations.

- Bill History
- Search & Pagination
- Responsive Dashboard
- Secure Logout

| Bill History | 
|--------------|
| <img width="1920" height="1080" alt="Screenshot (212)" src="https://github.com/user-attachments/assets/391cd806-5de8-4226-bab9-77f6d023084f" /> |

---

# 🔄 Billing Workflow

```text
Login
   │
   ▼
Dashboard
   │
   ▼
Select Customer
   │
   ▼
Choose Products
   │
   ▼
Generate Bill
   │
   ▼
Online Payment
   │
   ▼
Invoice Preview
   │
   ▼
Download PDF
```

---

# ⚙️ Getting Started

```bash
git clone https://github.com/monalsutar/Quick-Bill.git

cd Quick-Bill

npm install

npm run dev
```

---



---

# 👨‍💻 Author

**Monal Sutar**

Programmer Analyst Trainee @Cognizant

📧 Email: monalsutar7796@gmail.com

💼 LinkedIn: www.linkedin.com/in/monal-sutar-13a9a6235

🐙 GitHub: https://github.com/monalsutar

---

## ⭐ If you enjoyed exploring this project, don't forget to leave a star! ⭐
