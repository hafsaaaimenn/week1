function Form({ fields = [], onSubmit, submitText = 'Submit' }) {
  const [formData, setFormData] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedData(formData);
    if (onSubmit) onSubmit(formData);
  };

  return (
    <form className="react-form" onSubmit={handleSubmit}>
      {fields.map((field) => (
        <div key={field.name} className="form-field-group">
          <label htmlFor={field.name}>{field.label}</label>
          <input
            id={field.name}
            name={field.name}
            type={field.type || 'text'}
            placeholder={field.placeholder || ''}
            value={formData[field.name] || ''}
            onChange={handleChange}
            required={field.required}
          />
        </div>
      ))}
      <button type="submit" className="form-submit-btn">
        {submitText}
      </button>

      {submittedData && (
        <div className="form-success">
          <strong>Submitted successfully.</strong>
          <pre>{JSON.stringify(submittedData, null, 2)}</pre>
        </div>
      )}
    </form>
  );
}
