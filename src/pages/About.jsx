import { Link } from "react-router-dom";

function About() {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>ℹ️ About Us</h1>
      
      <div style={styles.content}>
        <h2>What is this system?</h2>
        <p>
          This is a simple Student Registration System built with React for learning purposes.
        </p>
        
        <h3>Features:</h3>
        <ul>
          <li>✅ Register student information</li>
          <li>✅ Select course preference</li>
          <li>✅ View list of registered students</li>
          <li>✅ Practical example of Parent-Child Communication</li>
        </ul>

        <h3>Technology Used:</h3>
        <p>
          <strong>React</strong> • <strong>React Router</strong> • <strong>HTML/CSS</strong> • <strong>JavaScript</strong>
        </p>
      </div>

      <div style={styles.footer}>
        <Link to="/" style={styles.link}>🏠 Back to Home</Link>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '20px',
    fontFamily: 'Arial, sans-serif'
  },
  heading: {
    textAlign: 'center',
    color: '#333',
    marginBottom: '30px'
  },
  content: {
    backgroundColor: '#f9f9f9',
    padding: '20px',
    borderRadius: '8px',
    lineHeight: '1.8'
  },
  footer: {
    marginTop: '40px',
    textAlign: 'center',
    paddingTop: '20px',
    borderTop: '1px solid #ddd'
  },
  link: {
    textDecoration: 'none',
    color: '#4CAF50',
    fontSize: '16px',
    fontWeight: 'bold'
  }
};

export default About;