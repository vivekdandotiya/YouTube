function Profile() {
  return (
    <div style={styles.container}>
      <h1>Profile Section</h1>
      <p><strong>Name:</strong> Your Name</p>
      <p><strong>Course:</strong> B.Tech</p>
      <p><strong>Year:</strong> 3rd Year</p>
    </div>
  );
}

const styles = {
  container: {
    padding: "50px",
    textAlign: "center",
  },
};

export default Profile;
