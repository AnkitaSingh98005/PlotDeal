export function formatPrice(price) {
  if (!price && price !== 0) return '—';
  if (price >= 10000000) {
    return `₹${(price / 10000000).toFixed(2)} Cr`;
  }
  if (price >= 100000) {
    return `₹${(price / 100000).toFixed(2)} L`;
  }
  return `₹${price.toLocaleString('en-IN')}`;
}

export function formatSize(size, unit) {
  if (!size) return '—';
  const unitLabels = { sqft: 'sq.ft', sqyd: 'sq.yd', acre: 'acre', bigha: 'bigha' };
  return `${size} ${unitLabels[unit] || unit}`;
}

export function formatDate(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}
