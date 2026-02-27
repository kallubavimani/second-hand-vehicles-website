import React from 'react';
import './Form.css'; // Optional: Include styling here or in App.css

export default function Contact() {
  return (
    <div className="contact-section container my-5">
      <h2 className="text-center mb-4">Contact Us</h2>
      <p className="text-center mb-4">
        We’d love to hear from you! Fill out the form below or reach us directly.
      </p>

      <div className="row justify-content-center">
        <div className="col-md-8">
          <form className="p-4 rounded contact-form shadow">
            <div className="mb-3">
              <label htmlFor="name" className="form-label">Your Name</label>
              <input
                type="text"
                className="form-control"
                id="name"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email address</label>
              <input
                type="email"
                className="form-control"
                id="email"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="message" className="form-label">Message</label>
              <textarea
                className="form-control"
                id="message"
                rows="4"
                placeholder="Type your message here..."
                required
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary w-100">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
}
