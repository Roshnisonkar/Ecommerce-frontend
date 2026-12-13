import { forwardRef } from 'react';
import { cx } from '@/lib/format';

const Textarea = forwardRef(({ label, error, className, id, rows = 4, ...props }, ref) => {
  const inputId = id || props.name;
  return (
    <div className={className}>
      {label && (
        <label htmlFor={inputId} className="label">
          {label}
        </label>
      )}
      <textarea
        id={inputId}
        ref={ref}
        rows={rows}
        className={cx('input resize-none', error && 'border-error focus:border-error focus:ring-error')}
        {...props}
      />
      {error && <p className="field-error">{error}</p>}
    </div>
  );
});

Textarea.displayName = 'Textarea';
export default Textarea;
