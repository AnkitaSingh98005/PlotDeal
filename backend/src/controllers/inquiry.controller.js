const { v4: uuidv4 } = require('uuid');
const dataService = require('../services/data.service');
const { success, error } = require('../utils/response');

async function createInquiry(req, res, next) {
  try {
    const { plotId, message } = req.body;
    if (!plotId || !message?.trim()) {
      return error(res, 'Plot ID and message are required', 400);
    }

    const plot = await dataService.findById('plots', plotId);
    if (!plot) return error(res, 'Plot not found', 404);

    const inquiry = await dataService.create('inquiries', {
      id: `inquiry-${uuidv4().slice(0, 8)}`,
      plotId,
      buyerId: req.user.id,
      dealerId: plot.dealerId,
      message: message.trim(),
      status: 'open',
      response: null,
      createdAt: new Date().toISOString(),
      respondedAt: null,
    });

    return success(res, inquiry, 'Inquiry sent', 201);
  } catch (err) {
    next(err);
  }
}

async function getDealerInquiries(req, res, next) {
  try {
    const inquiries = await dataService.findAll(
      'inquiries',
      (i) => i.dealerId === req.params.dealerId
    );

    const enriched = await Promise.all(
      inquiries.map(async (inquiry) => {
        const plot = await dataService.findById('plots', inquiry.plotId);
        const buyer = await dataService.findById('users', inquiry.buyerId);
        return {
          ...inquiry,
          plot: plot ? { id: plot.id, title: plot.title, price: plot.price } : null,
          buyer: buyer ? { id: buyer.id, name: buyer.name, phone: buyer.phone } : null,
        };
      })
    );

    return success(res, enriched, 'Inquiries fetched');
  } catch (err) {
    next(err);
  }
}

async function respondToInquiry(req, res, next) {
  try {
    const inquiry = await dataService.findById('inquiries', req.params.id);
    if (!inquiry) return error(res, 'Inquiry not found', 404);

    const dealer = await dataService.findOne('dealers', (d) => d.userId === req.user.id);
    if (!dealer || inquiry.dealerId !== dealer.id) {
      return error(res, 'Not authorized', 403);
    }

    const updated = await dataService.update('inquiries', req.params.id, {
      response: req.body.response,
      status: 'responded',
      respondedAt: new Date().toISOString(),
    });

    return success(res, updated, 'Response sent');
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createInquiry,
  getDealerInquiries,
  respondToInquiry,
};
