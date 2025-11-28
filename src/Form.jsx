import React from "react";
import useForm from "./hooks/useForm";

const Form = () => {
  const initialValues = { email: "", password: "" };
  const onSubmit = (values) => {
    console.log("Form submitted with values:", values);
  };

  const { values, handleChange, handleSubmit, resetForm } = useForm(
    initialValues,
    onSubmit
  );

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <h2>Login</h2>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={values.email}
          onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={values.password}
          onChange={handleChange}
        />
        <button type="submit">Submit</button>
        <button type="button" onClick={resetForm}>
          Reset
        </button>
      </form>
    </div>
  );
};

export default Form;
