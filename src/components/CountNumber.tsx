import React, { useReducer} from 'react'

type Action = {type:"increase",payload?:number} | {type:"decrease",payload?:number}

function reducer(state:number,action:Action) {
    switch (action.type) {
        case "increase":
            return state + 1;
            break;

         case "decrease":
          return state - 1;
            break;    
    
        default:
            return state
    }
}

export default function CountNumber() {
    const [count,dispatch] = useReducer(reducer,0)
  return (
    <div>
        <div>Số đếm : {count}</div>
        <div>
            <button onClick={(() => dispatch({ type: "increase" }))} value="increase">Tăng</button>
            <button  onClick={(() => dispatch({ type: "decrease" }))} value="decrease">Giảm</button>
        </div>
    </div>
  )
}

