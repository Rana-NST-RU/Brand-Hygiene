import React, { useEffect } from 'react';

const ICONS = {
  success: '✓',
  error: '✕',
  info: 'ℹ',
  warning: '⚠',
};

const StatusMessage = ({ type = 'info', message, onDismiss, autoDismiss = 5000 }) => {
  useEffect(() => {
    if (!autoDismiss || !onDismiss) return;
    const timer = setTimeout(onDismiss, autoDismiss);
    return () => clearTimeout(timer);
  }, [autoDismiss, onDismiss]);

  if (!message) return null;

  return (
    <div className={`status-message ${type}`} role="alert">
      <span className="status-icon">{ICONS[type]}</span>
      <span>{message}</span>
      {onDismiss && (
        <button className="status-dismiss" onClick={onDismiss} aria-label="Dismiss">
          ×
        </button>
      )}
    </div>
  );
};

export default StatusMessage;
