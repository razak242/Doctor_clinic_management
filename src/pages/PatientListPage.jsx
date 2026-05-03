// src/pages/PatientListPage.jsx
// Full patient list with search, filter, and pagination

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import LoadingSpinner from '../components/UI/LoadingSpinner';
import Input from '../components/UI/Input';
import { patientService } from '../services/patientService';

// Data is now managed by patientService

// Patient List Component

const PatientListPage = () => {
  const navigate = useNavigate();
  const [patients, setPatients] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchPatients = async () => {
      setIsLoading(true);
      try {
        const data = await patientService.getAll();
        setPatients(data);
      } catch (err) {
        console.error('Failed to fetch patients:', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchPatients();
  }, []);

  // Filter patients by search + status
  const filtered = patients.filter((p) => {
    const matchesSearch =
      p.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.condition.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.phone.includes(searchQuery);
    return matchesSearch;
  });

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-start gap-12">
        <div>
          <h2 className="text-lg font-bold text-slate-800">All Patients</h2>
          <p className="text-sm text-slate-500">{patients.length} total patients registered</p>
        </div>
        <Button 
          onClick={() => navigate('/patients/add')}
          className="pl-8 pr-5 py-3.5 text-base shadow-lg shadow-blue-200"
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
          Add Patient
        </Button>
      </div>

      {/* Search */}
      <Card padding={false}>
        <div className="p-4 flex flex-col sm:flex-row gap-3 border-b border-slate-100">
          {/* Search */}
          <div className="w-full max-w-xs relative">
            <input
              type="text"
              placeholder="Search by name, condition, or phone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 hover:border-slate-400 transition-all"
            />
          </div>
        </div>

        {/* Table */}
        {isLoading ? (
          <LoadingSpinner label="Loading patients..." />
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 text-slate-400">
            <svg className="w-12 h-12 mx-auto mb-3 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <p className="text-sm font-medium">No patients found</p>
            <p className="text-xs mt-1">Try adjusting your search query</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50">
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3">Patient</th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3 hidden sm:table-cell">Age / Gender</th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3 hidden md:table-cell">Phone</th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3 hidden lg:table-cell">Condition</th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3">Edit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filtered.map((patient) => (
                  <tr 
                    key={patient._id} 
                    onClick={() => navigate(`/patients/${patient._id}`)}
                    className="hover:bg-blue-50/30 transition-colors group cursor-pointer"
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                          {patient.fullName.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-slate-800">{patient.fullName}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-sm text-slate-600 hidden sm:table-cell">
                      {patient.age} · {patient.gender}
                    </td>
                    <td className="px-5 py-3.5 text-sm text-slate-600 hidden md:table-cell">{patient.phone}</td>
                    <td className="px-5 py-3.5 text-sm text-slate-600 hidden lg:table-cell">{patient.condition}</td>
                    <td className="px-5 py-3.5 text-left">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/patients/edit/${patient._id}`);
                        }}
                        className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                        title="Edit Patient"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Footer count */}
            <div className="px-5 py-3 border-t border-slate-100 text-xs text-slate-400">
              Showing {filtered.length} of {patients.length} patients
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};

export default PatientListPage;
