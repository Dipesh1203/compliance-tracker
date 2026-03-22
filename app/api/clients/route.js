import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const clients = await prisma.client.findMany({
      orderBy: { companyName: 'asc' },
    });

    const response = clients.map((client) => ({
      id: client.id,
      company_name: client.companyName,
      country: client.country,
      entity_type: client.entityType,
    }));

    return Response.json(response);
  } catch (error) {
    return Response.json({ error: 'Failed to load clients' }, { status: 500 });
  }
}
