const express = require('express');
const cors = require('cors');
const { corsOrigin } = require('./config/env');
const { errorHandler, notFound } = require('./middlewares/error.middleware');

const authRoutes = require('./routes/auth.routes');
const plotRoutes = require('./routes/plot.routes');
const dealerRoutes = require('./routes/dealer.routes');
const inquiryRoutes = require('./routes/inquiry.routes');
const requirementRoutes = require('./routes/requirement.routes');
const favoriteRoutes = require('./routes/favorite.routes');
const adminRoutes = require('./routes/admin.routes');

const app = express();

app.use(cors({ origin: corsOrigin }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'PlotDeal API is running' });
});

app.use('/api/auth', authRoutes);
app.use('/api/plots', plotRoutes);
app.use('/api/dealers', dealerRoutes);
app.use('/api/inquiries', inquiryRoutes);
app.use('/api/requirements', requirementRoutes);
app.use('/api/favorites', favoriteRoutes);
app.use('/api/admin', adminRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
