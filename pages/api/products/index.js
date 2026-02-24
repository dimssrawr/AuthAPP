import prisma from "../../../lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../auth/[...nextauth]";

export default async function handler(req, res) {
  const session = await getServerSession(req, res, authOptions);

  if (!session || session.user.role !== "ADMIN") {
    return res.status(403).json({ message: "Akses ditolak" });
  }

  if (req.method === "POST") {
    const { name, price, stock } = req.body;

    const product = await prisma.product.create({
      data: { name, price: Number(price), stock: Number(stock) },
    });

    return res.json(product);
  }

  if (req.method === "GET") {
    const products = await prisma.product.findMany();
    return res.json(products);
  }

  res.status(405).end();
}
