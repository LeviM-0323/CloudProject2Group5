import { addVolunteer, watchVolunteers } from "./database.js";

import {
  onAuthStateChanged,
  signOut,
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

import { auth } from "./firebase-config.js";

// Existing HTML elements
const form = document.getElementById("volunteerForm");
const message = document.getElementById("message");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const courseInput = document.getElementById("course");
const rows = document.getElementById("volunteerRows");
const volunteerApp = document.getElementById("volunteerApp");

// Authentication elements
const logoutButton = document.getElementById("logoutButton");
const userEmail = document.getElementById("userEmail");

// Store the function used to stop the database listener
let unsubscribeVolunteers = null;

// Track the authenticated user
let currentUser = null;

// AUTHENTICATION: Check whether user is signed in
onAuthStateChanged(auth, (user) => {
  // Stop the previous realtime database listener
  if (unsubscribeVolunteers) {
    unsubscribeVolunteers();
    unsubscribeVolunteers = null;
  }

  if (user) {
    currentUser = user;
    volunteerApp.hidden = false;

    // Display signed-in user's email
    if (userEmail) {
      userEmail.textContent = user.email;
    }

    // Enable the volunteer form
    form.querySelectorAll("input, button").forEach((element) => {
      element.disabled = false;
    });

    // Start listening for volunteer records
    loadVolunteers();
  } else {
    currentUser = null;
    volunteerApp.hidden = true;

    // Clear volunteer records from the screen
    rows.replaceChildren();

    // Disable the form
    form.querySelectorAll("input, button").forEach((element) => {
      element.disabled = true;
    });

    // Redirect to login page
    window.location.replace("login.html");
  }
});

// CREATE: Save volunteer to Firebase
form.addEventListener("submit", async (event) => {
  event.preventDefault();

  // Check authentication before saving
  if (!currentUser) {
    message.textContent = "Please sign in to save volunteer records.";
    return;
  }

  const volunteer = {
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    course: courseInput.value.trim(),
  };

  // Existing input validation
  if (!volunteer.name || !volunteer.email || !volunteer.course) {
    message.textContent = "Please complete all fields.";
    return;
  }

  try {
    await addVolunteer(volunteer);

    message.textContent = "volunteer saved successfully.";

    form.reset();
  } catch (error) {
    message.textContent = "Save failed: " + error.message;

    console.error("Firebase save error:", error);
  }
});

// READ: Display volunteer records in realtime
function loadVolunteers() {
  unsubscribeVolunteers = watchVolunteers(
    (records) => {
      rows.replaceChildren();

      const volunteers = Object.values(records);

      if (volunteers.length === 0) {
        const tr = document.createElement("tr");
        const td = document.createElement("td");

        td.colSpan = 3;
        td.textContent = "No volunteer records yet.";

        tr.appendChild(td);
        rows.appendChild(tr);

        return;
      }

      volunteers.forEach((volunteer) => {
        const tr = document.createElement("tr");

        [volunteer.name, volunteer.email, volunteer.course].forEach((value) => {
          const td = document.createElement("td");

          td.textContent = value ?? "";

          tr.appendChild(td);
        });

        rows.appendChild(tr);
      });
    },

    (error) => {
      message.textContent = "Read failed: " + error.message;

      console.error("Firebase read error:", error);
    },
  );
}

// LOGOUT: Sign out the current user
if (logoutButton) {
  logoutButton.addEventListener("click", async () => {
    try {
      await signOut(auth);

      window.location.replace("login.html");
    } catch (error) {
      message.textContent = "Logout failed: " + error.message;

      console.error("Firebase logout error:", error);
    }
  });
}
