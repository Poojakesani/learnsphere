function Profile() {
  return (
    <div className="profile-page">
      <h1>My Profile</h1>

      <div className="profile-card">
        <h2>Pooja</h2>
        <p>Email: pooja@example.com</p>
        <p>Enrolled Courses: 3</p>

        <div className="progress-section">
          <p>Overall Progress</p>
          <div className="progress-bar">
            <div className="progress-fill"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
