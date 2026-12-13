'use client';

import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import jobsService from '@/services/jobs';
import { extractErrorMessage } from '@/services/api';
import Input from '@/components/ui/Input';
import Textarea from '@/components/ui/Textarea';
import Button from '@/components/ui/Button';

export default function JobApplicationForm({ job, onSuccess, onCancel }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (values) => {
    const formData = new FormData();
    formData.append('name', values.name);
    formData.append('email', values.email);
    if (values.phone) formData.append('phone', values.phone);
    if (values.coverNote) formData.append('coverNote', values.coverNote);
    formData.append('resume', values.resume[0]);

    try {
      await jobsService.apply(job._id, formData);
      onSuccess();
    } catch (err) {
      toast.error(extractErrorMessage(err));
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <p className="text-sm text-muted">
        {job.department} &middot; {job.location}
      </p>

      <Input
        label="Full name"
        {...register('name', { required: 'Name is required', minLength: { value: 2, message: 'Too short' } })}
        error={errors.name?.message}
      />
      <Input
        label="Email"
        type="email"
        {...register('email', { required: 'Email is required' })}
        error={errors.email?.message}
      />
      <Input label="Phone (optional)" type="tel" {...register('phone')} />

      <div>
        <label htmlFor="resume" className="label">
          Resume (PDF, DOC or DOCX)
        </label>
        <input
          id="resume"
          type="file"
          accept=".pdf,.doc,.docx"
          className="input"
          {...register('resume', { required: 'A resume is required' })}
        />
        {errors.resume && <p className="field-error">{errors.resume.message}</p>}
      </div>

      <Textarea
        label="Cover note (optional)"
        rows={4}
        placeholder="Anything you'd like us to know?"
        {...register('coverNote', { maxLength: { value: 2000, message: 'Keep it under 2000 characters' } })}
        error={errors.coverNote?.message}
      />

      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="ghost" onClick={onCancel} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button type="submit" isLoading={isSubmitting}>
          Submit application
        </Button>
      </div>
    </form>
  );
}
