import { patientAPI } from './api';

export const patientService = {
  // Get all patients
  getAll: async () => {
    const response = await patientAPI.getAll();
    return response.data;
  },

  // Get patient by ID
  getById: async (id) => {
    const response = await patientAPI.getById(id);
    return response.data;
  },

  // Create new patient
  create: async (patient) => {
    const response = await patientAPI.create(patient);
    return response.data;
  },

  // Update existing patient
  update: async (id, updatedData) => {
    const response = await patientAPI.update(id, updatedData);
    return response.data;
  },

  // Add a report to a patient
  addReport: async (patientId, report) => {
    const response = await patientAPI.addReport(patientId, report);
    return response.data;
  },

  // Delete patient
  delete: async (id) => {
    await patientAPI.delete(id);
  }
};
