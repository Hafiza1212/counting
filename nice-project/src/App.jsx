import React from 'react'
import { useSelector,useDispatch } from 'react-redux'
import { increment } from './slices/Slice'

function App() {
 const count = useSelector((state) => state.counter.value)
 const dispatch = useDispatch()
 
 
  return (
    <div>
   <h1 className='text-purple-950  ml-[500px] mt-[150px] text-[80px]'>
         Count  :  {count}
   </h1>
   <button className='h-[50px] w-[150px] ml-[600px] mt-[50px] block rounded-[5px] bg-amber-500' 
   onClick={()=>{dispatch(increment())}}>Increament </button>
    </div>
  )
}

export default App