export const STATUS_BADGE = {
  placed: 'badge-info',
  confirmed: 'badge-info',
  processing: 'badge-info',
  shipped: 'badge-accent',
  out_for_delivery: 'badge-accent',
  delivered: 'badge-success',
  cancelled: 'badge-error',
  returned: 'badge-error',
};

export const PAYMENT_BADGE = {
  paid: 'badge-success',
  pending: 'badge-warning',
  failed: 'badge-error',
  refunded: 'badge-muted',
  partially_refunded: 'badge-muted',
};

export const formatStatusLabel = (value = '') => value.replace(/_/g, ' ');
