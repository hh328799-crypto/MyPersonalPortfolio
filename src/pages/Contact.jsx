import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateForm = () => {
    const activeErrors = {};
    if (!formData.name.trim()) activeErrors.name = 'Name field is required.';
    
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      activeErrors.email = 'Email field is required.';
    } else if (!emailPattern.test(formData.email)) {
      activeErrors.email = 'Please enter a valid email format.';
    }

    if (!formData.message) {
      activeErrors.message = 'Message field is required.';
    } else if (formData.message.length < 10) {
      activeErrors.message = 'Your message must be at least 10 characters long.';
    }
    return activeErrors;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setIsSubmitted(false);
    } else {
      setErrors({});
      setIsSubmitted(true);
    }
  };

  if (isSubmitted) {
    return (
      <div className="success-message" role="alert">
        <h2 style={{ color: 'var(--accent-color)' }}>Submission Successful</h2>
        <p style={{ marginTop: '1rem' }}>Thank you, {formData.name}. Your message has been safely received.</p>
      </div>
    );
  }

  return (
    <section style={{ maxWidth: '600px', margin: '2rem auto' }}>
      <h2>Secure a Consultation</h2>
      <form onSubmit={handleFormSubmit} noValidate style={{ marginTop: '2.5rem' }}>
        <div className="form-group">
          <label htmlFor="user-name">Your Full Name</label>
          <input 
            type="text" id="user-name" value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            aria-invalid={errors.name ? "true" : "false"}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && <span id="name-error" className="error-text" role="alert">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="user-email">Email Address</label>
          <input 
            type="email" id="user-email" value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            aria-invalid={errors.email ? "true" : "false"}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && <span id="email-error" className="error-text" role="alert">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="user-message">Inquiry Details</label>
          <textarea 
            id="user-message" rows="6" value={formData.message}
            onChange={(e) => setFormData({...formData, message: e.target.value})}
            aria-invalid={errors.message ? "true" : "false"}
            aria-describedby={errors.message ? "message-error" : undefined}
          />
          {errors.message && <span id="message-error" className="error-text" role="alert">{errors.message}</span>}
        </div>
        <button type="submit" className="submit-btn">Submit Inquiry</button>
      </form>
    </section>
  );
}