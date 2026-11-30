export type Language = 'en' | 'hi';

export type ToolId =
  | 'business-ideas'
  | 'marketing-assistant'
  | 'customer-support'
  | 'product-description'
  | 'business-planner';

export type PageId = 'home' | ToolId | 'about' | 'contact';

export const ALL_PAGE_IDS: readonly PageId[] = [
  'home',
  'business-ideas',
  'marketing-assistant',
  'customer-support',
  'product-description',
  'business-planner',
  'about',
  'contact',
] as const;

export const TOOL_IDS: readonly ToolId[] = [
  'business-ideas',
  'marketing-assistant',
  'customer-support',
  'product-description',
  'business-planner',
] as const;

export interface AiOutputBlock {
  heading: string;
  items: string[];
}

export interface AiStructuredResult {
  title: string;
  summary: string;
  sections: AiOutputBlock[];
  nextSteps: string[];
}

export interface FeedbackPayload {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export function isToolId(value: string): value is ToolId {
  return (TOOL_IDS as readonly string[]).includes(value);
}

export function resolvePageFromLocation(search: string, hash = ''): PageId {
  const params = new URLSearchParams(search);
  const pageParam = params.get('page');
  if (pageParam && (ALL_PAGE_IDS as readonly string[]).includes(pageParam)) {
    return pageParam as PageId;
  }
  const cleanHash = hash.replace(/^#/, '');
  if (cleanHash && (ALL_PAGE_IDS as readonly string[]).includes(cleanHash)) {
    return cleanHash as PageId;
  }
  return 'home';
}

export function validateToolInputs(
  tool: ToolId,
  inputs: Record<string, string>
): Record<string, string> {
  const errors: Record<string, string> = {};
  const trim = (k: string) => (inputs[k] ?? '').trim();

  switch (tool) {
    case 'business-ideas': {
      if (!trim('focusCategory')) errors.focusCategory = 'required';
      if (trim('skillsOrInterest').length < 3) errors.skillsOrInterest = 'min3';
      break;
    }
    case 'marketing-assistant': {
      if (trim('businessNameOrNiche').length < 2) errors.businessNameOrNiche = 'min2';
      if (!trim('channel')) errors.channel = 'required';
      if (trim('goal').length < 3) errors.goal = 'min3';
      break;
    }
    case 'customer-support': {
      if (!trim('scenario')) errors.scenario = 'required';
      if (trim('customerMessage').length < 5) errors.customerMessage = 'min5';
      break;
    }
    case 'product-description': {
      if (trim('productName').length < 2) errors.productName = 'min2';
      if (trim('keyFeatures').length < 5) errors.keyFeatures = 'min5';
      break;
    }
    case 'business-planner': {
      if (trim('businessConcept').length < 3) errors.businessConcept = 'min3';
      if (trim('targetMarket').length < 3) errors.targetMarket = 'min3';
      break;
    }
  }

  return errors;
}

export function validateFeedbackForm(data: FeedbackPayload): Record<string, string> {
  const errors: Record<string, string> = {};
  if (data.name.trim().length < 2) {
    errors.name = 'min2';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email.trim())) {
    errors.email = 'email';
  }
  if (!data.topic.trim()) {
    errors.topic = 'required';
  }
  if (data.message.trim().length < 10) {
    errors.message = 'min10';
  }
  return errors;
}

export function buildPromptPayload(
  tool: ToolId,
  language: Language,
  inputs: Record<string, string>
): { systemInstruction: string; userPrompt: string } {
  const langRule =
    language === 'hi'
      ? 'Respond completely in clear, natural Hindi (Devanagari script). Keep common business terms easy to understand for students and small business owners.'
      : 'Respond completely in clear, concise, practical English suitable for students, beginners, and small business owners.';

  const honestyRule =
    'Do not invent fake statistics, fake customer reviews, fake revenue guarantees, or imaginary phone numbers/emails. Provide realistic, actionable guidance tailored to the user inputs.';

  const systemInstruction = `You are BizMate AI, a practical smart business partner for students, beginners, entrepreneurs, and small business owners. ${langRule} ${honestyRule} Return concise, structured JSON matching the requested schema.`;

  let userPrompt = '';
  switch (tool) {
    case 'business-ideas':
      userPrompt = [
        `Tool: Business Ideas Generator`,
        `Category Focus: ${inputs.focusCategory || 'Beginner'}`,
        `Budget Level: ${inputs.budget || 'Zero / Minimal (₹0 - ₹5,000)'}`,
        `Skills or Interests: ${inputs.skillsOrInterest}`,
        `Location or Mode: ${inputs.mode || 'Online / Local'}`,
        `Provide 3 distinct, practical business ideas matching this category, including startup requirements, why it fits, and first action steps.`,
      ].join('\n');
      break;

    case 'marketing-assistant':
      userPrompt = [
        `Tool: Marketing Assistant`,
        `Business / Niche: ${inputs.businessNameOrNiche}`,
        `Primary Channel: ${inputs.channel}`,
        `Campaign Goal: ${inputs.goal}`,
        `Tone: ${inputs.tone || 'Professional & Friendly'}`,
        `Generate: (1) A focused marketing strategy, (2) 3 ready-to-post social media content ideas with captions, and (3) Low-cost or ₹0 advertising ideas.`,
      ].join('\n');
      break;

    case 'customer-support':
      userPrompt = [
        `Tool: Customer Support Assistant`,
        `Scenario Type: ${inputs.scenario}`,
        `Tone: ${inputs.tone || 'Polite & Empathetic'}`,
        `Customer Message / Situation: ${inputs.customerMessage}`,
        `Generate: (1) A ready-to-send direct reply, (2) A short WhatsApp/SMS version, and (3) Key follow-up guidelines to resolve the issue professionally.`,
      ].join('\n');
      break;

    case 'product-description':
      userPrompt = [
        `Tool: Product Description Generator`,
        `Product Name: ${inputs.productName}`,
        `Target Buyer: ${inputs.targetBuyer || 'Everyday consumers'}`,
        `Key Features & Details: ${inputs.keyFeatures}`,
        `Tone: ${inputs.tone || 'Clear & Trustworthy'}`,
        `Generate: (1) 3 strong product title options, (2) A clean marketplace product description, (3) Key bulleted features, and (4) Customer benefits.`,
      ].join('\n');
      break;

    case 'business-planner':
      userPrompt = [
        `Tool: Business Planner`,
        `Business Concept: ${inputs.businessConcept}`,
        `Target Audience: ${inputs.targetMarket}`,
        `Starting Budget (INR): ${inputs.startingBudget || '₹0 - ₹10,000'}`,
        `Timeline: ${inputs.timeline || 'First 90 Days'}`,
        `Create a structured starter business plan covering: (1) Executive Overview & Value Proposition, (2) Target Audience Profile, (3) Realistic Budget Estimate Breakdown in ₹, and (4) Step-by-Step Marketing & Launch Plan.`,
      ].join('\n');
      break;
  }

  return { systemInstruction, userPrompt };
}

export function formatResultAsText(result: AiStructuredResult): string {
  const lines: string[] = [result.title, '='.repeat(Math.min(48, result.title.length)), '', result.summary, ''];
  for (const section of result.sections) {
    lines.push(section.heading);
    for (const item of section.items) {
      lines.push(`- ${item}`);
    }
    lines.push('');
  }
  if (result.nextSteps.length > 0) {
    lines.push('Next Steps:');
    for (const step of result.nextSteps) {
      lines.push(`* ${step}`);
    }
  }
  return lines.join('\n').trim();
}
