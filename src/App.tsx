
import { useDispatch, useSelector } from "react-redux";
import Counter from "./Component/Counter"
import TotalCount from "./Component/TotalCount"
import { decrement, increment, reset } from "./features/counters/countersSlice";



const App = () => {
  const counters = useSelector((state: { counters: { id: number; value: number }[] }) => state.counters) 
  const dispatch = useDispatch();
  const handleIncrement = (counterId: number) => {
    dispatch(increment(counterId))
  };
  const handleDecrement = (counterId: number) => {
    dispatch(decrement(counterId))
  };

  const handleReset = (counterId: number) => {
    dispatch(reset(counterId))
  };
  

  const totalCount = counters.reduce((sum, c) => sum + c.value, 0);

  return (
    <div className="w-2xl m-auto">
      {counters.map((counter) => (
        <Counter
        key={counter.id}
        counter={counter}
        handleIncrement={() => handleIncrement(counter.id)}
        handleDecrement={() => handleDecrement(counter.id)}
        handleReset={() => handleReset(counter.id)}
        />
      ))}
      <div className="flex justify-center my-20 text-3xl font-bold py-4 bg-blue-300">
        <TotalCount totalCount={totalCount}/>
      </div>
    </div>
  )
}
  
export default App
