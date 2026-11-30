# CloudProject2Group5 — Community Volunteer Management System

A cloud-based web application developed for **INFO-3172 (Leveraging the Cloud) — Group Project 2** that enables community organizations, charities, and nonprofits to manage volunteer registrations, contact details, availability, and role assignments in real time.

---

## Project Overview

Managing volunteer registrations, availability schedules, and event roles manually often leads to outdated spreadsheets and coordination errors. The **Community Volunteer Management System** provides a responsive, authenticated web portal backed by **Firebase Realtime Database**, allowing coordinators to create, view, update, and remove volunteer records with instant cloud synchronization across sessions without manual page refreshes.

---

## Features

- **User Authentication:** Secure sign-up, sign-in, and sign-out powered by Firebase Authentication (`Email/Password`), restricting database access to authenticated users only.
- **Realtime Volunteer Management (CRUD):**
  - **Create:** Register new volunteers with full validation for required fields and email formatting.
  - **Read:** Automatically retrieve and display all volunteer records in real time using Firebase's `onValue()` listener.
  - **Update:** Edit existing volunteer details (availability, preferred role, active/inactive status, contact info) with instant UI updates.
  - **Delete:** Remove volunteer records safely after user confirmation.
- **Responsive Interface:** Clean, mobile-friendly dashboard and authentication forms built with Bootstrap 5 and custom CSS.
- **Database Security:** Configured Firebase Realtime Database Security Rules to block unauthenticated public read/write access.

---

## Technologies Used

- **Frontend:** HTML5, CSS3, JavaScript (ES6 Modules), Bootstrap 5.3
- **Backend & Cloud Services:** Firebase Realtime Database, Firebase Authentication (Firebase JS SDK v12.6.0)
- **Version Control & Collaboration:** Git & GitHub (feature branches, pull requests, and code reviews)

---

## Project Structure

```text
CloudProject2Group5/
├── index.html               # Main volunteer management dashboard (authenticated)
├── login.html               # User sign-in page
├── register.html            # New user account registration page
├── css/
│   └── style.css            # Custom styling and layout overrides
├── backend/
│   ├── firebase-config.js   # Firebase app, Auth, and Realtime Database initialization
│   ├── auth.js              # Authentication helper functions (register, login, logout, state watcher)
│   ├── database.js          # Realtime Database CRUD operations (add, watch, update, delete)
│   ├── app.js               # Main dashboard UI logic, validation, and event listeners
│   ├── login.js             # Login form submission handler
│   └── register.js          # Registration form submission handler
└── README.md                # Project documentation and setup guide
```

---

## Setup & Installation Instructions

### 1. Clone the Repository
```bash
git clone [https://github.com/](https://github.com/)<your-org-or-username>/CloudProject2Group5.git
cd CloudProject2Group5
```

### 2. Configure Firebase
1. Open the [Firebase Console](https://console.firebase.google.com/) and select your project (`cloudproject2-8cf6b`).
2. Under **Authentication → Sign-in method**, ensure **Email/Password** is enabled.
3. Under **Realtime Database**, verify your database instance is active.
4. Ensure your web app's Firebase configuration object is present in `backend/firebase-config.js`.
   > **Security Note:** Never commit private service-account credentials or user passwords to GitHub.

### 3. Apply Realtime Database Security Rules
In the Firebase Console under **Realtime Database → Rules**, publish the following rules so only authenticated users can read or write volunteer records:
```json
{
  "rules": {
    "volunteers": {
      ".read": "auth != null",
      ".write": "auth != null"
    }
  }
}
```

### 4. Run the Application Locally
Because the project uses ES6 JavaScript modules (`type="module"`), serve the files through a local HTTP server rather than opening `.html` files directly via `file://`:
- **Using VS Code:** Install the **Live Server** extension, right-click `login.html` or `index.html`, and select **Open with Live Server**.
- **Using Python:** Run `python -m http.server 8000` in the project root and navigate to `http://localhost:8000/login.html`.

---

## Group 5 Members & Responsibilities

| Group Member | Username | Responsibilities |
| :--- | :--- | :--- |
| **Adegbenro, Angel** | `a_adegbenro` | Frontend UI design, Bootstrap 5 responsive layout, and custom CSS styling |
| **Cardona Nino, Sebastian** | `s_cardonanino` | Project documentation (`README.md`), GitHub branch/PR workflow management, and testing |
| **Chibuzor, Chinedu** | `c_chibuzor` | Firebase Realtime Database integration, CREATE and READ (`onValue`) operations |
| **Hong, Jon** | `j_hong` | UPDATE and DELETE CRUD operations, form input validation, and error handling |
| **Mclean, Levi** | `l_mclean215318` | Firebase Authentication (`login`, `register`, `auth.js`) and Realtime Database Security Rules |

---

## License

This project was created for academic purposes as part of **INFO-3172: Leveraging the Cloud**.
