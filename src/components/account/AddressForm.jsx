'use client';

import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import usersService from '@/services/users';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';

export default function AddressForm({ address, onSuccess, onCancel }) {
  const isEdit = Boolean(address);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      label: address?.label || 'home',
      fullName: address?.fullName || '',
      phone: address?.phone || '',
      line1: address?.line1 || '',
      line2: address?.line2 || '',
      city: address?.city || '',
      state: address?.state || '',
      postalCode: address?.postalCode || '',
      country: address?.country || 'India',
      isDefault: address?.isDefault || false,
    },
  });

  const onSubmit = async (values) => {
    try {
      const { data } = isEdit
        ? await usersService.updateAddress(address._id, values)
        : await usersService.createAddress(values);
      onSuccess(data.data.address);
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Could not save address.');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="Full name"
          {...register('fullName', { required: 'Required', minLength: 2 })}
          error={errors.fullName?.message}
        />
        <Input
          label="Phone"
          {...register('phone', { required: 'Required', minLength: 6 })}
          error={errors.phone?.message}
        />
      </div>
      <Input label="Address line 1" {...register('line1', { required: 'Required' })} error={errors.line1?.message} />
      <Input label="Address line 2 (optional)" {...register('line2')} />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Input label="City" {...register('city', { required: 'Required' })} error={errors.city?.message} />
        <Input label="State" {...register('state', { required: 'Required' })} error={errors.state?.message} />
        <Input
          label="Postal code"
          {...register('postalCode', { required: 'Required' })}
          error={errors.postalCode?.message}
        />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input label="Country" {...register('country', { required: 'Required' })} error={errors.country?.message} />
        <Select label="Type" {...register('label')}>
          <option value="home">Home</option>
          <option value="work">Work</option>
          <option value="other">Other</option>
        </Select>
      </div>
      <label className="flex items-center gap-2 text-sm text-ink">
        <input type="checkbox" className="h-4 w-4 rounded border-border" {...register('isDefault')} />
        Set as default address
      </label>
      <div className="flex items-center justify-end gap-3 pt-2">
        <Button type="button" variant="ghost" onClick={onCancel} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button type="submit" isLoading={isSubmitting}>
          {isEdit ? 'Save changes' : 'Add address'}
        </Button>
      </div>
    </form>
  );
}
