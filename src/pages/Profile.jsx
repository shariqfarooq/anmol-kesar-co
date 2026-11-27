
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Profile = () => {
  const [profile, setProfile] = useState(null);

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id;

  useEffect(() => {
    if (!userId) return;

    fetch(`http://localhost:5000/api/profile/${userId}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch profile");
        }
        return res.json();
      })
      .then((data) => setProfile(data))
      .catch((err) => console.error("Profile error:", err));
  }, [userId]);

  if (!user) {
    return (
      <div className="text-center py-20">
        <h2 className="text-3xl font-bold text-red-600">
          Please login first.
        </h2>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="text-center py-20 text-xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-16 px-6">
      <div className="bg-white shadow-lg rounded-2xl p-8">

        <h1 className="text-4xl font-bold text-green-700 mb-8">
          👤 My Profile
        </h1>

        <div className="space-y-5 text-lg">
          <p>
            <strong>Name:</strong> {profile.name}
          </p>

          <p>
            <strong>Email:</strong> {profile.email}
          </p>

          <p>
            <strong>Phone:</strong> {profile.phone || "Not Added"}
          </p>

          <p>
            <strong>Address:</strong> {profile.address || "Not Added"}
          </p>

          <p>
            <strong>Role:</strong> {profile.role}
          </p>

          <p>
            <strong>Member Since:</strong>{" "}
            {new Date(profile.created_at).toLocaleDateString()}
          </p>
        </div>

        <div className="mt-8">
          <Link
            to="/dashboard/edit-profile"
            className="bg-green-700 text-white px-6 py-3 rounded-lg hover:bg-green-800"
          >
            Edit Profile
          </Link>
        </div>

        <div className="mt-5">
          <Link
            to="/dashboard/change-password"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            Change Password
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Profile;
