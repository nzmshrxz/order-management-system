import { useState } from 'react'
import OrderForm from './components/OrderForm'
import OrderList from './components/OrderList'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='max-w-2xl mx-auto p-6'>
      <h1 className='text-2xl font-bold mb-4 '>Order Management System</h1>
      <OrderForm />
      <OrderList />
    </div>
  )
}

export default App
