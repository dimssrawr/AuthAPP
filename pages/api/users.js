import prisma from "../../lib/prisma";

export default async function handler(req, res) {
  const users = await prisma.user.findMany({
    select: {
      id: true,
      email: true,
    },
  });

  res.json(users);
}
