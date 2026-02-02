import React from 'react'
import { useSelector,useDispatch } from 'react-redux'
import { increment,reset,decrement, incrementByAmount } from '../Redux/slices/counterSlice'


function Counter() {

  const count=useSelector(state=>state.counterReducer.count) //useSelector hook is used for accessing slice-
  console.log(count)

  const dispatch=useDispatch()

  const [amount,setAmount]=React.useState(0)
  console.log(amount)

  return (
    <>
    <div className='d-flex justify-content-center align-items-center bg-dark min-vh-100' >
        <div className='border border-1 border-light p-3'>
            <h2 className=' text-center text-white'>Counter</h2>
            <h4 className="text-center text-light">{count}</h4>
            <div className='d-flex gap-5 mt-4'>
            <button className='btn btn-success'onClick={()=>{dispatch(increment())}} >+ Increment</button>
            <button className='btn btn-info' onClick={()=>{dispatch(reset())}}>Reset</button>
            <button className='btn btn-danger' onClick={()=>{dispatch(decrement())}}>- Decrement</button>
            </div>

            <div className='w-100 my-3 d-flex justify-content-center gap-2 mt-5'>
              <input type="text" className='form-control w-75' onChange={(e)=>{setAmount(e.target.value)}} />
              <button className="btn btn-primary" onClick={()=>{dispatch(incrementByAmount(amount))}}>Add</button>
            </div>

        </div>
    </div>
    </>
  )
}

export default Counter