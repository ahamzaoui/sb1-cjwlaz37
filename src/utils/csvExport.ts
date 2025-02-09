import { Customer } from '../types';

export function exportToCSV(customers: Customer[]): void {
  // Prepare the CSV data
  const headers = [
    'Name',
    'Email',
    'Phone',
    'Company',
    'Status',
    'Last Contact',
    'Notes',
    'Comments',
  ];

  const rows = customers.map((customer) => [
    customer.name,
    customer.email,
    customer.phone,
    customer.company,
    customer.status,
    new Date(customer.lastContact).toLocaleDateString(),
    customer.notes,
    customer.comments
      .map(
        (comment) =>
          `"${comment.text} (${new Date(comment.createdAt).toLocaleDateString()})"`,
      )
      .join('; '),
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map((row) => row.join(',')),
  ].join('\n');

  // Create and trigger download
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', `customers_${new Date().toISOString().split('T')[0]}.csv`);
  link.style.display = 'none';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}