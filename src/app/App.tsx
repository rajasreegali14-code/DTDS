import * as React from 'react';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { Metrics } from './components/Metrics';
import { Filters } from './components/Filters';
import { DocumentTable } from './components/DocumentTable';
import { DocumentPreview } from './components/DocumentPreview';
import { UploadModal } from './components/UploadModal';
import { Pagination } from './components/Pagination';
import { TenantTable } from './components/TenantTable';
import { ViewTenantDrawer } from './components/ViewTenantDrawer';
import { EditTenantDrawer } from './components/EditTenantDrawer';
import { AddTenantModal } from './components/AddTenantModal';
import { DeleteTenantModal } from './components/DeleteTenantModal';
import { UserTable } from './components/UserTable';
import { UserDetailsDrawer } from './components/UserDetailsDrawer';
import { AddUserModal } from './components/AddUserModal';
import { DeleteUserModal } from './components/DeleteUserModal';
import { AuditMonitoring } from './components/AuditMonitoring';
import { MasterConfiguration } from './components/MasterConfiguration';
import { Settings } from './components/Settings';
import { mockDocuments, mockTags } from './data/mockData';
import { mockTenants } from './data/mockTenants';
import { mockUsers } from './data/mockUsers';
import { Document, DocumentType, Tag } from './types/document';
import { Tenant } from './types/tenant';
import { User } from './types/user';
import { Upload, FileText, Image, File, Plus, RefreshCw, Filter } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  // Duplicate documents to show pagination
  const duplicatedDocuments = React.useMemo(() => {
    const duplicates: Document[] = [];
    for (let i = 0; i < 5; i++) {
      mockDocuments.forEach((doc, index) => {
        duplicates.push({
          ...doc,
          id: `${doc.id}-copy-${i}-${index}`,
          name: i === 0 ? doc.name : `${doc.name} (Copy ${i})`,
        });
      });
    }
    return duplicates;
  }, []);

  const [documents, setDocuments] = React.useState<Document[]>(duplicatedDocuments);
  const [tags, setTags] = React.useState<Tag[]>(mockTags);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedCategory, setSelectedCategory] = React.useState<DocumentType | 'All'>('All');
  const [reviewScore, setReviewScore] = React.useState(0);
  const [selectedTag, setSelectedTag] = React.useState('All');
  const [selectedStatus, setSelectedStatus] = React.useState('All');
  const [previewDocument, setPreviewDocument] = React.useState<Document | null>(null);
  const [previewMode, setPreviewMode] = React.useState<'view' | 'edit'>('view');
  const [isUploadModalOpen, setIsUploadModalOpen] = React.useState(false);
  const [currentPage, setCurrentPage] = React.useState(1);
  const [itemsPerPage] = React.useState(10);
  const [activeTab, setActiveTab] = React.useState('dashboard');
  const [isDragging, setIsDragging] = React.useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  // Tenant Management State
  const [tenants, setTenants] = React.useState<Tenant[]>(mockTenants);
  const [selectedTenant, setSelectedTenant] = React.useState<Tenant | null>(null);
  const [isAddTenantModalOpen, setIsAddTenantModalOpen] = React.useState(false);
  const [editingTenant, setEditingTenant] = React.useState<Tenant | null>(null);
  const [deletingTenantId, setDeletingTenantId] = React.useState<string | null>(null);
  const [tenantSearchQuery, setTenantSearchQuery] = React.useState('');
  const [tenantStatusFilter, setTenantStatusFilter] = React.useState<'All' | 'Active' | 'Inactive'>('All');

  // User Management State
  const [users, setUsers] = React.useState<User[]>(mockUsers);
  const [selectedUser, setSelectedUser] = React.useState<User | null>(null);
  const [isAddUserModalOpen, setIsAddUserModalOpen] = React.useState(false);
  const [editingUser, setEditingUser] = React.useState<User | null>(null);
  const [deletingUserId, setDeletingUserId] = React.useState<string | null>(null);
  const [userSearchQuery, setUserSearchQuery] = React.useState('');
  const [userStatusFilter, setUserStatusFilter] = React.useState<'All' | 'Active' | 'Inactive'>('All');
  const [userRoleFilter, setUserRoleFilter] = React.useState<'All' | 'Admin' | 'Editor' | 'Viewer'>('All');

  // Scroll to top when changing tabs
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  // Scroll to top when changing pages
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  // Drag and drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      console.log('Files dropped:', files);
      setIsUploadModalOpen(true);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      console.log('Files selected:', Array.from(files));
      setIsUploadModalOpen(true);
    }
  };

  const handleBrowseClick = () => {
    fileInputRef.current?.click();
  };

  // Filter documents
  const filteredDocuments = React.useMemo(() => {
    let filtered = [...documents];

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (doc) =>
          doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          doc.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
          doc.documentType.toLowerCase().includes(searchQuery.toLowerCase()) ||
          doc.tags.some((tag) => tag.name.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // Category filter
    if (selectedCategory !== 'All') {
      filtered = filtered.filter((doc) => doc.documentType === selectedCategory);
    }

    // Risk level filter
    if (reviewScore !== 0) {
      filtered = filtered.filter((doc) => doc.reviewScore >= reviewScore);
    }

    // Tag filter
    if (selectedTag !== 'All') {
      filtered = filtered.filter((doc) => doc.tags.some((tag) => tag.id === selectedTag));
    }

    // Status filter (combination of Tampered/Not Tampered & Duplicate/Not Duplicate)
    if (selectedStatus !== 'All') {
      filtered = filtered.filter((doc) => {
        const isTampered = doc.integrityStatus !== 'Verified';
        const isDuplicate = doc.duplicateStatus !== 'Unique';

        if (selectedStatus === 'Not Tampered & Not Duplicate') {
          return !isTampered && !isDuplicate;
        } else if (selectedStatus === 'Not Tampered & Duplicate') {
          return !isTampered && isDuplicate;
        } else if (selectedStatus === 'Tampered & Not Duplicate') {
          return isTampered && !isDuplicate;
        } else if (selectedStatus === 'Tampered & Duplicate') {
          return isTampered && isDuplicate;
        }
        return true;
      });
    }

    return filtered;
  }, [documents, searchQuery, selectedCategory, reviewScore, selectedTag, selectedStatus]);

  // Calculate metrics
  const metrics = React.useMemo(() => {
    const totalDocuments = documents.length;
    const analyzed = documents.filter((doc) => doc.processingStatus === 'Completed').length;
    const highRisk = documents.filter((doc) => doc.reviewScore > 60).length;
    const duplicates = documents.filter((doc) => doc.duplicateStatus !== 'Unique').length;
    const verified = documents.filter((doc) => doc.integrityStatus === 'Verified').length;
    const avgReviewScore =
      documents.reduce((sum, doc) => sum + doc.reviewScore, 0) / documents.length || 0;

    return {
      totalDocuments,
      analyzed,
      highRisk,
      duplicates,
      verified,
      avgReviewScore,
    };
  }, [documents]);

  const handleDeleteDocument = (id: string) => {
    setDocuments((prev) => prev.filter((doc) => doc.id !== id));
    if (previewDocument?.id === id) {
      setPreviewDocument(null);
    }
  };

  const handleViewDocument = (doc: Document) => {
    setPreviewDocument(doc);
    setPreviewMode('view');
  };

  const handleEditDocument = (doc: Document) => {
    setPreviewDocument(doc);
    setPreviewMode('edit');
  };

  const handleSaveDocument = (documentId: string, updates: { documentType: string; tags: Array<{ id: string; name: string }>; description: string }) => {
    setDocuments((prev) =>
      prev.map((doc) =>
        doc.id === documentId
          ? {
              ...doc,
              documentType: updates.documentType as DocumentType,
              tags: updates.tags,
              description: updates.description,
            }
          : doc
      )
    );
    // Update preview document as well
    setPreviewDocument((prev) =>
      prev && prev.id === documentId
        ? {
            ...prev,
            documentType: updates.documentType as DocumentType,
            tags: updates.tags,
            description: updates.description,
          }
        : prev
    );
  };

  const handleCreateTag = (name: string, color: string) => {
    const newTag: Tag = {
      id: `tag-${Date.now()}`,
      name,
      color,
    };
    setTags((prev) => [...prev, newTag]);
  };

  // Tenant Management Handlers
  const handleViewTenant = (tenant: Tenant) => {
    setSelectedTenant(tenant);
  };

  const handleEditTenant = (tenant: Tenant) => {
    setEditingTenant(tenant);
  };

  const handleDeleteTenantClick = (id: string) => {
    setDeletingTenantId(id);
  };

  const handleConfirmDeleteTenant = () => {
    if (deletingTenantId) {
      setTenants((prev) => prev.filter((t) => t.id !== deletingTenantId));
      if (selectedTenant?.id === deletingTenantId) {
        setSelectedTenant(null);
      }
      setDeletingTenantId(null);
    }
  };

  const handleAddTenant = (tenantData: Omit<Tenant, 'id' | 'created' | 'modified'>) => {
    if (editingTenant) {
      // Update existing tenant
      setTenants((prev) =>
        prev.map((t) =>
          t.id === editingTenant.id
            ? {
                ...tenantData,
                id: t.id,
                created: t.created,
                modified: new Date().toISOString().slice(0, 19).replace('T', ' '),
              }
            : t
        )
      );
      setEditingTenant(null);
    } else {
      // Add new tenant
      const newTenant: Tenant = {
        ...tenantData,
        id: `tenant-${Date.now()}`,
        created: new Date().toISOString().slice(0, 19).replace('T', ' '),
        modified: new Date().toISOString().slice(0, 19).replace('T', ' '),
      };
      setTenants((prev) => [...prev, newTenant]);
    }
    setIsAddTenantModalOpen(false);
  };

  const handleRefreshTenants = () => {
    // Simulate refresh
    console.log('Refreshing tenants...');
  };

  // Filter tenants
  const filteredTenants = React.useMemo(() => {
    let filtered = [...tenants];

    // Search filter
    if (tenantSearchQuery) {
      filtered = filtered.filter(
        (tenant) =>
          tenant.name.toLowerCase().includes(tenantSearchQuery.toLowerCase()) ||
          tenant.description.toLowerCase().includes(tenantSearchQuery.toLowerCase()) ||
          tenant.id.toLowerCase().includes(tenantSearchQuery.toLowerCase())
      );
    }

    // Status filter
    if (tenantStatusFilter !== 'All') {
      filtered = filtered.filter((tenant) => tenant.status === tenantStatusFilter);
    }

    return filtered;
  }, [tenants, tenantSearchQuery, tenantStatusFilter]);

  // User Management Handlers
  const handleViewUser = (user: User) => {
    setSelectedUser(user);
  };

  const handleEditUser = (user: User) => {
    setEditingUser(user);
    setIsAddUserModalOpen(true);
  };

  const handleDeleteUserClick = (id: string) => {
    setDeletingUserId(id);
  };

  const handleConfirmDeleteUser = () => {
    if (deletingUserId) {
      setUsers((prev) => prev.filter((u) => u.id !== deletingUserId));
      if (selectedUser?.id === deletingUserId) {
        setSelectedUser(null);
      }
      setDeletingUserId(null);
    }
  };

  const handleAddUser = (userData: Omit<User, 'id' | 'created' | 'modified'>) => {
    if (editingUser) {
      // Update existing user
      setUsers((prev) =>
        prev.map((u) =>
          u.id === editingUser.id
            ? {
                ...userData,
                id: u.id,
                created: u.created,
                modified: new Date().toISOString().slice(0, 19).replace('T', ' '),
              }
            : u
        )
      );
      setEditingUser(null);
    } else {
      // Add new user
      const newUser: User = {
        ...userData,
        id: `user-${Date.now()}`,
        created: new Date().toISOString().slice(0, 19).replace('T', ' '),
        modified: new Date().toISOString().slice(0, 19).replace('T', ' '),
      };
      setUsers((prev) => [...prev, newUser]);
    }
    setIsAddUserModalOpen(false);
  };

  const handleRefreshUsers = () => {
    // Simulate refresh
    console.log('Refreshing users...');
  };

  // Filter users
  const filteredUsers = React.useMemo(() => {
    let filtered = [...users];

    // Search filter
    if (userSearchQuery) {
      filtered = filtered.filter(
        (user) =>
          user.name.toLowerCase().includes(userSearchQuery.toLowerCase()) ||
          user.email.toLowerCase().includes(userSearchQuery.toLowerCase()) ||
          user.id.toLowerCase().includes(userSearchQuery.toLowerCase())
      );
    }

    // Status filter
    if (userStatusFilter !== 'All') {
      filtered = filtered.filter((user) => user.status === userStatusFilter);
    }

    // Role filter
    if (userRoleFilter !== 'All') {
      filtered = filtered.filter((user) => user.role === userRoleFilter);
    }

    return filtered;
  }, [users, userSearchQuery, userStatusFilter, userRoleFilter]);

  // Get current documents
  const indexOfLastDocument = currentPage * itemsPerPage;
  const indexOfFirstDocument = indexOfLastDocument - itemsPerPage;
  const paginatedDocuments = filteredDocuments.slice(indexOfFirstDocument, indexOfLastDocument);

  // Calculate total pages
  const totalPages = Math.ceil(filteredDocuments.length / itemsPerPage);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      
      <div className="pt-16">
        <div className="w-full max-w-[1400px] mx-auto">
          {activeTab === 'dashboard' && (
            <Dashboard
              totalDocuments={metrics.totalDocuments}
              analyzed={metrics.analyzed}
              highRisk={metrics.highRisk}
              duplicates={metrics.duplicates}
              verified={metrics.verified}
              avgReviewScore={metrics.avgReviewScore}
              totalTenants={tenants.length}
              totalUsers={users.length}
            />
          )}

          {activeTab === 'documents' && (
            <>
              <Metrics {...metrics} />

              {/* Drag & Drop Upload Zone */}
              <div className="mb-6 px-4 sm:px-6 lg:px-8">
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  onChange={handleFileSelect}
                  className="hidden"
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.txt"
                />
                
                <motion.div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={handleBrowseClick}
                  whileHover={{ scale: 1.01 }}
                  className={`relative cursor-pointer rounded-xl border-2 border-dashed transition-all duration-300 overflow-hidden ${
                    isDragging
                      ? 'border-[#3da9e6] bg-[#3da9e6]/5 shadow-lg'
                      : 'border-gray-300 bg-white hover:border-[#3da9e6] hover:bg-gray-50'
                  }`}
                >
                  <div className="px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-8">
                      {/* Left: Upload Icon & Text */}
                      <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
                        <motion.div
                          animate={{
                            scale: isDragging ? 1.1 : 1,
                            rotate: isDragging ? 5 : 0,
                          }}
                          className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center transition-colors ${
                            isDragging ? 'bg-[#3da9e6]' : 'bg-[#3da9e6]/10'
                          }`}
                        >
                          <Upload className={`w-8 h-8 sm:w-10 sm:h-10 ${isDragging ? 'text-white' : 'text-[#3da9e6]'}`} />
                        </motion.div>

                        <div className="text-center sm:text-left">
                          <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1">
                            {isDragging ? 'Drop files here' : 'Upload Documents'}
                          </h3>
                          <p className="text-xs sm:text-sm text-gray-600">
                            {isDragging
                              ? 'Release to upload your files'
                              : 'Drag & drop files or click to browse'}
                          </p>
                        </div>
                      </div>

                      {/* Right: Supported File Types */}
                      <div className="flex items-center gap-4">
                        <div className="text-center sm:text-right">
                          <p className="text-xs text-gray-500 mb-2">Supported formats</p>
                          <div className="flex gap-2">
                            <div className="flex items-center gap-1.5 px-2 sm:px-3 py-1.5 bg-gray-100 rounded-lg">
                              <FileText className="w-4 h-4 text-red-500" />
                              <span className="text-xs font-medium text-gray-700">PDF</span>
                            </div>
                            <div className="flex items-center gap-1.5 px-2 sm:px-3 py-1.5 bg-gray-100 rounded-lg">
                              <File className="w-4 h-4 text-blue-500" />
                              <span className="text-xs font-medium text-gray-700">DOC</span>
                            </div>
                            <div className="flex items-center gap-1.5 px-2 sm:px-3 py-1.5 bg-gray-100 rounded-lg">
                              <Image className="w-4 h-4 text-green-500" />
                              <span className="text-xs font-medium text-gray-700">IMG</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Animated Background Effect */}
                  {isDragging && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-gradient-to-r from-[#3da9e6]/5 to-transparent pointer-events-none"
                    />
                  )}
                </motion.div>
              </div>

              <Filters
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                reviewScore={reviewScore}
                onReviewScoreChange={(score) => setReviewScore(score)}
                selectedTag={selectedTag}
                onTagChange={setSelectedTag}
                availableTags={tags}
                documents={documents}
                selectedStatus={selectedStatus}
                onStatusChange={setSelectedStatus}
              />

              <div className="py-6 sm:py-8 bg-gray-50">
                <div className="px-4 sm:px-6 lg:px-8">
                  <DocumentTable
                    documents={paginatedDocuments}
                    onViewDocument={handleViewDocument}
                    onEditDocument={handleEditDocument}
                    onDeleteDocument={handleDeleteDocument}
                  />
                  
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                    totalItems={filteredDocuments.length}
                    itemsPerPage={itemsPerPage}
                  />
                </div>
              </div>
            </>
          )}

          {activeTab === 'tenant-management' && (
            <div className="py-6 sm:py-8 px-4 sm:px-6 lg:px-8">
              {/* Action Buttons */}
              <div className="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <h2 className="text-xl sm:text-2xl font-semibold text-gray-900">Tenant Management</h2>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleRefreshTenants}
                    className="flex-1 sm:flex-none px-4 py-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span className="hidden sm:inline">Refresh</span>
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setEditingTenant(null);
                      setIsAddTenantModalOpen(true);
                    }}
                    className="flex-1 sm:flex-none px-4 py-2 bg-[#3da9e6] hover:bg-[#2d95cf] text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Add Tenant
                  </motion.button>
                </div>
              </div>

              {/* Filters */}
              <div className="mb-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Search tenants..."
                    value={tenantSearchQuery}
                    onChange={(e) => setTenantSearchQuery(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-gray-500" />
                  <select
                    value={tenantStatusFilter}
                    onChange={(e) => setTenantStatusFilter(e.target.value as 'All' | 'Active' | 'Inactive')}
                    className="w-full sm:w-auto px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none"
                  >
                    <option value="All">All Status</option>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              {/* Tenant Table */}
              <div className="overflow-x-auto">
                <TenantTable
                  tenants={filteredTenants}
                  onViewTenant={handleViewTenant}
                  onEditTenant={handleEditTenant}
                  onDeleteTenant={handleDeleteTenantClick}
                />
              </div>
            </div>
          )}

          {activeTab === 'user-management' && (
            <div className="py-6 sm:py-8 px-4 sm:px-6 lg:px-8">
              {/* Action Buttons */}
              <div className="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <h2 className="text-xl sm:text-2xl font-semibold text-gray-900">User Management</h2>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleRefreshUsers}
                    className="flex-1 sm:flex-none px-4 py-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span className="hidden sm:inline">Refresh</span>
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setEditingUser(null);
                      setIsAddUserModalOpen(true);
                    }}
                    className="flex-1 sm:flex-none px-4 py-2 bg-[#3da9e6] hover:bg-[#2d95cf] text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Add User
                  </motion.button>
                </div>
              </div>

              {/* Filters */}
              <div className="mb-6 flex flex-col gap-4">
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Search users..."
                    value={userSearchQuery}
                    onChange={(e) => setUserSearchQuery(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="flex items-center gap-2">
                    <Filter className="w-4 h-4 text-gray-500 flex-shrink-0" />
                    <select
                      value={userStatusFilter}
                      onChange={(e) => setUserStatusFilter(e.target.value as 'All' | 'Active' | 'Inactive')}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none"
                    >
                      <option value="All">All Status</option>
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>
                  <div className="flex items-center gap-2">
                    <Filter className="w-4 h-4 text-gray-500 flex-shrink-0" />
                    <select
                      value={userRoleFilter}
                      onChange={(e) => setUserRoleFilter(e.target.value as 'All' | 'Admin' | 'Editor' | 'Viewer')}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none"
                    >
                      <option value="All">All Roles</option>
                      <option value="Admin">Admin</option>
                      <option value="Editor">Editor</option>
                      <option value="Viewer">Viewer</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* User Table */}
              <div className="overflow-x-auto">
                <UserTable
                  users={filteredUsers}
                  onViewUser={handleViewUser}
                  onEditUser={handleEditUser}
                  onDeleteUser={handleDeleteUserClick}
                />
              </div>
            </div>
          )}

          {activeTab === 'audit-monitoring' && (
            <AuditMonitoring />
          )}

          {activeTab === 'master-configuration' && (
            <MasterConfiguration />
          )}

          {activeTab === 'settings' && (
            <Settings />
          )}
        </div>
      </div>

      <DocumentPreview document={previewDocument} onClose={() => setPreviewDocument(null)} initialMode={previewMode} onSave={handleSaveDocument} />

      <UploadModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        availableTags={tags}
        onCreateTag={handleCreateTag}
      />

      <ViewTenantDrawer
        tenant={selectedTenant}
        onClose={() => setSelectedTenant(null)}
        onEdit={handleEditTenant}
      />

      <EditTenantDrawer
        tenant={editingTenant}
        onClose={() => setEditingTenant(null)}
        onDelete={handleDeleteTenantClick}
        onAssignUsers={() => {
          setEditingUser(null);
          setIsAddUserModalOpen(true);
        }}
      />

      <AddTenantModal
        isOpen={isAddTenantModalOpen}
        onClose={() => {
          setIsAddTenantModalOpen(false);
          setEditingTenant(null);
        }}
        onSubmit={handleAddTenant}
        editTenant={editingTenant}
      />

      <DeleteTenantModal
        isOpen={deletingTenantId !== null}
        tenantName={tenants.find((t) => t.id === deletingTenantId)?.name || ''}
        onConfirm={handleConfirmDeleteTenant}
        onCancel={() => setDeletingTenantId(null)}
      />

      <UserDetailsDrawer
        user={selectedUser}
        onClose={() => setSelectedUser(null)}
        onEdit={handleEditUser}
        onDelete={handleDeleteUserClick}
      />

      <AddUserModal
        isOpen={isAddUserModalOpen}
        onClose={() => {
          setIsAddUserModalOpen(false);
          setEditingUser(null);
        }}
        onSubmit={handleAddUser}
        editUser={editingUser}
        tenants={tenants}
      />

      <DeleteUserModal
        isOpen={deletingUserId !== null}
        userName={users.find((u) => u.id === deletingUserId)?.name || ''}
        onConfirm={handleConfirmDeleteUser}
        onCancel={() => setDeletingUserId(null)}
      />
    </div>
  );
}