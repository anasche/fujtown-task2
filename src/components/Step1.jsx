export default function Step1({
  fields,
  errors,
  handleChange,
  handleBlur,
  nextStep,
}) {
  const isValid = fields.name && fields.email && !errors.name && !errors.email;

  return (
    <div>
      <h3>Step 1</h3>

      <input
        type="text"
        name="name"
        placeholder="Name"
        value={fields.name}
        onChange={handleChange}
        onBlur={handleBlur}
      />
      <p style={{ color: "red" }}>{errors.name}</p>

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={fields.email}
        onChange={handleChange}
        onBlur={handleBlur}
      />
      <p style={{ color: "red" }}>{errors.email}</p>

      <button disabled={!isValid} onClick={nextStep}>
        Next
      </button>
    </div>
  );
}
