import React, { useState, type ChangeEvent } from 'react'

export default function Exercise01() {

  const [input,setInput] = useState("");
  const [notification,setNotification] = useState("");

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
    const lenghtString = (e.target.value).length
    if(lenghtString > 5){
      setNotification(`đoạn kí tự có độ dài lớn hơn 5 kí tự `)
    }else{
      setNotification('')
    }

  }
  return (
    <div>
      <input type="text" value={input} onChange={handleChange} />
      <div>{notification}</div>
    </div>
  )
}
