// src/pages/DashboardPage.jsx
// Modern clinic dashboard with summary, totals, recent visits, and pending reports.

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/UI/Card';
import Badge from '../components/UI/Badge';
import Button from '../components/UI/Button';
import LoadingSpinner from '../components/UI/LoadingSpinner';
import Modal from '../components/UI/Modal';
import Input from '../components/UI/Input';
import Select from '../components/UI/Select';
import { appointmentAPI } from '../services/api';

const INITIAL_VISITS = [];

const DashboardPage = () => {
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [apptFilter, setApptFilter] = useState('Today\'s Total Appointments');
  const [visits, setVisits] = useState([]);
  
  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const response = await appointmentAPI.getToday();
        setVisits(response.data);
      } catch (err) {
        console.error('Failed to fetch appointments:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAppointments();
  }, []);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedVisit, setSelectedVisit] = useState(null);
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    problem: '',
  });
  const navigate = useNavigate();

  const counts = {
    total: visits.length,
    completed: visits.filter(v => v.status === 'Completed').length,
    pending: visits.filter(v => v.status === 'Not Completed').length,
  };

  const totals = [
    { label: "Today's Total Appointments", value: counts.total.toString(), icon: '📝' },
    { label: 'Completed Appointments', value: counts.completed.toString(), icon: '✅' },
    { label: 'Pending Appointments', value: counts.pending.toString(), icon: '⏳' },
  ];

  const handleAddAppointment = async (e) => {
    e.preventDefault();
    try {
      const response = await appointmentAPI.create({
        patient: formData.name,
        phone: formData.phone,
        problem: formData.problem,
        patientId: formData.patientId || null
      });
      setVisits([response.data, ...visits]);
      setIsModalOpen(false);
      setFormData({ name: '', phone: '', problem: '', patientId: '' });
    } catch (err) {
      alert('Failed to add appointment. Please try again.');
    }
  };

  const handleToggleStatus = async (visitId, isCompleted) => {
    const updatedStatus = isCompleted ? 'Completed' : 'Not Completed';
    try {
      await appointmentAPI.updateStatus(visitId, updatedStatus);
      setVisits(visits.map(v => v._id === visitId ? { ...v, status: updatedStatus } : v));
      if (selectedVisit && selectedVisit._id === visitId) {
        setSelectedVisit({ ...selectedVisit, status: updatedStatus });
      }
    } catch (err) {
      alert('Failed to update status.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Do you really delete the appoinment")) {
      try {
        await appointmentAPI.delete(id);
        setVisits(visits.filter(v => v._id !== id));
      } catch (err) {
        alert('Failed to delete appointment.');
      }
    }
  };



  if (loading) return <LoadingSpinner label="Loading Dashboard Analysis..." />;

  return (
    <div className="max-w-[1600px] mx-auto space-y-14 pb-14">
      {/* ── Page Header ── */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="mb-2">
          <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">Clinic Overview</h1>
          <div className="flex items-center gap-2 mt-1">
            <p className="text-slate-500 text-sm font-medium">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
            <span className="w-1 h-1 rounded-full bg-slate-300" />
            <p className="text-slate-400 text-xs">Today's Appointment Schedule</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          {/* Search Bar */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search patients..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full sm:w-64 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            />
          </div>

          <div className="px-4 py-2 bg-blue-50 text-blue-700 rounded-xl text-xs font-semibold border border-blue-100 shadow-sm flex items-center gap-2 whitespace-nowrap">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            Live Updates Active
          </div>

          <Button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-6 shadow-md shadow-blue-200"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Appointment
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8">
        {totals.map((item) => (
          <div
            key={item.label}
            onClick={() => setApptFilter(item.label)}
            className={`
              cursor-pointer bg-white rounded-3xl p-6 shadow-sm border transition-all duration-300 group min-w-0
              ${apptFilter === item.label ? 'ring-2 ring-blue-500 border-blue-500 shadow-lg' : 'border-slate-100 hover:shadow-xl hover:border-blue-200'}
            `}
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl transition-colors duration-300 shadow-sm ${apptFilter === item.label ? 'bg-blue-600 text-white' : 'bg-blue-50/50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white'}`}>
                {item.icon}
              </div>
            </div>
            <p className="text-xl font-bold text-slate-800 tracking-tight truncate">{item.value}</p>
            <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-wider leading-tight">{item.label}</p>
          </div>
        ))}
      </div>

      <div className="space-y-14">
        {/* Today's appointment schedule */}
        <Card
          title="Today's appointment schedule"
          padding={false}
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-100 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  <th className="px-4 py-3">Patient Name</th>
                  <th className="px-4 py-3">Mobile Number</th>
                  <th className="px-4 py-3">Problem</th>
                  <th className="px-2 py-3">Status</th>
                  <th className="px-2 py-3"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {visits.length > 0 ? (
                  visits.filter(visit => {
                    const matchesSearch = visit.patient.toLowerCase().includes(searchTerm.toLowerCase());
                    if (!matchesSearch) return false;

                    if (apptFilter === 'Completed Appointments') return visit.status === 'Completed';
                    if (apptFilter === 'Pending Appointments') return visit.status === 'Not Completed';
                    return true;
                  }).map((visit) => (
                    <tr 
                      key={visit._id} 
                      onClick={() => setSelectedVisit(visit)}
                      className="hover:bg-blue-50/50 cursor-pointer transition-colors text-sm"
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-xs font-bold">
                            {visit.patient.charAt(0)}
                          </div>
                          <div className="flex flex-col">
                            <span className="font-medium text-slate-700">{visit.patient}</span>
                            <span className="text-[10px] text-blue-500 font-semibold uppercase tracking-wider">View Details →</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-slate-600 font-medium">
                        {visit.phone}
                      </td>
                      <td className="px-4 py-3">
                        <Badge status={visit.problem.toLowerCase()} />
                      </td>
                      <td className="px-2 py-3">
                        <Badge status={visit.status.toLowerCase()} />
                      </td>
                      <td className="px-2 py-3">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(visit._id);
                          }}
                          className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
                          title="Delete Appointment"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="px-4 py-12 text-center">
                      <div className="flex flex-col items-center gap-3 text-slate-400">
                        <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center text-3xl">📅</div>
                        <p className="text-sm font-medium">No appointments scheduled for today yet.</p>
                        <p className="text-xs">Click the "Add Appointment" button to get started.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>


      </div>

      {/* ── Appointment Details Modal ────────────────────────── */}
      <Modal
        isOpen={!!selectedVisit}
        onClose={() => setSelectedVisit(null)}
        title="Appointment Details"
      >
        {selectedVisit && (
          <div className="space-y-5 text-slate-700">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Patient Name</p>
              <p className="text-lg font-semibold text-slate-800">{selectedVisit.patient}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Mobile Number</p>
              <p className="text-base font-medium text-slate-700">{selectedVisit.phone}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Problem</p>
              <p className="text-base font-medium text-slate-700">{selectedVisit.problem}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Status</p>
              <Badge status={selectedVisit.status.toLowerCase()} />
            </div>
            
            <div className="pt-2 border-t border-slate-100">
              <label className="flex items-center gap-3 cursor-pointer p-4 bg-blue-50/50 rounded-xl hover:bg-blue-50 transition-colors border border-blue-100">
                <input 
                  type="checkbox" 
                  className="w-5 h-5 text-blue-600 rounded border-blue-300 focus:ring-blue-500 cursor-pointer"
                  checked={selectedVisit.status === 'Completed'}
                  onChange={(e) => handleToggleStatus(selectedVisit._id, e.target.checked)}
                />
                <span className="text-sm font-bold text-slate-800">Check up is completed</span>
              </label>
            </div>
            
            {/* Optional link to full details if linked to a real patient */}
            {selectedVisit.patientId && (
              <div className="pt-2">
                <Button 
                  onClick={() => navigate(`/patients/${selectedVisit.patientId}`)}
                  className="w-full h-12 text-sm font-bold bg-white text-blue-600 border-2 border-blue-100 hover:bg-blue-50 hover:border-blue-200 shadow-none transition-all"
                >
                  Open Full Clinical File
                </Button>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* ── Add Appointment Modal ────────────────────────── */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add New Appointment"
      >
        <form onSubmit={handleAddAppointment} className="space-y-5">
          <Input
            label="Patient Name"
            placeholder="Enter patient's full name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
          <Input
            label="Phone Number"
            type="tel"
            placeholder="Enter contact number"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            required
          />
          <Input
            label="Problem"
            placeholder="e.g. Fever, Cough, Chest Pain"
            value={formData.problem}
            onChange={(e) => setFormData({ ...formData, problem: e.target.value })}
            required
          />
          <div className="pt-2">
            <Button type="submit" className="w-full h-12 text-base font-bold">
              Book Appointment
            </Button>
          </div>
        </form>
      </Modal>

    </div>
  );
};

export default DashboardPage;
