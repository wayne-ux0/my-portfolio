import React, {useState} from 'react'

function App() {
  const  [count, setCount] = useState(1);

   const increaseCount = () => {
    setCount(count+1);
   }

   const decreaseCount = () => {
    if(count > 0){
      setCount(count-1)
    }
   }
   const resetCount = () => {
    setCount(0);
   }

  return (
    <div>
      <button onClick={decreaseCount} className='decrease'>-</button>
      <p className='count'>{count}</p>
      <button onClick={increaseCount} className='increase'>+</button>
    </div>
  )
}

export default App