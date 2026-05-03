// src/pages/AddPatientPage.jsx
// Add new patient form with full validation and loading state

import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import Input from '../components/UI/Input';
import Select from '../components/UI/Select';
import { patientService } from '../services/patientService';

const BLOOD_GROUPS = [
  { value: '', label: 'Select Blood Group' },
  { value: 'A+', label: 'A+' },
  { value: 'A-', label: 'A-' },
  { value: 'B+', label: 'B+' },
  { value: 'B-', label: 'B-' },
  { value: 'AB+', label: 'AB+' },
  { value: 'AB-', label: 'AB-' },
  { value: 'O+', label: 'O+' },
  { value: 'O-', label: 'O-' },
];

const GENDERS = [
  { value: '', label: 'Select Gender' },
  { value: 'Male', label: 'Male' },
  { value: 'Female', label: 'Female' },
  { value: 'Other', label: 'Other' },
];

const STATUSES = [
  { value: 'normal', label: 'Normal' },
  { value: 'recovering', label: 'Recovering' },
  { value: 'critical', label: 'Critical' },
];

const initialForm = {
  fullName: '',
  age: '',
  gender: '',
  phone: '',
  address: '',
  bloodGroup: '',
  condition: '',
  status: 'normal',
  prescription: '',
  lastVisit: '',
  registeredDate: new Date().toISOString().split('T')[0],
};

const AddPatientPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  // Fetch patient if in edit mode
  useEffect(() => {
    if (isEdit) {
      const fetchPatient = async () => {
        setIsLoading(true);
        try {
          const patient = await patientService.getById(id);
          if (patient) {
            setForm({
              fullName: patient.fullName || '',
              age: patient.age || '',
              gender: patient.gender || '',
              phone: patient.phone || '',
              address: patient.address || '',
              bloodGroup: patient.bloodGroup || '',
              condition: patient.condition || '',
              status: patient.status || 'normal',
              prescription: patient.prescription || '',
              lastVisit: patient.lastVisit || '',
              registeredDate: patient.registeredDate || '',
            });
          }
        } catch (err) {
          console.error('Failed to fetch patient:', err);
        } finally {
          setIsLoading(false);
        }
      };
      fetchPatient();
    }
  }, [id, isEdit]);

  // Validate required fields
  const validate = () => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = 'Full name is required';
    if (!form.age || isNaN(form.age) || form.age < 0 || form.age > 150)
      e.age = 'Enter a valid age (0–150)';
    if (!form.gender) e.gender = 'Please select a gender';
    if (!form.phone.trim()) {
      e.phone = 'Phone number is required';
    } else if (!/^[0-9+\-\s()]{7,15}$/.test(form.phone)) {
      e.phone = 'Enter a valid phone number';
    }
    if (!form.condition.trim()) e.condition = 'Primary condition is required';
    if (!form.bloodGroup) e.bloodGroup = 'Please select a blood group';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      // Scroll to first error
      const firstErrorKey = Object.keys(validationErrors)[0];
      document.getElementById(firstErrorKey)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setIsLoading(true);
    try {
      if (isEdit) {
        await patientService.update(id, form);
        setSuccessMsg('Patient updated successfully!');
      } else {
        await patientService.create(form);
        setSuccessMsg('Patient added successfully!');
      }
      setTimeout(() => navigate('/patients'), 1500);
    } catch (err) {
      setErrors({ submit: 'Failed to save patient. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-xl text-slate-500 hover:bg-white hover:shadow-sm transition-all"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <div>
          <h2 className="text-lg font-bold text-slate-800">{isEdit ? 'Edit Patient Information' : 'Add New Patient'}</h2>
          <p className="text-sm text-slate-500">
            {isEdit ? 'Update the details below to refresh the patient record' : 'Fill in all required fields to register a patient'}
          </p>
        </div>
      </div>

      {/* Success message */}
      {successMsg && (
        <div className="px-4 py-3 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl text-sm flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          {successMsg}
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} noValidate>
        {/* Personal Information */}
        <Card title="Personal Information" className="mb-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div id="fullName" className="sm:col-span-2">
              <Input label="Full Name" name="fullName" value={form.fullName} onChange={handleChange}
                placeholder="Enter patient's full name" error={errors.fullName} required />
            </div>
            <div id="age">
              <Input label="Age" name="age" type="number" value={form.age} onChange={handleChange}
                placeholder="e.g. 35" error={errors.age} required min={0} max={150} />
            </div>
            <div id="gender">
              <Select label="Gender" name="gender" value={form.gender} onChange={handleChange}
                options={GENDERS} error={errors.gender} required />
            </div>
            <div id="bloodGroup">
              <Select label="Blood Group" name="bloodGroup" value={form.bloodGroup} onChange={handleChange}
                options={BLOOD_GROUPS} error={errors.bloodGroup} required />
            </div>
          </div>
        </Card>

        {/* Contact Information */}
        <Card title="Contact Information" className="mb-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div id="phone">
              <Input label="Phone Number" name="phone" value={form.phone} onChange={handleChange}
                placeholder="03001234567" error={errors.phone} required
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Address</label>
              <textarea
                name="address"
                value={form.address}
                onChange={handleChange}
                rows={2}
                placeholder="Patient's home address"
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none placeholder:text-slate-400"
              />
            </div>
          </div>
        </Card>

        {/* Medical Information */}
        <Card title="Medical Information" className="mb-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div id="condition">
              <Input label="Primary Condition / Diagnosis" name="condition" value={form.condition} onChange={handleChange}
                placeholder="e.g. Hypertension, Diabetes" error={errors.condition} required />
            </div>
            <div id="status">
              <Select label="Patient Status" name="status" value={form.status} onChange={handleChange}
                options={STATUSES} />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Medical Prescription</label>
              <textarea
                name="prescription"
                value={form.prescription}
                onChange={handleChange}
                rows={3}
                placeholder="List prescribed medications, dosage, and instructions..."
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none placeholder:text-slate-400"
              />
            </div>
            <div id="lastVisit">
              <Input label="Last Visit Date" name="lastVisit" type="date" value={form.lastVisit} onChange={handleChange}
                error={errors.lastVisit} />
            </div>
            <div id="registeredDate">
              <Input label="Registration Date" name="registeredDate" type="date" value={form.registeredDate} onChange={handleChange}
                error={errors.registeredDate} required />
            </div>
          </div>
        </Card>



        {/* Submit error */}
        {errors.submit && (
          <p className="text-sm text-red-600 mb-3">{errors.submit}</p>
        )}

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-end">

          <Button type="button" variant="outline" onClick={() => navigate(-1)} disabled={isLoading}>
            Cancel
          </Button>
          <Button type="submit" loading={isLoading}>
            {isLoading ? 'Saving...' : isEdit ? 'Update Patient' : 'Save Patient'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default AddPatientPage;
