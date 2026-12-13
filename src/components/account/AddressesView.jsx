'use client';

import { useEffect, useState } from 'react';
import { MapPin, Pencil, Plus, Star, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import usersService from '@/services/users';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import { EmptyState, ErrorState } from '@/components/ui/States';
import { cx } from '@/lib/format';
import AddressForm from './AddressForm';

export default function AddressesView() {
  const [addresses, setAddresses] = useState([]);
  const [status, setStatus] = useState('loading');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [settingDefaultId, setSettingDefaultId] = useState(null);

  const load = () => {
    setStatus('loading');
    usersService
      .listAddresses()
      .then((res) => {
        setAddresses(res.data.data.addresses);
        setStatus('succeeded');
      })
      .catch(() => setStatus('failed'));
  };

  useEffect(load, []);

  const openCreate = () => {
    setEditingAddress(null);
    setIsFormOpen(true);
  };

  const openEdit = (address) => {
    setEditingAddress(address);
    setIsFormOpen(true);
  };

  const handleFormSuccess = () => {
    toast.success(editingAddress ? 'Address updated.' : 'Address added.');
    setIsFormOpen(false);
    load();
  };

  const handleDelete = async (address) => {
    if (!window.confirm(`Remove the address for ${address.fullName}?`)) return;
    setDeletingId(address._id);
    try {
      await usersService.deleteAddress(address._id);
      toast.success('Address removed.');
      load();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Could not remove address.');
    } finally {
      setDeletingId(null);
    }
  };

  const handleSetDefault = async (address) => {
    setSettingDefaultId(address._id);
    try {
      await usersService.setDefaultAddress(address._id);
      load();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Could not update default address.');
    } finally {
      setSettingDefaultId(null);
    }
  };

  if (status === 'failed') {
    return <ErrorState title="Couldn't load your addresses" onRetry={load} />;
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-lg text-ink">Manage addresses</h2>
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4" />
          Add new address
        </Button>
      </div>

      {status === 'loading' ? (
        <div className="space-y-3">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="skeleton h-32 w-full rounded-lg" />
          ))}
        </div>
      ) : addresses.length === 0 ? (
        <EmptyState
          icon="package"
          title="No saved addresses"
          description="Add an address to speed up checkout next time."
          actionLabel="Add new address"
          onAction={openCreate}
        />
      ) : (
        <ul className="space-y-3">
          {addresses.map((address) => (
            <li
              key={address._id}
              className={cx(
                'rounded-lg border p-5',
                address.isDefault ? 'border-primary bg-accent-light/30' : 'border-border bg-surface'
              )}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted" strokeWidth={1.5} />
                  <div className="text-sm">
                    <p className="flex flex-wrap items-center gap-2 font-medium text-ink">
                      {address.fullName}
                      <span className="badge-muted capitalize">{address.label}</span>
                      {address.isDefault && <span className="badge-accent">Default</span>}
                    </p>
                    <p className="mt-1 text-muted">{address.phone}</p>
                    <p className="mt-1 text-muted">
                      {address.line1}
                      {address.line2 ? `, ${address.line2}` : ''}, {address.city}, {address.state}{' '}
                      {address.postalCode}, {address.country}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  {!address.isDefault && (
                    <button
                      onClick={() => handleSetDefault(address)}
                      disabled={settingDefaultId === address._id}
                      className="rounded-md p-1.5 text-muted hover:bg-ink/5 hover:text-ink"
                      aria-label="Set as default"
                      title="Set as default"
                    >
                      <Star className="h-4 w-4" />
                    </button>
                  )}
                  <button
                    onClick={() => openEdit(address)}
                    className="rounded-md p-1.5 text-muted hover:bg-ink/5 hover:text-ink"
                    aria-label="Edit address"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(address)}
                    disabled={deletingId === address._id}
                    className="rounded-md p-1.5 text-muted hover:bg-error/10 hover:text-error"
                    aria-label="Delete address"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      <Modal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title={editingAddress ? 'Edit address' : 'Add new address'}
        size="md"
      >
        <AddressForm
          address={editingAddress}
          onSuccess={handleFormSuccess}
          onCancel={() => setIsFormOpen(false)}
        />
      </Modal>
    </div>
  );
}
