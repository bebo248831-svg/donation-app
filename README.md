# Donation App

A React Native donation app backed by Firebase, with a user side for browsing donations and an admin dashboard for managing the content.

## Features

**User**
- Create an account, sign in and log out with Firebase Authentication
- Browse donation items by category
- View donation details
- Categories and donations update in real time

**Admin**
- Dashboard with total users, donations, amount raised and pending transactions
- Add and edit categories
- Add, edit and delete donation items
- Users and reports management screens

## Tech Stack

- React Native
- Redux Toolkit
- React Navigation
- Firebase Authentication
- Cloud Firestore

## Screenshots

| Login | Register | Home |
|---|---|---|
| <img src="screenshots/login.png" width="220"> | <img src="screenshots/register.png" width="220"> | <img src="screenshots/home.png" width="220"> |

| Dashboard | Categories | Donations |
|---|---|---|
| <img src="screenshots/dashboard2.png" width="220"> | <img src="screenshots/categories.png" width="220"> | <img src="screenshots/donationmangment.png" width="220"> |

| Reports |
|---|
| <img src="screenshots/reports.png" width="220"> |

## Demo Video

- [User demo](https://youtube.com/shorts/3CG4445AgRQ?is=NEHG49abp7_F3Bho)
- [Admin demo](https://youtu.be/2cgOU9ZMR84?is=pG2QN7jWfmgcQZPZ)

## Getting Started

### Requirements

- Node.js
- Android Studio with an emulator or a physical Android device

### Installation

```bash
git clone https://github.com/bebo248831-svg/donation-app.git
cd donation-app
npm install
```

### Firebase Setup

1. Create a Firebase project.
2. Enable Authentication (Email/Password) and Cloud Firestore.
3. Add an Android app with the package name `com.donationapp`.
4. Download `google-services.json` into `android/app/`.
5. Update `firbase.js` with your project configuration.

To use the admin dashboard, set `role` to `admin` on your user document in the `users` collection.

### Run

```bash
npx react-native run-android
```

## Firestore Collections

| Collection | Content |
|------------|---------|
| `users` | User profiles and roles |
| `categories` | Donation categories |
| `donations` | Donation items |
| `donationTransactions` | Donation records |
