

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function FormPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    username: '',
    email: '',
    password: '',
    showPassword: false,
    phone: '',
    country: '',
    city: '',
    pan: '',
    aadhaar: '',
    countryCode: ''   
  });

  const [errors, setErrors] = useState({});


  const validate = (data) => {
    const errs = {};
    if (!data.firstName.trim()) errs.firstName = 'Required';
    if (!data.lastName.trim()) errs.lastName = 'Required';
    if (!data.username.trim()) errs.username = 'Required';
    if (!data.email.match(/^\S+@\S+\.\S+$/)) errs.email = 'Invalid email';
    if (data.password.length < 6) errs.password = '6+ chars';
    if (!data.phone.match(/^\d{10}$/)) errs.phone = '10 digits';
    if (!data.country.trim()) errs.country = 'Required';
    if (!data.city.trim()) errs.city = 'Required';
    if (!data.pan.match(/^[A-Za-z]{5}\d{4}[A-Za-z]$/)) errs.pan = 'Invalid PAN';
    if (!data.aadhaar.match(/^\d{12}$/)) errs.aadhaar = '12 digits';
    if (!data.countryCode.trim()) errs.countryCode = 'Required'; // validate country code
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updatedForm = { ...form, [name]: value };
    setForm(updatedForm);
    setErrors(validate(updatedForm));
  };

  const toggleShow = () => {
    setForm(prev => ({ ...prev, showPassword: !prev.showPassword }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      const safeData = { ...form };
      delete safeData.showPassword;
      navigate('/success', { state: safeData });
    }
  };

  const inputStyle = (name) => ({
    width: '100%',
    padding: '8px',
    marginBottom: '5px',
    border: errors[name] ? '1px solid red' : '1px solid #ccc',
    borderRadius: '4px'
  });

  return (
    <div style={{ maxWidth: '400px', margin: '20px auto', fontFamily: 'Arial' }}>
      <h2>Registration Form</h2>
      <form onSubmit={handleSubmit}>
        
        {}
        <div>
          <label>First Name</label>
          <input name="firstName" value={form.firstName} onChange={handleChange} style={inputStyle('firstName')} />
          {errors.firstName && <div style={{ color: 'red', fontSize: '12px' }}>{errors.firstName}</div>}
        </div>

        {}
        <div>
          <label>Last Name</label>
          <input name="lastName" value={form.lastName} onChange={handleChange} style={inputStyle('lastName')} />
          {errors.lastName && <div style={{ color: 'red', fontSize: '12px' }}>{errors.lastName}</div>}
        </div>

        {}
        <div>
          <label>Username</label>
          <input name="username" value={form.username} onChange={handleChange} style={inputStyle('username')} />
          {errors.username && <div style={{ color: 'red', fontSize: '12px' }}>{errors.username}</div>}
        </div>

        {}
        <div>
          <label>Email</label>
          <input name="email" value={form.email} onChange={handleChange} style={inputStyle('email')} />
          {errors.email && <div style={{ color: 'red', fontSize: '12px' }}>{errors.email}</div>}
        </div>

        {}
        <div>
          <label>Password</label>
          <div style={{ display: 'flex', gap: '5px' }}>
            <input
              name="password"
              type={form.showPassword ? 'text' : 'password'}
              value={form.password}
              onChange={handleChange}
              style={inputStyle('password')}
            />
            <button type="button" onClick={toggleShow}>
              {form.showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
          {errors.password && <div style={{ color: 'red', fontSize: '12px' }}>{errors.password}</div>}
        </div>

        {}
        <div>
          <label>Phone</label>
          <div style={{ display: 'flex', gap: '5px' }}>
            <select
              name="countryCode"
              value={form.countryCode}
              onChange={handleChange}
              style={{
                width: '30%',
                padding: '8px',
                borderRadius: '4px',
                border: errors.countryCode ? '1px solid red' : '1px solid #ccc'
              }}
            >
              <option value="">Code</option>
              <option value="+91">+91 (India)</option>
              <option value="+1">+1 (USA)</option>
              <option value="+44">+44 (UK)</option>
              <option value="+61">+61 (Australia)</option>
              <option value="+81">+81 (Japan)</option>
            </select>

            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              style={{ flex: 1, ...inputStyle('phone') }}
              placeholder="10-digit number"
            />
          </div>
          {errors.countryCode && <div style={{ color: 'red', fontSize: '12px' }}>{errors.countryCode}</div>}
          {errors.phone && <div style={{ color: 'red', fontSize: '12px' }}>{errors.phone}</div>}
        </div>

        {}
        <div>
          <label>Country</label>
          <input name="country" value={form.country} onChange={handleChange} style={inputStyle('country')} />
          {errors.country && <div style={{ color: 'red', fontSize: '12px' }}>{errors.country}</div>}
        </div>

        {}
        <div>
          <label>City</label>
          <input name="city" value={form.city} onChange={handleChange} style={inputStyle('city')} />
          {errors.city && <div style={{ color: 'red', fontSize: '12px' }}>{errors.city}</div>}
        </div>

        {}
        <div>
          <label>PAN</label>
          <input name="pan" value={form.pan} onChange={handleChange} style={inputStyle('pan')} placeholder="ABCDE1234F" />
          {errors.pan && <div style={{ color: 'red', fontSize: '12px' }}>{errors.pan}</div>}
        </div>

        {}
        <div>
          <label>Aadhaar</label>
          <input name="aadhaar" value={form.aadhaar} onChange={handleChange} style={inputStyle('aadhaar')} />
          {errors.aadhaar && <div style={{ color: 'red', fontSize: '12px' }}>{errors.aadhaar}</div>}
        </div>

        <button type="submit" disabled={Object.keys(errors).length > 0} style={{ padding: '10px', marginTop: '10px' }}>
          Submit
        </button>
      </form>
    </div>
  );
}