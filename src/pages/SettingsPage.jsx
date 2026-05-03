// src/pages/SettingsPage.jsx
import React, { useState } from 'react';
import Card from '../components/UI/Card';
import Input from '../components/UI/Input';
import Button from '../components/UI/Button';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';

const SettingsPage = () => {
  const { doctor, updateDoctor } = useAuth();
  
  // State for Profile Info
  const [profileForm, setProfileForm] = useState({
    name: doctor?.name || '',
    username: doctor?.username || '',
  });
  const [globalStatus, setGlobalStatus] = useState({ type: '', msg: '' });
  const [isUpdating, setIsUpdating] = useState(false);

  // State for Password
  const [passForm, setPassForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const handleGlobalUpdate = async (e) => {
    e.preventDefault();
    setGlobalStatus({ type: '', msg: '' });

    // Validation
    if (!profileForm.name.trim() || !profileForm.username.trim()) {
      setGlobalStatus({ type: 'error', msg: 'Name and Username are required.' });
      return;
    }

    // Password validation (only if they typed something in new password)
    if (passForm.newPassword || passForm.currentPassword || passForm.confirmPassword) {
      if (!passForm.currentPassword || !passForm.newPassword) {
        setGlobalStatus({ type: 'error', msg: 'Please fill in all password fields to change it.' });
        return;
      }
      if (passForm.newPassword !== passForm.confirmPassword) {
        setGlobalStatus({ type: 'error', msg: 'New passwords do not match.' });
        return;
      }
    }

    setIsUpdating(true);
    
    try {
      const updates = {
        id: doctor.id, // ID is required by the backend
        name: profileForm.name,
        username: profileForm.username
      };

      if (passForm.newPassword) {
        updates.password = passForm.newPassword;
      }

      // Sync with MongoDB backend
      const response = await authAPI.updateProfile(updates);
      
      // Update local React state and localStorage with latest backend data
      updateDoctor(response.data);
      
      setGlobalStatus({ type: 'success', msg: 'All settings updated successfully in the database!' });
      setPassForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      setGlobalStatus({ type: 'error', msg: err.response?.data?.message || 'Failed to update profile.' });
    } finally {
      setIsUpdating(false);
      setTimeout(() => setGlobalStatus({ type: '', msg: '' }), 3000);
    }
  };

  return (
    <div className="max-w-2xl mx-auto pb-10">
      <form onSubmit={handleGlobalUpdate} className="space-y-6">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Settings</h2>
          <p className="text-sm text-slate-500">Manage your account preferences and security</p>
        </div>

        {/* Profile Settings */}
        <Card title="Profile Information" subtitle="Update your public profile details">
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input 
                label="Doctor Name" 
                value={profileForm.name}
                onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                placeholder="Dr. John Doe"
              />
              <Input 
                label="Username" 
                value={profileForm.username}
                onChange={(e) => setProfileForm({ ...profileForm, username: e.target.value })}
                placeholder="doctor123"
              />
            </div>
          </div>
        </Card>

        {/* Security Settings */}
        <Card title="Security" subtitle="Manage your account password">
          <div className="space-y-4">
            <Input 
              label="Current Password" 
              type="password"
              value={passForm.currentPassword}
              onChange={(e) => setPassForm({ ...passForm, currentPassword: e.target.value })}
              placeholder="••••••••"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input 
                label="New Password" 
                type="password"
                value={passForm.newPassword}
                onChange={(e) => setPassForm({ ...passForm, newPassword: e.target.value })}
                placeholder="••••••••"
              />
              <Input 
                label="Confirm New Password" 
                type="password"
                value={passForm.confirmPassword}
                onChange={(e) => setPassForm({ ...passForm, confirmPassword: e.target.value })}
                placeholder="••••••••"
              />
            </div>
          </div>
        </Card>

        {/* Global Action & Status */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-100">
          <div>
            {globalStatus.msg && (
              <p className={`text-sm font-medium ${globalStatus.type === 'error' ? 'text-red-600' : 'text-emerald-600'}`}>
                {globalStatus.msg}
              </p>
            )}
          </div>
          <Button 
            type="submit" 
            className="px-10 py-3 shadow-lg shadow-blue-200"
            loading={isUpdating}
          >
            Update Profile
          </Button>
        </div>
      </form>
    </div>
  );
};

export default SettingsPage;
