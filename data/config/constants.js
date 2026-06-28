/**
 * Shared constants for PlotDeal data layer.
 * Used by backend and can be referenced during DB migration.
 */

const USER_ROLES = {
  BUYER: 'buyer',
  DEALER: 'dealer',
  ADMIN: 'admin',
};

const PLOT_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
};

const PROPERTY_TYPES = ['residential', 'commercial', 'agricultural', 'industrial'];
const OWNERSHIP_TYPES = ['freehold', 'leasehold', 'cooperative'];
const FACING_OPTIONS = ['north', 'south', 'east', 'west', 'north-east', 'north-west', 'south-east', 'south-west'];
const SIZE_UNITS = ['sqft', 'sqyd', 'acre', 'bigha'];

const INQUIRY_STATUS = {
  OPEN: 'open',
  RESPONDED: 'responded',
  CLOSED: 'closed',
};

const REQUIREMENT_STATUS = {
  OPEN: 'open',
  MATCHED: 'matched',
  CLOSED: 'closed',
};

module.exports = {
  USER_ROLES,
  PLOT_STATUS,
  PROPERTY_TYPES,
  OWNERSHIP_TYPES,
  FACING_OPTIONS,
  SIZE_UNITS,
  INQUIRY_STATUS,
  REQUIREMENT_STATUS,
};
