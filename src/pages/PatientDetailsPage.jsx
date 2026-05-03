// src/pages/PatientDetailsPage.jsx
// Displays full patient info, medical history, and actions

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import Badge from '../components/UI/Badge';
import LoadingSpinner from '../components/UI/LoadingSpinner';
import Modal from '../components/UI/Modal';
import Input from '../components/UI/Input';
import { patientService } from '../services/patientService';

// Data is now managed by patientService

// Info row component
const InfoRow = ({ label, value }) => (
  <div className="flex flex-col sm:flex-row sm:items-center gap-1 py-2.5 border-b border-slate-50 last:border-none">
    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider sm:w-40 flex-shrink-0">{label}</span>
    <span className="text-sm text-slate-700">{value || '—'}</span>
  </div>
);

const PatientDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [patient, setPatient] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [reportForm, setReportForm] = useState({ title: '', summary: '', imageUrl: '' });
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const fetchPatient = async () => {
      setIsLoading(true);
      try {
        const found = await patientService.getById(id);
        if (found) setPatient(found);
        else setNotFound(true);
      } catch (err) {
        console.error('Failed to fetch patient:', err);
        setNotFound(true);
      } finally {
        setIsLoading(false);
      }
    };
    fetchPatient();
  }, [id]);

  if (isLoading) return <LoadingSpinner label="Loading patient details..." />;

  if (notFound) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>
        <h3 className="text-lg font-bold text-slate-800">Patient Not Found</h3>
        <p className="text-sm text-slate-500 mt-1">The requested patient record does not exist.</p>
        <Button className="mt-5" onClick={() => navigate('/patients')}>← Back to Patients</Button>
      </div>
    );
  }

  const tabs = ['overview', 'reports', 'prescription'];

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setReportForm({ ...reportForm, imageUrl: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddReport = async (e) => {
    e.preventDefault();
    if (!reportForm.title.trim() || !reportForm.summary.trim()) return;

    setIsSaving(true);
    try {
      const updated = await patientService.addReport(id, reportForm);
      if (updated) {
        const refreshed = await patientService.getById(id);
        setPatient(refreshed);
        setReportForm({ title: '', summary: '', imageUrl: '' });
        setIsModalOpen(false);
      }
    } catch (err) {
      alert('Failed to save report. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-5">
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
        <div className="flex-1">
          <h2 className="text-lg font-bold text-slate-800">Patient Details</h2>
          <p className="text-sm text-slate-500">Registered on {patient.registeredDate}</p>
        </div>
      </div>

      {/* Patient hero card */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          {/* Avatar */}
          <div className="flex-1">
            <h3 className="text-xl font-bold">{patient.fullName}</h3>
            <p className="text-blue-200 text-sm mt-0.5">{patient.gender} · {patient.age} years · {patient.bloodGroup}</p>
            <div className="flex wrap gap-2 mt-3">
              <Badge status={patient.status} className="!bg-white/20 !text-white" />
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs bg-white/20 text-white">
                {patient.condition}
              </span>
            </div>
          </div>
          {/* Quick contact */}
          <div className="flex flex-col gap-1 text-sm text-blue-100">
            <span>📞 {patient.phone}</span>
            <span>📍 Last Visit: {patient.lastVisit}</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 p-1 rounded-xl">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all capitalize ${activeTab === tab
                ? 'bg-white text-blue-700 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
              }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab: Overview */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Personal info */}
          {/* Personal info */}
          <Card title="Personal Information">
            <InfoRow label="Full Name" value={patient.fullName} />
            <InfoRow label="Age" value={`${patient.age} years`} />
            <InfoRow label="Gender" value={patient.gender} />
            <InfoRow label="Blood Group" value={patient.bloodGroup} />
            <InfoRow label="Address" value={patient.address} />
            <InfoRow label="Phone" value={patient.phone} />
          </Card>

          {/* Medical info */}
          <Card title="Medical Information">
            <InfoRow label="Condition" value={patient.condition} />
            <InfoRow label="Status" value={<Badge status={patient.status} />} />
            <InfoRow label="Last Visit" value={patient.lastVisit} />
            <InfoRow label="Registered" value={patient.registeredDate} />
          </Card>
        </div>
      )}

      {/* Tab: Reports */}
      {activeTab === 'reports' && (
        <Card
          title="Patient Reports"
          subtitle={`${patient.reports?.length || 0} medical reports recorded`}
          padding={false}
          action={
            <Button size="sm" onClick={() => setIsModalOpen(true)}>
              + Add Report
            </Button>
          }
        >
          {patient.reports?.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <p className="text-sm font-medium text-slate-600">No reports found</p>
              <p className="text-xs text-slate-400 mt-1">Start by adding the first medical report.</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {patient.reports.map((report) => (
                <div key={report._id || report.id} className="p-5 hover:bg-slate-50 transition-colors">
                  <div className="flex flex-col md:flex-row gap-5">
                    {/* Report Image */}
                    {report.imageUrl && (
                      <div className="w-full md:w-48 h-32 flex-shrink-0 bg-slate-100 border border-slate-200 overflow-hidden">
                        <img
                          src={report.imageUrl}
                          alt={report.title}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    )}

                    {/* Report Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <h4 className="font-bold text-slate-800 text-base">{report.title}</h4>
                        <span className="text-xs font-medium text-slate-400 bg-slate-100 px-2 py-1 rounded">
                          {report.date}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100">
                        {report.summary}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      )}

      {/* Add Report Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add Medical Report"
      >
        <form onSubmit={handleAddReport} className="space-y-4">
          <Input
            label="Report Title"
            placeholder="e.g., Blood Test, X-Ray Summary"
            value={reportForm.title}
            onChange={(e) => setReportForm({ ...reportForm, title: e.target.value })}
            required
          />
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700">Report Summary</label>
            <textarea
              className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 min-h-[100px] resize-none"
              placeholder="Describe the findings and key observations..."
              value={reportForm.summary}
              onChange={(e) => setReportForm({ ...reportForm, summary: e.target.value })}
              required
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700">Add Report Image</label>
            <div className="flex flex-col gap-3">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="block w-full text-sm text-slate-500
                  file:mr-4 file:py-2 file:px-4
                  file:rounded-xl file:border-0
                  file:text-sm file:font-semibold
                  file:bg-blue-50 file:text-blue-700
                  hover:file:bg-blue-100 transition-all cursor-pointer"
              />
              {reportForm.imageUrl && (
                <div className="relative w-full h-32 rounded-xl overflow-hidden border border-slate-200">
                  <img
                    src={reportForm.imageUrl}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setReportForm({ ...reportForm, imageUrl: '' })}
                    className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full shadow-lg hover:bg-red-600 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              )}
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="secondary"
              className="flex-1"
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1"
              loading={isSaving}
            >
              Save Report
            </Button>
          </div>
        </form>
      </Modal>

      {/* Tab: Prescription */}
      {activeTab === 'prescription' && (
        <Card title="Medical Prescription">
          {patient.prescription ? (
            <div className="bg-amber-50 border border-amber-100 rounded-xl p-4">
              <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">{patient.prescription}</p>
            </div>
          ) : (
            <p className="text-sm text-slate-400">No prescription recorded for this patient.</p>
          )}
        </Card>
      )}
    </div>
  );
};

export default PatientDetailsPage;
