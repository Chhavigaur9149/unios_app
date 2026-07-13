import React, { Component } from "react";
import "./Contactform.css";

class ContactForm extends Component {
  constructor() {
    super();
    this.state = {
      name: "",
      email: "",
      message: ""
    };
  }

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    alert("Message Sent ✅");
    console.log(this.state);
  };

  render() {
    return (
      <div className="form-container">
        <h2>Contact Us</h2>

        <form onSubmit={this.handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            onChange={this.handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            onChange={this.handleChange}
            required
          />

          <textarea
            name="message"
            rows="4"
            placeholder="Your Message"
            onChange={this.handleChange}
            required
          ></textarea>

          <button type="submit">Send Message</button>
        </form>
      </div>
    );
  }
}

export default ContactForm;