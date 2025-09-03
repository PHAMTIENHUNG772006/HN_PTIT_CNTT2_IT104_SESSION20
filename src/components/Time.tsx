import React, { useEffect, useState } from 'react'

export default function Time() {
    const [time,setTime] = useState(0)
    useEffect(() => {
        const id = setInterval(() => {
           setTime((prev => prev + 1))
        },1000)
        return () => {
            clearInterval(id)
        }
    })
  return (
    <div>
        <div>{time}</div>
    </div>
  )
}
