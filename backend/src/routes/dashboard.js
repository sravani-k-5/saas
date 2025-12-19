const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Get dashboard data
router.get('/', async (req, res) => {
  try {
    const organization = await prisma.organization.findUnique({
      where: { id: req.organizationId }
    });
    
    const products = await prisma.product.findMany({
      where: { organizationId: req.organizationId }
    });
    
    const totalProducts = products.length;
    const totalQuantity = products.reduce((sum, p) => sum + p.quantityOnHand, 0);
    
    // Get low stock items
    const defaultThreshold = organization?.defaultLowStockThreshold || 5;
    const lowStockItems = products.filter(p => {
      const threshold = p.lowStockThreshold !== null ? p.lowStockThreshold : defaultThreshold;
      return p.quantityOnHand <= threshold;
    });
    
    res.json({
      totalProducts,
      totalQuantity,
      lowStockItems,
      defaultLowStockThreshold: defaultThreshold
    });
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    res.status(500).json({ error: 'Failed to fetch dashboard data' });
  }
});

module.exports = router;
