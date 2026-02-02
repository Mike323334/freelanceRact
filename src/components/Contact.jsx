import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    title: '',
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    // You can add your form submission logic here (e.g., EmailJS, Firebase, etc.)
    alert('Message sent! (This is a demo - implement your form handler)');
    setFormData({
      title: '',
      name: '',
      email: '',
      message: ''
    });
  };

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="contact-wrapper">
          <div className="contact-info">
            <span className="section-tag">Get In Touch</span>
            <h2 className="section-title"><span>Let's Build Something</span> <span className="highlight">Amazing</span></h2>
            <p className="contact-description">
              Ready to bring your project to life? Let's discuss how I can help you achieve your goals.
            </p>
            <address className="contact-details">
              <div className="contact-item">
                <div className="contact-icon" aria-hidden="true">📧</div>
                <div>
                  <h4>Email</h4>
                  <p>
                    <a href="mailto:miguelc.23.24.25@gmail.com" aria-label="Send email to miguelc.23.24.25@gmail.com">
                      miguelc.23.24.25@gmail.com
                    </a>
                  </p>
                </div>
              </div>
            </address>
          </div>
          <div className="contact-form-wrapper">
            <form className="contact-form" onSubmit={handleSubmit} aria-label="Contact form">
              <div className="form-group">
                <label htmlFor="title">Title</label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  placeholder="Project Inquiry"
                />
              </div>
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell me about your project..."
                ></textarea>
              </div>
              <div className="form-group">
                <label htmlFor="email">Your Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                />
              </div>
              <button type="submit" className="btn btn-primary btn-full">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
