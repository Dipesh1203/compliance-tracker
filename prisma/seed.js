const { PrismaClient } = require('@prisma/client');
const fs = require('fs/promises');
const path = require('path');

const prisma = new PrismaClient();

async function main() {
  const dataFile = path.join(process.cwd(), 'data', 'store.json');
  const raw = await fs.readFile(dataFile, 'utf-8');
  const store = JSON.parse(raw);

  for (const client of store.clients) {
    await prisma.client.upsert({
      where: { id: client.id },
      update: {
        companyName: client.company_name,
        country: client.country,
        entityType: client.entity_type,
      },
      create: {
        id: client.id,
        companyName: client.company_name,
        country: client.country,
        entityType: client.entity_type,
      },
    });
  }

  for (const task of store.tasks) {
    await prisma.task.upsert({
      where: { id: task.id },
      update: {
        clientId: task.client_id,
        title: task.title,
        description: task.description || null,
        category: task.category,
        dueDate: new Date(task.due_date),
        status: task.status,
        priority: task.priority,
      },
      create: {
        id: task.id,
        clientId: task.client_id,
        title: task.title,
        description: task.description || null,
        category: task.category,
        dueDate: new Date(task.due_date),
        status: task.status,
        priority: task.priority,
      },
    });
  }

  console.log('Seed completed successfully.');
}

main()
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
