// Общие стили для форм части 6.
export const inputStyle = (hasError) => ({
  width: '100%',
  padding: 10,
  borderRadius: 8,
  border: `1px solid ${hasError ? '#ef4444' : '#ddd'}`,
  fontSize: 14,
});

export const errorStyle = { color: '#ef4444', fontSize: 13, margin: '4px 0 0' };

export const labelStyle = { display: 'block', marginBottom: 4, fontSize: 14 };

export const primaryButton = (enabled = true) => ({
  padding: 12,
  background: enabled ? '#3b82f6' : '#9ca3af',
  color: 'white',
  border: 'none',
  borderRadius: 8,
  fontSize: 15,
  fontWeight: 600,
  cursor: enabled ? 'pointer' : 'not-allowed',
});

export const secondaryButton = {
  padding: 12,
  background: 'white',
  color: '#374151',
  border: '1px solid #ddd',
  borderRadius: 8,
  fontSize: 15,
  cursor: 'pointer',
};
