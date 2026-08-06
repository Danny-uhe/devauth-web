import { useState } from 'react';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import {
  changePassword,
  forgotPassword,
  sendVerificationCode,
  verifyUser,
} from '../services/auth.service';

// ✅ useAuth — reads from real AuthContext
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}

// useChangePassword hook
export function useChangePassword() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [Success, setSuccess] = useState('');

  const submit = async (oldPassword: string, newPassword: string) => {
    setIsLoading(true);
    setError('');
    setSuccess('');
    try {
      await changePassword(oldPassword, newPassword);
      setSuccess('Password changed successfully');
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Failed to change password.');
    } finally {
      setIsLoading(false);
    }
  };

  return { submit, isLoading, error, Success };
}

// useForgottenPassword hook
export function useForgottenPassword() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const submit = async (email: string) => {
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      await forgotPassword(email);
      setSuccess('Reset code sent! Check your email.');
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Failed to send reset code.');
    } finally {
      setLoading(false);
    }
  };

  return { submit, loading, error, success };
}

// useVerifyUser hook
export function useVerifyUser() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [codeSent, setCodeSent] = useState(false);

  const sendCode = async (email: string) => {
    setLoading(true);
    setError('');
    try {
      await sendVerificationCode(email);
      setCodeSent(true);
      setSuccess(
        'Verification code sent! Check your terminal for the test code.',
      );
    } catch (e: unknown) {
      console.error('Send code error:', e);
      setError(e instanceof Error ? e.message : 'Failed to send code.');
    } finally {
      setLoading(false);
    }
  };

  const verify = async (email: string, code: string) => {
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await verifyUser(email, code);
      setSuccess('Account verified successfully!');
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Verification failed.');
    } finally {
      setLoading(false);
    }
  };

  return { sendCode, verify, codeSent, loading, error, success };
}
