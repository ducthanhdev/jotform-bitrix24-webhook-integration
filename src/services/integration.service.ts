import { JotformService } from './jotform.service';
import { BitrixService } from './bitrix.service';
import logger from '../config/logger';
import { ContactData } from '../models/contact.interface';

export class IntegrationService {
  private jotformService: JotformService;
  private bitrixService: BitrixService;

  constructor(jotformApiKey: string, bitrixWebhookUrl: string) {
    this.jotformService = new JotformService(jotformApiKey);
    this.bitrixService = new BitrixService(bitrixWebhookUrl);
  }

  // Xử lý tích hợp dữ liệu từ Jotform sang Bitrix24
  async processFormSubmissions(formId: string): Promise<void> {
    try {
      const submissions = await this.jotformService.getSubmissions(formId);
      
      if (submissions.length === 0) {
        return;
      }

      for (const submission of submissions) {
        try {
          const contactData = this.jotformService.extractContactData(submission);
          
          if (!contactData) {
            continue;
          }

          const exists = await this.bitrixService.contactExists(contactData.email);
          
          if (exists) {
            await this.bitrixService.updateContact(contactData.email, contactData);
          } else {
            await this.bitrixService.createContact(contactData);
          }

        } catch (error) {
          logger.error(`Error processing submission ${submission.id}:`, error);
        }
      }

    } catch (error) {
      logger.error('Error in processFormSubmissions:', error);
      throw error;
    }
  }

  // Xử lý một submission cụ thể
  async processSingleSubmission(submissionId: string): Promise<boolean> {
    try {
      const submission = await this.jotformService.getSubmission(submissionId);
      const contactData = this.jotformService.extractContactData(submission);
      
      if (!contactData) {
        return false;
      }

      const exists = await this.bitrixService.contactExists(contactData.email);
       
      if (exists) {
        return await this.bitrixService.updateContact(contactData.email, contactData);
      } else {
        return await this.bitrixService.createContact(contactData);
      }

    } catch (error) {
      logger.error(`Error processing single submission ${submissionId}:`, error);
      return false;
    }
  }
}
