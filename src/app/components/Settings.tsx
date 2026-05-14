import { User, Mail, Lock, Bell, Globe, Clock, Shield, Eye, EyeOff, Save, X } from 'lucide-react';
import { motion } from 'motion/react';
import * as React from 'react';

export function Settings() {
  // Profile Settings State
  const [username, setUsername] = React.useState('root');
  const [email, setEmail] = React.useState('');
  const [currentPassword, setCurrentPassword] = React.useState('');
  const [newPassword, setNewPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [showCurrentPassword, setShowCurrentPassword] = React.useState(false);
  const [showNewPassword, setShowNewPassword] = React.useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = React.useState(false);

  // Notification Settings State
  const [emailNotifications, setEmailNotifications] = React.useState(true);
  const [criticalAlerts, setCriticalAlerts] = React.useState(true);
  const [weeklyReports, setWeeklyReports] = React.useState(false);
  const [systemUpdates, setSystemUpdates] = React.useState(true);

  // Preferences State
  const [language, setLanguage] = React.useState('en-US');
  const [timezone, setTimezone] = React.useState('UTC');
  const [dateFormat, setDateFormat] = React.useState('YYYY-MM-DD');
  const [timeFormat, setTimeFormat] = React.useState('24h');

  // Security Settings State
  const [twoFactorEnabled, setTwoFactorEnabled] = React.useState(false);
  const [sessionTimeout, setSessionTimeout] = React.useState('30');

  const [saveMessage, setSaveMessage] = React.useState('');

  const handleSaveProfile = () => {
    // Validate passwords match if changing password
    if (newPassword && newPassword !== confirmPassword) {
      setSaveMessage('Passwords do not match');
      setTimeout(() => setSaveMessage(''), 3000);
      return;
    }

    // Save logic here
    setSaveMessage('Profile settings saved successfully');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const handleSaveNotifications = () => {
    setSaveMessage('Notification preferences saved successfully');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const handleSavePreferences = () => {
    setSaveMessage('Preferences saved successfully');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const handleSaveSecurity = () => {
    setSaveMessage('Security settings saved successfully');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-5xl mx-auto p-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Settings</h1>
          <p className="text-sm text-gray-600">Manage your profile and application preferences</p>
        </div>

        {/* Save Message */}
        {saveMessage && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3"
          >
            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
              <Save className="w-4 h-4 text-green-600" />
            </div>
            <span className="text-sm text-green-700">{saveMessage}</span>
          </motion.div>
        )}

        {/* Profile Settings */}
        <div className="bg-white rounded-xl border border-gray-200 mb-6">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#3da9e6]/10 flex items-center justify-center">
                <User className="w-5 h-5 text-[#3da9e6]" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Profile Settings</h2>
                <p className="text-xs text-gray-600">Update your personal information</p>
              </div>
            </div>
          </div>

          <div className="p-6 space-y-4">
            {/* Username */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-2">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent"
                placeholder="Enter username"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-2">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent"
                placeholder="Enter email address"
              />
            </div>

            {/* Current Password */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-2">Current Password</label>
              <div className="relative">
                <input
                  type={showCurrentPassword ? 'text' : 'password'}
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent pr-10"
                  placeholder="Enter current password"
                />
                <button
                  onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showCurrentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* New Password */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-2">New Password</label>
              <div className="relative">
                <input
                  type={showNewPassword ? 'text' : 'password'}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent pr-10"
                  placeholder="Enter new password"
                />
                <button
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-2">Confirm New Password</label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent pr-10"
                  placeholder="Confirm new password"
                />
                <button
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Save Button */}
            <div className="flex justify-end gap-3 pt-4">
              <button
                onClick={() => {
                  setCurrentPassword('');
                  setNewPassword('');
                  setConfirmPassword('');
                }}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
              >
                Reset
              </button>
              <button
                onClick={handleSaveProfile}
                className="px-4 py-2 text-sm font-medium text-white bg-[#3da9e6] hover:bg-[#2d95cf] rounded-lg transition-colors flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                Save Profile
              </button>
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="bg-white rounded-xl border border-gray-200 mb-6">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#3da9e6]/10 flex items-center justify-center">
                <Bell className="w-5 h-5 text-[#3da9e6]" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Notification Preferences</h2>
                <p className="text-xs text-gray-600">Choose what notifications you receive</p>
              </div>
            </div>
          </div>

          <div className="p-6 space-y-4">
            {/* Email Notifications */}
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-gray-900">Email Notifications</h3>
                <p className="text-xs text-gray-600">Receive notifications via email</p>
              </div>
              <button
                onClick={() => setEmailNotifications(!emailNotifications)}
                className={`w-12 h-6 rounded-full transition-colors ${
                  emailNotifications ? 'bg-[#3da9e6]' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full transition-transform ${
                    emailNotifications ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                ></div>
              </button>
            </div>

            {/* Critical Alerts */}
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-gray-900">Critical Alerts</h3>
                <p className="text-xs text-gray-600">Get notified about tampering and high-risk documents</p>
              </div>
              <button
                onClick={() => setCriticalAlerts(!criticalAlerts)}
                className={`w-12 h-6 rounded-full transition-colors ${
                  criticalAlerts ? 'bg-[#3da9e6]' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full transition-transform ${
                    criticalAlerts ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                ></div>
              </button>
            </div>

            {/* Weekly Reports */}
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-gray-900">Weekly Reports</h3>
                <p className="text-xs text-gray-600">Receive weekly summary reports</p>
              </div>
              <button
                onClick={() => setWeeklyReports(!weeklyReports)}
                className={`w-12 h-6 rounded-full transition-colors ${
                  weeklyReports ? 'bg-[#3da9e6]' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full transition-transform ${
                    weeklyReports ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                ></div>
              </button>
            </div>

            {/* System Updates */}
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-gray-900">System Updates</h3>
                <p className="text-xs text-gray-600">Get notified about system updates and maintenance</p>
              </div>
              <button
                onClick={() => setSystemUpdates(!systemUpdates)}
                className={`w-12 h-6 rounded-full transition-colors ${
                  systemUpdates ? 'bg-[#3da9e6]' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full transition-transform ${
                    systemUpdates ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                ></div>
              </button>
            </div>

            {/* Save Button */}
            <div className="flex justify-end pt-4">
              <button
                onClick={handleSaveNotifications}
                className="px-4 py-2 text-sm font-medium text-white bg-[#3da9e6] hover:bg-[#2d95cf] rounded-lg transition-colors flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                Save Preferences
              </button>
            </div>
          </div>
        </div>

        {/* Display Preferences */}
        <div className="bg-white rounded-xl border border-gray-200 mb-6">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#3da9e6]/10 flex items-center justify-center">
                <Globe className="w-5 h-5 text-[#3da9e6]" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Display Preferences</h2>
                <p className="text-xs text-gray-600">Customize how information is displayed</p>
              </div>
            </div>
          </div>

          <div className="p-6 space-y-4">
            {/* Language */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-2">Language</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent"
              >
                <option value="en-US">English (US)</option>
                <option value="en-GB">English (UK)</option>
                <option value="es">Spanish</option>
                <option value="fr">French</option>
                <option value="de">German</option>
                <option value="ja">Japanese</option>
                <option value="zh">Chinese</option>
              </select>
            </div>

            {/* Timezone */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-2">Timezone</label>
              <select
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent"
              >
                <option value="UTC">UTC</option>
                <option value="America/New_York">Eastern Time (US)</option>
                <option value="America/Chicago">Central Time (US)</option>
                <option value="America/Denver">Mountain Time (US)</option>
                <option value="America/Los_Angeles">Pacific Time (US)</option>
                <option value="Europe/London">London</option>
                <option value="Europe/Paris">Paris</option>
                <option value="Asia/Tokyo">Tokyo</option>
                <option value="Asia/Shanghai">Shanghai</option>
              </select>
            </div>

            {/* Date Format */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-2">Date Format</label>
              <select
                value={dateFormat}
                onChange={(e) => setDateFormat(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent"
              >
                <option value="YYYY-MM-DD">YYYY-MM-DD (2026-02-18)</option>
                <option value="MM/DD/YYYY">MM/DD/YYYY (02/18/2026)</option>
                <option value="DD/MM/YYYY">DD/MM/YYYY (18/02/2026)</option>
                <option value="DD MMM YYYY">DD MMM YYYY (18 Feb 2026)</option>
              </select>
            </div>

            {/* Time Format */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-2">Time Format</label>
              <select
                value={timeFormat}
                onChange={(e) => setTimeFormat(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent"
              >
                <option value="24h">24-hour (14:30)</option>
                <option value="12h">12-hour (2:30 PM)</option>
              </select>
            </div>

            {/* Save Button */}
            <div className="flex justify-end pt-4">
              <button
                onClick={handleSavePreferences}
                className="px-4 py-2 text-sm font-medium text-white bg-[#3da9e6] hover:bg-[#2d95cf] rounded-lg transition-colors flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                Save Preferences
              </button>
            </div>
          </div>
        </div>

        {/* Security Settings */}
        <div className="bg-white rounded-xl border border-gray-200 mb-6">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#3da9e6]/10 flex items-center justify-center">
                <Shield className="w-5 h-5 text-[#3da9e6]" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Security Settings</h2>
                <p className="text-xs text-gray-600">Manage your account security</p>
              </div>
            </div>
          </div>

          <div className="p-6 space-y-4">
            {/* Two-Factor Authentication */}
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-gray-900">Two-Factor Authentication</h3>
                <p className="text-xs text-gray-600">Add an extra layer of security to your account</p>
              </div>
              <button
                onClick={() => setTwoFactorEnabled(!twoFactorEnabled)}
                className={`w-12 h-6 rounded-full transition-colors ${
                  twoFactorEnabled ? 'bg-[#3da9e6]' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full transition-transform ${
                    twoFactorEnabled ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                ></div>
              </button>
            </div>

            {/* Session Timeout */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-2">Session Timeout (minutes)</label>
              <select
                value={sessionTimeout}
                onChange={(e) => setSessionTimeout(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent"
              >
                <option value="15">15 minutes</option>
                <option value="30">30 minutes</option>
                <option value="60">1 hour</option>
                <option value="120">2 hours</option>
                <option value="240">4 hours</option>
              </select>
            </div>

            {/* Save Button */}
            <div className="flex justify-end pt-4">
              <button
                onClick={handleSaveSecurity}
                className="px-4 py-2 text-sm font-medium text-white bg-[#3da9e6] hover:bg-[#2d95cf] rounded-lg transition-colors flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                Save Security Settings
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
