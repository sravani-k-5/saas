const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Get all products for organization
router.get('/', async (req, res) => {
  try {
    const products = await prisma.product.findMany({
      where: { organizationId: req.organizationId },
      orderBy: { createdAt: 'desc' }
    });
    res.json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// Get single product
router.get('/:id', async (req, res) => {
  try {
    const product = await prisma.product.findFirst({
      where: {
        id: req.params.id,
        organizationId: req.organizationId
      }
    });
    
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    res.json(product);
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({ error: 'Failed to fetch product' });
  }
});

// Create product
router.post('/', async (req, res) => {
  try {
    const { name, sku, description, quantityOnHand, costPrice, sellingPrice, lowStockThreshold } = req.body;
    
    // Validation
    if (!name || !sku) {
      return res.status(400).json({ error: 'Name and SKU are required' });
    }
    
    // Check if SKU already exists in this organization
    const existingSKU = await prisma.product.findUnique({
      where: {
        organizationId_sku: {
          organizationId: req.organizationId,
          sku: sku
        }
      }
    });
    
    if (existingSKU) {
      return res.status(400).json({ error: 'SKU already exists in this organization' });
    }
    
    const product = await prisma.product.create({
      data: {
        organizationId: req.organizationId,
        name,
        sku,
        description: description || null,
        quantityOnHand: parseInt(quantityOnHand) || 0,
        costPrice: costPrice ? parseFloat(costPrice) : null,
        sellingPrice: sellingPrice ? parseFloat(sellingPrice) : null,
        lowStockThreshold: lowStockThreshold ? parseInt(lowStockThreshold) : null
      }
    });
    
    res.status(201).json(product);
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({ error: 'Failed to create product' });
  }
});

// Update product
router.put('/:id', async (req, res) => {
  try {
    const { name, sku, description, quantityOnHand, costPrice, sellingPrice, lowStockThreshold } = req.body;
    
    // Verify product belongs to organization
    const existingProduct = await prisma.product.findFirst({
      where: {
        id: req.params.id,
        organizationId: req.organizationId
      }
    });
    
    if (!existingProduct) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    // Check if new SKU conflicts with another product
    if (sku && sku !== existingProduct.sku) {
      const skuConflict = await prisma.product.findUnique({
        where: {
          organizationId_sku: {
            organizationId: req.organizationId,
            sku: sku
          }
        }
      });
      
      if (skuConflict) {
        return res.status(400).json({ error: 'SKU already exists in this organization' });
      }
    }
    
    const product = await prisma.product.update({
      where: { id: req.params.id },
      data: {
        name: name || existingProduct.name,
        sku: sku || existingProduct.sku,
        description: description !== undefined ? description : existingProduct.description,
        quantityOnHand: quantityOnHand !== undefined ? parseInt(quantityOnHand) : existingProduct.quantityOnHand,
        costPrice: costPrice !== undefined ? (costPrice ? parseFloat(costPrice) : null) : existingProduct.costPrice,
        sellingPrice: sellingPrice !== undefined ? (sellingPrice ? parseFloat(sellingPrice) : null) : existingProduct.sellingPrice,
        lowStockThreshold: lowStockThreshold !== undefined ? (lowStockThreshold ? parseInt(lowStockThreshold) : null) : existingProduct.lowStockThreshold
      }
    });
    
    res.json(product);
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ error: 'Failed to update product' });
  }
});

// Delete product
router.delete('/:id', async (req, res) => {
  try {
    // Verify product belongs to organization
    const existingProduct = await prisma.product.findFirst({
      where: {
        id: req.params.id,
        organizationId: req.organizationId
      }
    });
    
    if (!existingProduct) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    await prisma.product.delete({
      where: { id: req.params.id }
    });
    
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ error: 'Failed to delete product' });
  }
});

module.exports = router;
