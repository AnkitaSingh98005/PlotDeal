export function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

export function validatePhone(phone) {
  return /^[6-9]\d{9}$/.test(phone);
}

export function validatePassword(password) {
  return password && password.length >= 6;
}

export function validateRequired(value, fieldName) {
  if (!value?.trim()) return `${fieldName} is required`;
  return null;
}
