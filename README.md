# ArogyaPath - Smart Medical Camp Management

ArogyaPath is a specialized web application designed to streamline the management and discovery of medical camps across rural and urban Andhra Pradesh.

## 🚀 Current Status: MVP / Demo Ready
The project is currently in the **Demonstration Phase**. It features a fully interactive UI, role-based dashboards, and AI-powered analytics.

## 📊 Project Statistics (Initial Data)
*   **10 Pre-populated Medical Camps**: Covering 2024–2026.
*   **26 Districts of Andhra Pradesh**: Complete geospatial coverage.
*   **10+ Unique Medical Services**: From Dental Scaling to Cardiac ECGs.
*   **2 Distinct User Roles**: Role-based access for Panchayats and Hospitals.

## 🛠 Tech Stack Details

### **Frontend (The User Interface)**
*   **Next.js 15 (App Router)**: Core framework for high-performance React applications.
*   **React 18**: UI library for building dynamic and interactive user interfaces.
*   **Tailwind CSS**: Utility-first CSS framework for a responsive and consistent "Health Green" design.
*   **ShadCN UI**: Accessible, professional UI components built on Radix UI.
*   **Leaflet.js & React-Leaflet**: Interactive geospatial mapping for tracking medical camps.
*   **Lucide React**: Clean, consistent iconography for intuitive navigation.
*   **Firebase Client SDK**: Direct, secure access to Auth and Firestore services.

### **Backend & Infrastructure (The Engine)**
*   **Firebase Authentication**: Secure user management and role-based access control (RBAC).
*   **Genkit**: Framework for orchestrating AI workflows on the server.
*   **Google Gemini (2.5 Flash)**: The generative AI model powering feedback analysis.
*   **Next.js Server Actions**: Secure execution of server-side logic and AI flows.
*   **Firebase App Hosting**: Next-generation hosting for server-side rendered (SSR) apps.

### **Database & Data Management**
*   **Cloud Firestore (NoSQL)**: Real-time, scalable document database for storing user profiles and camp metadata.
*   **Security Rules**: Enforces role-based data protection directly at the database level (RBAC).
*   **Genkit Transformation**: Uses AI to manage the conversion of raw feedback into structured insights.
*   **Zod Validation**: Manages data integrity by enforcing strict schemas for all server-side inputs.
*   **Geospatial Processing**: Manages coordinates for real-time map rendering and district-level filtering via Leaflet.

## ✨ Key Features

### 📍 Interactive Medical Map
* **Geospatial Tracking**: View all medical camps across AP on a responsive map.
* **Status Coding**: Markers are color-coded (Green: Upcoming, Blue: Ongoing, Red: Completed).
* **Quick Access**: Click any marker to view camp details or navigate to the registration page.

### 📋 Camp Directory & Management
* **Searchable Database**: Filter camps by district, mandal, or status.
* **Detailed Profiles**: Each camp features a full breakdown of services and organization details.
* **Scheduling System**: (Panchayat Role) Propose new camps with specific coordinates.

### 🤖 AI Feedback Analysis
* **Genkit Integration**: Uses Google's Gemini model to analyze raw feedback text.
* **Trend Identification**: Automatically extracts positive/negative trends and areas for improvement.

### 👥 Role-Based Dashboards
* **Panchayat Members**: Focus on scheduling and local camp tracking.
* **Hospital/NGO Admins**: Focus on analytics, participant stats, and feedback analysis.

## 🔑 Demo Access
For the purpose of the demo, you can use **any email and password** to log in. 
* Use the **Quick Login** buttons on the login page to easily switch between **Panchayat** and **Hospital** views.
