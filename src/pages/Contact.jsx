import React, { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Send data to PHP backend
    fetch("http://localhost/contact/contact.php", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(formData).toString(),
    })
      .then((res) => res.json())
      .then((data) => setStatus(data.message))
      .catch((err) => setStatus("Something went wrong"));
  };

  return (
    <div className="contact">
      <div className="contact-hero">
        <div className="contact1">
          <img className="contact-img"
            src="https://www.sidechef.com/static/images/work_with_sidechef_bg.ec69d3d6fcda.png"
            alt="Contact Background"
          />
        </div>
        <div className="contact2">
          <h1 className="contact-title">Contact Us</h1>
        </div>
      </div>
      <div className="contact-form-container">
        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            name="name"
            id="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your name"
            required
          />
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            name="email"
            id="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Your email"
            required
          />
          <label htmlFor="message">Your message:</label>
          <textarea
            name="message"
            id="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Type your message"
            required
          ></textarea>
          
          <button type="submit">Submit</button>
          {status && <p style={{ marginTop: "10px", color: "green" }}>{status}</p>}
        </form>
      </div>
    </div>
  );
}

export default Contact;
