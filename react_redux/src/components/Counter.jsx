import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { increaseby1,
  dencreaseby1,
  increaseby10,
  dencreaseby10,
  increasebyValue} 
  from '../App/counterSlice';

const Counter = () => {
  const count =useSelector((state)=>state.counter);
   const dispatch =useDispatch();

  return (
    <div>
      <h1>Counter value={count}</h1>
      <button onClick={()=>dispatch(increaseby1())}>increaseby1</button>
      <button onClick={()=>dispatch(increaseby10())}>increaseby10</button>
      <button onClick={()=>dispatch(dencreaseby1())}>desceaseby1</button>
      <button onClick={()=>dispatch(dencreaseby10())}>descreaseby10</button>
      <button onClick={()=>dispatch(increasebyValue(200))}>IncreaseByValue</button>
    </div>
  )
}

export default Counter