// import React from 'react';
// import { useState } from 'react';
// import '../form.scss';

// function ServiceForm() {
//   const [inputs, setInputs] = useState({});

//   const handleChange = (event) => {
//     const name = event.target.name;
//     const value = event.target.value;
//     setInputs((values) => ({ ...values, [name]: value }));
//   };

//   const handleSubmit = (event) => {
//     event.preventDefault();
//     //alert(inputs);
//     console.log(inputs);
//   };


import React, { useState } from "react";
import "../form.scss";

function ServiceForm() {
  const [inputs, setInputs] = useState({});
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    if (/^[A-Za-z]*$/.test(value)) {
    setInputs((values) => ({ ...values, [name]: value }));
  }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateForm(inputs);
    if (Object.keys(validationErrors).length === 0) {
      setErrors({});
      sendEmail(); // Call the function to send the email
    } else {
      setErrors(validationErrors);
      setSuccessMessage("");
    }
  };

  const sendEmail = async () => {
    try {
      const response = await fetch('https://webback.prasanvi.com/email.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(inputs),
      });
  
      if (response.ok) {
        setSuccessMessage("Form submitted successfully!");
        setInputs({});
      } else {
        setErrors({ form: "Failed to send the email." });
      }
    } catch (error) {
      setErrors({ form: "Failed to send the email." });
    }
  };

  const validateForm = (values) => {
    const errors = {};

    if (!values.Username) {
      errors.Username = "Name is required";
    }


    if (!values.Email) {
      errors.Email = "Email is required";
    } else if (!isValidEmail(values.Email)) {
      errors.Email = "Invalid email address";
    }

    
    if (!values.PhoneNumber) {
      errors.PhoneNumber = "Phone number is required";
    }


    if (!values.Message) {
      errors.Message = "Description is required";
    }

    if (!values["Term of Service"]) {
      errors["Term of Service"] = "You must agree to the terms of service";
    }

    return errors;
  };

  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  return (
    <>
      <form className="pgs-form form-control" onSubmit={handleSubmit}>
        <div className="row row-gap">
          <div className="col-md-4">
            <div className="input-control">
              <label>Username : </label>
              <input
                type="text"
                name="Username"
                pattern="[A-Za-z]+"
                defaultValue={inputs.Username || ""}
                onChange={handleChange}
                placeholder="Name"
              />
               {errors.Username && (
                <span className="error">{errors.Username}</span>
              )}
            </div>
          </div>
          <div className="col-md-4">
          <div className="input-control">
              <label>Phone Number :</label>
              <input
                type="number"
                name="PhoneNumber"
                value={inputs.PhoneNumber || ""}
                onChange={handleChange}
                placeholder="Phone Number"
              />
              {errors.PhoneNumber && (
                <span className="error">{errors.PhoneNumber}</span>
              )}
            </div>
          </div>
          <div className="col-md-4">
            <div className="input-control">
              <label>Email :</label>
              <input
                type="emal"
                name="Email"
                defaultValue={inputs.Email || ''}
                onChange={handleChange}
                placeholder="example@email.com"
              />
            </div>
            {errors.Email && <span className="error">{errors.Email}</span>}
          </div>
          <div className="col-sm-12">
            <div className="input-control">
              <label>Message :</label>
              <textarea
                rows={5}
                name="Message"
                defaultValue={inputs.Message || ''}
                onChange={handleChange}
                placeholder="Enquiry Description"
              />
            </div>
            {errors.Message && (
                <span className="error">{errors.Message}</span>
              )}
          </div>
          <div className="col-sm-12">
            <div className="checkbox-control">
              <input
                type="checkbox"
                name="Term of Service"
                checked={inputs["Term of Service"] || false}
                onChange={handleChange}
              />{' '}
              i agree to talk about my project with Prasanvi
            </div>
            {errors["Term of Service"] && (
              <span className="checkbox-error">
                {errors["Term of Service"]}
              </span>
            )}
          </div>
          <div className="col-sm-12">
            <div className="input-control">
              <button className="btn-primary" type="submit">
                Send a Message<i className="fas fa-arrow-right"></i>
              </button>
            </div>
          </div>
          {successMessage && (
            <div className="col-sm-12">
              <div className="success-message">{successMessage}</div>
            </div>
          )}
        </div>
      </form>
    </>
  );
}

export default ServiceForm;
