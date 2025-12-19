const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Get settings
router.get('/', async (req, res) => {
  try {
    let settings = await prisma.setting.findUnique({
      where: { organizationId: req.organizationId }
    });
    
    if (!settings) {
      settings = await prisma.setting.create({
        data: {
          organizationId: req.organizationId,
          defaultLowStockThreshold: 5
        }
      });
    }
    
    res.json(settings);
  } catch (error) {
    console.error('Error fetching settings:', error);
    res.status(500).json({ error: 'Failed to fetch settings' });
  }
});

// Update settings
router.put('/', async (req, res) => {
  try {
    const { defaultLowStockThreshold } = req.body;
    
    if (defaultLowStockThreshold === undefined) {
      return res.status(400).json({ error: 'defaultLowStockThreshold is required' });
    }
    
    const settings = await prisma.setting.upsert({
      where: { organizationId: req.organizationId },
      update: {
        defaultLowStockThreshold: parseInt(defaultLowStockThreshold)
      },
      create: {
        organizationId: req.organizationId,
        defaultLowStockThreshold: parseInt(defaultLowStockThreshold)
      }
    });
    
    // Also update organization default
    await prisma.organization.update({
      where: { id: req.organizationId },
      data: { defaultLowStockThreshold: parseInt(defaultLowStockThreshold) }
    });
    
    res.json(settings);
  } catch (error) {
    console.error('Error updating settings:', error);
    res.status(500).json({ error: 'Failed to update settings' });
  }
});

module.exports = router;
