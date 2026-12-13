export const formatCurrency = (amount = 0) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);

export const formatDate = (date, options = { dateStyle: 'medium' }) =>
  new Intl.DateTimeFormat('en-IN', options).format(new Date(date));

export const formatDateTime = (date) =>
  new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(date));

export const truncate = (text = '', length = 100) =>
  text.length > length ? `${text.slice(0, length).trim()}…` : text;

export const cx = (...classes) => classes.filter(Boolean).join(' ');
