function Video() {
  return (
    <div style={styles.container}>
      <h1>Video Section</h1>

      <video width="600" controls>
        <source
          src="https://youtu.be/sk_wU7KAzDY"
          type="video/mp4"
        />
        Your browser does not support video.
      </video>
    </div>
  );
}

const styles = {
  container: {
    padding: "50px",
    textAlign: "center",
  },
};

export default Video;
