export default function Header() {
  return (
    <header style={styles.header}>
      <h1 style={styles.title}>My React Portfolio</h1>

      <nav style={styles.nav}>
        <a style={styles.link} href="#">Home</a>
        <a style={styles.link} href="#">Projects</a>
        <a style={styles.link} href="#">Contact</a>
      </nav>
    </header>
  );
}

const styles = {
  header: {
    background: "#4A148C",
    padding: "20px",
    color: "white",
    textAlign: "center",
  },
  title: {
    margin: 0,
  },
  nav: {
    marginTop: "10px",
  },
  link: {
    margin: "0 15px",
    color: "white",
    textDecoration: "none",
    fontWeight: "bold",
  }
};
