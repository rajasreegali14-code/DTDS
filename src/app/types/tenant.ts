export interface Tenant {
  id: string;
  name: string;
  description: string;
  status: 'Active' | 'Inactive';
  connectionString: string;
  created: string;
  createdBy: {
    name: string;
    role: string;
  };
  modified: string;
  modifiedBy: string;
}
