import React, { useState } from 'react'

function LoginModal({ onLogin, onClose }) {
    const [email, setEmail] = useState('');
    return (
        <div className='model'>
            <div className='model-content'>

                <h3>Sign In</h3>
                <input type='text' placeholder="email" className="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                <button onClick={() => onLogin(email)}>Login</button>
                <button onClick={onClose}>Close</button>
            </div>
        </div>
    );

//     function signup({ name, email, password }){
// // create a simple user object and store in localStorage
// const newUser = { id: Date.now(), name, email }
// localStorage.setItem('hotel_user', JSON.stringify(newUser))
// localStorage.setItem('hotel_creds', JSON.stringify({ email, password }))
// console.log(`Simulated email: Welcome ${name} - sent to ${email}`) // simulates sending email
// setUser(newUser)
// return Promise.resolve(newUser)
// }
}

export default LoginModal