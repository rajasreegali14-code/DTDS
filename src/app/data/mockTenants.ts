import { Tenant } from '../types/tenant';

export const mockTenants: Tenant[] = [
  {
    id: 'tenant-1',
    name: 'Acme Corporation',
    description: 'Enterprise document management for Acme Corp',
    status: 'Active',
    connectionString: 'Server=10.151.0.7, Database=DTDS_Tenants, Username=sa, Trusted=False',
    created: '2026-01-19 09:41:28',
    createdBy: {
      name: 'John Administrator',
      role: 'System Admin',
    },
    modified: '2026-02-13 06:17:30',
    modifiedBy: 'admin@acmecorp.com',
  },
  {
    id: 'tenant-2',
    name: 'TechStart Inc',
    description: 'Document integrity platform for TechStart startup',
    status: 'Active',
    connectionString: 'Server=10.151.0.8, Database=DTDS_TechStart, Username=sa, Trusted=False',
    created: '2026-01-22 14:23:15',
    createdBy: {
      name: 'Sarah Williams',
      role: 'Platform Admin',
    },
    modified: '2026-02-15 10:42:18',
    modifiedBy: 'sarah.williams@techstart.io',
  },
  {
    id: 'tenant-3',
    name: 'Global Finance Ltd',
    description: 'Secure document handling for financial services',
    status: 'Active',
    connectionString: 'Server=10.151.0.9, Database=DTDS_Finance, Username=sa, Trusted=False',
    created: '2026-01-25 11:15:42',
    createdBy: {
      name: 'Michael Chen',
      role: 'IT Director',
    },
    modified: '2026-02-16 08:30:55',
    modifiedBy: 'm.chen@globalfinance.com',
  },
  {
    id: 'tenant-4',
    name: 'HealthCare Plus',
    description: 'Medical document compliance and integrity monitoring',
    status: 'Inactive',
    connectionString: 'Server=10.151.0.10, Database=DTDS_Healthcare, Username=sa, Trusted=False',
    created: '2026-01-28 16:05:33',
    createdBy: {
      name: 'Emily Roberts',
      role: 'System Admin',
    },
    modified: '2026-02-10 14:22:47',
    modifiedBy: 'e.roberts@healthcareplus.com',
  },
  {
    id: 'tenant-5',
    name: 'EduTech Solutions',
    description: 'Educational document management system',
    status: 'Active',
    connectionString: 'Server=10.151.0.11, Database=DTDS_EduTech, Username=sa, Trusted=False',
    created: '2026-02-01 09:30:20',
    createdBy: {
      name: 'David Martinez',
      role: 'Platform Admin',
    },
    modified: '2026-02-14 12:18:33',
    modifiedBy: 'd.martinez@edutech.com',
  },
];
