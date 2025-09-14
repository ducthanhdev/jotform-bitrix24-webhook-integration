import axios from 'axios';
import logger from '../config/logger';
import { ContactData, BitrixContact } from '../models/contact.interface';

// Bitrix24 CRM service
export class BitrixService {
  private readonly webhookUrl: string;
  private readonly baseUrl: string;

  constructor(webhookUrl: string) {
    if (!webhookUrl) {
      throw new Error('Bitrix24 webhook URL is required');
    }
    this.webhookUrl = webhookUrl;
    this.baseUrl = webhookUrl.split('/rest/')[0];
  }

  // Tạo contact mới  
  async createContact(contactData: ContactData): Promise<boolean> {
    try {
      const bitrixContact: BitrixContact = {
        NAME: contactData.name,
        PHONE: [{ VALUE: contactData.phone, VALUE_TYPE: 'WORK' }],
        EMAIL: [{ VALUE: contactData.email, VALUE_TYPE: 'WORK' }]
      };

      const response = await axios.post(`${this.webhookUrl}/crm.contact.add`, {
        fields: bitrixContact
      });

      if (response.data.result) {
        return true;
      } else {
        logger.error('Failed to create contact in Bitrix24:', response.data);
        return false;
      }
    } catch (error) {
      logger.error('Error creating contact in Bitrix24:', error);
      throw error;
    }
  }

  // Kiểm tra contact đã tồn tại chưa
  async contactExists(email: string): Promise<boolean> {
    try {
      const response = await axios.post(`${this.webhookUrl}/crm.contact.list`, {
        filter: { EMAIL: email },
        select: ['ID']
      });

      return response.data.result && response.data.result.length > 0;
    } catch (error) {
      logger.error('Error checking contact existence:', error);
      return false;
    }
  }

  // Cập nhật contact nếu đã tồn tại
  async updateContact(email: string, contactData: ContactData): Promise<boolean> {
    try {
      // Tìm contact ID dựa trên email
      const searchResponse = await axios.post(`${this.webhookUrl}/crm.contact.list`, {
        filter: { EMAIL: email },
        select: ['ID']
      });

      if (!searchResponse.data.result || searchResponse.data.result.length === 0) {
        return false;
      }

      const contactId = searchResponse.data.result[0].ID;
      const bitrixContact: BitrixContact = {
        NAME: contactData.name,
        PHONE: [{ VALUE: contactData.phone, VALUE_TYPE: 'WORK' }],
        EMAIL: [{ VALUE: contactData.email, VALUE_TYPE: 'WORK' }]
      };

      const response = await axios.post(`${this.webhookUrl}/crm.contact.update`, {
        id: contactId,
        fields: bitrixContact
      });

      if (response.data.result) {
        return true;
      } else {
        logger.error('Failed to update contact in Bitrix24:', response.data);
        return false;
      }
    } catch (error) {
      logger.error('Error updating contact in Bitrix24:', error);
      throw error;
    }
  }
}
