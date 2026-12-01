import type { Request, Response } from "express";
import { prisma } from "../lib/prisma.js";

export const getTasksByProjectId = async (
  req: Request<{ projectId: string }>,
  res: Response,
): Promise<void> => {
  const projectId = Number(req.params.projectId);

  if (!Number.isInteger(projectId) || projectId <= 0) {
    res.status(400).json({
      message: "Invalid project ID",
    });
    return;
  }

  try {
    const data = await prisma.task.findMany({
      where: {
        projectId,
      },
      include: {
        author: true,
        assignee: true,
        comments: true,
        attachments: true,
      },
    });

    res.json({ success: true, data });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";

    res.status(500).json({ message: `Error retrieving tasks: ${message}` });
  }
};

export const getTasksByUserId = async (
  req: Request<{ userId: string }>,
  res: Response,
): Promise<void> => {
  const userId = Number(req.params.userId);

  if (!Number.isInteger(userId) || userId <= 0) {
    res.status(400).json({
      message: "Invalid user ID",
    });
    return;
  }

  try {
    const data = await prisma.task.findMany({
      where: {
        OR: [{ authorUserId: userId }, { assignedUserId: userId }],
      },
      include: {
        author: true,
        assignee: true,
      },
    });

    res.json({ success: true, data });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";

    res
      .status(500)
      .json({ message: `Error retrieving user's tasks: ${message}` });
  }
};
