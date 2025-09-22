import React, { useState } from 'react';

const Contact = () => {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Message sent: ${message}`);
    setMessage("");
  };

  return (
    <section className="section contact">
      <h1>Contact</h1>
      <form onSubmit={handleSubmit} className="contact-form">
        <input 
          type="text" 
          placeholder="Your Name" 
          required 
        />
        <input 
          type="email" 
          placeholder="Your Email" 
          required 
        />
        <textarea 
          placeholder="Your Message" 
          value={message} 
          onChange={(e) => setMessage(e.target.value)} 
          required 
        />
        <button type="submit">Send Message</button>
      </form>
    </section>
  );
};

export default Contact;
