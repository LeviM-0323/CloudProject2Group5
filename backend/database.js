import {
  ref,
  push,
  set,
  update,
  remove,
  onValue,
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-database.js";
import { db } from "./firebase-config.js";

const volunteersRef = ref(db, "volunteers");

export async function addVolunteer(volunteer) {
  const newVolunteerRef = push(volunteersRef);
  await set(newVolunteerRef, volunteer);
  return newVolunteerRef.key;
}

export function updateVolunteer(volunteerId, volunteer) {
  return update(ref(db, `volunteers/${volunteerId}`), volunteer);
}

export function deleteVolunteer(volunteerId) {
  return remove(ref(db, `volunteers/${volunteerId}`));
}

export function watchVolunteers(callback, onError) {
  return onValue(
    volunteersRef,
    (snapshot) => {
      callback(snapshot.val() || {});
    },
    onError,
  );
}
