# Firebase Configuration Guide

This guide explains the Firebase setup and configuration files used in the PSTO_KALINGA_PRISM project.

---

## 📋 Overview

Firebase is a Backend-as-a-Service (BaaS) platform that provides various services for building web and mobile applications. This project uses Firebase for:

- **Authentication** - User login and registration
- **Realtime Database** - Real-time data synchronization
- **Storage** - File and image storage
- **Analytics** - User behavior tracking

---

## 🏗️ Architecture

The Firebase configuration is split into multiple files for better organization and maintainability:

```
data/
├── firebase/
│   ├── firebase.config.ts       # Main Firebase initialization
│   ├── auth.datasource.ts       # Authentication service
│   ├── realTime.datasources.ts  # Realtime Database service
│   └── firebase.storage.ts      # Storage service
```

---

## 📄 File Descriptions

### 1️⃣ `firebase.config.ts` - Main Configuration

**Purpose**: This is the core Firebase configuration file that initializes the Firebase app with your project credentials.

```typescript
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

export const app = initializeApp(firebaseConfig);
```

**What it does**:
- Imports Firebase initialization function
- Loads configuration from environment variables (`.env` file)
- Initializes the Firebase app
- Exports the `app` instance for use in other files

**Why environment variables?**
- Keeps sensitive credentials secure
- Allows different configurations for development/production
- Prevents accidental exposure of API keys in version control

---

### 2️⃣ `auth.datasource.ts` - Authentication Service

**Purpose**: Provides Firebase Authentication functionality for user login, registration, and session management.

```typescript
import { getAuth } from "firebase/auth";
import { app } from "./firebase.config";

export const auth = getAuth(app);
```

**What it does**:
- Imports the Firebase Authentication module
- Gets the authentication instance from the initialized Firebase app
- Exports `auth` for use throughout the application

**Common use cases**:
- User sign-up and sign-in
- Password reset
- Email verification
- Social authentication (Google, Facebook, etc.)
- Session management

**Example usage**:
```typescript
import { auth } from "@/data/firebase/auth.datasource";
import { signInWithEmailAndPassword } from "firebase/auth";

// Login user
await signInWithEmailAndPassword(auth, email, password);
```

---

### 3️⃣ `realTime.datasources.ts` - Realtime Database Service

**Purpose**: Provides access to Firebase Realtime Database for real-time data synchronization.

```typescript
import { getDatabase } from "firebase/database";
import { app } from "./firebase.config";

export const rtdb = getDatabase(app);
```

**What it does**:
- Imports the Firebase Realtime Database module
- Gets the database instance from the initialized Firebase app
- Exports `rtdb` (Realtime Database) for data operations

**Common use cases**:
- Real-time chat applications
- Live location tracking
- Collaborative editing
- Live notifications
- Syncing data across devices

**Example usage**:
```typescript
import { rtdb } from "@/data/firebase/realTime.datasources";
import { ref, set, onValue } from "firebase/database";

// Write data
await set(ref(rtdb, 'users/' + userId), {
  username: name,
  email: email
});

// Listen to real-time updates
onValue(ref(rtdb, 'users/' + userId), (snapshot) => {
  const data = snapshot.val();
  console.log(data);
});
```

---

### 4️⃣ `firebase.storage.ts` - Storage Service

**Purpose**: Provides Firebase Cloud Storage functionality for uploading and managing files.

```typescript
import { getStorage } from "firebase/storage";
import { app } from "./firebase.config";

export const storage = getStorage(app);
```

**What it does**:
- Imports the Firebase Storage module
- Gets the storage instance from the initialized Firebase app
- Exports `storage` for file operations

**Common use cases**:
- User profile pictures
- Document uploads
- Image galleries
- Video hosting
- File downloads

**Example usage**:
```typescript
import { storage } from "@/data/firebase/firebase.storage";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

// Upload a file
const storageRef = ref(storage, 'images/' + file.name);
await uploadBytes(storageRef, file);

// Get download URL
const url = await getDownloadURL(storageRef);
```

---

## 🔐 Environment Variables Required

Make sure your `.env` file contains all these variables:

```dotenv
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_DATABASE_URL=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_FIREBASE_MEASUREMENT_ID=
```

---

## How It All Works Together

```
┌─────────────────────┐
│   .env file         │
│  (Environment Vars) │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│ firebase.config.ts  │
│  (Initialize App)   │
└──────────┬──────────┘
           │
           ├──────────────────────┬──────────────────────┬──────────────────┐
           ▼                      ▼                      ▼                  ▼
    ┌─────────────┐      ┌──────────────┐      ┌─────────────┐   ┌──────────────┐
    │    auth     │      │     rtdb     │      │   storage   │   │  (other)     │
    │ (Auth)      │      │ (Database)   │      │  (Files)    │   │  services    │
    └─────────────┘      └──────────────┘      └─────────────┘   └──────────────┘
```

1. **Environment variables** are loaded from `.env`
2. **firebase.config.ts** initializes the Firebase app with these credentials
3. **Service files** (auth, rtdb, storage) import the initialized app
4. **Application components** import these services to interact with Firebase

---

##  Installation

Install Firebase SDK:

```bash
npm install firebase
```

---

## Quick Start

### Import and use Firebase services in your components:

```typescript
// Authentication
import { auth } from "@/data/firebase/auth.datasource";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";

// Realtime Database
import { rtdb } from "@/data/firebase/realTime.datasources";
import { ref, set, get, onValue } from "firebase/database";

// Storage
import { storage } from "@/data/firebase/firebase.storage";
import { ref as storageRef, uploadBytes, getDownloadURL } from "firebase/storage";
```

---

## Security Best Practices

1. **Never commit `.env` file** - Add it to `.gitignore`
2. **Set up Firebase Security Rules** - Protect your database and storage
3. **Enable App Check** - Prevent unauthorized access
4. **Use Authentication** - Always verify user identity before data access
5. **Validate data** - Implement validation on both client and server side

---

## Troubleshooting

### Common Issues:

**1. Firebase not initialized**
```
Error: Firebase: No Firebase App '[DEFAULT]' has been created
```
**Solution**: Make sure `firebase.config.ts` is imported before using any Firebase service.

**2. Environment variables not loading**
```
Error: Firebase: Error (auth/invalid-api-key)
```
**Solution**: 
- Check that `.env` file exists in the root directory
- Verify all `VITE_FIREBASE_*` variables are set
- Restart the development server

**3. Permission denied errors**
```
Error: PERMISSION_DENIED: Permission denied
```
**Solution**: Check Firebase Security Rules in the Firebase Console.

---

## Additional Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firebase Authentication Guide](https://firebase.google.com/docs/auth)
- [Realtime Database Guide](https://firebase.google.com/docs/database)
- [Cloud Storage Guide](https://firebase.google.com/docs/storage)
- [Firebase Console](https://console.firebase.google.com/)

---

## File Structure Recommendation

```
data/
├── firebase/
│   ├── firebase.config.ts       # Main configuration
│   ├── auth.datasource.ts       # Authentication
│   ├── realTime.datasources.ts  # Realtime Database
│   ├── firebase.storage.ts      # Storage
│   └── index.ts                 # Optional: Export all services
```

**Optional `index.ts`** for cleaner imports:
```typescript
export { auth } from './auth.datasource';
export { rtdb } from './realTime.datasources';
export { storage } from './firebase.storage';
export { app } from './firebase.config';
```

Then import like this:
```typescript
import { auth, rtdb, storage } from '@/data/firebase';
```

---
