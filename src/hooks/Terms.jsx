import React from "react";
import "./Terms.css";
function Terms() {
  return (
    <div className="terms-container">
      <div className="terms-box">
        <h1>Terms and Conditions</h1>
        <p className="date">Effective Date: June 2026</p>

        <p>
          Welcome to <strong>Unios</strong>. By accessing or using
          our website and services, you agree to the following terms.
        </p>

        <h3>1. Use of Services</h3>
        <p>
          You agree to use our platform only for lawful purposes related to
          pharmacy and healthcare management.
        </p>

        <h3>2. User Responsibilities</h3>
        <ul>
          <li>Provide accurate and updated information</li>
          <li>Maintain confidentiality of login credentials</li>
          <li>Follow local medical regulations</li>
        </ul>

        <h3>3. Product Information</h3>
        <p>
          We try to provide accurate product data but do not guarantee
          error-free information.
        </p>

        <h3>4. Intellectual Property</h3>
        <p>
          All website content is owned by Unios and cannot be
          copied without permission.
        </p>

        <h3>5. Limitation of Liability</h3>
        <ul>
          <li>Incorrect product usage</li>
          <li>Medical decisions based on platform</li>
          <li>Any damages from usage</li>
        </ul>

        <h3>6. Account Termination</h3>
        <p>
          We can suspend or terminate accounts that violate these terms.
        </p>

        <h3>7. Third-Party Services</h3>
        <p>
          We are not responsible for third-party services or policies.
        </p>

        <h3>8. Changes to Terms</h3>
        <p>
          We may update terms anytime. Continued use means acceptance.
        </p>

        <h3>9. Contact</h3>
        <p>Email: care@unios.in</p>
      </div>
    </div>
  );
}

export default Terms;