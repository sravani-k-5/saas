const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  try {
    // Delete existing test data
    await prisma.user.deleteMany({});
    await prisma.organization.deleteMany({});

    // Create an organization
    const org = await prisma.organization.create({
      data: {
        name: 'Demo Store',
        defaultLowStockThreshold: 5
      }
    });

    // Hash password
    const hashedPassword = await bcrypt.hash('password123', 10);

    // Create a test user
    const user = await prisma.user.create({
      data: {
        email: 'demo@example.com',
        password: hashedPassword,
        organizationId: org.id
      }
    });

    // Create some test products
    await prisma.product.create({
      data: {
        organizationId: org.id,
        name: 'Laptop',
        sku: 'LAPTOP-001',
        description: 'High-performance laptop',
        quantityOnHand: 15,
        costPrice: 600,
        sellingPrice: 999.99,
        lowStockThreshold: 5
      }
    });

    await prisma.product.create({
      data: {
        organizationId: org.id,
        name: 'Mouse',
        sku: 'MOUSE-001',
        description: 'Wireless mouse',
        quantityOnHand: 2,
        costPrice: 10,
        sellingPrice: 25.99,
        lowStockThreshold: 5
      }
    });

    await prisma.product.create({
      data: {
        organizationId: org.id,
        name: 'Keyboard',
        sku: 'KEYBOARD-001',
        description: 'Mechanical keyboard',
        quantityOnHand: 8,
        costPrice: 50,
        sellingPrice: 99.99
      }
    });

    console.log('✅ Test data created successfully!');
    console.log('📧 Email: demo@example.com');
    console.log('🔑 Password: password123');
    console.log('📦 Products created: Laptop (15), Mouse (2), Keyboard (8)');
    console.log('⚠️ Mouse is low stock (2 units)');
  } catch (error) {
    console.error('Error seeding data:', error);
  } finally {
    await prisma.$disconnect();
  }
}

main();
