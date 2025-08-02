import axios from 'axios'
import React, { useEffect, useState } from 'react'

const OrderForm = () => {

  const [formData, setFormData] = useState({
    customerName: "",
    orderAmount: "",
    invoice: null
  })
  const [loading, setLoading] = useState(false)
  const url = import.meta.env.VITE_BASE_URL

  const handleChange = (e) => {
    if (e.target.name === 'invoice') {
      setFormData({ ...formData, invoice: e.target.files[0] })
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value })
    }

  }


  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true)
    const data = new FormData();
    data.append('customerName', formData.customerName)
    data.append('orderAmount', formData.orderAmount)
    if (formData.invoice) data.append('invoice', formData.invoice);

    try {
      await axios.post(`${url}/order`, data)
      alert("Order Created")
      setFormData({
        customerName: "",
        orderAmount: "",
        invoice: null
      })
    } catch (error) {
      alert("Error Creating Order")
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 border rounded">
      <input type="text"
        name='customerName'
        placeholder='Customer Name'
        className='border p-2 w-full'
        required
        onChange={handleChange}
      />
      <input type="number"
        name='orderAmount'
        placeholder='Order Amount in ₹'
        className='border p-2 w-full'
        required
        onChange={handleChange}
      />
      <div>
        <label
          htmlFor="invoice"
          className="inline-block bg-gray-200 px-4 py-2 rounded cursor-pointer hover:bg-gray-300 text-sm text-gray-800"
        >
          Choose Invoice PDF
        </label>
        <input
          id="invoice"
          type="file"
          name="invoice"
          accept=".pdf"
          className="hidden"
          onChange={handleChange}
        />
        {formData.invoice && (
          <p className="text-sm text-gray-600 mt-1">
            Selected file: <span className="font-medium">{formData.invoice.name}</span>
          </p>
        )}
      </div>


      <button type='submit'
        disabled={loading}
        className={`bg-blue-600 text-white px-4 py-2 rounded ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}>
        {loading ? "Creating..." : "Create Order"}
      </button>
    </form>
  )
}

export default OrderForm
