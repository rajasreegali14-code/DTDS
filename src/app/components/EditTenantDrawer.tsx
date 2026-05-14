import * as React from 'react';
import { X, Edit, Trash2, Eye, EyeOff, Upload, Calendar } from 'lucide-react';
import { Tenant } from '../types/tenant';
import { motion, AnimatePresence } from 'motion/react';

interface EditTenantDrawerProps {
  tenant: Tenant | null;
  onClose: () => void;
  onDelete: (id: string) => void;
  onAssignUsers?: () => void;
}

export function EditTenantDrawer({ tenant, onClose, onDelete, onAssignUsers }: EditTenantDrawerProps) {
  // SQL Configuration State
  const [sqlServer, setSqlServer] = React.useState('10.151.0.7');
  const [sqlDatabase, setSqlDatabase] = React.useState('DTDS_Tenants');
  const [useTrustedConnection, setUseTrustedConnection] = React.useState(false);
  const [sqlUsername, setSqlUsername] = React.useState('sa');
  const [sqlPassword, setSqlPassword] = React.useState('••••••••••••••');
  const [showSqlPassword, setShowSqlPassword] = React.useState(false);

  // Tenant Settings State
  const [validFrom, setValidFrom] = React.useState('2026-02-18');
  const [validTo, setValidTo] = React.useState('');
  const [maxRequests, setMaxRequests] = React.useState('100');
  const [periodSeconds, setPeriodSeconds] = React.useState('60');

  // File Store Configuration State
  const [fileStoreProvider, setFileStoreProvider] = React.useState('Azure Blob Storage');
  const [storageAccountName, setStorageAccountName] = React.useState('konadtds');
  const [containerName, setContainerName] = React.useState('dtds');
  const [accessKey, setAccessKey] = React.useState('••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••');
  const [showAccessKey, setShowAccessKey] = React.useState(false);

  // Google API Credentials State
  const [googleCredentialsFile, setGoogleCredentialsFile] = React.useState<File | null>(null);
  const googleCredentials = {
    type: 'service_account',
    project_id: 'gcp-agents',
    private_key_id: 'b00ad8f2486409eb83a83a8746768251d942e211',
    private_key: '-----BEGIN PRIVATE KEY-----\nMIIEvAIBADANBgkqhkiG9w0BAQEFAASCBKYwggSiAgEAAoIBAQDdE3UMgMPCpla/\nHiaJ5fKJl7O8GXXImaPsWzlag5vyEMExVHlh889ZlAMdkvsdvT/qE0rgLsD9GC5T\nRByuJYx5yjIlPO+HDvOy6/bORZO3y4s5ZiAdf3GnLsDdTzP1Qu1hudcy9PYaiv3g\nwpIcYCXxSBWeI734Ic0UHPHeTV09IBqdHx4l3wJ8H7A9qxkoBg9J555cln8jPHkl\nJ7huSOOyf0HJgVewyb3uPSP8b8181ijN2bTa6+zac8iR05XF5bdmybACLlBjkSgz\npXp4G9dZOJUYZ58u37v8Wq169wUgM9YewnDEDVs6S49FUYNR7B50Y1m6jCW4C1N8\nkTPgCgm1AgMBAAECggEAAS52sG2qvipR6d0RIykHsg0NwJpZOwx5KAz3wkBUT8ef\npLIZIPki2U11c83Cik7l3cwjGQ4e6Wtc6gSB67tXJBp8yJ6qAAyIKGNi8wjDqJaN\npK2jS80P0C8riDNBaZTlPGG4IPVWsF8gSrh3e+/WnBLAzNLPk9koZaxe7Yt3zVkR\nSEizKbjayUgo9hItcAzOiI+8yuyy6StvdprUc73Ba782LIQciAmXnHp+EAxJhWuB\n7b4fa3+QQI+JaxLfd0HE8eGBcDXkoDWSQWxEfxDuRCxZgbxwTicRmU8ZVH7OXc26\nizTVB2XvtPEagX8Ayxm3t5Pc6QKI+ew5nIfn+neEAQKBgQDx9vK+1/+xGKHqW0Uv\n/tWudXm4WCkXO/sQwGu6SfovoA4Zx0dZLpxAsgdmv1v0IP5uWxSTIygfo3gW81eb\nQX4Q6qqxAnvwpl/T+5uzRIJVVeLBLCYqXZwCU28qB6gEV2wBnueisX2EwTIGMU7a\nLq0PAruXzqvvsAxiM+bbfIu0AQKBgQDp5lLInJ1Y9qAhcbyzFxpj2YfFAg7fr3Qb\nzTjvp4k9ewwqlUuvGKdxH6D4Os/S/qGRszwmkCAUBZ5V/gUtZy3xqI9Sh5X8/eqj\ntY3yz+JbBCoGSvKrwFzwv/tPHyeimZFObPEbvuYCDRBv+McQHquM8bAr/uteFEYu\nT2nWA7/FtQKBgA6guUgkUsboEFHUtrgSFeT4ISWt3r4S2DjJCTo34rIiYPfZ/kw7\n7yJSIPRrOSnnHLqbMwE6LODMxyPMDk3Khc6MAUm2NrvzsvNj0KPjzmVOTekTvDLv\nedECLkRCNjwc9OCcNLC3PjlaXKXXMUcrbzbrGWAyFF7nK7h8HsbCHsgBAoGAQCCV\nscq+mRWE8aZtReyfn6CUSL83tLw16Slq4sncJq8FtucXyPnJboptZ6E4OXD2eyvY\n4fnB0bt4nbr3UGtpfUfpg4cI6EP1gMzWDixQswOBQhhqUAx9bsQz8o1oIHxaClZ0\nBFdiWE2cpBZg/VprTkk1M9rATRrh4vCC49pDScECgYBn3BfVQOONz5ESURbMYKnb\nf4TS5TI0Y9uxhhZGg+gc2PxyeIzRG59EqKCIG/FYoA1jZi3w2D+GLrUW/43XHASl\ny8b0zH0kpte+R+WLgR+JJP7CnRiKNL3CYz058l/egHy9Tv2Cz/6iGx4SXUeXww6y\nvNzjxl7v9rfXTk5qD/q7Ew==\n-----END PRIVATE KEY-----\n',
    client_email: 'dtds-project@gcp-agents.iam.gserviceaccount.com',
    client_id: '117174724782564620766',
    auth_uri: 'https://accounts.google.com/o/oauth2/auth',
    token_uri: 'https://oauth2.googleapis.com/token',
    auth_provider_x509_cert_url: 'https://www.googleapis.com/oauth2/v1/certs',
    client_x509_cert_url: 'https://www.googleapis.com/robot/v1/metadata/x509/dtds-project%40gcp-agents.iam.gserviceaccount.com',
    universe_domain: 'googleapis.com',
  };

  // Document AI Configuration State
  const [projectId, setProjectId] = React.useState('your-gcp-project-id');
  const [processorId, setProcessorId] = React.useState('your-processor-id');
  const [location, setLocation] = React.useState('us');

  // Azure Document Intelligence Configuration State
  const [azureEndpoint, setAzureEndpoint] = React.useState('https://your-resource.cognitiveservices.azure.com/');
  const [azureApiKey, setAzureApiKey] = React.useState('');
  const [showAzureApiKey, setShowAzureApiKey] = React.useState(false);

  // User Assignment State
  const [assignedUsers] = React.useState([
    { name: 'root', email: 'None' },
    { name: 'roopak.prajapat@covasant.com', email: 'roopak.prajapat@covasant.com' },
    { name: 'karthik', email: 'karthik.gudiboina@Covasant.com' },
    { name: 'admin', email: 'swathireddy.annapureddy1@covasant.com' },
    { name: 'swathireddy.annapureddy@Covasant.com', email: 'swathireddy.annapureddy@covasant.com' },
    { name: 'nonadmin', email: 'nonadmin@gmail.com' },
  ]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setGoogleCredentialsFile(file);
    }
  };

  if (!tenant) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/30"
        />

        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="absolute right-0 top-0 h-full w-full max-w-3xl bg-white shadow-xl"
        >
          <div className="flex h-full flex-col">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Edit Tenant: {tenant.name}</h2>
                <p className="text-sm text-gray-600 mt-1">Tenant ID: 307b5025-9b2f-4a20-8358-6f41fde60224</p>
              </div>
              <button
                onClick={onClose}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              <div className="space-y-6">
                {/* Audit Information */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Audit Information</h3>
                  
                  <div className="space-y-4">
                    {/* Tenant Name */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Tenant Name
                      </label>
                      <input
                        type="text"
                        defaultValue={tenant.name}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none"
                      />
                    </div>

                    {/* Description */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Description
                      </label>
                      <textarea
                        defaultValue={tenant.description}
                        rows={3}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* SQL Database Manager Configuration */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">SQL Database Manager Configuration</h3>
                  
                  <div className="space-y-4">
                    {/* Server */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Server</label>
                      <input
                        type="text"
                        value={sqlServer}
                        onChange={(e) => setSqlServer(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none"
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
                </div>

                {/* Tenant Settings */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Tenant Settings</h3>
                  
                  <div className="space-y-4">
                    {/* License Validity Period */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">License Validity Period</label>
                      
                      <div className="grid grid-cols-2 gap-4">
                        {/* Valid From */}
                        <div>
                          <label className="block text-xs font-medium text-gray-600 mb-2">Valid From</label>
                          <input
                            type="date"
                            value={validFrom}
                            onChange={(e) => setValidFrom(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none"
                          />
                        </div>

                        {/* Valid To */}
                        <div>
                          <label className="block text-xs font-medium text-gray-600 mb-2">Valid To</label>
                          <input
                            type="date"
                            value={validTo}
                            onChange={(e) => setValidTo(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Rate Limiting */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Rate Limiting</label>
                      
                      <div className="grid grid-cols-2 gap-4">
                        {/* Max Requests */}
                        <div>
                          <label className="block text-xs font-medium text-gray-600 mb-2">Max Requests</label>
                          <input
                            type="number"
                            value={maxRequests}
                            onChange={(e) => setMaxRequests(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none"
                          />
                        </div>

                        {/* Period Seconds */}
                        <div>
                          <label className="block text-xs font-medium text-gray-600 mb-2">Period Seconds</label>
                          <input
                            type="number"
                            value={periodSeconds}
                            onChange={(e) => setPeriodSeconds(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* File Store Configuration */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">File Store Configuration</h3>
                  
                  <div className="space-y-4">
                    {/* File Store Provider */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">File Store Provider</label>
                      <select
                        value={fileStoreProvider}
                        onChange={(e) => setFileStoreProvider(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none"
                      >
                        <option value="Azure Blob Storage">Azure Blob Storage</option>
                        <option value="AWS S3">AWS S3</option>
                        <option value="Google Cloud Storage">Google Cloud Storage</option>
                      </select>
                    </div>

                    {/* Storage Account Name */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Storage Account Name</label>
                      <input
                        type="text"
                        value={storageAccountName}
                        onChange={(e) => setStorageAccountName(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none"
                      />
                    </div>

                    {/* Container Name */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Container Name</label>
                      <input
                        type="text"
                        value={containerName}
                        onChange={(e) => setContainerName(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none"
                      />
                    </div>

                    {/* Access Key */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Access Key</label>
                      <div className="relative">
                        <input
                          type={showAccessKey ? 'text' : 'password'}
                          value={accessKey}
                          onChange={(e) => setAccessKey(e.target.value)}
                          className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setShowAccessKey(!showAccessKey)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                        >
                          {showAccessKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Google API Credentials Configuration */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Google API Credentials Configuration</h3>
                  
                  <div className="space-y-4">
                    {/* Upload Google API Credentials */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Upload Google API Credentials (JSON)
                      </label>
                      <div className="flex items-center gap-3">
                        <label className="flex-1 px-4 py-2 border border-gray-300 rounded-lg cursor-pointer hover:border-[#3da9e6] transition-colors">
                          <div className="flex items-center gap-2">
                            <Upload className="w-4 h-4 text-gray-500" />
                            <span className="text-sm text-gray-600">
                              {googleCredentialsFile ? googleCredentialsFile.name : '0.0B / 0.00%'}
                            </span>
                          </div>
                          <input
                            type="file"
                            accept=".json"
                            onChange={handleFileUpload}
                            className="hidden"
                          />
                        </label>
                      </div>
                    </div>

                    {/* Current Credentials */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Current Credentials:</label>
                      <pre className="text-xs text-gray-900 bg-gray-50 p-3 rounded-lg overflow-x-auto border border-gray-200">
                        {JSON.stringify(googleCredentials, null, 2)}
                      </pre>
                    </div>
                  </div>
                </div>

                {/* Document AI Configuration */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Document AI Configuration</h3>
                  <p className="text-sm text-gray-600 mb-4">Configure Document AI for document classification.</p>
                  
                  <div className="space-y-4">
                    {/* Project ID */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Project ID</label>
                      <input
                        type="text"
                        value={projectId}
                        onChange={(e) => setProjectId(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none"
                      />
                    </div>

                    {/* Processor ID */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Processor ID</label>
                      <input
                        type="text"
                        value={processorId}
                        onChange={(e) => setProcessorId(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none"
                      />
                    </div>

                    {/* Location */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                      <input
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Azure Document Intelligence Configuration */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Azure Document Intelligence Configuration</h3>
                  <p className="text-sm text-gray-600 mb-4">Configure Azure credentials for analysis</p>
                  
                  <div className="space-y-4">
                    {/* Endpoint URL */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Endpoint URL</label>
                      <input
                        type="text"
                        value={azureEndpoint}
                        onChange={(e) => setAzureEndpoint(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none"
                      />
                    </div>

                    {/* API Key */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">API Key</label>
                      <div className="relative">
                        <input
                          type={showAzureApiKey ? 'text' : 'password'}
                          value={azureApiKey}
                          onChange={(e) => setAzureApiKey(e.target.value)}
                          placeholder="Enter your Azure API key"
                          className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setShowAzureApiKey(!showAzureApiKey)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                        >
                          {showAzureApiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* User Assignment */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">User Assignment</h3>
                  
                  <div className="space-y-4">
                    {/* Currently Assigned Users */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Currently Assigned Users</label>
                      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 space-y-2">
                        {assignedUsers.map((user, index) => (
                          <div key={index} className="text-sm text-gray-900">
                            {user.name} ({user.email})
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Assign New Users */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Assign New Users</label>
                      <button
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-600 hover:border-[#3da9e6] hover:text-[#3da9e6] transition-colors"
                        onClick={onAssignUsers}
                      >
                        + Assign Users
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="border-t border-gray-200 px-6 py-4">
              <div className="flex items-center justify-end gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onClose}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    // Save logic here
                    console.log('Saving tenant configuration...');
                    onClose();
                  }}
                  className="px-4 py-2 bg-[#3da9e6] hover:bg-[#2d95cf] text-white rounded-lg font-medium transition-colors flex items-center gap-2"
                >
                  <Edit className="w-4 h-4" />
                  Save Changes
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    onDelete(tenant.id);
                    onClose();
                  }}
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors flex items-center gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete Tenant
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}