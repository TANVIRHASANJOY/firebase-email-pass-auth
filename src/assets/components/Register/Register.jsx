import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile } from 'firebase/auth';
import React, { useState } from 'react';
import { auth } from '../../firebase.init';
import { Link } from 'react-router';

const Register = () => {
    const [errorMessage, setErrorMessage] = useState('');
    const [succes, setSucces] = useState(false);
    const [showPassword, setshowPassword] = useState(false);

    const handleForm = e => {
        e.preventDefault();
        const name=e.target.name.value;
        const photo=e.target.photo.value
        const email = e.target.email.value;
        const password = e.target.password.value;
        const terms = e.target.terms.checked;

        setErrorMessage('');
        setSucces(false);

        if (!terms) {
            setErrorMessage("Please accept terms and conditions");
            return;
        }

        // password validation
        const passRegExp = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        if (!passRegExp.test(password)) {
            setErrorMessage("Password must be at least 8 chars, with uppercase, lowercase, number & special (!@#$%^&*)");
            return;
        }

        createUserWithEmailAndPassword(auth, email, password)
            .then(result => {
                console.log(result);

                // email verify
                sendEmailVerification(result.user)
                    .then(() => {
                        console.log("✅ Verification email request sent");
                        setSucces(true);
                    })
                    // update user

const profile={
    displayName : name,
     photoURL:photo
}
updateProfile(auth.currentUser,profile)
.then(()=>{
    console.log("user profile updated")
})
.catch(error=>{
    console.log(error)
})

                    .catch(err => {
                        console.log("❌ Verification error:", err);
                    });
            })
            .catch(error => {
                console.log(error);
                setErrorMessage(error.message);
            });
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-red-100">
            <form 
                onSubmit={handleForm}
                className="w-full max-w-sm bg-amber-950 p-6 rounded-lg shadow-md"
            >
                <h2 className="text-2xl font-semibold text-center mb-6">
                    Register
                </h2>

                {/* Name */}
                <div className="mb-4">
                    <label className="block text-gray-700 mb-1">Name</label>
                    <input
                        type="text"
                        name="name"
                        placeholder="Your full name"
                        className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                </div>

                {/* Photo URL */}
                <div className="mb-4">
                    <label className="block text-gray-700 mb-1">Photo URL</label>
                    <input
                        type="text"
                        name="photo"
                        placeholder="Photo URL"
                        className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                </div>

                {/* Email */}
                <div className="mb-4">
                    <label className="block text-gray-700 mb-1">Email</label>
                    <input
                        type="email"
                        name="email"
                        placeholder="Put your email"
                        autoComplete="email"
                        className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                </div>

                {/* Password */}
                <div className="mb-6 relative">
                    <label className="block text-gray-700 mb-1">Password</label>
                    <input 
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        placeholder="Put your password"
                        autoComplete="current-password"
                        className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                    {/* Eye icon button */}
                    <button
                        onClick={() => setshowPassword(!showPassword)}
                        type="button"
                        className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                    >
                        👁️
                    </button>

                    {/* Terms checkbox */}
                    <label className="label mt-4 flex items-center">
                        <input type="checkbox" name='terms' className="checkbox mr-2" />
                        Terms and conditions
                    </label>
                </div>

                {/* Submit button */}
                <button
                    type="submit"
                    className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
                >
                    Submit
                </button>

                {/* Messages */}
                {errorMessage && (
                    <p className="text-red-400 text-sm mt-3 text-center">{errorMessage}</p>
                )}
                {succes && <p className="text-green-400 text-center mt-2">Successfully registered! ✅</p>}

                <p className="mt-3 text-center">
                    Already have an account? <Link className='text-amber-700 underline' to='/login'>Log in</Link>
                </p>
            </form>
        </div>
    );
};

export default Register;
