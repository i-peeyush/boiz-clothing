import { Request, Response } from "express";
import { SettingsService } from "./settings.service";

const service = new SettingsService();

export class SettingsController {
  static async getSettings(req: Request, res: Response) {
    try {
      const data = await service.getSiteSettings();
      res.json(data);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to fetch site settings" });
    }
  }

  static async updateSettings(req: Request, res: Response) {
    try {
      const updated = await service.updateSiteSettings(req.body);
      res.json(updated);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to update site settings" });
    }
  }
}
