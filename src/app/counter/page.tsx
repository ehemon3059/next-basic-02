
import Counter from "./Counter";



export const metadata = {
    title: "Counter page",
    description: "A simple counter page to demonstrate state management in React",
}

export default function CounterPage(){

    return (
       
        <div>
            <h1 className="text-4xl text-center mt-10 mb-5">Handel Meta Data In Clinet Component</h1>
            <Counter />
        </div>
        
    )
}