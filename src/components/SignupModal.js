import React, { useState } from 'react'

function SignupModal({ onsignup, onclose }) {
    const [email, setEmail] = useState('');
    return (
        <div>
            <div>
                <h3>Sign UP</h3>
                <input type='text' placeholder='Enter Email' value={email} onChange={(e) => setEmail(e.target.value)} />
                <button className='' onClick={() => onsignup(email)}>Sign Up</button>
                <button onClick={onclose}>Close</button>
            </div>
        </div>
    );
}

export default SignupModal