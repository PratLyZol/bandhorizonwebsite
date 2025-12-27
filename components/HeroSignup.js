'use client'

import { useState } from 'react'

export default function HeroSignup() {
  const [email, setEmail] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    alert(`Thank you for signing up! We'll send a free track to ${email}`)
    setEmail('')
  }

  return (
    <div className="hero-signup">
      <h2>Join My Mailing List</h2>
      <p>Be the first to know about our new music & get a free track</p>
      <form className="signup-form" onSubmit={handleSubmit}>
        <input 
          type="email" 
          placeholder="Your email" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required 
        />
        <button type="submit">Sign up</button>
      </form>
    </div>
  )
}

