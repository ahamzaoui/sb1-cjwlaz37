import React from 'react';
import { Customer } from '../types';
import { Phone, Mail, Building2, Clock3 } from 'lucide-react';
import { CommentSection } from './CommentSection';

interface CustomerListProps {
  customers: Customer[];
  onEdit: (customer: Customer) => void;
  onAddComment: (customerId: string, text: string) => void;
  onEditComment: (customerId: string, commentId: string, newText: string) => void;
}

export function CustomerList({ customers, onEdit, onAddComment, onEditComment }: CustomerListProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {customers.map((customer) => (
        <div
          key={customer.id}
          className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
        >
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-lg font-semibold text-gray-900">{customer.name}</h3>
            <span
              className={`px-2 py-1 rounded-full text-xs font-medium ${
                customer.status === 'active'
                  ? 'bg-green-100 text-green-800'
                  : customer.status === 'lead'
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-gray-100 text-gray-800'
              }`}
            >
              {customer.status}
            </span>
          </div>
          
          <div className="space-y-2 mb-4">
            <div className="flex items-center text-gray-600">
              <Building2 className="w-4 h-4 mr-2" />
              <span>{customer.company}</span>
            </div>
            <div className="flex items-center text-gray-600">
              <Mail className="w-4 h-4 mr-2" />
              <a href={`mailto:${customer.email}`} className="hover:text-blue-600">
                {customer.email}
              </a>
            </div>
            <div className="flex items-center text-gray-600">
              <Phone className="w-4 h-4 mr-2" />
              <a href={`tel:${customer.phone}`} className="hover:text-blue-600">
                {customer.phone}
              </a>
            </div>
            <div className="flex items-center text-gray-600">
              <Clock3 className="w-4 h-4 mr-2" />
              <span>Last Contact: {new Date(customer.lastContact).toLocaleDateString()}</span>
            </div>
          </div>

          <div className="border-t pt-4">
            <p className="text-gray-600 text-sm line-clamp-2">{customer.notes}</p>
          </div>
          
          <button
            onClick={() => onEdit(customer)}
            className="mt-4 w-full bg-blue-50 text-blue-600 py-2 px-4 rounded-md hover:bg-blue-100 transition-colors"
          >
            Edit Details
          </button>

          <div className="mt-6 border-t pt-4">
            <CommentSection
              comments={customer.comments}
              onAddComment={(text) => onAddComment(customer.id, text)}
              onEditComment={(commentId, newText) => onEditComment(customer.id, commentId, newText)}
            />
          </div>
        </div>
      ))}
    </div>
  );
}