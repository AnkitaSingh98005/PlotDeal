const { v4: uuidv4 } = require('uuid');
const dataService = require('./data.service');

function matchesSearch(plot, query) {
  if (!query) return true;
  const q = query.toLowerCase();
  const fields = [
    plot.title,
    plot.city,
    plot.area,
    plot.village,
    plot.landmark,
    plot.address,
    plot.description,
  ];
  return fields.some((f) => f && f.toLowerCase().includes(q));
}

function applyFilters(plots, filters) {
  return plots.filter((plot) => {
    if (filters.status && plot.status !== filters.status) return false;
    if (filters.dealerId && plot.dealerId !== filters.dealerId) return false;

    if (filters.search && !matchesSearch(plot, filters.search)) return false;
    if (filters.city && !plot.city?.toLowerCase().includes(filters.city.toLowerCase())) return false;
    if (filters.area && !plot.area?.toLowerCase().includes(filters.area.toLowerCase())) return false;

    if (filters.minPrice && plot.price < Number(filters.minPrice)) return false;
    if (filters.maxPrice && plot.price > Number(filters.maxPrice)) return false;
    if (filters.minSize && plot.size < Number(filters.minSize)) return false;
    if (filters.maxSize && plot.size > Number(filters.maxSize)) return false;

    if (filters.facing && plot.facing !== filters.facing) return false;
    if (filters.roadWidth && plot.roadWidth < Number(filters.roadWidth)) return false;
    if (filters.propertyType && plot.propertyType !== filters.propertyType) return false;
    if (filters.isVerified !== undefined && plot.isVerified !== (filters.isVerified === 'true')) return false;

    return true;
  });
}

async function getPlots(filters = {}) {
  const showAll = filters.includePending === 'true';
  let plots = await dataService.findAll('plots', (p) =>
    showAll ? true : p.status === 'approved'
  );
  return applyFilters(plots, filters);
}

async function getPlotById(id) {
  return dataService.findById('plots', id);
}

async function createPlot(dealerId, plotData) {
  const plot = await dataService.create('plots', {
    id: `plot-${uuidv4().slice(0, 8)}`,
    ...plotData,
    dealerId,
    isVerified: false,
    status: 'pending',
    createdAt: new Date().toISOString(),
  });

  const dealer = await dataService.findById('dealers', dealerId);
  if (dealer) {
    await dataService.update('dealers', dealerId, {
      totalListings: (dealer.totalListings || 0) + 1,
    });
  }

  return plot;
}

async function updatePlot(id, dealerId, updates, isAdmin = false) {
  const plot = await dataService.findById('plots', id);
  if (!plot) return null;
  if (!isAdmin && plot.dealerId !== dealerId) {
    const err = new Error('Not authorized to update this plot');
    err.statusCode = 403;
    throw err;
  }

  const allowed = [
    'title', 'description', 'price', 'size', 'unit', 'city', 'area', 'village',
    'landmark', 'address', 'latitude', 'longitude', 'facing', 'roadWidth',
    'propertyType', 'ownershipType', 'documentsAvailable', 'images',
  ];
  const filtered = {};
  allowed.forEach((key) => {
    if (updates[key] !== undefined) filtered[key] = updates[key];
  });

  return dataService.update('plots', id, filtered);
}

async function deletePlot(id, dealerId, isAdmin = false) {
  const plot = await dataService.findById('plots', id);
  if (!plot) return false;
  if (!isAdmin && plot.dealerId !== dealerId) {
    const err = new Error('Not authorized to delete this plot');
    err.statusCode = 403;
    throw err;
  }
  return dataService.delete('plots', id);
}

module.exports = {
  getPlots,
  getPlotById,
  createPlot,
  updatePlot,
  deletePlot,
};
