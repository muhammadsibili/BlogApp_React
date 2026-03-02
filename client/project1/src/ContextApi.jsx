import React, { useState } from 'react'
import { createContext } from 'react'

export const addLikeContext = createContext()
export const addCommentContext = createContext()
export const follow=createContext()
export const unfollow=createContext()

function ContextApi({ children }) {

    const [addlikeContextData, setAddLikeContext] = useState("")
    const [addCommentContextData, setAddCommentContext] = useState("")
    const [followContextData,setFollowContext] = useState("")
    const [unFollowContextData,setUnfollowContext]=useState("")

    return (
        <div>
            <addLikeContext.Provider value={{ addlikeContextData, setAddLikeContext }}>
                <addCommentContext.Provider value={{ addCommentContextData, setAddCommentContext }}>
                    <follow.Provider value={{followContextData,setFollowContext }}>
                        <unfollow.Provider value={{unFollowContextData,setUnfollowContext}}>
                        

                    {children}
                    
                    </unfollow.Provider>

                    </follow.Provider>
                </addCommentContext.Provider>

            </addLikeContext.Provider>
        </div>
    )
}

export default ContextApi