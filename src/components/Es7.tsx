// import React from 'react'

import { useReducer, useState } from "react";

type Action = { type: "LOGIN_START" } | { type: "LOGIN_SUCCESS" } | { type: "LOGIN_ERROR"; payload: string }
type State = {
    loading: boolean,
    success: boolean,
    error: string | null
}
const intialState : State ={
    loading: false, 
    success: false,
    error: null
}
const loginReducer = (state: State, action: Action): State => {
    switch (action.type) {
        case "LOGIN_START":
            return { loading: true, success: false, error: null };
        case "LOGIN_SUCCESS":
            return { loading: false, success: true, error: null };
        case "LOGIN_ERROR":
            return { loading: false, success: false, error: action.payload }
            default:
                return state
    }
}

export default function Es7() {
    const [state, dispatch] = useReducer(loginReducer, intialState)
    const [userName, setUsername] = useState("")
    const [userPassword, setUserpassword] = useState("")
    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault()
        dispatch({ type: "LOGIN_START" })
        setTimeout(() => {
            if (userName === "admin" && userPassword === "123") {
                dispatch({ type: "LOGIN_SUCCESS" })
            } else {
                dispatch({ type: "LOGIN_ERROR", payload: "sai tai khoan hoac mat khau" })
            }
        }, 1000)
    }
    return (
        <form action="" onSubmit={handleLogin}>
            <div>
                <input type="text" value={userName} placeholder="Ten nguoi dung" onChange={(e) => setUsername(e.target.value)} />
            </div>
            <div>
                <input type="text" placeholder="Password" onChange={(e)=>setUserpassword(e.target.value)} />
            </div>
            <button type="submit">{state.loading?"Dang dang nhap...":"Dang nhap"}</button>
            {state.success&&<p>Dang nhap thanh cong</p>}
            {state.error&&<p>{state.error}</p>}
        </form>
    )
}
