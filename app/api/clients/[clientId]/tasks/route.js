import { prisma } from '@/lib/prisma';

function validateTaskPayload(payload) {
  const required = ['title', 'category', 'due_date', 'status', 'priority'];
  const missing = required.filter((key) => !payload[key]);

  if (missing.length > 0) {
    return { valid: false, message: `Missing required fields: ${missing.join(', ')}` };
  }

  if (!['Pending', 'Completed'].includes(payload.status)) {
    return { valid: false, message: 'Invalid status. Allowed values: Pending, Completed' };
  }

  if (!['Low', 'Medium', 'High'].includes(payload.priority)) {
    return { valid: false, message: 'Invalid priority. Allowed values: Low, Medium, High' };
  }

  const dueDate = new Date(payload.due_date);
  if (Number.isNaN(dueDate.getTime())) {
    return { valid: false, message: 'Invalid due_date. Expected ISO date format (YYYY-MM-DD)' };
  }

  return { valid: true };
}

export async function GET(request, { params }) {
  try {
    const { clientId } = await params;
    const client = await prisma.client.findUnique({ where: { id: clientId } });

    if (!client) {
      return Response.json({ error: 'Client not found' }, { status: 404 });
    }

    const tasks = await prisma.task.findMany({
      where: { clientId },
      orderBy: { dueDate: 'asc' },
    });

    const response = tasks.map((task) => ({
      id: task.id,
      client_id: task.clientId,
      title: task.title,
      description: task.description,
      category: task.category,
      due_date: task.dueDate.toISOString().slice(0, 10),
      status: task.status,
      priority: task.priority,
    }));

    return Response.json(response);
  } catch (error) {
    return Response.json({ error: 'Failed to load tasks' }, { status: 500 });
  }
}

export async function POST(request, { params }) {
  try {
    const { clientId } = await params;
    const payload = await request.json();

    const client = await prisma.client.findUnique({ where: { id: clientId } });

    if (!client) {
      return Response.json({ error: 'Client not found' }, { status: 404 });
    }

    const validation = validateTaskPayload(payload);
    if (!validation.valid) {
      return Response.json({ error: validation.message }, { status: 400 });
    }

    const created = await prisma.task.create({
      data: {
        clientId,
        title: payload.title.trim(),
        description: (payload.description || '').trim(),
        category: payload.category,
        dueDate: new Date(payload.due_date),
        status: payload.status,
        priority: payload.priority,
      },
    });

    return Response.json(
      {
        id: created.id,
        client_id: created.clientId,
        title: created.title,
        description: created.description,
        category: created.category,
        due_date: created.dueDate.toISOString().slice(0, 10),
        status: created.status,
        priority: created.priority,
      },
      { status: 201 }
    );
  } catch (error) {
    return Response.json({ error: 'Failed to create task' }, { status: 500 });
  }
}
