import React, { useEffect, useState } from 'react';
import { ProfilePageUI } from "./profile/ProfilePageUI";
import { getUsers } from "../api";
import type { User } from "../api/types";

const headerOnSearchChange = () => { };
const headerOnCompactActionClick = () => { };
const headerOnLogout = () => { };

const ProfilePage = () => {
  const [userData, setUserData] = useState<User | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const users = await getUsers();
        if (users && users.length > 0) {
          setUserData(users[0]);
        }
      } catch (error) {
        console.error("Failed to fetch users", error);
      }
    };
    fetchData();
  }, []);

  return (
    <>
      <ProfilePageUI
        headerOnSearchChange={headerOnSearchChange}
        headerOnCompactActionClick={headerOnCompactActionClick}
        headerOnLogout={headerOnLogout}
        userData={userData}
      />
    </>
  );
};
export default ProfilePage;
