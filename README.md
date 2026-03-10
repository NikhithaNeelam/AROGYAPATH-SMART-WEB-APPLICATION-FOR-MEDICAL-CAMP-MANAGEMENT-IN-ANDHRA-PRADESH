# ArogyaPath - Smart Medical Camp Management

ArogyaPath is a specialized web application designed to streamline the management and discovery of medical camps across rural and urban Andhra Pradesh.

## 🚀 Current Status: MVP / Demo Ready
The project is currently in the **Demonstration Phase**. It features a fully interactive UI, role-based dashboards, and AI-powered analytics.

## 🛠 Tech Stack Details

### **Frontend**
*   **Next.js 15 (App Router)**: Core framework for high-performance React applications.
*   **React 18**: UI library for building dynamic user interfaces.
*   **Tailwind CSS**: Utility-first CSS for responsive and modern styling.
*   **ShadCN UI**: Accessible, professional UI components.
*   **Leaflet.js**: Interactive geospatial mapping for camp tracking.

### **Backend & Infrastructure**
*   **Firebase Authentication**: Secure user management and role-based access control (Panchayat vs. Hospital Admin).
*   **Genkit**: Framework for orchestrating AI workflows on the server.
*   **Google Gemini (2.5 Flash)**: The generative AI model powering feedback analysis and insights.
*   **Next.js Server Actions**: Secure execution of server-side logic and AI flows.
*   **Firebase App Hosting**: Next-generation hosting for server-side rendered apps.

### **Database**
*   **Cloud Firestore (NoSQL)**: Real-time, scalable document database storing user profiles and medical camp metadata.
*   **Firestore Security Rules**: Server-side security layer ensuring data integrity and authorized access.

## ✨ Key Features

### 📍 Interactive Medical Map
* **Geospatial Tracking**: View all medical camps across AP on a responsive map.
* **Status Coding**: Markers are color-coded (Green: Upcoming, Blue: Ongoing, Red: Completed).
* **Quick Access**: Click any marker to view camp details or navigate to the registration page.

### 📋 Camp Directory & Management
* **Searchable Database**: Filter camps by district, mandal, or status.
* **Detailed Profiles**: Each camp features a full breakdown of services, organization details, and requirements.
* **Scheduling System**: (Panchayat Role) Propose new camps with specific coordinates and service lists.

### 🤖 AI Feedback Analysis
* **Genkit Integration**: Uses Google's Gemini model to analyze raw feedback text.
* **Trend Identification**: Automatically extracts positive/negative trends and areas for improvement from camp reports.

### 👥 Role-Based Dashboards
* **Panchayat Members**: Focus on scheduling and local camp tracking.
* **Hospital/NGO Admins**: Focus on analytics, participant stats, and feedback analysis.

## 🔑 Demo Access
For the purpose of the demo, you can use **any email and password** to log in. 
* Use the **Quick Login** buttons on the login page to easily switch between **Panchayat** and **Hospital** views.
