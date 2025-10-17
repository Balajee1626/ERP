import React, { useState, FormEvent } from 'react';
import Card from './ui/Card';
import Input from './ui/Input';
import Button from './ui/Button';
import type { ErpData } from '../hooks/useErpData';

const Billing: React.FC<ErpData> = ({ billingItems, addBillingItem }) => {
  const [product, setProduct] = useState('');
  const [qty, setQty] = useState(1);
  const [price, setPrice] = useState(0);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!product || qty <= 0 || price <= 0) return;
    addBillingItem({ product, qty, price });
    setProduct('');
    setQty(1);
    setPrice(0);
  };

  return (
    <Card>
      <h4 className="text-lg font-semibold text-text-main mb-4">Create New Bill</h4>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Input placeholder="Product Name" value={product} onChange={(e) => setProduct(e.target.value)} required />
        <Input placeholder="Qty" type="number" value={qty} onChange={(e) => setQty(Number(e.target.value))} required min="1" />
        <Input placeholder="Price" type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} required min="0" />
        <Button type="submit">Add Item</Button>
      </form>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="border-b border-secondary text-text-secondary">
            <tr>
              <th className="p-3">Product</th>
              <th className="p-3">Quantity</th>
              <th className="p-3">Price</th>
              <th className="p-3">Total</th>
            </tr>
          </thead>
          <tbody>
            {billingItems.length > 0 ? (
              billingItems.map((item) => (
                <tr key={item.id} className="border-b border-secondary hover:bg-secondary/50">
                  <td className="p-3">{item.product}</td>
                  <td className="p-3">{item.qty}</td>
                  <td className="p-3">₹{item.price.toLocaleString()}</td>
                  <td className="p-3">₹{(item.qty * item.price).toLocaleString()}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="text-center p-6 text-text-secondary">No items added to the bill yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
};

export default Billing;