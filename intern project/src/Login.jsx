import React from 'react'

const Login = () => {
  return (
    <form>
        <div>
            <input type="email" placeholder='entyer your email' />
        </div>
        <div>
            <input type="password" placeholder='enter your password' />
        </div>
        <button>Submit</button>
    </form>
  )
}

export default Login