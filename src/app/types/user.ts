export interface User {
  id: string;
  tenantId: string;
  tenantEmail: string;
  name: string;
  description: string;
  email: string;
  status: 'Active' | 'Inactive';
  role: 'Admin' | 'Editor' | 'Viewer';
  created: string;
  createdBy: string;
}
