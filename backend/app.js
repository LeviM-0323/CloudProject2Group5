import {
  addVolunteer,
  deleteVolunteer,
  updateVolunteer,
  watchVolunteers,
} from "./database.js";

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
const phoneInput = document.getElementById("phone");
const availabilityInput = document.getElementById("availability");
const preferredRoleInput = document.getElementById("preferredRole");
const statusInput = document.getElementById("status");
const rows = document.getElementById("volunteerRows");
const volunteerApp = document.getElementById("volunteerApp");
const submitButton = form.querySelector('button[type="submit"]');

// Authentication elements
const logoutButton = document.getElementById("logoutButton");
const userEmail = document.getElementById("userEmail");

// Store the function used to stop the database listener
let unsubscribeVolunteers = null;

// Track the authenticated user
let currentUser = null;
let editingVolunteerId = null;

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
    phone: phoneInput.value.trim(),
    availability: availabilityInput.value.trim(),
    preferredRole: preferredRoleInput.value.trim(),
    status: statusInput.value.trim()
  };

  // Existing input validation
  if (!volunteer.name || !volunteer.email || !volunteer.phone || !volunteer.availability || !volunteer.preferredRole || !volunteer.status) {
    message.textContent = "Please complete all fields.";
    return;
  }

  try {
    if (editingVolunteerId) {
      await updateVolunteer(editingVolunteerId, volunteer);
      message.textContent = "volunteer updated successfully.";
      editingVolunteerId = null;
      submitButton.textContent = "Save Information";
    } else {
      await addVolunteer(volunteer);
      message.textContent = "volunteer saved successfully.";
    }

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

      const volunteers = Object.entries(records);

      if (volunteers.length === 0) {
        const tr = document.createElement("tr");
        const td = document.createElement("td");

        td.colSpan = 7;
        td.textContent = "No volunteer records yet.";

        tr.appendChild(td);
        rows.appendChild(tr);

        return;
      }

      volunteers.forEach(([volunteerId, volunteer]) => {
        const tr = document.createElement("tr");

        [volunteer.name, volunteer.email, volunteer.phone, volunteer.availability, volunteer.preferredRole, volunteer.status].forEach((value) => {
          const td = document.createElement("td");

          td.textContent = value ?? "";

          tr.appendChild(td);
        });

        const actions = document.createElement("td");
        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "btn btn-sm btn-primary me-2";
        editButton.textContent = "Edit";
        editButton.addEventListener("click", () => {
          nameInput.value = volunteer.name ?? "";
          emailInput.value = volunteer.email ?? "";
          phoneInput.value = volunteer.phone ?? "";
          availabilityInput.value = volunteer.availability ?? "";
          preferredRoleInput.value = volunteer.preferredRole ?? "";
          statusInput.value = volunteer.status ?? "";
          editingVolunteerId = volunteerId;
          submitButton.textContent = "Update Information";
        });

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "btn btn-sm btn-danger";
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", async () => {
          if (!window.confirm("Delete this volunteer?")) {
            return;
          }

          try {
            await deleteVolunteer(volunteerId);
            if (editingVolunteerId === volunteerId) {
              editingVolunteerId = null;
              form.reset();
              submitButton.textContent = "Save Information";
            }
            message.textContent = "volunteer deleted successfully.";
          } catch (error) {
            message.textContent = "Delete failed: " + error.message;
            console.error("Firebase delete error:", error);
          }
        });

        actions.append(editButton, deleteButton);
        tr.appendChild(actions);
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
