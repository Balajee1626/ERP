import React, { useState, FormEvent } from 'react';
import Card from './ui/Card';
import Input from './ui/Input';
import Button from './ui/Button';
import type { ErpData } from '../hooks/useErpData';

const Customers: React.FC<ErpData> = ({ customers, addCustomer }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;
    addCustomer({ name, email });
    setName('');
    setEmail('');
  };

  return (
    <Card>
      <h4 className="text-lg font-semibold text-text-main mb-4">Add New Customer</h4>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Input placeholder="Customer Name" value={name} onChange={(e) => setName(e.target.value)} required />
        <Input placeholder="Email Address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <Button type="submit" className="w-full">Add Customer</Button>
      </form>
      <ul className="space-y-3">
        <li className="flex justify-between items-center p-3 bg-secondary rounded-lg font-semibold">
            <span>Company Name</span>
            <span>WhatsApp Number</span>
        </li>
        {customers.map((customer) => (
          <li key={customer.id} className="flex flex-col md:flex-row justify-between items-start md:items-center p-3 bg-surface/50 rounded-lg hover:bg-secondary/50">
            <span>{customer.company_name}</span>
            <span className="text-text-secondary text-sm">{customer.whatsapp_number}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
};

export default Customers;