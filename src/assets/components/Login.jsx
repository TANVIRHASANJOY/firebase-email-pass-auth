import { sendPasswordResetEmail, signInWithEmailAndPassword } from 'firebase/auth';
import React, { useRef, useState } from 'react';
import { Link } from 'react-router';
import { auth } from '../firebase.init';

const Login = () => {
  const [errorMessage, setErrorMessage] = useState('');
  const [success, setSuccess] = useState(false);
  const emailRef = useRef();

  // Login function
  const handleLogIn = e => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    console.log(email, password);
    setSuccess(false);
    setErrorMessage('');

    signInWithEmailAndPassword(auth, email, password)
      .then(result => {
        console.log(result.user);
        if (!result.user.emailVerified) {
          alert("Please verify your email");
        } else {
          setSuccess(true);
        }
      })
      .catch(error => {
        console.log(error);
        setErrorMessage(error.message);
      });
  }

  // Forgot Password function
  const handleForgetPass = () => {
    const email = emailRef.current.value;
    if (!email) {
      setErrorMessage("Please enter your email first");
      return;
    }
    setErrorMessage('');
    sendPasswordResetEmail(auth, email)
      .then(() => {
        alert(`Password reset email sent to ${email}`);
      })
      .catch(error => {
        console.log(error);
        setErrorMessage(error.message);
      });
  }

  return (
    <div>
      <form onSubmit={handleLogIn} className="fieldset bg-base-200 mx-auto border-base-300 rounded-box w-xs border p-4">
        <legend className="fieldset-legend">Login</legend>

        <label className="label">Email</label>
        <input type="email" ref={emailRef} name='email' className="input" placeholder="Email" />

        <label className="label">Password</label>
        <input type="password" name='password' className="input" placeholder="Password" autoComplete="current-password" />

        <button className="btn btn-neutral mt-4 w-full">Login</button>

        {/* Forgot Password button */}
        <button
          onClick={handleForgetPass}
          type="button"
          className="btn btn-outline btn-sm mt-2 w-full"
        >
          Forgot Password?
        </button>

        <p className="mt-3">
          Create new account: <Link className='text-amber-300 underline' to='/register'>Sign up</Link>
        </p>

        {errorMessage && <p className='text-red-600 mt-2'>{errorMessage}</p>}
        {success && <p className='text-green-800 mt-2'>USER LOGGED IN SUCCESSFULLY</p>}
      </form>
    </div>
  );
}

export default Login;
