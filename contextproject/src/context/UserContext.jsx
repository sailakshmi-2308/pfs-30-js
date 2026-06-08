import {createContext,useState} from 'react'
const UserContext=createContext()

function UserProvider({children}){
    const [isLogin,setIsLogin]=useState(true)
    return(
        <UserContext.Provider value={{isLogin,setIsLogin}}>
            {children}
        </UserContext.Provider>
    )
}

export {UserProvider}
export default UserContext