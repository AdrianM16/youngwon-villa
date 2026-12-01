YOUNGWON'S VILLA WEBSITE - SETUP (free)

Files
- index.html ............ the website (Home, The Villa, Rates, Calendar, Guest Handbook, FAQ, Book)
- handbook.pdf .......... printable guest handbook (Download PDF button on the Guest Handbook page)
- img/ .................. photos (replace a file here to change a photo)
- firebase-config.js .... paste your Firebase settings + admin email here
- firestore.rules ....... security rules (paste into Firebase > Firestore > Rules)

Admin page: open  your-site-link/#admin  and sign in with the admin email + password.
Guests never see an Admin link. If someone opens #admin they only see a sign-in box,
and Firebase refuses any change that doesn't come from the admin email.
