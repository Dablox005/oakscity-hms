'use client';

import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { AiFillGithub } from 'react-icons/ai';
import { FcGoogle } from 'react-icons/fc';
import { signIn, useSession } from 'next-auth/react';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

const defaultFormData = { email: '', name: '', password: '' };

const Auth = () => {
  const [formData, setFormData] = useState(defaultFormData);
  // 1. Destructure the 'update' function from useSession
  const { data: session, update } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (session) router.push('/');
  }, [router, session]);

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSocialLogin = async (provider: 'github' | 'google') => {
    try {
      await signIn(provider, { callbackUrl: '/' });
    } catch (error) {
      toast.error("Something went wrong with social login");
    }
  };

  // 2. UPDATED FUNCTION
  const handleCredentialsLogin = async () => {
    try {
      const result = await signIn('credentials', {
        redirect: false,
        email: formData.email,
        password: formData.password,
      });

      if (result?.error) {
        toast.error(result.error || "Invalid credentials");
      } else {
        // Force session update so the app knows the user is logged in immediately
        await update(); 
        toast.success("Signed in successfully!");
        
        // Use router.push for smooth navigation
        router.push('/'); 
      }
    } catch (error) {
      toast.error("Something went wrong");
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error(await response.text());

      toast.success('Account created! Logging you in...');
      await handleCredentialsLogin();
    } catch (error: any) {
      toast.error(error.message || "Something went wrong");
    }
  };

  return (
    <section className='container mx-auto'>
      <div className='p-6 space-y-4 md:space-y-6 sm:p-8 w-80 md:w-[70%] mx-auto'>
        <h1 className='text-xl font-bold'>Create an account</h1>
        
        <div className='flex gap-4'>
          <AiFillGithub onClick={() => handleSocialLogin('github')} className='text-4xl cursor-pointer' />
          <FcGoogle onClick={() => handleSocialLogin('google')} className='text-4xl cursor-pointer' />
        </div>

        <form onSubmit={handleSubmit} className='space-y-4'>
          <input type='email' name='email' placeholder='Email' required onChange={handleInputChange} value={formData.email} className='border w-full p-2' />
          <input type='text' name='name' placeholder='Name' required onChange={handleInputChange} value={formData.name} className='border w-full p-2' />
          <input type='password' name='password' placeholder='Password' required onChange={handleInputChange} value={formData.password} className='border w-full p-2' />
          <button type='submit' className='w-full bg-blue-600 text-white p-2'>Sign Up</button>
        </form>

        <button type="button" onClick={handleCredentialsLogin} className='text-blue-600'>Log In</button>
      </div>
    </section>
  );
};

export default Auth;