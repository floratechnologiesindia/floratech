/**
 * Flora's own products. Facts come from classbo.com and aivert.in (checked 24 Dec 2026),
 * so update them here when a feature or starting price changes there.
 * `services` lists the service pages that point to the product.
 */
export const products = [
  {
    name: 'Classbo',
    slug: 'classbo',
    kind: 'Coaching class software',
    url: 'https://classbo.com',
    host: 'classbo.com',
    pricingUrl: 'https://classbo.com/pricing/',
    screenshot: '/images/products/classbo.webp',
    metaTitle: 'Classbo: Coaching Class Management Software',
    metaDescription:
      'Classbo runs courses, tests, daily homework, fees and live classes for coaching and tuition centres in one app. Built by Flora Technologies. 7-day free trial.',
    summary: 'Courses, tests, daily homework, fees and live classes for coaching and tuition centres, in one app.',
    intro: [
      'Coaching classes often run on chat groups, notebooks and a fee register. Classbo puts that routine in one place: staff work in a web panel, and students learn on the web, Android or iPhone.',
      'The price is charged per term, not per student, so a class can grow without a bigger bill. Every plan includes unlimited students and batches.',
    ],
    features: [
      {
        title: 'Course builder',
        text: 'Turn a syllabus into lessons with video, notes, worksheets and quizzes, then assign the course to as many batches as you like.',
      },
      {
        title: 'Tests and assignments',
        text: 'Students submit homework from the app and trainers send feedback. Online tests show results as soon as a student finishes.',
      },
      {
        title: 'Fee management',
        text: 'Students pay into your own Razorpay account, with reminders and PDF receipts. Classbo takes no commission.',
      },
      {
        title: 'Live classes',
        text: 'Teach on Zoom or Google Meet from inside the class at no extra cost, or add in-app live classes that keep the recording.',
      },
    ],
    audience: ['Tuition centres', 'Coaching institutes', 'Online tutors'],
    price: 'From ₹1,499 for three months',
    trial: '7 days, no card needed',
    platforms: 'Web, Android and iPhone',
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Web, Android, iOS',
    faqs: [
      {
        q: 'Can the app carry my academy’s own name?',
        a: 'Yes. On the Lifetime plan the student app uses your name, logo and colours, and has its own Play Store listing.',
      },
      {
        q: 'Should I choose Classbo or a custom learning platform?',
        a: 'Classbo suits a class that wants to start quickly with courses, tests, homework and fees. If you need workflows it does not cover, we also build custom learning platforms. We can help you decide in a free consultation.',
      },
    ],
    services: ['lms-crm-enterprise-platforms', 'crm-lms-saas-platforms'],
  },
  {
    name: 'AiVert',
    slug: 'aivert',
    kind: 'WhatsApp Business workspace',
    url: 'https://aivert.in',
    host: 'aivert.in',
    pricingUrl: 'https://aivert.in/pricing',
    screenshot: '/images/products/aivert.webp',
    metaTitle: 'AiVert: WhatsApp Business Software for Teams',
    metaDescription:
      'AiVert gives your team a shared WhatsApp inbox, approved templates, opt-in broadcasts, automations, catalogues and payment links. Built by Flora Technologies.',
    summary: 'A shared WhatsApp inbox for your team, with broadcasts, automations, catalogues and payments.',
    intro: [
      'When customers write to one WhatsApp number and several people answer, messages get missed. AiVert brings every conversation into one inbox, where each chat can be assigned to a person and its history stays with the contact.',
      'It connects to WhatsApp through Meta’s official Cloud API. You can start with the inbox, then add campaigns, automations and in-chat sales when you are ready.',
    ],
    features: [
      {
        title: 'Team inbox',
        text: 'Assign chats, see delivery status and reply with saved answers. The inbox shows when WhatsApp’s 24-hour reply window has closed and a template is needed.',
      },
      {
        title: 'Templates and broadcasts',
        text: 'Submit templates to Meta for approval, then send paced campaigns to contacts who opted in, with progress for each recipient.',
      },
      {
        title: 'Automations',
        text: 'Let automations and chatbots handle repeated questions such as order status, with your team ready to step in.',
      },
      {
        title: 'Catalogues and payments',
        text: 'Share products, take orders and request payment by link or UPI QR without leaving the chat. This is part of the Commerce plan.',
      },
    ],
    audience: ['Clinics and wellness centres', 'Travel and hospitality', 'Auto dealers and field sales', 'Online and retail shops'],
    price: 'From ₹2,250 for three months',
    priceNote: 'Meta’s WhatsApp conversation charges are separate.',
    trial: 'All features, on request',
    platforms: 'Web',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    faqs: [
      {
        q: 'Are WhatsApp’s own charges included?',
        a: 'No. Meta charges for WhatsApp conversations separately. The AiVert plan covers the software.',
      },
      {
        q: 'Should I choose AiVert or a custom chatbot?',
        a: 'AiVert suits a team that wants to answer, broadcast and sell on WhatsApp with ready-made tools. If the chatbot also has to work on your website or inside your own systems, we can build one for you. We can help you decide in a free consultation.',
      },
    ],
    services: ['ai-chatbot-solutions'],
  },
];

export function getProductBySlug(slug) {
  return products.find((p) => p.slug === slug) || null;
}

export function getProductsForService(serviceSlug) {
  return products.filter((p) => p.services.includes(serviceSlug));
}
