import React, { useState, useEffect } from 'react';
import { TIME_RANGE_OPTIONS } from '../../utils/constants';
import { DateRange, TimeRangeOption } from '../../types';

interface DateRangePickerProps {
  onDateRangeChange: (range: DateRange) => void;
  currentRange: DateRange;
}

const DateRangePicker: React.FC<DateRangePickerProps> = ({ onDateRangeChange, currentRange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeQuickSelect, setActiveQuickSelect] = useState('');
  const [customStart, setCustomStart] = useState('');
  const [customEnd, setCustomEnd] = useState('');

  const formatDateRange = (start: string, end: string): string => {
    if (!start && !end) return 'Select date range';
    if (activeQuickSelect) return activeQuickSelect;
    if (start && end) {
      const startDate = new Date(start).toLocaleDateString();
      const endDate = new Date(end).toLocaleDateString();
      return `${startDate} - ${endDate}`;
    }
    return 'Custom range';
  };

  const handleQuickSelect = (option: TimeRangeOption) => {
    const now = new Date();
    const start = new Date(now.getTime() - (option.minutes * 60 * 1000));
    
    setActiveQuickSelect(option.label);
    onDateRangeChange({
      start: start.toISOString(),
      end: now.toISOString()
    });
    setIsOpen(false);
  };

  const handleCustomRange = () => {
    if (customStart && customEnd) {
      setActiveQuickSelect('');
      onDateRangeChange({
        start: new Date(customStart).toISOString(),
        end: new Date(customEnd).toISOString()
      });
      setIsOpen(false);
    }
  };

  const clearRange = () => {
    setActiveQuickSelect('');
    setCustomStart('');
    setCustomEnd('');
    onDateRangeChange({ start: '', end: '' });
    setIsOpen(false);
  };

  useEffect(() => {
  const handleClickOutside = (event: MouseEvent) => {
    const target = event.target as HTMLElement | null;
    if (isOpen && target && !target.closest('.date-picker-container')) {
      setIsOpen(false);
    }
  };

  document.addEventListener('mousedown', handleClickOutside);
  return () => document.removeEventListener('mousedown', handleClickOutside);
}, [isOpen]);


  return (
    <div className="date-picker-container">
      <button
        type="button"
        className="date-picker-trigger"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setIsOpen(!isOpen);
        }}
      >
        {formatDateRange(currentRange.start, currentRange.end)}
      </button>
      
      <div className={`date-picker-popup ${isOpen ? '' : 'hidden'}`}>
        <div className="quick-select">
          <div className="quick-select-title">Quick Select</div>
          <div className="quick-select-buttons">
            {TIME_RANGE_OPTIONS.map(option => (
              <button
                key={option.label}
                type="button"
                className={`quick-select-btn ${activeQuickSelect === option.label ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleQuickSelect(option);
                }}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
        
        <div className="custom-date-range">
          <div className="custom-date-title">Custom Range</div>
          <div className="date-range-inputs">
            <input
              type="datetime-local"
              className="form-control"
              placeholder="Start date"
              value={customStart}
              onChange={(e) => setCustomStart(e.target.value)}
              onClick={(e) => e.stopPropagation()}
            />
            <input
              type="datetime-local"
              className="form-control"
              placeholder="End date"
              value={customEnd}
              onChange={(e) => setCustomEnd(e.target.value)}
              onClick={(e) => e.stopPropagation()}
            />
          </div>
          <div style={{display: 'flex', gap: 'var(--space-4)', marginTop: 'var(--space-6)'}}>
            <button
              type="button"
              className="btn btn--primary btn--sm"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                handleCustomRange();
              }}
              disabled={!customStart || !customEnd}
            >
              Apply
            </button>
            <button
              type="button"
              className="btn btn--secondary btn--sm"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                clearRange();
              }}
            >
              Clear
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DateRangePicker;
