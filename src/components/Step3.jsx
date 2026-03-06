export default function Step3({ fields, prevStep, handleSubmit }) {
  return (
    <div>
      <h3>Review</h3>

      <p>
        <strong>Name:</strong> {fields.name}
      </p>
      <p>
        <strong>Email:</strong> {fields.email}
      </p>
      <p>
        <strong>Password:</strong> {fields.password}
      </p>

      <button onClick={prevStep}>Back</button>
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}
