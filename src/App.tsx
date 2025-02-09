import React, { useState } from 'react';
import { Users, UserPlus, Search, Table, Grid, Download } from 'lucide-react';
import { Customer, CustomerFormData } from './types';
import { CustomerList } from './components/CustomerList';
import { CustomerTable } from './components/CustomerTable';
import { CustomerForm } from './components/CustomerForm';
import { exportToCSV } from './utils/csvExport';

function App() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  const handleAddCustomer = (data: CustomerFormData) => {
    const newCustomer: Customer = {
      ...data,
      id: crypto.randomUUID(),
      comments: [],
    };
    setCustomers((prev) => [...prev, newCustomer]);
    setShowForm(false);
  };

  const handleEditCustomer = (customer: Customer) => {
    setEditingCustomer(customer);
    setShowForm(true);
  };

  const handleUpdateCustomer = (data: CustomerFormData) => {
    if (!editingCustomer) return;
    
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === editingCustomer.id
          ? { ...c, ...data }
          : c
      )
    );
    setEditingCustomer(null);
    setShowForm(false);
  };

  const handleAddComment = (customerId: string, text: string) => {
    const newComment = {
      id: crypto.randomUUID(),
      text,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setCustomers((prev) =>
      prev.map((customer) =>
        customer.id === customerId
          ? { ...customer, comments: [...customer.comments, newComment] }
          : customer
      )
    );
  };

  const handleEditComment = (customerId: string, commentId: string, newText: string) => {
    setCustomers((prev) =>
      prev.map((customer) =>
        customer.id === customerId
          ? {
              ...customer,
              comments: customer.comments.map((comment) =>
                comment.id === commentId
                  ? {
                      ...comment,
                      text: newText,
                      updatedAt: new Date().toISOString(),
                    }
                  : comment
              ),
            }
          : customer
      )
    );
  };

  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-blue-600" />
              <h1 className="ml-3 text-2xl font-bold text-gray-900">Customer CRM</h1>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowForm(true)}
                className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                <UserPlus className="h-5 w-5 mr-2" />
                Add Customer
              </button>
              {customers.length > 0 && (
                <button
                  onClick={() => exportToCSV(customers)}
                  className="flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                >
                  <Download className="h-5 w-5 mr-2" />
                  Export CSV
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {showForm ? (
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-xl font-semibold mb-4">
              {editingCustomer ? 'Edit Customer' : 'Add New Customer'}
            </h2>
            <CustomerForm
              onSubmit={editingCustomer ? handleUpdateCustomer : handleAddCustomer}
              initialData={editingCustomer || undefined}
              onCancel={() => {
                setShowForm(false);
                setEditingCustomer(null);
              }}
            />
          </div>
        ) : (
          <>
            <div className="flex justify-between items-center mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search customers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 w-full md:w-96 rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
              {customers.length > 0 && (
                <div className="flex items-center space-x-2 bg-white rounded-md shadow-sm p-1">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded ${
                      viewMode === 'grid'
                        ? 'bg-blue-50 text-blue-600'
                        : 'text-gray-400 hover:text-gray-600'
                    }`}
                  >
                    <Grid className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => setViewMode('table')}
                    className={`p-2 rounded ${
                      viewMode === 'table'
                        ? 'bg-blue-50 text-blue-600'
                        : 'text-gray-400 hover:text-gray-600'
                    }`}
                  >
                    <Table className="h-5 w-5" />
                  </button>
                </div>
              )}
            </div>

            {customers.length === 0 ? (
              <div className="text-center py-12">
                <Users className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">No customers</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Get started by adding a new customer.
                </p>
                <div className="mt-6">
                  <button
                    onClick={() => setShowForm(true)}
                    className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                  >
                    <UserPlus className="h-5 w-5 mr-2" />
                    Add Customer
                  </button>
                </div>
              </div>
            ) : viewMode === 'grid' ? (
              <CustomerList
                customers={filteredCustomers}
                onEdit={handleEditCustomer}
                onAddComment={handleAddComment}
                onEditComment={handleEditComment}
              />
            ) : (
              <CustomerTable
                customers={filteredCustomers}
                onEdit={handleEditCustomer}
              />
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;