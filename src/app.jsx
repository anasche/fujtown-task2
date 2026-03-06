import { useState } from "react";
import Step1 from "./components/Step1";
import Step2 from "./components/Step2";
import Step3 from "./components/Step3";

export function App() {
  const [step, setStep] = useState(1);

  const [fields, setFields] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });

  const [errors, setErrors] = useState({});

  const validateField = (name, value) => {
    let error = "";

    if (name === "name" && !value) {
      error = "Name is required";
    }

    if (name === "email") {
      if (!value) {
        error = "Email is required";
      } else if (!/\S+@\S+\.\S+/.test(value)) {
        error = "Invalid email format";
      }
    }

    if (name === "password") {
      if (value.length < 8) {
        error = "Password must be at least 8 characters";
      }
    }

    if (name === "confirm") {
      if (value !== fields.password) {
        error = "Passwords do not match";
      }
    }

    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFields({
      ...fields,
      [name]: value,
    });
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    validateField(name, value);
  };

  const nextStep = () => {
    setStep(step + 1);
  };

  const prevStep = () => {
    setStep(step - 1);
  };

  const handleSubmit = () => {
    console.log(fields);
  };

  return (
    <div style={{ width: "400px", margin: "50px auto" }}>
      <h2>Multi Step Form</h2>

      {step === 1 && (
        <Step1
          fields={fields}
          errors={errors}
          handleChange={handleChange}
          handleBlur={handleBlur}
          nextStep={nextStep}
        />
      )}

      {step === 2 && (
        <Step2
          fields={fields}
          errors={errors}
          handleChange={handleChange}
          handleBlur={handleBlur}
          nextStep={nextStep}
          prevStep={prevStep}
        />
      )}

      {step === 3 && (
        <Step3
          fields={fields}
          prevStep={prevStep}
          handleSubmit={handleSubmit}
        />
      )}
    </div>
  );
}
