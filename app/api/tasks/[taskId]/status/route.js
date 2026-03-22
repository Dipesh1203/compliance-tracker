import { prisma } from '@/lib/prisma';

export async function PATCH(request, { params }) {
  try {
    const { taskId } = await params;
    const { status } = await request.json();

    if (!['Pending', 'Completed'].includes(status)) {
      return Response.json(
        { error: 'Invalid status. Allowed values: Pending, Completed' },
        { status: 400 }
      );
    }

    const task = await prisma.task.findUnique({ where: { id: taskId } });

    if (!task) {
      return Response.json({ error: 'Task not found' }, { status: 404 });
    }

    const updated = await prisma.task.update({
      where: { id: taskId },
      data: { status },
    });

    return Response.json({
      id: updated.id,
      client_id: updated.clientId,
      title: updated.title,
      description: updated.description,
      category: updated.category,
      due_date: updated.dueDate.toISOString().slice(0, 10),
      status: updated.status,
      priority: updated.priority,
    });
  } catch (error) {
    return Response.json({ error: 'Failed to update task status' }, { status: 500 });
  }
}
