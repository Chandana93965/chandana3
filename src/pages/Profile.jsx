import React, { useState } from 'react';
import { FiUser, FiMail, FiPhone, FiMapPin, FiCamera, FiLock, FiCheck } from 'react-icons/fi';

const Profile = () => {
  const savedUser = JSON.parse(localStorage.getItem('user') || 'null');

  const [isSaving, setIsSaving] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [profileData, setProfileData] = useState({
    name: savedUser?.name || 'John Doe',
    email: savedUser?.email || 'john.doe@example.com',
    phone: savedUser?.phone || '+1 (555) 123-4567',
    country: savedUser?.country || 'United States',
    bio: savedUser?.bio || 'Passionate admin manager with over 5 years of experience in creating efficient workflows and managing large-scale user databases.'
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const handleProfileChange = (e) => {
    setProfileData({ ...profileData, [e.target.name]: e.target.value });
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!profileData.name.trim() || !profileData.email.trim()) {
      alert('Full Name and Email Address are required.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profileData.email.trim())) {
      alert('Please enter a valid email address.');
      return;
    }

    setIsSaving(true);

    const currentUser = JSON.parse(localStorage.getItem('user') || 'null') || {};
    const updatedUser = {
      ...currentUser,
      ...profileData,
      name: profileData.name.trim(),
      email: profileData.email.trim().toLowerCase()
    };

    localStorage.setItem('user', JSON.stringify(updatedUser));

    setTimeout(() => {
      setIsSaving(false);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }, 500);
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem('user') || 'null');

    if (!user) {
      alert('No account found.');
      return;
    }

    if (!passwordData.currentPassword || !passwordData.newPassword || !passwordData.confirmPassword) {
      alert('Please fill in all password fields.');
      return;
    }

    if (passwordData.currentPassword !== user.password) {
      alert('Current password is incorrect.');
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert("New passwords don't match.");
      return;
    }

    if (passwordData.newPassword === passwordData.currentPassword) {
      alert('New password must be different from the current password.');
      return;
    }

    localStorage.setItem(
      'user',
      JSON.stringify({ ...user, password: passwordData.newPassword })
    );

    setPasswordData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });

    alert('Password updated successfully.');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fade-in relative">
      {/* Success Toast */}
      <div className={`fixed top-24 right-8 bg-green-500 text-white px-6 py-3 rounded-xl shadow-lg flex items-center gap-3 transition-all duration-300 transform ${showToast ? 'translate-y-0 opacity-100 z-50' : '-translate-y-10 opacity-0 pointer-events-none'}`}>
        <div className="bg-slate-900/75/20 p-1 rounded-full"><FiCheck /></div>
        <p className="font-medium">Profile updated successfully!</p>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-slate-100">Account Settings</h2>
        <p className="text-sm text-slate-400 mt-1">Manage your profile information and security.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Profile Card */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-slate-900/75 border border-gray-100 rounded-2xl shadow-soft p-6 text-center">
            <div className="relative inline-block mb-4">
              <img 
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" 
                alt="Profile" 
                className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-md mx-auto"
              />
              <button className="absolute bottom-0 right-0 bg-violet-600 text-white p-2 rounded-full shadow-lg hover:bg-violet-700 transition-colors">
                <FiCamera />
              </button>
            </div>
            <h3 className="text-xl font-bold text-slate-100">{profileData.name}</h3>
            <p className="text-slate-400 mb-4">Administrator</p>
            <div className="inline-block px-3 py-1 bg-violet-50 text-violet-600 rounded-full text-xs font-semibold uppercase tracking-wider">
              Pro Member
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-slate-900/75 border border-gray-100 rounded-2xl shadow-soft p-6">
            <h4 className="font-bold text-slate-100 mb-4">Account Stats</h4>
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-gray-50 pb-3">
                <span className="text-slate-400">Member Since</span>
                <span className="font-medium text-slate-100">Oct 2022</span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-50 pb-3">
                <span className="text-slate-400">Total Orders</span>
                <span className="font-medium text-slate-100">142</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Last Login</span>
                <span className="font-medium text-slate-100">Today, 09:41 AM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Forms */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900/75 border border-gray-100 rounded-2xl shadow-soft overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-100">
              <h3 className="text-lg font-bold text-slate-100">Personal Information</h3>
            </div>
            <div className="p-6">
              <form onSubmit={handleSave} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-200 mb-1">Full Name</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <FiUser className="text-gray-400" />
                      </div>
                      <input type="text" name="name" value={profileData.name} onChange={handleProfileChange} required className="w-full pl-10 pr-4 py-2.5 bg-slate-900/60 border border-gray-200 rounded-xl focus:bg-slate-900/75 focus:ring-2 focus:ring-violet-100 focus:border-violet-500 transition-all outline-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-200 mb-1">Email Address</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <FiMail className="text-gray-400" />
                      </div>
                      <input type="email" name="email" value={profileData.email} onChange={handleProfileChange} required className="w-full pl-10 pr-4 py-2.5 bg-slate-900/60 border border-gray-200 rounded-xl focus:bg-slate-900/75 focus:ring-2 focus:ring-violet-100 focus:border-violet-500 transition-all outline-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-200 mb-1">Phone Number</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <FiPhone className="text-gray-400" />
                      </div>
                      <input type="tel" name="phone" value={profileData.phone} onChange={handleProfileChange} className="w-full pl-10 pr-4 py-2.5 bg-slate-900/60 border border-gray-200 rounded-xl focus:bg-slate-900/75 focus:ring-2 focus:ring-violet-100 focus:border-violet-500 transition-all outline-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-200 mb-1">Country</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <FiMapPin className="text-gray-400" />
                      </div>
                      <select name="country" value={profileData.country} onChange={handleProfileChange} className="w-full pl-10 pr-4 py-2.5 bg-slate-900/60 border border-gray-200 rounded-xl focus:bg-slate-900/75 focus:ring-2 focus:ring-violet-100 focus:border-violet-500 transition-all outline-none appearance-none">
                        <option>United States</option>
                        <option>Canada</option>
                        <option>United Kingdom</option>
                        <option>Australia</option>
                        <option>India</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-200 mb-1">Bio (Max 150 characters)</label>
                  <textarea 
                    name="bio"
                    rows="3" 
                    maxLength="150"
                    value={profileData.bio}
                    onChange={handleProfileChange}
                    className="w-full p-4 bg-slate-900/60 border border-gray-200 rounded-xl focus:bg-slate-900/75 focus:ring-2 focus:ring-violet-100 focus:border-violet-500 transition-all outline-none resize-none"
                  ></textarea>
                </div>

                <div className="flex justify-end pt-4">
                  <button 
                    type="submit" 
                    disabled={isSaving}
                    className="px-6 py-2.5 bg-violet-600 text-white font-medium rounded-xl shadow-md shadow-violet-500/20 hover:bg-violet-700 focus:ring-4 focus:ring-violet-100 transition-all flex items-center gap-2"
                  >
                    {isSaving ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12.938l3-2.647z"></path>
                        </svg>
                        Saving...
                      </>
                    ) : 'Save Changes'}
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Password Section */}
          <div className="bg-slate-900/75 border border-gray-100 rounded-2xl shadow-soft overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-100">
              <h3 className="text-lg font-bold text-slate-100">Security</h3>
            </div>
            <div className="p-6">
              <form onSubmit={handlePasswordChange} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-slate-200 mb-1">Current Password</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <FiLock className="text-gray-400" />
                      </div>
                      <input type="password" value={passwordData.currentPassword} onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })} required className="w-full md:w-1/2 pl-10 pr-4 py-2.5 bg-slate-900/60 border border-gray-200 rounded-xl focus:bg-slate-900/75 focus:ring-2 focus:ring-violet-100 focus:border-violet-500 transition-all outline-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-200 mb-1">New Password</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <FiLock className="text-gray-400" />
                      </div>
                      <input type="password" value={passwordData.newPassword} onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })} required className="w-full pl-10 pr-4 py-2.5 bg-slate-900/60 border border-gray-200 rounded-xl focus:bg-slate-900/75 focus:ring-2 focus:ring-violet-100 focus:border-violet-500 transition-all outline-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-200 mb-1">Confirm New Password</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <FiLock className="text-gray-400" />
                      </div>
                      <input type="password" value={passwordData.confirmPassword} onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })} required className="w-full pl-10 pr-4 py-2.5 bg-slate-900/60 border border-gray-200 rounded-xl focus:bg-slate-900/75 focus:ring-2 focus:ring-violet-100 focus:border-violet-500 transition-all outline-none" />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <button type="submit" className="px-6 py-2.5 bg-slate-900/75 border border-gray-200 text-slate-200 font-medium rounded-xl hover:bg-slate-900/60 focus:ring-4 focus:ring-gray-100 transition-all">
                    Update Password
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
