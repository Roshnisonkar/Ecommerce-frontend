'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { UserPlus } from 'lucide-react';
import { register as registerUser } from '@/store/slices/authSlice';
import useAuth from '@/hooks/useAuth';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import PasswordInput from '@/components/ui/PasswordInput';
import AuthShell from '@/components/auth/AuthShell';

const PASSWORD_PATTERN = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

export default function RegisterForm() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { isAuthenticated, isLoading } = useAuth();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();

  useEffect(() => {
    if (!isLoading && isAuthenticated) router.replace('/');
  }, [isLoading, isAuthenticated, router]);

  const onSubmit = ({ confirmPassword, phone, ...values }) => {
    dispatch(registerUser(phone ? { ...values, phone } : values))
      .unwrap()
      .then(() => router.push('/'))
      .catch((err) => toast.error(err));
  };

  return (
    <AuthShell maxWidthClass="max-w-md">
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-light text-primary">
        <UserPlus className="h-5 w-5" />
      </span>
      <h1 className="mt-4 font-display text-2xl text-ink">Create an account</h1>
      <p className="mt-1.5 text-sm text-muted">Join Meridian to track orders and save your favorites.</p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-7 space-y-4">
        <Input
          label="Full name"
          autoComplete="name"
          {...register('name', { required: 'Name is required', minLength: { value: 2, message: 'Too short' } })}
          error={errors.name?.message}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Email"
            type="email"
            autoComplete="email"
            {...register('email', { required: 'Email is required' })}
            error={errors.email?.message}
          />
          <Input label="Phone (optional)" type="tel" autoComplete="tel" {...register('phone')} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <PasswordInput
            label="Password"
            autoComplete="new-password"
            {...register('password', {
              required: 'Password is required',
              pattern: {
                value: PASSWORD_PATTERN,
                message: 'Min 8 characters, with an uppercase, lowercase, and number',
              },
            })}
            error={errors.password?.message}
          />
          <PasswordInput
            label="Confirm password"
            autoComplete="new-password"
            {...register('confirmPassword', {
              required: 'Please confirm your password',
              validate: (value) => value === watch('password') || 'Passwords do not match',
            })}
            error={errors.confirmPassword?.message}
          />
        </div>
        <Button type="submit" isLoading={isSubmitting} className="w-full">
          Create account
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        Already have an account?{' '}
        <Link href="/login" className="font-medium text-primary hover:underline underline-offset-4">
          Log in
        </Link>
      </p>
    </AuthShell>
  );
}
