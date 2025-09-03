import React, { useState, type ChangeEvent } from 'react'

export default function UserProfile() {
    const [nameUser,setName] = useState("");
    const [email,setEmail] = useState("");
    const [isDone,setIsDone] = useState(false);
    const handleSubmit = (e : React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if(nameUser && email){
            setIsDone(true)
        }
    }
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const {name,value} = e.target;
        if (name === "name") {
            setName(value)
        }else if(name === "email") {
            setEmail(value)
        }   
    }
  return (
    <div>
       
        <form style={{display:"flex", flexDirection:"column", gap:"15px",width:"200px"}} action="" onSubmit={handleSubmit}>
            
            <input type="text"name='name' onChange={handleChange} placeholder='Nhập Tên'/>
            <input type="text" name='email' onChange={handleChange} placeholder='Nhập Email' />
            <button style={{backgroundColor:"greenyellow"}} type='submit'>Gửi</button>
        </form>
        {
            isDone === true && 
            <div>
                <div>Tên :{nameUser}</div>
                <div>Email : {email}</div>
            </div>
        }
    </div>
  )
}
