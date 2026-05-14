import * as React from 'react';
import { Database, Wifi, Save, Eye, EyeOff, CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';

export function MasterConfiguration() {
  // SQL Database Configuration State
  const [sqlServer, setSqlServer] = React.useState('10.151.0.7');
  const [sqlDatabase, setSqlDatabase] = React.useState('DTDS_Master');
  const [useTrustedConnection, setUseTrustedConnection] = React.useState(false);
  const [sqlUsername, setSqlUsername] = React.useState('sa');
  const [sqlPassword, setSqlPassword] = React.useState('••••••••••••••');
  const [showSqlPassword, setShowSqlPassword] = React.useState(false);

  // RabbitMQ Configuration State
  const [rabbitmqHost, setRabbitmqHost] = React.useState('10.151.0.7');
  const [rabbitmqPort, setRabbitmqPort] = React.useState('5671');
  const [rabbitmqUsername, setRabbitmqUsername] = React.useState('devuser');
  const [rabbitmqPassword, setRabbitmqPassword] = React.useState('••••••••••');
  const [showRabbitmqPassword, setShowRabbitmqPassword] = React.useState(false);
  const [rabbitmqVirtualHost, setRabbitmqVirtualHost] = React.useState('Dit');
  const [useSSL, setUseSSL] = React.useState(false);
  const [heartbeat, setHeartbeat] = React.useState('600');
  const [connectionTimeout, setConnectionTimeout] = React.useState('30');

  // Test Connection State
  const [isTestingConnection, setIsTestingConnection] = React.useState(false);
  const [connectionTestResult, setConnectionTestResult] = React.useState<'success' | 'error' | null>(null);

  const handleSaveConfiguration = () => {
    // Handle save configuration logic here
    console.log('Saving configuration...', {
      sql: {
        server: sqlServer,
        database: sqlDatabase,
        useTrustedConnection,
        username: sqlUsername,
        password: sqlPassword,
      },
      rabbitmq: {
        host: rabbitmqHost,
        port: rabbitmqPort,
        username: rabbitmqUsername,
        password: rabbitmqPassword,
        virtualHost: rabbitmqVirtualHost,
        useSSL,
        heartbeat,
        connectionTimeout,
      },
    });
  };

  const handleTestBrokerConnection = async () => {
    setIsTestingConnection(true);
    setConnectionTestResult(null);

    // Simulate connection test
    try {
      console.log('Testing broker connection...', {
        host: rabbitmqHost,
        port: rabbitmqPort,
        username: rabbitmqUsername,
        virtualHost: rabbitmqVirtualHost,
        useSSL,
        heartbeat,
        connectionTimeout,
      });

      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Mock success/error based on some condition
      const isSuccess = Math.random() > 0.3; // 70% success rate for demo
      setConnectionTestResult(isSuccess ? 'success' : 'error');
    } catch (error) {
      setConnectionTestResult('error');
    } finally {
      setIsTestingConnection(false);
      // Auto-clear result after 5 seconds
      setTimeout(() => setConnectionTestResult(null), 5000);
    }
  };

  return (
    <div className="py-6 sm:py-8 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-2">Master Configuration</h2>
        <p className="text-sm text-gray-600">Manage your master database configuration.</p>
      </div>

      {/* SQL Database Manager Configuration */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-white rounded-xl border border-gray-200 p-6 mb-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-[#3da9e6]/10 flex items-center justify-center">
            <Database className="w-5 h-5 text-[#3da9e6]" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">SQL Database Manager Configuration</h3>
          </div>
        </div>

        <div className="space-y-4">
          {/* Server */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Server</label>
            <input
              type="text"
              value={sqlServer}
              onChange={(e) => setSqlServer(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none"
              placeholder="Enter server address"
            />
          </div>

          {/* Database */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Database</label>
            <input
              type="text"
              value={sqlDatabase}
              onChange={(e) => setSqlDatabase(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none"
              placeholder="Enter database name"
            />
          </div>

          {/* Use Trusted Connection */}
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="trustedConnection"
              checked={useTrustedConnection}
              onChange={(e) => setUseTrustedConnection(e.target.checked)}
              className="w-4 h-4 text-[#3da9e6] border-gray-300 rounded focus:ring-[#3da9e6] cursor-pointer"
            />
            <label htmlFor="trustedConnection" className="text-sm font-medium text-gray-700 cursor-pointer">
              Use Trusted Connection (Windows Authentication)
            </label>
          </div>

          {/* Username */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
            <input
              type="text"
              value={sqlUsername}
              onChange={(e) => setSqlUsername(e.target.value)}
              disabled={useTrustedConnection}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
              placeholder="Enter username"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <div className="relative">
              <input
                type={showSqlPassword ? 'text' : 'password'}
                value={sqlPassword}
                onChange={(e) => setSqlPassword(e.target.value)}
                disabled={useTrustedConnection}
                className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
                placeholder="Enter password"
              />
              <button
                type="button"
                onClick={() => setShowSqlPassword(!showSqlPassword)}
                disabled={useTrustedConnection}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {showSqlPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* RabbitMQ Configuration */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="bg-white rounded-xl border border-gray-200 p-6 mb-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-[#3da9e6]/10 flex items-center justify-center">
            <Wifi className="w-5 h-5 text-[#3da9e6]" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">RabbitMQ Configuration</h3>
          </div>
        </div>

        <div className="space-y-4">
          {/* Host */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Host</label>
            <input
              type="text"
              value={rabbitmqHost}
              onChange={(e) => setRabbitmqHost(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none"
              placeholder="Enter host address"
            />
          </div>

          {/* Port */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Port</label>
            <input
              type="number"
              value={rabbitmqPort}
              onChange={(e) => setRabbitmqPort(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none"
              placeholder="Enter port number"
            />
          </div>

          {/* Username */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
            <input
              type="text"
              value={rabbitmqUsername}
              onChange={(e) => setRabbitmqUsername(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none"
              placeholder="Enter username"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <div className="relative">
              <input
                type={showRabbitmqPassword ? 'text' : 'password'}
                value={rabbitmqPassword}
                onChange={(e) => setRabbitmqPassword(e.target.value)}
                className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none"
                placeholder="Enter password"
              />
              <button
                type="button"
                onClick={() => setShowRabbitmqPassword(!showRabbitmqPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showRabbitmqPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Virtual Host */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Virtual Host</label>
            <input
              type="text"
              value={rabbitmqVirtualHost}
              onChange={(e) => setRabbitmqVirtualHost(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none"
              placeholder="Enter virtual host"
            />
          </div>

          {/* Use SSL */}
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="useSSL"
              checked={useSSL}
              onChange={(e) => setUseSSL(e.target.checked)}
              className="w-4 h-4 text-[#3da9e6] border-gray-300 rounded focus:ring-[#3da9e6] cursor-pointer"
            />
            <label htmlFor="useSSL" className="text-sm font-medium text-gray-700 cursor-pointer">
              Use SSL
            </label>
          </div>

          {/* Heartbeat */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Heartbeat (seconds)</label>
            <input
              type="number"
              value={heartbeat}
              onChange={(e) => setHeartbeat(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none"
              placeholder="Enter heartbeat interval"
            />
          </div>

          {/* Connection Timeout */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Connection Timeout (seconds)</label>
            <input
              type="number"
              value={connectionTimeout}
              onChange={(e) => setConnectionTimeout(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none"
              placeholder="Enter connection timeout"
            />
          </div>
        </div>

        {/* Test Connection Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="flex justify-end"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleTestBrokerConnection}
            className="px-6 py-2.5 bg-[#3da9e6] hover:bg-[#2d95cf] text-white rounded-lg font-medium transition-colors flex items-center gap-2"
          >
            {isTestingConnection ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Wifi className="w-4 h-4" />
            )}
            Test Connection
          </motion.button>
        </motion.div>

        {/* Connection Test Result */}
        {connectionTestResult === 'success' && (
          <div className="mt-4 flex items-center text-sm text-green-500">
            <CheckCircle2 className="w-4 h-4 mr-2" />
            Connection successful
          </div>
        )}
        {connectionTestResult === 'error' && (
          <div className="mt-4 flex items-center text-sm text-red-500">
            <XCircle className="w-4 h-4 mr-2" />
            Connection failed
          </div>
        )}
      </motion.div>

      {/* Save Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
        className="flex justify-end"
      >
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSaveConfiguration}
          className="px-6 py-2.5 bg-[#3da9e6] hover:bg-[#2d95cf] text-white rounded-lg font-medium transition-colors flex items-center gap-2"
        >
          <Save className="w-4 h-4" />
          Save Configuration
        </motion.button>
      </motion.div>
    </div>
  );
}