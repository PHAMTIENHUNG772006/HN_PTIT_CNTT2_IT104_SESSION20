import React, { useEffect, useRef, useState,  } from 'react'

export default function LoginModle() {
    const [isOpen,setIsOpen] = useState(false)
    const inputRef = useRef<HTMLInputElement | null>(null);
    const handleClink = () => {
            setIsOpen(true);
    }
    useEffect(() => {
        if(isOpen && inputRef.current) {
            inputRef.current.focus();
        }
    })

  return (
    <div>
        <div>Ứng dụng React với Modal và Focus Input</div>
        <button onClick={handleClink}>Mở modle</button>
        {isOpen && 
        <div>
            <div>Đăng nhập</div>

            <input ref={inputRef} type="text"  />
        </div>
        }
    </div>
  )
}
