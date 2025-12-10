export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={styles.footer}>
      <p>Created by Mary Rose E. Pogoy © {year}</p>
    </footer>
  );
}

const styles = {
  footer: {
    background: "#4A148C",
    color: "white",
    textAlign: "center",
    padding: "15px",
    marginTop: "40px",
  },
};
