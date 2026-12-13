'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { LogIn } from 'lucide-react';
import { login } from '@/store/slices/authSlice';
import useAuth from '@/hooks/useAuth';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import PasswordInput from '@/components/ui/PasswordInput';
import AuthShell from '@/components/auth/AuthShell';

export default function LoginForm() {
  const router = useRouter();
  const dispatch = useDispatch();
  const searchParams = useSearchParams();
  const { isAuthenticated, isLoading } = useAuth();
  const redirectTo = searchParams.get('redirect') || '/';

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  useEffect(() => {
    if (!isLoading && isAuthenticated) router.replace(redirectTo);
  }, [isLoading, isAuthenticated, redirectTo, router]);

  const onSubmit = (values) => {
    dispatch(login(values))
      .unwrap()
      .then(() => router.push(redirectTo))
      .catch((err) => toast.error(err));
  };

  return (
    <AuthShell>
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-light text-primary">
        <LogIn className="h-5 w-5" />
      </span>
      <h1 className="mt-4 font-display text-2xl text-ink">Welcome back</h1>
      <p className="mt-1.5 text-sm text-muted">Log in to pick up right where you left off.</p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-7 space-y-4">
        <Input
          label="Email"
          type="email"
          autoComplete="email"
          {...register('email', { required: 'Email is required' })}
          error={errors.email?.message}
        />
        <PasswordInput
          label="Password"
          autoComplete="current-password"
          {...register('password', { required: 'Password is required' })}
          error={errors.password?.message}
        />
        <Button type="submit" isLoading={isSubmitting} className="w-full">
          Log in
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        Don't have an account?{' '}
        <Link href="/register" className="font-medium text-primary hover:underline underline-offset-4">
          Create one
        </Link>
      </p>
    </AuthShell>
  );
}
