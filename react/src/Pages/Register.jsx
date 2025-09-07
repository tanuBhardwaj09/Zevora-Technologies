import React, { useState } from "react";
import "./Form.css";

const RegisterForm = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    fatherName: "",
    nationality: "",
    gender: "",
    workingStatus: "",
    mailingAddress: "",
    emailId: "",
    altEmail: "",
    mobileNo: "",
    homePhNo: "",
    qualification: "",
    college: "",
    year: "",
    grade: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ loading: false, ok: null, error: "" });

  // handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // validation
  const validate = (stepNumber) => {
    let newErrors = {};

    if (stepNumber === 1) {
      if (!formData.firstName.trim()) newErrors.firstName = "First name is required!";
      if (!formData.lastName.trim()) newErrors.lastName = "Last name is required!";
      if (!formData.emailId.trim()) newErrors.emailId = "Email is required!";
      if (!formData.mobileNo.trim()) newErrors.mobileNo = "Mobile number is required!";
    }

    if (stepNumber === 2) {
      if (!formData.qualification.trim()) newErrors.qualification = "Qualification is required!";
      if (!formData.college.trim()) newErrors.college = "College/University name is required!";
      if (!formData.year.trim()) newErrors.year = "Passing year is required!";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // step navigation
  const goToStep = (stepNumber) => {
    if (validate(step)) {
      setStep(stepNumber);
    }
  };

  // submit to backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate(2)) return;

    setStatus({ loading: true, ok: null, error: "" });

    try {
      const res = await fetch("http://127.0.0.1:8000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus({ loading: false, ok: true, error: "" });
        setFormData({
          firstName: "",
          lastName: "",
          fatherName: "",
          nationality: "",
          gender: "",
          workingStatus: "",
          mailingAddress: "",
          emailId: "",
          altEmail: "",
          mobileNo: "",
          homePhNo: "",
          qualification: "",
          college: "",
          year: "",
          grade: "",
        });
        setStep(1); // reset back to step 1
      } else {
        // 🔹 Fix: handle array/object errors gracefully
        let errorMessage = "Something went wrong.";

        if (Array.isArray(data.detail)) {
          errorMessage = data.detail.map((d) => d.msg).join(", ");
        } else if (typeof data.detail === "string") {
          errorMessage = data.detail;
        } else if (data.error) {
          errorMessage = data.error;
        }

        setStatus({
          loading: false,
          ok: false,
          error: "❌ " + errorMessage,
        });
      }
    } catch (err) {
      setStatus({ loading: false, ok: false, error: "⚠️ " + err.message });
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Progress Bar */}
      <div className="progressbar">
        <div className={step >= 1 ? "active" : ""} onClick={() => goToStep(1)}>
          1. Personal
        </div>
        <div className={step >= 2 ? "active" : ""} onClick={() => goToStep(2)}>
          2. Education
        </div>
        <div className={step >= 3 ? "active" : ""} onClick={() => goToStep(3)}>
          3. Review
        </div>
      </div>

      {/* Step 1: Personal */}
      {step === 1 && (
        <fieldset>
          <legend>Personal Details:</legend>
          <label>First Name</label>
          <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} />
          {errors.firstName && <p className="error">{errors.firstName}</p>}

          <label>Last Name</label>
          <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} />
          {errors.lastName && <p className="error">{errors.lastName}</p>}

          <label>Father Name</label>
          <input type="text" name="fatherName" value={formData.fatherName} onChange={handleChange} />

          <label>Nationality</label>
          <select name="nationality" value={formData.nationality} onChange={handleChange}>
            <option value="">-- Select Nationality --</option>
            <option>Indian</option>
            <option>Other</option>
          </select>

          <label>Gender</label>
          <select name="gender" value={formData.gender} onChange={handleChange}>
            <option value="">-- Select Gender --</option>
            <option>FEMALE</option>
            <option>MALE</option>
            <option>OTHER</option>
          </select>

          <label>Working Status</label>
          <select name="workingStatus" value={formData.workingStatus} onChange={handleChange}>
            <option value="">-- Select Status --</option>
            <option>Student</option>
            <option>Employed</option>
            <option>Unemployed</option>
          </select>

          <label>Mailing Address</label>
          <input type="text" name="mailingAddress" value={formData.mailingAddress} onChange={handleChange} />

          <label>Email ID</label>
          <input type="email" name="emailId" value={formData.emailId} onChange={handleChange} />
          {errors.emailId && <p className="error">{errors.emailId}</p>}

          <label>Alternate Email</label>
          <input type="email" name="altEmail" value={formData.altEmail} onChange={handleChange} />

          <label>Mobile No</label>
          <input type="tel" name="mobileNo" value={formData.mobileNo} onChange={handleChange} />
          {errors.mobileNo && <p className="error">{errors.mobileNo}</p>}

          <label>Home Phone</label>
          <input type="tel" name="homePhNo" value={formData.homePhNo} onChange={handleChange} />

          <div className="form-navigation">
            <button type="button" onClick={() => goToStep(2)}>Next ➡️</button>
          </div>
        </fieldset>
      )}

      {/* Step 2: Education */}
      {step === 2 && (
        <fieldset>
          <legend>Education Details:</legend>

          <label>Highest Qualification</label>
          <input type="text" name="qualification" value={formData.qualification} onChange={handleChange} />
          {errors.qualification && <p className="error">{errors.qualification}</p>}

          <label>University/College</label>
          <input type="text" name="college" value={formData.college} onChange={handleChange} />
          {errors.college && <p className="error">{errors.college}</p>}

          <label>Year of Passing</label>
          <input type="number" name="year" value={formData.year} onChange={handleChange} />
          {errors.year && <p className="error">{errors.year}</p>}

          <label>Grade</label>
          <input type="text" name="grade" value={formData.grade} onChange={handleChange} />

          <div className="form-navigation">
            <button type="button" onClick={() => goToStep(1)}>⬅️ Back</button>
            <button type="button" onClick={() => goToStep(3)}>Next ➡️</button>
          </div>
        </fieldset>
      )}

      {/* Step 3: Review */}
      {step === 3 && (
        <fieldset>
          <legend>Review & Submit:</legend>
          <div className="review-card">
            <h3>Personal</h3>
            <p><b>Name:</b> {formData.firstName} {formData.lastName}</p>
            <p><b>Father:</b> {formData.fatherName}</p>
            <p><b>Nationality:</b> {formData.nationality}</p>
            <p><b>Gender:</b> {formData.gender}</p>
            <p><b>Status:</b> {formData.workingStatus}</p>
            <p><b>Address:</b> {formData.mailingAddress}</p>
            <p><b>Email:</b> {formData.emailId}</p>
            <p><b>Alt Email:</b> {formData.altEmail}</p>
            <p><b>Mobile:</b> {formData.mobileNo}</p>
            <p><b>Alt Phone:</b> {formData.homePhNo}</p>

            <h3>Education</h3>
            <p><b>Qualification:</b> {formData.qualification}</p>
            <p><b>College:</b> {formData.college}</p>
            <p><b>Year:</b> {formData.year}</p>
            <p><b>Grade:</b> {formData.grade}</p>
          </div>

          <div className="form-navigation">
            <button type="button" onClick={() => goToStep(2)}>⬅️ Back</button>
            <button type="submit" disabled={status.loading}>
              {status.loading ? "Submitting..." : "✅ Confirm & Submit"}
            </button>
          </div>

          {/* Status message */}
          {status.ok && <p style={{ color: "green" }}>🎉 Registration successful!</p>}
          {status.ok === false && <p style={{ color: "red" }}>{status.error}</p>}
        </fieldset>
      )}
    </form>
  );
};

export default RegisterForm;
