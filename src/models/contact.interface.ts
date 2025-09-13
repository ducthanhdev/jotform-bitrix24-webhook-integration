export interface JotformSubmission {
  id: string;
  form_id: string;
  ip: string;
  created_at: string;
  status: string;
  answers: {
    [key: string]: {
      name: string;
      order: string;
      text: string;
      type: string;
      answer: string;
    };
  };
}

export interface ContactData {
  name: string;
  phone: string;
  email: string;
}

export interface BitrixContact {
  NAME: string;
  PHONE: Array<{ VALUE: string; VALUE_TYPE: string }>;
  EMAIL: Array<{ VALUE: string; VALUE_TYPE: string }>;
}
