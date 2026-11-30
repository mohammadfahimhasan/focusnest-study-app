# FocusNest — React + Vite + Tailwind + Firebase Authentication

A responsive study-space SPA demonstrating controlled React forms, client-side validation, Firebase email/password sign-up and sign-in, auth-state listening, and sign-out.

## 1. Run locally

```bash
npm install
```

Create a `.env` file in the project root by copying `.env.example`, then fill in your Firebase web app config.

```bash
npm run dev
```

## 2. Firebase setup (required)

1. Open https://console.firebase.google.com/ and create a project.
2. Add a Web App (`</>`), register it, and copy the Firebase config values.
3. In **Authentication → Sign-in method**, enable **Email/Password**.
4. Paste the values into `.env` using the exact `VITE_FIREBASE_...` variable names in `.env.example`.
5. Stop and restart the Vite server after changing `.env`.

Do not commit `.env`. The `.gitignore` already excludes it.

## 3. Push to GitHub

Create an empty GitHub repository named `focusnest`, then run these commands from this folder:

```bash
git init
git add .
git commit -m "Build FocusNest React Firebase authentication SPA"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/focusnest.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

## Concepts demonstrated

- React SPA created with Vite
- Controlled inputs (`value` + `onChange`)
- Form validation before submission
- Firebase `createUserWithEmailAndPassword`
- Firebase `signInWithEmailAndPassword`
- Firebase `onAuthStateChanged`
- Firebase `signOut` and `updateProfile`
- Loading and feedback states
- Responsive Tailwind CSS design
