export default function Step2({
  fields,
  errors,
  handleChange,
  handleBlur,
  nextStep,
  prevStep,
}) {
  const isValid =
    fields.password && fields.confirm && !errors.password && !errors.confirm;

  return (
    <div>
      <h3>Step 2</h3>

      <input
        type="password"
        name="password"
        placeholder="Password"
        value={fields.password}
        onChange={handleChange}
        onBlur={handleBlur}
      />
      <p style={{ color: "red" }}>{errors.password}</p>

      <input
        type="password"
        name="confirm"
        placeholder="Confirm Password"
        value={fields.confirm}
        onChange={handleChange}
        onBlur={handleBlur}
      />
      <p style={{ color: "red" }}>{errors.confirm}</p>

      <button onClick={prevStep}>Back</button>
      <button disabled={!isValid} onClick={nextStep}>
        Next
      </button>
    </div>
  );
}
