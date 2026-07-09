export type BusinessType =
  | "clinic"
  | "salon"
  | "coaching-center"
  | "repair-shop"
  | "real-estate";

export interface DemoInquiry {
  customerName: string;
  email?: string;
  phone?: string;
  message: string;
  businessType: BusinessType;
}

export interface DemoResponse {
  responseMessage: string;
  appointmentTypes: string[];
  serviceOptions: string[];
}

export interface DemoFollowup {
  type: "email" | "sms";
  message: string;
}

export interface DemoAIProvider {
  generateResponse(inquiry: DemoInquiry): Promise<DemoResponse>;
  generateFollowup(
    leadId: string,
    appointmentDate?: Date,
  ): Promise<DemoFollowup>;
}

export class DemoAIProviderImpl implements DemoAIProvider {
  private static responses: Record<BusinessType, DemoResponse> = {
    clinic: {
      responseMessage:
        "Thanks for reaching out to our clinic! We're happy to help you schedule an appointment. Here are our available appointment types:",
      appointmentTypes: [
        "General Checkup",
        "Follow-up Visit",
        "New Patient Consultation",
        "Vaccination",
      ],
      serviceOptions: [
        "Dr. Smith (General Practitioner)",
        "Dr. Johnson (Pediatrician)",
      ],
    },
    salon: {
      responseMessage:
        "Welcome to our salon! We'd love to get you scheduled for a service. Here's what we offer:",
      appointmentTypes: [
        "Haircut & Style",
        "Color Treatment",
        "Manicure & Pedicure",
        "Facial",
      ],
      serviceOptions: ["Maria (Senior Stylist)", "Lisa (Esthetician)"],
    },
    "coaching-center": {
      responseMessage:
        "Great to hear from you! Our coaching center offers several session options:",
      appointmentTypes: [
        "Career Coaching",
        "Life Coaching",
        "Executive Coaching",
        "Team Coaching",
      ],
      serviceOptions: ["Alex (Career Coach)", "Sam (Life Coach)"],
    },
    "repair-shop": {
      responseMessage:
        "Thanks for contacting our repair shop! Let's get your device fixed. Here are our service options:",
      appointmentTypes: [
        "Screen Repair",
        "Battery Replacement",
        "Diagnostic Check",
        "Water Damage Repair",
      ],
      serviceOptions: ["Tech Team", "Express Service"],
    },
    "real-estate": {
      responseMessage:
        "Thanks for your interest in our real estate services! Here's how we can help:",
      appointmentTypes: [
        "Property Tour",
        "Consultation",
        "Valuation Appointment",
        "Listing Signing",
      ],
      serviceOptions: ["Jane (Agent)", "Mike (Agent)"],
    },
  };

  async generateResponse(inquiry: DemoInquiry): Promise<DemoResponse> {
    const baseResponse = DemoAIProviderImpl.responses[inquiry.businessType] || {
      responseMessage:
        "Thanks for reaching out! We'll get back to you shortly.",
      appointmentTypes: ["Consultation"],
      serviceOptions: ["Our Team"],
    };

    // Add personalization with the customer name
    const personalizedResponse = {
      ...baseResponse,
      responseMessage: `Hi ${inquiry.customerName}! ${baseResponse.responseMessage}`,
    };

    // Simulate network delay for realism
    await new Promise((resolve) => setTimeout(resolve, 500));
    return personalizedResponse;
  }

  async generateFollowup(
    leadId: string,
    appointmentDate?: Date,
  ): Promise<DemoFollowup> {
    let message =
      "Thanks for your interest! We're here to help with anything you need.";
    if (appointmentDate) {
      message = `Just a reminder about your appointment on ${appointmentDate.toLocaleString()}. We're looking forward to seeing you!`;
    }
    await new Promise((resolve) => setTimeout(resolve, 300));
    return {
      type: "email",
      message,
    };
  }
}

// Singleton instance
export const demoAIProvider = new DemoAIProviderImpl();
