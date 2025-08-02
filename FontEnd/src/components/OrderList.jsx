import axios from 'axios';
import React, { useEffect, useState } from 'react';

const OrderList = () => {
  const [orders, setOrders] = useState([]);
  const [searchId, setSearchId] = useState("");
  const [searchedOrder, setSearchedOrder] = useState(null);
  const url = import.meta.env.VITE_BASE_URL

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get(`${url}/orders`);
        setOrders(res.data);
      } catch (error) {
        console.error('Error fetching orders:', error);
      }
    };

    fetchOrders();
  }, []);

  const handleSearch = async () => {
    try {
      const res = await axios.get(`${url}/orders/${searchId}`);
      setSearchedOrder(res.data);
    } catch (error) {
      alert("Order Not Found");
      setSearchedOrder(null); // ✅ fixed: should use setSearchedOrder not searchedOrder()
    }
  };
  const handleDelete = async (deleteid) => {
    try {
      await axios.delete(`${url}/orders/${deleteid}`)
      setOrders((prev) => prev.filter((order) => order._id !== deleteid))
    } catch {
      console.error("Delete failed:", error);
      alert("Failed to delete order");
    }
  }

  return (
    <div className='mt-6 space-y-3'>
      <h2 className='text-xl font-bold mb-2'>All Orders</h2>

      {/* Search UI */}
      <div className="flex space-x-2 mb-4">
        <input
          type="text"
          placeholder="Enter Order ID"
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
          className="border p-2 rounded w-64"
        />
        <button
          onClick={handleSearch}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Search
        </button>
      </div>

      {/* Searched Order Result OR All Orders */}
      {searchedOrder ? (
        <div className="border p-3 rounded bg-black text-white">
          <p><strong>ID:</strong> {searchedOrder._id}</p>
          <p><strong>Name:</strong> {searchedOrder.customerName}</p>
          <p><strong>Amount:</strong>₹{searchedOrder.orderAmount}</p>
          {searchedOrder.invoiceFileUrl && (
            <a
              href={`http://localhost:5000/${searchedOrder.invoiceFileUrl}`}
              target="_blank"
              rel="noreferrer"
              className="text-blue-500 underline"
            >
              View Invoice
            </a>
          )}
        </div>
      ) : (
        <>
          {orders.map((order) => (
            <div key={order._id} className="border p-3 rounded flex justify-between items-center">
              <div>
                <p><strong>ID:</strong> {order._id}</p>
                <p><strong>Name:</strong> {order.customerName}</p>
                <p><strong>Amount:</strong> ₹{order.orderAmount}</p>
                {order.invoiceFileUrl && (
                  <a
                    href={`http://localhost:5000/${order.invoiceFileUrl}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-500 underline"
                  >
                    View Invoice
                  </a>
                )}
              </div>
              <button onClick={() => handleDelete(order._id)} className="bg-red-600 hover:bg-red-800 transition ease-in  text-white px-3 py-2 rounded ml-4">
                Delete Order
              </button>
            </div>
          ))}
        </>
      )}
    </div>
  );
};

export default OrderList;
