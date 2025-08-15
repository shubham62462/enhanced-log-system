import React, { SelectHTMLAttributes } from 'react';
import { LogLevelOption } from '../../types';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options?: LogLevelOption[];
}

const Select: React.FC<SelectProps> = ({ 
  label, 
  error, 
  options = [], 
  className = '', 
  id,
  ...props 
}) => {
  return (
    <div className="form-group">
      {label && (
        <label htmlFor={id} className="form-label">
          {label}
        </label>
      )}
      <select
        id={id}
        className={`form-control ${className}`}
        {...props}
      >
        {options.map((option: any) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <div className="error-message">{error}</div>}
    </div>
  );
};

export default Select;
