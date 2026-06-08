import React, { useContext } from 'react'
import UserContext from './context/UserContext'

export default function Navbar() {
    const {isLogin,setIsLogin}=useContext(UserContext)
    return (
        <div>
            <h2>Users Application</h2>
            {
                isLogin? "Logged in": "Logged out"
            }
        </div>
    )
}
