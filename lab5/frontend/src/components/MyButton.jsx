import { useState } from 'react';

const MyButton = () => {
    const [count, setCount] = useState(10);
    // ! it returns two thing
    // ! variable and a function

  const handleClickIncrement = () => {
      setCount(count + 1);
    console.log("Count:", count);
  };

  const handleClickDecrement = () => {
      setCount(count - 1);
    console.log("Count:", count);
  };


  return (
    <>
      <h2>Button Clicked {count} times</h2>
      <button
        onClick={handleClickIncrement}
        type="button"
        className="cursor-pointer rounded-lg bg-blue-500 px-5 py-2.5 font-medium text-white shadow-sm transition hover:bg-blue-600 focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:outline-none active:bg-blue-700"
      >
        Click to increment
      </button>
      <h2>Button Clicked {count} times</h2>
      <button
        onClick={handleClickDecrement}
        type="button"
        className="cursor-pointer rounded-lg bg-blue-500 px-5 py-2.5 font-medium text-white shadow-sm transition hover:bg-blue-600 focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:outline-none active:bg-blue-700"
      >
        Click to Decrement
      </button>
    </>
  );
};


export default MyButton;

//  ! state 
// ! hooks always starts with "use" keyword
// ? useState()
// ? useEffect()
