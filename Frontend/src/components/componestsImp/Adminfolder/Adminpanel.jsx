import React from 'react'
import Navbar from '../Navbar'
import { getAllOrders } from './service/service.js'
import { useEffect } from 'react'
import { getTheinformation } from './service/service.js'
import { showErrorToast, showSuccessToast } from '@/helper/toast.helper.js';

const Adminpanel = () => {
  const [response, setResponse] = React.useState([])
  const [info, setInfo] = React.useState([])
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response  =  await getAllOrders()
        setInfo(response)
      } catch (err) {
      }
    }
    const info = async()=>{
      try{
        const response = await getTheinformation()
        setResponse(response.data)
      } catch (err) {
        showErrorToast("Failed to fetch dashboard information.");
      }
    }
    info()
    fetchData()
  }, [])

  const statusColor = (status) =>
    status === "pending" ? "text-amber-400 bg-amber-400/10" :
    status === "confirmed" ? "text-sky-400 bg-sky-400/10" :
    status === "cancelled" ? "text-rose-400 bg-rose-400/10" :
    "text-emerald-400 bg-emerald-400/10"

  return (
    <>
      <div className='main bg-black w-full min-h-screen'>
        <Navbar/>

        <div className='top grid grid-cols-2 md:grid-cols-5 gap-3 p-6'>
          <div className='border border-zinc-800 rounded-xl bg-zinc-950 px-5 py-4 flex flex-col gap-1'>
            <h1 className='text-[11px] uppercase tracking-widest text-zinc-500'>Total Orders</h1>
            <h1 className='text-2xl font-semibold text-zinc-100'>{response?.totalOrders ?? '—'}</h1>
          </div>
          <div className='border border-zinc-800 rounded-xl bg-zinc-950 px-5 py-4 flex flex-col gap-1'>
            <h1 className='text-[11px] uppercase tracking-widest text-zinc-500'>Confirmed</h1>
            <h1 className='text-2xl font-semibold text-sky-400'>{response?.confirmedOrders ?? '—'}</h1>
          </div>
          <div className='border border-zinc-800 rounded-xl bg-zinc-950 px-5 py-4 flex flex-col gap-1'>
            <h1 className='text-[11px] uppercase tracking-widest text-zinc-500'>Cancelled</h1>
            <h1 className='text-2xl font-semibold text-rose-400'>{response?.cancelledOrders ?? '—'}</h1>
          </div>
          <div className='border border-zinc-800 rounded-xl bg-zinc-950 px-5 py-4 flex flex-col gap-1'>
            <h1 className='text-[11px] uppercase tracking-widest text-zinc-500'>Delivered</h1>
            <h1 className='text-2xl font-semibold text-emerald-400'>{response?.deliveredOrders ?? '—'}</h1>
          </div>
          <div className='border border-zinc-800 rounded-xl bg-zinc-950 px-5 py-4 flex flex-col gap-1'>
            <h1 className='text-[11px] uppercase tracking-widest text-zinc-500'>Pending</h1>
            <h1 className='text-2xl font-semibold text-amber-400'>{response?.pendingOrders ?? '—'}</h1>
          </div>
        </div>

        <div className='w-full h-px bg-zinc-900'></div>

        <div className='bottom p-6'>
          <div className='mb-4'>
            <h2 className='text-lg font-medium text-zinc-100'>Recent Orders</h2>
            <p className='text-sm text-zinc-500'>Latest activity across the store</p>
          </div>

          <div className='max-h-[320px] overflow-y-auto rounded-xl border border-zinc-800 scrollContainer'>
            <table className='w-full text-left border-collapse'>
              <thead className='sticky top-0 bg-zinc-950 text-zinc-500 text-[11px] uppercase tracking-widest border-b border-zinc-800'>
                <tr>
                  <th className='px-5 py-3 font-medium'>Order ID</th>
                  <th className='px-5 py-3 font-medium'>Customer</th>
                  <th className='px-5 py-3 font-medium'>Items</th>
                  <th className='px-5 py-3 font-medium'>Amount</th>
                  <th className='px-5 py-3 font-medium'>Status</th>
                  <th className='px-5 py-3 font-medium'>Date</th>
                </tr>
              </thead>
              <tbody className='divide-y divide-zinc-900'>
                {info.map((item) => (
                  <tr key={item._id} className='hover:bg-zinc-900/50 transition-colors duration-150'>
                    <td className='px-5 py-3 text-zinc-400 font-mono text-sm'>#{item._id.slice(0, 8)}</td>
                    <td className='px-5 py-3 text-zinc-200'>{item.username}</td>
                    <td className='px-5 py-3 text-zinc-400'>{item.numberOfItems}</td>
                    <td className='px-5 py-3 text-zinc-200'>${item.totalPrice}</td>
                    <td className='px-5 py-3'>
                      <span className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-medium uppercase tracking-wide ${statusColor(item.orderStatus)}`}>
                        {item.orderStatus}
                      </span>
                    </td>
                    <td className='px-5 py-3 text-zinc-500 text-sm'>{new Date(item.createdAt).toDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  )
}

export default Adminpanel