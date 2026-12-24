/**
 * Flora's own products. Facts come from classbo.com and aivert.in (checked 24 Dec 2026),
 * so update them here when a feature or starting price changes there.
 * Each feature shows either `images` (real product screens) or `chat` (an example conversation).
 * `caseStudy` tells how the product came about. Customer stories need a real customer and real results.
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
        text: 'Build a course once and use it for every batch.',
        points: [
          'Lessons with video, audio, notes, worksheets and quizzes, in the order you choose',
          'Keep a lesson in draft, then publish it when it is ready',
          'Videos cannot be downloaded, and the app blocks screen recording',
          '2 GB of storage in every plan',
        ],
        images: [
          { src: '/images/products/classbo-courses.webp', width: 1270, height: 574, alt: 'Editing a Classbo lesson, with notes and a quiz added in order' },
        ],
      },
      {
        title: 'Tests and daily assignments',
        text: 'Homework comes in through the app, and tests mark themselves.',
        points: [
          'See who has submitted, batch by batch',
          'Send work back with feedback for revision',
          'Quizzes and full mock tests, with results as soon as a student finishes',
        ],
        images: [
          { src: '/images/products/classbo-assignments.webp', width: 1070, height: 574, alt: 'Assignments waiting for review in Classbo, listed by student and batch' },
        ],
      },
      {
        title: 'Fee management',
        text: 'See what every student owes and has paid, without a notebook.',
        points: [
          'Students pay online into your own Razorpay account, with no commission to Classbo',
          'Online, UPI, cash and bank transfer payments in one record',
          'Reminders before the due date, and PDF receipts with your logo',
        ],
        images: [
          { src: '/images/products/classbo-fees.webp', width: 1350, height: 582, alt: 'The Classbo admin dashboard with revenue, fees still due and payment methods, using sample data' },
        ],
      },
      {
        title: 'Live classes and the student app',
        text: 'Students join classes, follow lessons and submit work from their phone.',
        points: [
          'Zoom or Google Meet links inside the class at no extra cost',
          'An optional in-app live class add-on that keeps the recording',
          'Apps for Android and iPhone, and the same account on the web',
        ],
        images: [
          { src: '/images/products/classbo-app-home.webp', width: 424, height: 880, alt: 'Courses in the Classbo student app' },
          { src: '/images/products/classbo-app-sessions.webp', width: 424, height: 880, alt: 'Calendar of live classes in the Classbo student app' },
          { src: '/images/products/classbo-app-lessons.webp', width: 424, height: 880, alt: 'Lessons and progress in the Classbo student app' },
        ],
      },
    ],
    imageNote: 'Screens show a sample academy.',
    extras: [
      'Unlimited students and batches',
      'Web panels for admins and trainers',
      'Revenue reports by month',
      'A landing page with enquiries',
      'Class and homework reminders',
      'Your own branded app on the Lifetime plan',
    ],
    steps: [
      { title: 'Start the trial', text: 'Seven days free, with no card needed.' },
      { title: 'Add your course', text: 'Upload videos, notes and worksheets, and arrange them into lessons.' },
      { title: 'Invite a batch', text: 'Assign the course, and students see it in their app.' },
    ],
    caseStudy: {
      title: 'From chat groups and registers to one app',
      problem:
        'In many coaching classes, homework gets lost in chat groups, fee records sit in several places and paper tests take hours to mark. Software that charges for each student gets more expensive as the class grows.',
      built:
        'We built Classbo as one platform with three views: an admin panel for fees and reports, a trainer panel for courses and tests, and a student app for learning, submitting and paying. The price is set per term, with no limit on students.',
      today:
        'Classbo is live on the web, Google Play and the App Store. A solo tutor gets the same core features as an institute with 20 trainers.',
    },
    examples: {
      title: 'A day with Classbo',
      items: [
        { title: '7 am: class reminder', text: 'Students get a reminder that class is about to start and that homework is due.' },
        { title: '10 am: chapter test', text: 'Students take a quiz on their phones and see the score straight away. You see every result.' },
        { title: '4 pm: fees', text: 'A student gets a fee reminder, pays online and receives a PDF receipt with your logo.' },
        { title: '8 pm: live class', text: 'You teach on Zoom, Google Meet or the in-app live add-on, which keeps the recording for anyone who missed it.' },
      ],
    },
    audience: 'Tuition centres, coaching institutes and online tutors',
    trialUrl: 'https://app.classbo.com/get-started?trial=1',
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
        text: 'One WhatsApp number, one queue, and a clear owner for every chat.',
        points: [
          'Assign chats and see the full history of each contact',
          'Reply with saved answers, media and approved templates',
          'See when WhatsApp’s 24-hour reply window has closed and a template is needed',
        ],
        chat: [
          { from: 'customer', text: 'Hi, can I move my appointment to Friday?' },
          { from: 'note', text: 'Assigned to Priya' },
          { from: 'team', text: 'Yes. We have 11 am or 4 pm on Friday. Which suits you?' },
          { from: 'customer', text: '4 pm, please.' },
        ],
      },
      {
        title: 'Templates and broadcasts',
        text: 'Send campaigns with Meta-approved templates to people who agreed to receive them.',
        points: [
          'Write templates, submit them to Meta and follow their approval',
          'Build audiences from tags and contact details, with opt-in required',
          'Paced sending, with delivery and failures shown for each recipient',
          'Schedule campaigns on the Growth plan and above',
        ],
        chat: [
          { from: 'note', text: 'Broadcast to contacts who opted in' },
          { from: 'team', text: 'Hello Arun, our weekend trips for next month are open for booking. Reply here to hold your seats.' },
          { from: 'customer', text: 'Two seats, please.' },
        ],
      },
      {
        title: 'Automations and chatbots',
        text: 'Let AiVert answer the repeated questions, with your team ready to step in.',
        points: [
          'Automatic replies to common questions such as order status',
          'People can take over a conversation at any point',
          'An optional AI agent, billed for each phone number',
        ],
        chat: [
          { from: 'customer', text: 'Where is my order?' },
          { from: 'team', text: 'Your order has been packed and leaves today. Would you like to talk to someone?' },
          { from: 'customer', text: 'Yes, please.' },
          { from: 'note', text: 'Handed over to your team' },
        ],
      },
      {
        title: 'Catalogues and payments',
        text: 'Take an order from the first question to the payment in one chat. Part of the Commerce plan.',
        points: [
          'Share products from your WhatsApp catalogue',
          'Request payment by link or UPI QR',
          'Manage orders, estimates and invoices in the same place',
        ],
        chat: [
          { from: 'customer', text: 'I would like two of the blue ones.' },
          { from: 'team', text: 'Added to your order. Here is your payment link. You can also scan the UPI QR.' },
          { from: 'customer', text: 'Paid.' },
          { from: 'note', text: 'Order updated' },
        ],
      },
    ],
    extras: [
      'Contacts, lists and tags',
      'CRM board and deals',
      'Appointment management',
      'Custom fields',
      'Analytics and reports',
      'API and webhooks',
    ],
    steps: [
      { title: 'Create a workspace', text: 'Pick a plan and a term, or ask for a free trial first.' },
      { title: 'Connect WhatsApp', text: 'Link your number through Meta’s own signup.' },
      { title: 'Start talking', text: 'Answer chats, and submit your first template for approval.' },
    ],
    caseStudy: {
      title: 'From one shared phone to a team inbox',
      problem:
        'A business that sells and supports on WhatsApp soon outgrows one phone. Nobody is sure who is answering, campaigns go out as blind bulk messages, and orders and payments are tracked in other tools.',
      built:
        'We built AiVert on Meta’s Cloud API as one workspace for the whole job: a shared inbox with owners, approved templates and paced broadcasts, automations for repeated questions, and catalogues with payment links.',
      today:
        'AiVert is live at aivert.in with three plans. Teams can begin with the inbox and move up when they need a CRM, an API or in-chat payments.',
    },
    examples: {
      title: 'How different teams can use it',
      items: [
        { title: 'Clinics and wellness', text: 'Send appointment reminders and preparation notes, and pass a patient to a person when they need a real answer.' },
        { title: 'Travel and hospitality', text: 'Share itinerary updates and pickup confirmations, and send offers to guests who opted in.' },
        { title: 'Auto and field sales', text: 'Schedule test drives, collect documents and follow up with interested buyers.' },
        { title: 'Online and retail shops', text: 'Show the catalogue, confirm cash-on-delivery orders and send payment links in the chat.' },
      ],
    },
    audience: 'Clinics, travel, field sales and retail teams',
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
