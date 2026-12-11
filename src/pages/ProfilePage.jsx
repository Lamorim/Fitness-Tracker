import { useEffect, useState } from "react";
import {
  doc,
  getDoc,
  setDoc,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../firebase";
import ProfileForm from "../components/ProfileForm";

function ProfilePage({ user }) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (!user?.uid) return;

    async function loadProfile() {
      try {
        const profileRef = doc(db, "users", user.uid);
        const profileSnapshot = await getDoc(profileRef);

        if (profileSnapshot.exists()) {
          setProfile(profileSnapshot.data());
        }
      } catch (error) {
        console.error("Error loading profile:", error);
        setError("Unable to load your profile.");
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, [user?.uid]);

  async function handleSaveProfile(profileData) {
    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const profileRef = doc(db, "users", user.uid);

      await setDoc(
        profileRef,
        {
          ...profileData,
          userId: user.uid,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );

      setProfile(profileData);
      setSuccess("Your profile has been saved successfully!");
    } catch (error) {
      console.error("Error saving profile:", error);
      setError("Unable to save your profile. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <p>Loading profile...</p>;
  }

  return (
    <div className="profile-page">
      <div className="page-header">
        <h1>My Profile</h1>
        <p>Manage your personal fitness information.</p>
      </div>

      {error && <p className="error-message">{error}</p>}
      {success && <p className="success-message">{success}</p>}

      <div className="profile-email">
        <strong>Account Email:</strong> {user.email}
      </div>

      <ProfileForm
        key={user.uid}
        initialProfile={profile}
        onSave={handleSaveProfile}
      />

      {saving && <p>Saving profile...</p>}
    </div>
  );
}

export default ProfilePage;
