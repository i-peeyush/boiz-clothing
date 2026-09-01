import { Request, Response } from "express";
import { NewsletterService } from "./newsletter.service";

const service = new NewsletterService();

export class NewsletterController {
  static async subscribe(req: Request, res: Response) {
    try {
      const { email } = req.body;
      if (!email) return res.status(400).json({ error: "Email is required" });
      const subscriber = await service.subscribe(email);
      res.status(201).json({ message: "Successfully subscribed to the BOIZ Newsletter!", subscriber });
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to subscribe" });
    }
  }
}
