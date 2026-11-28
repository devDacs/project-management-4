import type { Request, Response } from "express";
import { prisma } from "../lib/prisma.js";

export const getProjects = async (_: Request, res: Response): Promise<void> => {
  try {
    const data = await prisma.project.findMany();

    res.json({ success: true, data });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";

    res.status(500).json({ message: `Error retrieving projects: ${message}` });
  }
};
