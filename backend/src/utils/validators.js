function validateRegister(body) {
  const errors = [];
  if (!body.name?.trim()) errors.push('Name is required');
  if (!body.email?.trim()) errors.push('Email is required');
  if (!body.password || body.password.length < 6) errors.push('Password must be at least 6 characters');
  if (!body.phone?.trim()) errors.push('Phone is required');
  if (body.role && !['buyer', 'dealer', 'admin'].includes(body.role)) {
    errors.push('Invalid role');
  }
  return errors;
}

function validateLogin(body) {
  const errors = [];
  if (!body.email?.trim()) errors.push('Email is required');
  if (!body.password) errors.push('Password is required');
  return errors;
}

function validatePlot(body, isUpdate = false) {
  const errors = [];
  if (!isUpdate) {
    if (!body.title?.trim()) errors.push('Title is required');
    if (!body.price) errors.push('Price is required');
    if (!body.size) errors.push('Size is required');
    if (!body.city?.trim()) errors.push('City is required');
  }
  return errors;
}

module.exports = {
  validateRegister,
  validateLogin,
  validatePlot,
};
