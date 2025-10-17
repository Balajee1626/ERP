

import { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import type { InventoryItem, BillingItem } from '../types';

const BACKEND_URL = 'http://localhost:3000';
const MANUFACTURER_ID = 1; // You can make this dynamic if needed

export const useErpData = () => {
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [billingItems, setBillingItems] = useState<BillingItem[]>([]);
  const [totalSales, setTotalSales] = useState<number>(0);

  // Fetch inventory from backend
  useEffect(() => {
    axios.get(`${BACKEND_URL}/stocks/${MANUFACTURER_ID}`)
      .then(res => {
        // Map backend fields to frontend InventoryItem
        setInventory(res.data.map((item: any) => ({
          id: item.id,
          name: item.product_name,
          qty: item.quantity
        })));
      })
      .catch(err => console.error('Error fetching inventory:', err));
  }, []);

  // Fetch bills from backend
  useEffect(() => {
    axios.get(`${BACKEND_URL}/bills/${MANUFACTURER_ID}`)
      .then(res => {
        setBillingItems(res.data.map((item: any) => ({
          id: item.id,
          product: item.customer_name, // You may want to adjust this mapping
          qty: 1, // Not available in schema, set to 1 or fetch from another table
          price: Number(item.amount_due)
        })));
        // Calculate total sales
        setTotalSales(res.data.reduce((sum: number, item: any) => sum + Number(item.amount_due), 0));
      })
      .catch(err => console.error('Error fetching bills:', err));
  }, []);

  // Inventory count
  const inventoryCount = useMemo(() => inventory.reduce((acc, item) => acc + item.qty, 0), [inventory]);


  // Fetch manufacturers as customers
  const [customers, setCustomers] = useState<any[]>([]);
  useEffect(() => {
    axios.get(`${BACKEND_URL}/manufacturers`)
      .then(res => setCustomers(res.data))
      .catch(err => console.error('Error fetching customers:', err));
  }, []);
  const customerCount = customers.length;

  // Fetch top products for Top Products chart
  const [productsChartData, setProductsChartData] = useState<any[]>([]);
  useEffect(() => {
    axios.get(`${BACKEND_URL}/top-products/${MANUFACTURER_ID}`)
      .then(res => setProductsChartData(res.data))
      .catch(err => console.error('Error fetching top products:', err));
  }, []);

  // Fetch sales overview for Sales Overview chart
  const [salesChartData, setSalesChartData] = useState<any[]>([]);
  useEffect(() => {
    axios.get(`${BACKEND_URL}/sales-overview/${MANUFACTURER_ID}`)
      .then(res => setSalesChartData(res.data))
      .catch(err => console.error('Error fetching sales overview:', err));
  }, []);
  // Fetch reports overview for Reports & Analytics chart
  const [reportsChartData, setReportsChartData] = useState<any[]>([]);
  useEffect(() => {
    axios.get(`${BACKEND_URL}/reports-overview/${MANUFACTURER_ID}`)
      .then(res => setReportsChartData(res.data))
      .catch(err => console.error('Error fetching reports overview:', err));
  }, []);

  // Add inventory and billing items (local only, not persisted)
  const addBillingItem = (item: Omit<BillingItem, 'id'>) => {
    setBillingItems(prev => [...prev, { ...item, id: Date.now() }]);
    setTotalSales(prev => prev + item.price * item.qty);
  };
  const addInventoryItem = (item: Omit<InventoryItem, 'id'>) => {
    setInventory(prev => [...prev, { ...item, id: Date.now() }]);
  };
  const addCustomer = () => {};

  return {
    inventory,
    billingItems,
    customers,
    totalSales,
    inventoryCount,
    customerCount,
    salesChartData,
    productsChartData,
    reportsChartData,
    addBillingItem,
    addInventoryItem,
    addCustomer
  };
};

export type ErpData = ReturnType<typeof useErpData>;
