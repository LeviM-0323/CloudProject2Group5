import {
  ref,
  push,
  set,
  onValue,
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-database.js";
import { db } from "./firebase-config.js";

const volunteersRef = ref(db, "volunteers");

export async function addVolunteer(student) {
  const newVolunteerRef = push(volunteersRef);
  await set(newVolunteerRef, student);
  return newVolunteerRef.key;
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
