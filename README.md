# CloudProject2Group5 — Community Volunteer Management System

A cloud-based web application developed for **INFO-3172 (Leveraging the Cloud) -- Group Project 2** that enables community organizations, charities, and nonprofits to manage volunteer registrations, contact details, availability, and role assignments in real time.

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

## Vision

### Vision Statement
Community nonprofits and event coordinators need a fast, reliable way to register volunteers, track availability and preferred roles, and keep active records up to date without relying on scattered spreadsheets or manual page refreshes. The **Community Volunteer Management System** provides a simple, cloud-connected web application backed by Firebase Realtime Database and Firebase Authentication so coordinators can manage volunteer data securely in real time.

### Target Users & Alternatives
- **Primary Users:** Volunteer coordinators and authorized organization staff managing event sign-ups and records.
- **Current Alternatives:** Paper sign-up sheets, static spreadsheets, or manual form exports that require frequent manual syncing and lack instant shared updates.

### Core Product Capabilities
- **Volunteer Onboarding & Records:** Capture volunteer contact details, availability, preferred roles, and active/inactive status in one structured place.
- **Live Cloud Synchronization:** Automatically reflect additions, edits, and deletions across active sessions in real time.
- **Controlled Access & Reliability:** Restrict database reads and writes to authenticated users while validating inputs and handling errors clearly.

### Key Risks & Mitigations
- **Unauthenticated Data Access:** Mitigated by enforcing Firebase Authentication checks in the app and restricting read/write access (`auth != null`) in Firebase Realtime Database Security Rules.
- **Invalid or Incomplete Entries:** Mitigated by required-field checks, email format validation, confirmation prompts before deletion, and clear error messages.
- **Credential Exposure in Git:** Mitigated by keeping Firebase configuration clean and never committing private keys, service accounts, or passwords to GitHub.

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

### 3. Apply Realtime Database Security Rules
In the Firebase Console under **Realtime Database → Rules**, paste the contents of [`firebase.rules`](./firebase.rules) and click **Publish**. These rules deny access by default and allow only signed-in users to read or write `/volunteers`. Because this app currently shares one volunteer collection, every signed-in account can access all volunteer records; per-user restrictions would require changing the data model and app queries.

Each volunteer is stored under a unique key generated by Firebase `push()`. That key is the Volunteer ID; the record contains:
```text
volunteers/
  <Firebase-generated ID>/ # Volunteer ID
    name                   # Full name
    email                  # Email address
    phone                  # Contact number
    availability           # Weekdays, Weekends, or Both
    preferredRole          # Registration, event support, food distribution, etc.
    status                 # Active or Inactive
```

### 4. Run the Application Locally
Because the project uses ES6 JavaScript modules (`type="module"`), serve the files through a local HTTP server rather than opening `.html` files directly via `file://`:
- **Easiest, with no project dependencies:** From the project root, run `python -m http.server 8000` and open `http://localhost:8000/login.html`. Stop it with `Ctrl+C`.
- **From VS Code:** If the Live Server extension is already installed, right-click `login.html` and select **Open with Live Server**.

For a public deployment, Firebase Hosting is the most direct fit: initialize Hosting with the Firebase CLI, select the existing Firebase project, use this project directory as the public directory, then run `firebase deploy --only hosting`. Keep the Realtime Database rules published separately as described above; static hosting does not secure the database.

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
