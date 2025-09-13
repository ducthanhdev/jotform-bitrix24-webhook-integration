import { Request, Response } from 'express';
import multer from 'multer';
import { IntegrationService } from '../services/integration.service';
import logger from '../config/logger';

// Multer cho multipart/form-data
const upload = multer();

// Controller xử lý integration
export class IntegrationController {
  private readonly integrationService: IntegrationService;

  constructor(jotformApiKey: string, bitrixWebhookUrl: string) {
    if (!jotformApiKey || !bitrixWebhookUrl) {
      throw new Error('Jotform API key and Bitrix24 webhook URL are required');
    }
    this.integrationService = new IntegrationService(jotformApiKey, bitrixWebhookUrl);
  }

  // Xử lý webhook từ Jotform
  async handleJotformWebhook(req: Request, res: Response): Promise<void> {
    try {
      let formID: string | undefined;
      let submissionID: string | undefined;

      // Parse formID và submissionID
      if (req.body) {
        for (const key in req.body) {
          if (key.toLowerCase() === 'formid' || key.toLowerCase() === 'form_id') {
            formID = req.body[key];
          }
          if (key.toLowerCase() === 'submissionid' || key.toLowerCase() === 'submission_id') {
            submissionID = req.body[key];
          }
        }
      }
      
      if (!formID || !submissionID) {
        logger.warn('Missing formID or submissionID in webhook data');
        res.status(400).json({ 
          error: 'Missing required fields: formID and submissionID'
        });
        return;
      }

      // Xử lý submission
      const success = await this.integrationService.processSingleSubmission(submissionID);
      
      if (success) {
        res.status(200).json({ 
          message: 'Submission processed successfully',
          formID,
          submissionID
        });
      } else {
        res.status(500).json({ 
          error: 'Failed to process submission',
          formID,
          submissionID
        });
      }

    } catch (error) {
      logger.error('Error handling Jotform webhook:', error);
      res.status(500).json({ 
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }

  // Xử lý tất cả submissions của form
  async processFormSubmissions(req: Request, res: Response): Promise<void> {
    try {
      const { formId } = req.params;
      
      if (!formId) {
        res.status(400).json({ error: 'Form ID is required' });
        return;
      }

      await this.integrationService.processFormSubmissions(formId);
      
      res.status(200).json({ 
        message: 'Form submissions processed successfully',
        formId
      });

    } catch (error) {
      logger.error('Error processing form submissions:', error);
      res.status(500).json({ 
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }

  // Xử lý một submission cụ thể
  async processSingleSubmission(req: Request, res: Response): Promise<void> {
    try {
      const { submissionId } = req.params;
      
      if (!submissionId) {
        res.status(400).json({ error: 'Submission ID is required' });
        return;
      }

      const success = await this.integrationService.processSingleSubmission(submissionId);
      
      if (success) {
        res.status(200).json({ 
          message: 'Submission processed successfully',
          submissionId
        });
      } else {
        res.status(500).json({ 
          error: 'Failed to process submission',
          submissionId
        });
      }

    } catch (error) {
      logger.error('Error processing single submission:', error);
      res.status(500).json({ 
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }
}
