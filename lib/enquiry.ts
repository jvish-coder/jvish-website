export const ENQUIRY_ENDPOINT = "https://formsubmit.co/ajax/dd08a2956122a427df1fd0581f5fa60c";

export const ENQUIRY_EVENT_TYPES = [
  "Mall Roadshow / Concourse Activation",
  "Mass Walkathon / Sports Event",
  "PR / Product Launch",
  "Corporate Conference / Brand Experience",
  "Exhibition / Trade Show Booth",
  "Carnival / Outdoor Event",
  "Private Dinner",
  "On-Ground Coordination Support",
  "Not sure yet — just exploring",
] as const;

export const ENQUIRY_GUEST_RANGES = [
  "Under 50 pax",
  "50–200 pax",
  "200–1,000 pax",
  "1,000–5,000 pax",
  "5,000+ pax",
] as const;

export const ENQUIRY_BUDGETS = [
  "To be discussed",
  "Below RM20,000",
  "RM20,000–RM50,000",
  "RM50,000–RM100,000",
  "RM100,000+",
] as const;

export type EnquiryFields = {
  name: string;
  company: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  estimatedGuests: string;
  budget: string;
  message: string;
  honey: string;
};

export type EnquiryResult =
  | { ok: true; ignored?: boolean }
  | { ok: false; message: string; needsActivation: boolean };

export async function submitEnquiry(fields: EnquiryFields): Promise<EnquiryResult> {
  if (fields.honey.trim()) {
    return { ok: true, ignored: true };
  }

  const response = await fetch(ENQUIRY_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      name: fields.name.trim(),
      company: fields.company.trim(),
      email: fields.email.trim(),
      phone: fields.phone.trim(),
      event_type: fields.eventType,
      event_date: fields.eventDate.trim(),
      estimated_guests: fields.estimatedGuests,
      budget: fields.budget,
      message: fields.message.trim(),
      _subject: `New Jvish website enquiry – ${fields.name.trim()}`,
      _template: "table",
      _captcha: "false",
      _honey: "",
    }),
  });

  let data: { success?: string | boolean; message?: string } = {};
  try {
    data = (await response.json()) as { success?: string | boolean; message?: string };
  } catch {
    return {
      ok: false,
      message: "The enquiry could not be sent.",
      needsActivation: false,
    };
  }

  if (String(data.success) === "true") {
    return { ok: true };
  }

  const message = data.message?.trim() || "The enquiry could not be sent.";
  return {
    ok: false,
    message,
    needsActivation: /activat/i.test(message),
  };
}
