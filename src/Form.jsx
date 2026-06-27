import React, { useState } from "react";
import "./styles.css";
function Form() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    dob: "",
    phone: "",
    course: "",
    duration: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("Application Submitted!");
  };
  return (
    <div className="container">
      <h1>Online Course Registration Form</h1>
      <form onSubmit={handleSubmit}>
        <div className="row">
          <div className="input-group">
            <label>First Name</label>
            <input type="text" name="firstName" placeholder="Enter Your First Name" value={formData.firstName}onChange={handleChange}/>
          </div>

          <div className="input-group">
            <label>Last Name</label>
            <input type="text" name="lastName" placeholder="Enter Your Last Name" value={formData.lastName} onChange={handleChange}/>
          </div>
        </div>

        <div className="input-group">
          <label>Email</label>
          <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange}/>
        </div>

        <div className="input-group">
          <label>Date of Birth</label>
          <input type="date" name="dob" value={formData.dob} onChange={handleChange}/>
        </div>

        <div className="input-group">
          <label>Phone/Mobile</label>
          <input type="tel" name="phone" placeholder="Mobile Number" value={formData.phone} onChange={handleChange}/>
        </div>

        <div className="input-group">
          <label>Choose the course you want to enroll in</label>
          <select name="course" value={formData.course} onChange={handleChange}
          >
            <option value="">- Select -</option>
            <option value="React JS">React JS</option>
            <option value="Java Full Stack">Java Full Stack</option>
            <option value="Python">Python</option>
            <option value="Data Science">Data Science</option>
          </select>
        </div>

        <div >
          <label>Preferred Course Duration</label>

          <div >
            <label>
              <input type="radio" name="duration" value="6 Months" onChange={handleChange}/> 6 Months
            </label>

            <label>
              <input type="radio" name="duration" value="12 Months" onChange={handleChange}/> 12 Months
            </label>
          </div>
        </div>
        <button type="submit" className="btn">
          Apply To Enroll
        </button>
      </form>
    </div>
  );
}

export default Form;