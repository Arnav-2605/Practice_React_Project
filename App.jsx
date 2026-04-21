import { useState } from 'react'
import './App.css'
import { Wrapper } from './components/Wrapper'
import { UserCard } from './components/UserCard'

function App() {
  const users = [
    {name: "Virat Kohli", role: "BatsMan", country: "India"},
    {name: "Ms. Dhoni", role: "WK-BatsMan", country: "India"},
    {name: "Michele", role: "All Rounder", country: "Newzeland"},
    {name: "Steve Smith", role: "BatsMan", country: "Austrailia"}
  ]

  return (
    <>
      <h1>User Dashboard</h1>
            <Wrapper title = "User list">
            {
              users.map((data)=>(<UserCard data={data}/>))
            }
            </Wrapper>
    </>
  )
}

export default App
