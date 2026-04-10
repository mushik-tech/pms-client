import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from 'firebase/auth';
import { auth } from '../../firebase/firebase.init';

const googleProvider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const registerUser = (email, password) => {
        setLoading(true);
        return createUserWithEmailAndPassword(auth, email, password)
    }

    const signInUser = (email, password) => {
        setLoading(true);
        return signInWithEmailAndPassword(auth, email, password)
    }

    const signInGoogle = () => {
        setLoading(true);
        return signInWithPopup(auth, googleProvider);
    }

    const logOut = () => {
        setLoading(true);
        return signOut(auth);
    }

    const updateUserProfile = (profile) =>{
        return updateProfile(auth.currentUser, profile)
    }

    // 👉 1. OTP Send korar function
    const sendOtpToEmail = async (email) => {
        setLoading(true);
        try {
            const response = await fetch('http://localhost:3000/api/auth/send-otp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email })
            });
            const data = await response.json();
            setLoading(false);
            return { success: response.ok, data }; 
        } catch (error) {
            setLoading(false);
            return { success: false, error: error.message };
        }
    };

    // 👉 2. OTP Verify ebong Password Reset korar function
    const resetPasswordWithOtp = async (email, otp, newPassword) => {
        setLoading(true);
        try {
            const response = await fetch('http://localhost:3000/api/auth/verify-reset', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, otp, newPassword })
            });
            const data = await response.json();
            setLoading(false);
            return { success: response.ok, data };
        } catch (error) {
            setLoading(false);
            return { success: false, error: error.message };
        }
    };

    const verifyOtpOnly = async (email, otp) => {
        setLoading(true);
        try {
            const response = await fetch('http://localhost:3000/api/auth/verify-otp-only', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, otp })
            });
            const data = await response.json();
            setLoading(false);
            return { success: response.ok, data };
        } catch (error) {
            setLoading(false);
            return { success: false, error: error.message };
        }
    };

    // observe user state
    useEffect(() => {
        const unSubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false);
            console.log(currentUser)
        })
        return () => {
            unSubscribe();
        }
    }, [])

    const authInfo = {
        user,
        loading,
        registerUser,
        signInUser,
        signInGoogle,
        logOut,
        updateUserProfile,
        sendOtpToEmail,
        resetPasswordWithOtp,
        verifyOtpOnly
    }

    return (
        <AuthContext value={authInfo}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;