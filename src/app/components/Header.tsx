import { Bell, User, Settings, LogOut, Wrench, Menu, FileText, Building2, Users, Shield, LayoutDashboard, AlertTriangle, Copy, CheckCircle, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import * as React from 'react';
import logoImage from 'figma:asset/b9836ec0db6e183fca1a81f8973a553873066396.png';

interface HeaderProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function Header({ activeTab, onTabChange }: HeaderProps) {
  const [isProfileOpen, setIsProfileOpen] = React.useState(false);
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = React.useState(false);
  const profileRef = React.useRef<HTMLDivElement>(null);
  const menuRef = React.useRef<HTMLDivElement>(null);
  const notificationsRef = React.useRef<HTMLDivElement>(null);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'documents', label: 'Documents', icon: FileText },
    { id: 'tenant-management', label: 'Tenant Management', icon: Building2 },
    { id: 'user-management', label: 'User Management', icon: Users },
    { id: 'audit-monitoring', label: 'Audit & Monitoring', icon: Shield },
  ];

  // Close dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setIsNotificationsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleMenuAction = (action: string) => {
    if (action === 'Manage Configuration') {
      onTabChange('master-configuration');
      setIsProfileOpen(false);
    } else if (action === 'Settings') {
      onTabChange('settings');
      setIsProfileOpen(false);
    } else {
      console.log(`${action} clicked`);
      setIsProfileOpen(false);
    }
    // Add your navigation/action logic here
  };

  const handleMenuItemClick = (tabId: string) => {
    onTabChange(tabId);
    setIsMenuOpen(false);
  };

  // Notification data
  const notifications = [
    {
      id: '1',
      type: 'critical',
      title: 'Critical Tampering Detected',
      description: 'contract_final.pdf shows metadata manipulation',
      timestamp: '2 minutes ago',
      icon: AlertTriangle,
      navigateTo: 'documents',
      unread: true,
    },
    {
      id: '2',
      type: 'warning',
      title: 'Duplicate Documents Found',
      description: '5 duplicate checksums detected in recent uploads',
      timestamp: '15 minutes ago',
      icon: Copy,
      navigateTo: 'documents',
      unread: true,
    },
    {
      id: '3',
      type: 'warning',
      title: 'High Risk Document',
      description: 'invoice_q4_2025.pdf flagged for review',
      timestamp: '1 hour ago',
      icon: AlertTriangle,
      navigateTo: 'documents',
      unread: true,
    },
    {
      id: '4',
      type: 'info',
      title: 'Analysis Completed',
      description: 'Batch processing of 12 documents finished',
      timestamp: '2 hours ago',
      icon: CheckCircle,
      navigateTo: 'documents',
      unread: false,
    },
    {
      id: '5',
      type: 'info',
      title: 'System Update',
      description: 'Detection algorithms updated to v2.4.1',
      timestamp: '5 hours ago',
      icon: CheckCircle,
      navigateTo: 'audit-monitoring',
      unread: false,
    },
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  const handleNotificationClick = (navigateTo: string) => {
    onTabChange(navigateTo);
    setIsNotificationsOpen(false);
  };

  const getNotificationStyles = (type: string) => {
    switch (type) {
      case 'critical':
        return { bg: 'bg-red-50', border: 'border-red-200', icon: 'text-red-600', dot: 'bg-red-500' };
      case 'warning':
        return { bg: 'bg-orange-50', border: 'border-orange-200', icon: 'text-orange-600', dot: 'bg-orange-500' };
      default:
        return { bg: 'bg-blue-50', border: 'border-blue-200', icon: 'text-blue-600', dot: 'bg-blue-500' };
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-200 z-40 flex items-center justify-between px-4 sm:px-6">
      {/* Logo */}
      <div className="flex items-center gap-3">
        <img src={logoImage} alt="DTDS Logo" className="h-10" />
        
      </div>

      {/* Right Section: Menu, Notifications & Profile */}
      <div className="flex items-center gap-3">
        {/* Hamburger Menu */}
        <div className="relative" ref={menuRef}>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="w-10 h-10 rounded-lg bg-gray-100 hover:bg-[#3da9e6]/10 text-gray-600 hover:text-[#3da9e6] flex items-center justify-center transition-colors"
          >
            <Menu className="w-5 h-5" />
          </motion.button>

          {/* Menu Dropdown */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 top-12 w-64 bg-white border border-gray-200 rounded-xl shadow-xl overflow-hidden"
              >
                <div className="py-2">
                  {menuItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleMenuItemClick(item.id)}
                        className={`w-full px-4 py-2.5 text-left text-sm font-medium hover:bg-gray-50 flex items-center gap-3 transition-colors ${
                          activeTab === item.id
                            ? 'bg-[#e8f5fc] text-[#3da9e6]'
                            : 'text-gray-700'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Notifications */}
        <div className="relative" ref={notificationsRef}>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
            className="w-10 h-10 rounded-lg bg-gray-100 hover:bg-[#3da9e6]/10 text-gray-600 hover:text-[#3da9e6] flex items-center justify-center transition-colors relative"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>}
          </motion.button>

          {/* Notifications Dropdown */}
          <AnimatePresence>
            {isNotificationsOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 top-12 w-96 bg-white border border-gray-200 rounded-xl shadow-xl overflow-hidden"
              >
                {/* Header */}
                <div className="px-4 py-3 border-b border-gray-200 bg-gray-50">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-gray-900">Notifications</h3>
                    {unreadCount > 0 && (
                      <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-700">
                        {unreadCount} new
                      </span>
                    )}
                  </div>
                </div>

                {/* Notifications List */}
                <div className="max-h-96 overflow-y-auto">
                  {notifications.map((notification, index) => {
                    const Icon = notification.icon;
                    const styles = getNotificationStyles(notification.type);
                    return (
                      <motion.button
                        key={notification.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        onClick={() => handleNotificationClick(notification.navigateTo)}
                        className={`w-full px-4 py-3 text-left border-b border-gray-100 hover:bg-gray-50 flex items-start gap-3 transition-colors relative ${
                          notification.unread ? 'bg-blue-50/30' : ''
                        }`}
                      >
                        {/* Icon */}
                        <div className={`w-8 h-8 rounded-full ${styles.bg} border ${styles.border} flex items-center justify-center flex-shrink-0`}>
                          <Icon className={`w-4 h-4 ${styles.icon}`} />
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <h4 className="text-xs font-semibold text-gray-900">{notification.title}</h4>
                            {notification.unread && (
                              <span className={`w-2 h-2 rounded-full ${styles.dot} flex-shrink-0 mt-1`}></span>
                            )}
                          </div>
                          <p className="text-xs text-gray-600 mb-1.5">{notification.description}</p>
                          <div className="flex items-center gap-1 text-xs text-gray-500">
                            <Clock className="w-3 h-3" />
                            <span>{notification.timestamp}</span>
                          </div>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Footer */}
                <div className="px-4 py-2.5 border-t border-gray-200 bg-gray-50">
                  <button
                    onClick={() => {
                      onTabChange('audit-monitoring');
                      setIsNotificationsOpen(false);
                    }}
                    className="w-full text-xs font-medium text-[#3da9e6] hover:text-[#2d95cf] transition-colors text-center"
                  >
                    View All Notifications
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Profile */}
        <div className="relative" ref={profileRef}>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="w-10 h-10 rounded-lg bg-gray-100 hover:bg-[#3da9e6]/10 text-gray-600 hover:text-[#3da9e6] flex items-center justify-center transition-colors"
          >
            <User className="w-5 h-5" />
          </motion.button>

          {/* Profile Dropdown */}
          <AnimatePresence>
            {isProfileOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 top-12 w-64 bg-white border border-gray-200 rounded-xl shadow-xl overflow-hidden"
              >
                {/* User Info */}
                <div className="px-4 py-4 border-b border-gray-200 bg-gray-50">
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-full bg-[#3da9e6] flex items-center justify-center flex-shrink-0">
                      <User className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-gray-900 mb-2">root</div>
                      <div className="space-y-1">
                        <div className="flex items-start">
                          <span className="text-xs text-gray-500 w-16">Email:</span>
                          <span className="text-xs text-gray-700">Not provided</span>
                        </div>
                        <div className="flex items-start">
                          <span className="text-xs text-gray-500 w-16">Status:</span>
                          <span className="text-xs text-green-600 font-medium">Active</span>
                        </div>
                        <div className="flex items-start">
                          <span className="text-xs text-gray-500 w-16">Role:</span>
                          <span className="text-xs text-gray-700 font-medium">Admin</span>
                        </div>
                        <div className="flex items-start">
                          <span className="text-xs text-gray-500 w-16">Created:</span>
                          <span className="text-xs text-gray-700">2026-01-19 05:48:46</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Menu Items */}
                <div className="py-2">
                  <button
                    onClick={() => handleMenuAction('Manage Configuration')}
                    className="w-full px-4 py-2.5 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3 transition-colors"
                  >
                    <Wrench className="w-4 h-4 text-gray-500" />
                    <span>Manage Configuration</span>
                  </button>
                  <button
                    onClick={() => handleMenuAction('Settings')}
                    className="w-full px-4 py-2.5 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3 transition-colors"
                  >
                    <Settings className="w-4 h-4 text-gray-500" />
                    <span>Settings</span>
                  </button>
                  <div className="border-t border-gray-200 my-2"></div>
                  <button
                    onClick={() => handleMenuAction('Log Out')}
                    className="w-full px-4 py-2.5 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-3 transition-colors"
                  >
                    <LogOut className="w-4 h-4 text-red-600" />
                    <span>Log Out</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}