import React, { useState, FormEvent } from 'react';
import Card from './ui/Card';
import Input from './ui/Input';
import Button from './ui/Button';
import type { ErpData } from '../hooks/useErpData';

const Inventory: React.FC<ErpData> = ({ inventory, addInventoryItem }) => {
  const [name, setName] = useState('');
  const [qty, setQty] = useState(1);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || qty <= 0) return;
    addInventoryItem({ name, qty });
    setName('');
    setQty(1);
  };

  return (
    <Card>
      <h4 className="text-lg font-semibold text-text-main mb-4">Add Inventory Item</h4>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="md:col-span-1">
          <Input placeholder="Item Name" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div className="md:col-span-1">
          <Input placeholder="Quantity" type="number" value={qty} onChange={(e) => setQty(Number(e.target.value))} required min="1" />
        </div>
        <div className="md:col-span-1">
          <Button type="submit" className="w-full">Add Item</Button>
        </div>
      </form>

      <ul className="space-y-3">
        <li className="flex justify-between items-center p-3 bg-secondary rounded-lg font-semibold">
            <span>Item Name</span>
            <span>Quantity</span>
        </li>
        {inventory.map((item) => (
          <li key={item.id} className="flex justify-between items-center p-3 bg-surface/50 rounded-lg hover:bg-secondary/50">
            <span>{item.name}</span>
            <span className="font-mono bg-secondary px-2 py-1 rounded">{item.qty} pcs</span>
          </li>
        ))}
      </ul>
    </Card>
  );
};

export default Inventory;