import { ProfilePageUI } from "./profile/ProfilePageUI";

const headerOnSearchChange = () => {};
const headerOnCompactActionClick = () => {};
const headerOnLogout = () => {};

const ProfilePage = () => (
  <>
    <ProfilePageUI
      headerOnSearchChange={headerOnSearchChange}
      headerOnCompactActionClick={headerOnCompactActionClick}
      headerOnLogout={headerOnLogout}
    />
  </>
);
export default ProfilePage;
