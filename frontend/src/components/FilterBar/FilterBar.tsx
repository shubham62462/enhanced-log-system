import React from 'react';
import Input from '../UI/Input';
import Select from '../UI/Select';
import Button from '../UI/Button';
import DateRangePicker from '../DateRangePicker/DateRangePicker';
import { LOG_LEVELS } from '../../utils/constants';
import { Filters, DateRange } from '../../types';

interface FilterBarProps {
  filters: Filters;
  onFiltersChange: (filters: Filters) => void;
  onClearFilters: () => void;
  onAddLog: () => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ filters, onFiltersChange, onClearFilters, onAddLog }) => {
  const handleInputChange = (field: keyof Filters, value: string) => {
    onFiltersChange({ ...filters, [field]: value });
  };

  const handleDateRangeChange = (range: DateRange) => {
    onFiltersChange({
      ...filters,
      timestampStart: range.start,
      timestampEnd: range.end
    });
  };

  return (
    <div className="filter-bar">
      <h3>Filters</h3>
      <div className="filter-grid">
        <Input
          id="message"
          label="Message"
          type="text"
          placeholder="Search message..."
          value={filters.message}
          onChange={(e) => handleInputChange('message', e.target.value)}
        />

        <Select
          id="level"
          label="Level"
          options={LOG_LEVELS}
          value={filters.level}
          onChange={(e) => handleInputChange('level', e.target.value)}
        />

        <Input
          id="resourceId"
          label="Resource ID"
          type="text"
          placeholder="Filter by resource..."
          value={filters.resourceId}
          onChange={(e) => handleInputChange('resourceId', e.target.value)}
        />

        <div className="filter-group">
          <label>Date Range</label>
          <DateRangePicker
            onDateRangeChange={handleDateRangeChange}
            currentRange={{
              start: filters.timestampStart,
              end: filters.timestampEnd
            }}
          />
        </div>
      </div>

      <div className="filter-actions">
        <Button variant="secondary" size="sm" onClick={onClearFilters}>
          Clear Filters
        </Button>
        <Button variant="primary" size="sm" onClick={onAddLog}>
          Add Log
        </Button>
      </div>
    </div>
  );
};

export default FilterBar;
