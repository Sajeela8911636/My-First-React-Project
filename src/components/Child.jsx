import { useState } from 'react';

function StudentForm({ onFormSubmit }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    course: 'Web Development'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      onFormSubmit(formData);
      setFormData({ name: '', email: '', course: 'Web Development' });
    } else {
      alert('Please fill in all fields!');
    }
  };

  return (
    <div style={styles.formContainer}>
      <h3>Student Registration Form</h3>
      <form onSubmit={handleSubmit} style={styles.form}>
        <div>
          <label>Full Name: </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
          />
        </div>

        <div>
          <label>Email Address: </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
          />
        </div>

        <div>
          <label>Select Course: </label>
          <select name="course" value={formData.course} onChange={handleChange}>
            <option>Web Development</option>
            <option>Mobile App</option>
            <option>Data Science</option>
            <option>UI/UX Design</option>
          </select>
        </div>

        <button type="submit" style={styles.submitBtn}>
          Register Now
        </button>
      </form>
    </div>
  );
}

const styles = {
  formContainer: {
    border: '1px solid #ddd',
    padding: '20px',
    borderRadius: '8px',
    maxWidth: '400px',
    marginTop: '20px',
    backgroundColor: '#f9f9f9'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
    marginTop: '15px'
  },
  submitBtn: {
    padding: '10px',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '16px'
  }
};

export default StudentForm;