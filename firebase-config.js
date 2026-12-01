// Paste your Firebase web app settings here (Firebase console > Project settings > Your apps > Config).
// These values are safe to be public: the Firestore rules decide who can edit.
window.FB_CONFIG = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_PROJECT_ID.firebaseapp.com",
  projectId: "PASTE_PROJECT_ID",
  storageBucket: "PASTE_PROJECT_ID.appspot.com",
  messagingSenderId: "PASTE_SENDER_ID",
  appId: "PASTE_APP_ID"
};
// Emails allowed into the Admin page. Must match the emails in firestore.rules.
window.FB_ADMINS = ["owner@gmail.com"];
