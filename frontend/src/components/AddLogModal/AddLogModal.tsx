import React, { useState, useEffect } from 'react';
import Button from '../UI/Button';
import Input from '../UI/Input';
import Select from '../UI/Select';
import { LOG_LEVELS } from '../../utils/constants';
import { Log } from '../../types';

interface AddLogModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (logData: Omit<Log, 'id'>) => Promise<void>;
  isSubmitting: boolean;
}

const AddLogModal: React.FC<AddLogModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  isSubmitting
}) => {
  const [formData, setFormData] = useState<Omit<Log, 'id' | 'metadata'>>({
    level: '',
    message: '',
    resourceId: '',
    timestamp: '',
    traceId: '',
    spanId: '',
    commit: ''
  });

  const [metadataInput, setMetadataInput] = useState('');
  const [errors, setErrors] = useState<
    Partial<Record<keyof Log, string>> & { submit?: string }
  >({});

  useEffect(() => {
    if (isOpen && !formData.timestamp) {
      const now = new Date();
      const localDateTime = new Date(
        now.getTime() - now.getTimezoneOffset() * 60000
      )
        .toISOString()
        .slice(0, 16);
      setFormData(prev => ({ ...prev, timestamp: localDateTime }));
    }
  }, [isOpen]);

  const resetForm = () => {
    const now = new Date();
    const localDateTime = new Date(
      now.getTime() - now.getTimezoneOffset() * 60000
    )
      .toISOString()
      .slice(0, 16);

    setFormData({
      level: '',
      message: '',
      resourceId: '',
      timestamp: localDateTime,
      traceId: '',
      spanId: '',
      commit: ''
    });
    setMetadataInput('');
    setErrors({});
  };

  const handleInputChange = (
    field: keyof Omit<Log, 'id' | 'metadata'>,
    value: string
  ) => {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  const handleMetadataChange = (value: string) => {
    setMetadataInput(value);
    if (errors.metadata) {
      setErrors({ ...errors, metadata: '' });
    }
  };

  const validateForm = (): Partial<Record<keyof Log, string>> => {
    const newErrors: Partial<Record<keyof Log, string>> = {};

    if (!formData.level) newErrors.level = 'Level is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    if (!formData.resourceId.trim())
      newErrors.resourceId = 'Resource ID is required';
    if (!formData.traceId.trim()) newErrors.traceId = 'Trace ID is required';
    if (!formData.spanId.trim()) newErrors.spanId = 'Span ID is required';
    if (!formData.commit.trim()) newErrors.commit = 'Commit is required';

    if (metadataInput.trim()) {
      try {
        JSON.parse(metadataInput);
      } catch {
        newErrors.metadata = 'Invalid JSON format';
      }
    }

    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    let parsedMetadata = {};
    if (metadataInput.trim()) {
      parsedMetadata = JSON.parse(metadataInput);
    }

    try {
      const logData: Omit<Log, 'id'> = {
        ...formData,
        metadata: parsedMetadata,
        timestamp: formData.timestamp
          ? new Date(formData.timestamp).toISOString()
          : new Date().toISOString()
      };

      await onSubmit(logData);
      resetForm();
      onClose();
    } catch (error) {
      setErrors({ submit: 'Failed to add log. Please try again.' });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">Add New Log</h3>
          <button type="button" className="modal-close" onClick={onClose}>
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {errors.submit && (
            <div className="error-message">{errors.submit}</div>
          )}

          <div className="form-grid">
            <Select
              id="level"
              label="Level *"
              options={LOG_LEVELS.slice(1)}
              value={formData.level}
              onChange={(e) => handleInputChange('level', e.target.value)}
              error={errors.level}
            />

            <div className="form-group">
              <label className="form-label">Message *</label>
              <textarea
                className="form-control"
                rows={3}
                placeholder="Log message..."
                value={formData.message}
                onChange={(e) => handleInputChange('message', e.target.value)}
              />
              {errors.message && <div className="error-message">{errors.message}</div>}
            </div>

            <div className="form-grid-2col">
              <Input
                id="resourceId"
                label="Resource ID *"
                type="text"
                placeholder="e.g., server-1234"
                value={formData.resourceId}
                onChange={(e) => handleInputChange('resourceId', e.target.value)}
                error={errors.resourceId}
              />

              <Input
                id="timestamp"
                label="Timestamp"
                type="datetime-local"
                value={formData.timestamp}
                onChange={(e) => handleInputChange('timestamp', e.target.value)}
              />
            </div>

            <div className="form-grid-2col">
              <Input
                id="traceId"
                label="Trace ID *"
                type="text"
                placeholder="e.g., abc-xyz-123"
                value={formData.traceId}
                onChange={(e) => handleInputChange('traceId', e.target.value)}
                error={errors.traceId}
              />

              <Input
                id="spanId"
                label="Span ID *"
                type="text"
                placeholder="e.g., span-456"
                value={formData.spanId}
                onChange={(e) => handleInputChange('spanId', e.target.value)}
                error={errors.spanId}
              />
            </div>

            <Input
              id="commit"
              label="Commit *"
              type="text"
              placeholder="e.g., 5e5342f"
              value={formData.commit}
              onChange={(e) => handleInputChange('commit', e.target.value)}
              error={errors.commit}
            />

            <div className="form-group">
              <label className="form-label">Metadata (JSON)</label>
              <textarea
                className="form-control"
                rows={4}
                placeholder='{"key": "value"}'
                value={metadataInput}
                onChange={(e) => handleMetadataChange(e.target.value)}
              />
              {errors.metadata && (
                <div className="error-message">{errors.metadata}</div>
              )}
            </div>
          </div>

          <div className="form-actions">
            <Button
              type="button"
              variant="secondary"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Adding...' : 'Add Log'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddLogModal;
