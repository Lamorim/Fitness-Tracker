# Fitness Activity Tracker

## Project Description

Fitness Activity Tracker is a web application built with React and Firebase that allows users to track their fitness activities and manage their workout information.

Users can create an account, log in, record workouts, manage their fitness profile, and view an overview of their progress on a dashboard. Workout and profile information is stored in Firebase Cloud Firestore.

## Team Members

-Lucas Amorim
-Oluwatobi Adegbola
-Logan Addison 


## Features Implemented

### User Authentication
- User registration and login using Firebase Authentication.
- Secure logout functionality.
- Individual user accounts.

### Dashboard
- Displays the total number of workouts.
- Calculates total workout duration in hours and minutes.
- Displays the number of strength workouts.
- Shows the five most recent workouts.

### Workout Management
- Add new workouts.
- View saved workouts.
- Edit existing workouts.
- Delete workouts.
- Record exercise name, category, sets, reps, weight, duration, date, and notes.
- Workout duration is entered in minutes and displayed in hours and minutes where appropriate.

### Fitness Profile
- Save personal fitness information.
- Record age, height, and weight.
- Select a fitness goal, such as building muscle.
- Store profile information in Cloud Firestore.
- Use feet/inches for height and pounds (lbs) for weight.

### Database
- Firebase Cloud Firestore stores workout and profile information.
- Workout records are associated with individual user accounts.
- Firestore security rules restrict users to their own data.

## Technologies Used

- React
- JavaScript
- HTML
- CSS
- Firebase Authentication
- Firebase Cloud Firestore
- Vite

## Firebase Setup Instructions

1. Visit the [Firebase Console](https://console.firebase.google.com/).
2. Create a Firebase project.
3. Register a Web App within your Firebase project.
4. Enable **Authentication** and select the Email/Password sign-in provider.
5. Create a **Cloud Firestore** database.
6. Configure your Firestore security rules to restrict access to authenticated users and their own records.
7. Copy your Firebase Web App configuration.

### Environment Variable

env

VITE_FIREBASE_API_KEY=YOUR_API_KEY
VITE_FIREBASE_AUTH_DOMAIN=YOUR_AUTH_DOMAIN
VITE_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET=YOUR_STORAGE_BUCKET
VITE_FIREBASE_MESSAGING_SENDER_ID=YOUR_MESSAGING_SENDER_ID
VITE_FIREBASE_APP_ID=YOUR_APP_ID



### Install Dependencies

Open a terminal in the project directory and run:

bash
npm install


### Run the Application

Start the development server:

bash
npm run dev

Open the local URL displayed in your terminal to access the application.

## Project Structure

fitness-tracker/
├── src/
│   ├── components/
│   ├── pages/
│   ├── App.jsx
│   ├── firebase.js
│   ├── index.css
│   └── main.jsx
├── .env
├── index.html
├── package.json
└── README.md

