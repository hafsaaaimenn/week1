import React, { useState } from 'react';
import Button from './Button';

/**
 * Reusable Form Component with state management & submit handler
 * @param {string} title - Form header title
 * @param {Array<{name: string, label: string, type: string, placeholder: string, required?: boolean}>} fields
 * @param {function} onSubmit - Submit callback receiving form data object
 */
export function Form({ title = 'Contact Us', fields = [], onSubmit }) {
  const [formData, setFormData] = useState({});
  const [statusMessage, setStatusMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit(formData);
    }
    setStatusMessage('Form submitted successfully!');
    setFormData({});
    setTimeout(() => setStatusMessage(''), 4000);
  };

  return (
    <form className="react-form" onSubmit={handleSubmit}>
      {title && <h3 className="form-title">{title}</h3>}

      {fields.map((field) => (
        <div key={field.name} className="form-group">
          <label htmlFor={field.name} className="form-label">
            {field.label} {field.required && <span className="req">*</span>}
          </label>
          {field.type === 'textarea' ? (
            <textarea
              id={field.name}
              name={field.name}
              placeholder={field.placeholder}
              value={formData[field.name] || ''}
              onChange={handleChange}
              required={field.required}
              rows={4}
              className="form-input form-textarea"
            />
          ) : (
            <input
              id={field.name}
              type={field.type || 'text'}
              name={field.name}
              placeholder={field.placeholder}
              value={formData[field.name] || ''}
              onChange={handleChange}
              required={field.required}
              className="form-input"
            />
          )}
        </div>
      ))}

      <div className="form-actions">
        <Button type="submit" variant="primary" size="md">
          Submit Message
        </Button>
      </div>

      {statusMessage && <div className="form-success-msg">{statusMessage}</div>}
    </form>
  );
}

export default Form;
