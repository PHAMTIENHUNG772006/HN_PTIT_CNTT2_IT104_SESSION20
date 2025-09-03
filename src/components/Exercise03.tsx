import React, { useEffect } from 'react'

export default function Exercise03() {
    useEffect(() => {
        console.log("Component đã được render lần đầu");
    },[])
    const welcome = "Chào mưng bạn đén với chúng tôi"
  return (
    <div>
        <div>{welcome}</div>
    </div>
  )
}
