const { v4: uuidv4 } = require('uuid');
const dataService = require('../services/data.service');
const { success, error } = require('../utils/response');

async function createRequirement(req, res, next) {
  try {
    const { title, description, city, area, minBudget, maxBudget, minSize, maxSize, unit, propertyType, facing } = req.body;
    if (!title?.trim() || !city?.trim()) {
      return error(res, 'Title and city are required', 400);
    }

    const requirement = await dataService.create('requirements', {
      id: `req-${uuidv4().slice(0, 8)}`,
      buyerId: req.user.id,
      title: title.trim(),
      description: description || '',
      city,
      area: area || '',
      minBudget: minBudget || 0,
      maxBudget: maxBudget || 0,
      minSize: minSize || 0,
      maxSize: maxSize || 0,
      unit: unit || 'sqyd',
      propertyType: propertyType || 'residential',
      facing: facing || null,
      status: 'open',
      responses: [],
      createdAt: new Date().toISOString(),
    });

    return success(res, requirement, 'Requirement posted', 201);
  } catch (err) {
    next(err);
  }
}

async function getRequirements(req, res, next) {
  try {
    const requirements = await dataService.findAll('requirements');
    return success(res, requirements, 'Requirements fetched');
  } catch (err) {
    next(err);
  }
}

async function respondToRequirement(req, res, next) {
  try {
    const requirement = await dataService.findById('requirements', req.params.id);
    if (!requirement) return error(res, 'Requirement not found', 404);

    const dealer = await dataService.findOne('dealers', (d) => d.userId === req.user.id);
    if (!dealer) return error(res, 'Dealer profile not found', 404);

    const responses = [
      ...(requirement.responses || []),
      {
        dealerId: dealer.id,
        message: req.body.message,
        createdAt: new Date().toISOString(),
      },
    ];

    const updated = await dataService.update('requirements', req.params.id, { responses });
    return success(res, updated, 'Response added');
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createRequirement,
  getRequirements,
  respondToRequirement,
};
