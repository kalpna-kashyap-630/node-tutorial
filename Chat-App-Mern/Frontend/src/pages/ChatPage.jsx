import React from 'react'
import { useAuthStore } from '../store/useAuthStore';
const ChatPage = () => {
  const {authUser, isLoading, login} = useAuthStore();
  return (
    <div>
      <h1>ChatPage</h1>
    </div>
  )
}

export default ChatPage
