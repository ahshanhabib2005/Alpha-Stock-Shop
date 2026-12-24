import {
  onAuthStateChanged,
  signInWithPopup,
  signOut
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { auth, db, googleProvider } from "./firebase-config.js";

export async function loginWithGoogle() {
  const res = await signInWithPopup(auth, googleProvider);
  return res.user;
}

export async function logoutUser() {
  await signOut(auth);
}

export function watchRole(allowedRoles, onAuthorized, onBlocked) {
  return onAuthStateChanged(auth, async (user) => {
    if (!user) {
      onBlocked?.("SIGNED_OUT", null);
      return;
    }
    try {
      const snap = await getDoc(doc(db, "roles", user.uid));
      const role = snap.exists() ? snap.data().role : null;
      if (role && allowedRoles.includes(role)) {
        onAuthorized?.(user, role);
      } else {
        onBlocked?.("UNAUTHORIZED", user);
      }
    } catch (err) {
      onBlocked?.("ERROR", user, err);
    }
  });
}