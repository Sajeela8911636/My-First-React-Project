import StudentForm from "../components/Child";  // StudentForm component
import { useState } from 'react';
import { Link } from "react-router-dom";

function Home() {
  const [students, setStudents] = useState([]);

  // Form se data receive karke list me add karna
  const handleNewStudent = (studentData) => {
    setStudents([...students, { ...studentData, id: Date.now() }]);
    alert(`✅ ${studentData.name} has been registered successfully!`);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>📚 Student Registration System</h1>

      {/* Form Component - sends data to Home (Parent) */}
      <StudentForm onFormSubmit={handleNewStudent} />

      {/* List of registered students */}
      {students.length > 0 && (
        <div style={styles.listContainer}>
          <h2>Registered Students ({students.length})</h2>
          <ul style={styles.list}>
            {students.map((student) => (
              <li key={student.id} style={styles.listItem}>
                <strong>{student.name}</strong> - {student.email} ({student.course})
              </li>
            ))}
          </ul>
        </div>
      )}

      <div style={styles.footer}>
        <Link to="/about" style={styles.link}>ℹ️ About Us</Link>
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
  listContainer: {
    marginTop: '40px',
    padding: '20px',
    backgroundColor: '#f0f0f0',
    borderRadius: '8px'
  },
  list: {
    listStyle: 'none',
    padding: 0
  },
  listItem: {
    padding: '10px',
    margin: '10px 0',
    backgroundColor: '#fff',
    borderLeft: '4px solid #4CAF50',
    borderRadius: '4px'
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

export default Home;