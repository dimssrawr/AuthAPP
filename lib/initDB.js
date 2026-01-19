// lib/initDB.js - Untuk initialize database
import { PrismaClient } from '@prisma/client';

export async function initDatabase() {
  try {
    const prisma = new PrismaClient();
    
    // Cek koneksi database
    await prisma.$connect();
    console.log('✅ Database connected successfully');
    
    // Cek apakah ada data
    const userCount = await prisma.user.count();
    const productCount = await prisma.product.count();
    
    console.log(`📊 Database stats: ${userCount} users, ${productCount} products`);
    
    await prisma.$disconnect();
    return true;
  } catch (error) {
    console.error('❌ Database error:', error);
    return false;
  }
}