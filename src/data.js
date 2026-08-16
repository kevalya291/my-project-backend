export const company = {
  name: "MEGACREEP LTD",
  number: "14484417",
  type: "Private Limited Company",
  status: "Active",
  incorporated: "15 November 2022",
  incorporatedShort: "15 Nov 2022",
  addressLines: [
    "2nd Floor, College House",
    "17 King Edwards Road",
    "Ruislip, London, HA4 7AE, UK",
  ],
  addressFull:
    "2nd Floor College House, 17 King Edwards Road, Ruislip, London, United Kingdom, HA4 7AE",
  email: "hello@cafemanager.app",
  support: "support@cafemanager.app",
  phone: "+44 7449782360",
  hours: "Mon-Fri: 9:00 AM - 6:00 PM PST",
  hoursGmt: "Monday - Friday, 9am - 6pm GMT",
};

export const stats = [
  { label: "24/7 Support", value: "24/7", hint: "Always on" },
  { label: "Integrations ready on day one", value: "Day 1", hint: "Ready" },
  { label: "Uptime Guarantee", value: "99.9%", hint: "Reliable" },
  { label: "Cafes using us today", value: "120+", hint: "Live" },
];

export const features = [
  {
    slug: "order-management",
    title: "Complete Order Management",
    shortTitle: "Table & Order Management",
    eyebrow: "Live tracking",
    badge: "Table status",
    badgeValue: "Real-time",
    summary:
      "Track orders from creation to completion with customer linking, discount codes, payment methods, and real-time status updates. Print receipts directly to thermal printers.",
    description:
      "See all tables at a glance and create orders instantly. Link orders to tables and customers, track status from creation to completion.",
    points: [
      "Table status tracking",
      "Order creation and linking",
      "Customer order history",
    ],
    highlights: [
      "Discounts, payments, and status in one flow",
      "Thermal printer receipts",
      "Void guard protection",
    ],
    icon: "orders",
    color: "violet",
  },
  {
    slug: "tables-customers",
    title: "Table & Customer Management",
    shortTitle: "Customer Database & Credit",
    eyebrow: "Built-in",
    badge: "Customer tracking",
    badgeValue: "Full history",
    summary:
      "Manage unlimited tables with real-time status tracking (Available / Occupied / Needs Cleaning). Track customer orders, debt, and purchase history all in one place.",
    description:
      "Store customer information, track order history, and manage credit and debt transactions. Know exactly who owes what and when.",
    points: [
      "Order history tracking",
      "Debt management",
      "Customer records",
    ],
    highlights: [
      "Available, occupied, and cleaning states",
      "Guest profiles and usual orders",
      "Credit and debt ledgers",
    ],
    icon: "tables",
    color: "amber",
  },
  {
    slug: "inventory",
    title: "Smart Inventory System",
    shortTitle: "Recipe-Based Inventory",
    eyebrow: "Auto-deduction",
    badge: "Stock alerts",
    badgeValue: "Auto",
    summary:
      "Recipe-based ingredient tracking with automatic stock deduction. Get low stock alerts, track purchase history, manage stock movements, and prevent out-of-stock situations.",
    description:
      "Link menu items to ingredients with recipes. When orders are placed, ingredients deduct automatically. Get alerts when items run low.",
    points: [
      "Automatic ingredient deduction",
      "Low stock alerts",
      "Purchase tracking",
    ],
    highlights: [
      "Recipes with exact quantities",
      "Purchase entry and stock adjustments",
      "Items blocked when ingredients run out",
    ],
    icon: "inventory",
    color: "emerald",
  },
  {
    slug: "sms-marketing",
    title: "Event-Based SMS Marketing",
    shortTitle: "Automated SMS Marketing",
    eyebrow: "Set & forget",
    badge: "Campaigns",
    badgeValue: "Automated",
    summary:
      "Automate customer engagement with smart SMS campaigns: welcome messages, loyalty discounts after 1st/2nd/3rd orders, debt reminders, and win-back campaigns for inactive customers.",
    description:
      "Send welcome messages to new customers, offer discounts after orders, and win back inactive customers. All automated with custom discount codes.",
    points: ["Welcome messages", "Auto discounts", "Win-back campaigns"],
    highlights: [
      "Six event types out of the box",
      "Custom codes with expiry dates",
      "Debt reminder sequences",
    ],
    icon: "sms",
    color: "rose",
  },
  {
    slug: "analytics",
    title: "Analytics & Reporting",
    shortTitle: "Real-Time Revenue Analytics",
    eyebrow: "Revenue Tracking",
    badge: "Analytics",
    badgeValue: "Live",
    summary:
      "Track sales, profits, costs, and discount performance. View revenue by payment method, orders by table, and identify your best-selling items with detailed reports.",
    description:
      "Track collected revenue, monitor discounts, and analyze profit margins in real-time. See exactly how much cash you've received with detailed transaction breakdowns.",
    points: [
      "Collected revenue vs discounts",
      "Payment method mix",
      "Bestsellers and peak hours",
    ],
    highlights: [
      "Daily revenue insights",
      "Average wait times",
      "Profit by item",
    ],
    icon: "analytics",
    color: "sky",
  },
  {
    slug: "digital-menu",
    title: "Digital Menu Builder",
    shortTitle: "Beautiful Digital Menus with QR Codes",
    eyebrow: "QR Code",
    badge: "Create Digital Menu",
    badgeValue: "33 themes",
    summary:
      "Create beautiful digital menus with 33 professional themes. Organize items by category, add images and descriptions, generate QR codes, and share instantly with customers.",
    description:
      "Create beautiful digital menus in minutes and share them via QR codes. Customers browse on their phones, place orders directly, and you update prices anytime—no printing needed.",
    points: [
      "33 professional themes",
      "Instant QR codes",
      "Live price updates",
    ],
    highlights: [
      "No guest app required",
      "Categories, photos, and descriptions",
      "Share to table tents or the counter",
    ],
    icon: "menu",
    color: "orange",
  },
];

export const pricing = {
  yearlyDiscount: 0.2,
  plans: [
    {
      id: "single",
      name: "Single Location",
      tagline: "Perfect for independent cafes",
      monthly: 79,
      popular: false,
      cta: "Request Demo",
      href: "/demo",
      description:
        "Complete system for one cafe location. Everything you need to manage tables, orders, inventory, customers, and marketing from one dashboard.",
      features: [
        "Up to 20 tables",
        "Unlimited orders & customers",
        "Full inventory management",
        "Recipe-based auto-deduction",
        "Event-based SMS marketing",
        "Digital menu with 33 themes",
        "Discount & promotion system",
        "Thermal printer support",
        "Sales & profit reports",
        "Email & chat support",
      ],
    },
    {
      id: "multi",
      name: "Multi-Location",
      tagline: "For growing cafe chains",
      monthly: 149,
      popular: true,
      cta: "Request Demo",
      href: "/demo",
      description:
        "Manage multiple locations from one system with centralized reporting and shared customer database.",
      features: [
        "Everything in Single Location, plus:",
        "Up to 5 locations",
        "Unlimited tables per location",
        "Cross-location reporting",
        "Shared customer database",
        "Multi-location inventory tracking",
        "Advanced analytics dashboard",
        "Waiter mobile interface",
        "Priority support",
        "Onboarding training session",
      ],
    },
    {
      id: "enterprise",
      name: "Enterprise",
      tagline: "For large chains",
      monthly: 299,
      popular: false,
      cta: "Contact Sales",
      href: "/contact",
      description:
        "Custom solution for chains with 6+ locations. Dedicated account manager, custom feature development, and white-glove support.",
      features: [
        "Everything in Multi-Location, plus:",
        "Unlimited locations",
        "Custom feature development",
        "Dedicated account manager",
        "API access for integrations",
        "Custom reporting & analytics",
        "Advanced user permissions",
        "White-glove onboarding",
        "24/7 priority support",
        "On-site training available",
      ],
    },
  ],
  comparison: [
    { feature: "Table management & status tracking", single: "Up to 20", multi: "Unlimited", enterprise: "Unlimited" },
    { feature: "Order management system", single: true, multi: true, enterprise: true },
    { feature: "Customer database & CRM", single: "Unlimited", multi: "Shared across locations", enterprise: "Shared across locations" },
    { feature: "Inventory management", single: "Full", multi: "Multi-location", enterprise: "Multi-location" },
    { feature: "Recipe-based auto-deduction", single: true, multi: true, enterprise: true },
    { feature: "Digital menu builder", single: "33 themes", multi: "33 themes", enterprise: "33 themes + Custom" },
    { feature: "QR code menu generation", single: true, multi: true, enterprise: true },
    { feature: "Event-based SMS campaigns", single: "6 event types", multi: "6 event types", enterprise: "6 event types + Custom" },
    { feature: "Discount & promotion system", single: true, multi: true, enterprise: true },
    { feature: "Debt tracking & reminders", single: true, multi: true, enterprise: true },
    { feature: "Sales & profit reports", single: "Basic", multi: "Advanced", enterprise: "Custom" },
    { feature: "Thermal printer support", single: true, multi: true, enterprise: true },
    { feature: "Low stock alerts", single: true, multi: true, enterprise: true },
    { feature: "Waiter mobile interface", single: false, multi: true, enterprise: true },
    { feature: "Role-based access control", single: "Admin/Staff/Waiter", multi: "Custom roles", enterprise: "Custom roles" },
    { feature: "Cross-location reporting", single: false, multi: true, enterprise: true },
    { feature: "API access", single: false, multi: false, enterprise: true },
    { feature: "Custom feature development", single: false, multi: false, enterprise: true },
    { feature: "Dedicated account manager", single: false, multi: false, enterprise: true },
    { feature: "On-site training", single: false, multi: false, enterprise: true },
  ],
};

export const faqs = [
  {
    id: "setup",
    question: "How quickly can I set up the system?",
    answer:
      "Most cafes are fully operational within a single day. Add your menu and tables, configure inventory, set up automated marketing, and you're ready to go.",
  },
  {
    id: "pos",
    question: "Does it integrate with my POS system?",
    answer:
      "Cafe Management Portal is a complete standalone system. You don't need any other software—it handles tables, orders, inventory, and customer tracking. Thermal printer support is built in. POS two-way sync is on the roadmap.",
  },
  {
    id: "inventory",
    question: "What inventory features are included?",
    answer:
      "Set up recipes that link menu items to ingredients. When orders are placed, ingredients deduct automatically. Get alerts when items run low and track all purchases.",
  },
  {
    id: "sms",
    question: "How does SMS marketing work?",
    answer:
      "Send welcome messages to new customers, offer discounts after their orders, and win back inactive customers. All automated with custom discount codes that expire automatically.",
  },
  {
    id: "standalone",
    question: "Is this a standalone system or does it integrate with my POS?",
    answer:
      "It is a complete standalone system. No other software is required. Orders, payments, and receipts stay in one place, with void guard protection on the till.",
  },
  {
    id: "setup-time",
    question: "How long does setup take?",
    answer:
      "Most cafes complete initial setup (adding tables, menu items, and ingredients) in 1–2 hours. We provide free setup assistance and training. You can start taking orders the same day.",
  },
  {
    id: "fees",
    question: "Are there any transaction fees or hidden costs?",
    answer:
      "No. The monthly subscription is all you pay. No transaction fees, no per-user fees, no surprise charges. Unlimited SMS, orders, and customers are included.",
  },
  {
    id: "trial",
    question: "Can I try it before committing?",
    answer:
      "Yes. Request a live demo and we'll walk through the system with your menu. Every plan includes a 30-day money-back guarantee.",
  },
  {
    id: "locations",
    question: "What if I have multiple locations?",
    answer:
      "The Multi-Location plan supports up to 5 locations with a shared customer database and cross-location reporting. For 6+ locations, Enterprise pricing includes unlimited sites and custom features.",
  },
  {
    id: "recipes",
    question: "How does the recipe-based inventory system work?",
    answer:
      "Create recipes by linking ingredients to menu items with specific quantities. When an order is placed, ingredients deduct automatically. You'll get low-stock alerts and can see which items cannot be made.",
  },
  {
    id: "sms-detail",
    question: "What SMS marketing features are included?",
    answer:
      "Automated event-based campaigns include welcome messages, discounts after the 1st/2nd/3rd order, debt reminders, and inactive customer re-engagement. Each event can have custom copy and expiring codes.",
  },
  {
    id: "waiter",
    question: "Can my waitstaff take orders on their phones?",
    answer:
      "Yes. Multi-Location and Enterprise include a mobile waiter interface. Staff can take orders, view table status, mark items delivered, and manage tasks from any phone.",
  },
];

export const testimonials = [
  {
    initials: "LO",
    name: "Lina Ortega",
    handle: "@linaortega",
    role: "Head Barista · Dawn & Dusk Cafe",
    quote:
      "The live table map shaved minutes off every rush. I see who is waiting, who needs a top-up, and who needs a bill before they ask.",
  },
  {
    initials: "MC",
    name: "Marcus Chen",
    handle: "@marcuschen",
    role: "General Manager · Coastal Grounds",
    quote:
      "Inventory sync finally matches what we pour. We stopped 3 emergency supplier runs last month because alerts flagged low beans before service.",
  },
  {
    initials: "SP",
    name: "Sana Patel",
    handle: "@sanapatel",
    role: "Owner · District Espresso",
    quote:
      "Guest profiles mean my staff greets regulars by name with their usual order. The automated SMS win-backs fill Monday afternoons again.",
  },
  {
    initials: "DK",
    name: "David Kim",
    handle: "@davidkim",
    role: "Operations Manager · Urban Brew",
    quote:
      "The QR code menu system eliminated all printing costs. Customers love ordering from their phones, and we can update prices instantly.",
  },
  {
    initials: "EW",
    name: "Emma Wilson",
    handle: "@emmawilson",
    role: "Cafe Owner · Morning Glory",
    quote:
      "Real-time analytics help us make data-driven decisions. We can see peak hours, popular items, and customer preferences at a glance.",
  },
  {
    initials: "JR",
    name: "James Rodriguez",
    handle: "@jamesrod",
    role: "Marketing Director · Bean There",
    quote:
      "Automated SMS marketing brought back so many customers. The win-back campaigns are incredibly effective and require zero effort.",
  },
  {
    initials: "ST",
    name: "Sarah Thompson",
    handle: "@sarahthompson",
    role: "Finance Manager · Coffee Corner",
    quote:
      "Customer credit tracking is a game-changer. We can offer flexible payment options while keeping perfect records of all transactions.",
  },
  {
    initials: "MB",
    name: "Michael Brown",
    handle: "@michaelbrown",
    role: "Head Chef · Artisan Roast",
    quote:
      "The recipe-based inventory system prevents waste. We always know exactly what we need to order and when supplies are running low.",
  },
];

export const posts = [
  {
    slug: "order-management",
    category: "Operations",
    title: "Complete Order Management for Cafes",
    excerpt:
      "Track every order from first tap to paid receipt—discounts, payments, status, and thermal printing in one flow.",
    readTime: "7 min",
    date: "12 March 2026",
    featureSlug: "order-management",
    body: [
      "A cafe order is not a single tap. It is a table, a guest, a ticket in the kitchen, a discount code, a payment, and a receipt. CafeManager keeps that whole path in one place so the counter and the floor are looking at the same ticket.",
      "Create an order from the table map or the till. Link it to a guest profile when you have one, or keep it walk-in. Status moves from created to in progress, ready, served, and paid. Staff never have to shout across the bar to ask which flat white is still open.",
      "Discounts and promotions apply at the ticket, not in a separate spreadsheet. Payment methods are recorded so revenue reports match the cash drawer. Thermal printers sit on the same flow—no extra driver hunt at 7am.",
      "Void guard stops accidental deletes during a rush. Managers can still correct a ticket, but the action is logged. That is the difference between a POS that “kind of works” and a system you can trust at month end.",
    ],
  },
  {
    slug: "tables-customers",
    category: "CRM",
    title: "Table & Customer Management for Coffee Shops",
    excerpt:
      "See every table’s status, tie orders to guests, and track debt and purchase history without a separate CRM.",
    readTime: "6 min",
    date: "18 March 2026",
    featureSlug: "tables-customers",
    body: [
      "The floor is a live map. Tables show Available, Occupied, or Needs Cleaning. During a rush that single glance tells a host where to seat, a barista who needs a top-up, and a manager who is waiting on a bill.",
      "Orders attach to tables and to people. Regulars get a profile with their usual drink, last visit, and open credit. Staff greet by name without keeping a paper notebook behind the espresso machine.",
      "Credit and debt live on the same record. If a regular runs a tab, you know the balance and can send a reminder instead of chasing it at the door. Purchase history helps you suggest the next pastry without guessing.",
      "You do not need a second CRM. Guest data, tickets, and money owed stay next to the table map so the person taking the order is the person who already knows the guest.",
    ],
  },
  {
    slug: "inventory",
    category: "Inventory",
    title: "Recipe-Based Inventory for Cafes",
    excerpt:
      "Link menu items to ingredients, auto-deduct stock on every order, and get low-stock alerts before you run out mid-service.",
    readTime: "8 min",
    date: "24 March 2026",
    featureSlug: "inventory",
    body: [
      "Inventory fails in cafes when a latte is one SKU and milk is another, and nobody subtracts 180ml when the ticket prints. Recipes fix that. Each menu item lists ingredients and quantities. An order deducts stock automatically.",
      "Low-stock alerts fire before the afternoon rush, not after the last oat milk is gone. Purchase entry and stock adjustments keep the numbers honest when a bag arrives late or a jug is wasted.",
      "You can see which drinks cannot be made because an ingredient is short. That is kinder to guests than taking an order you cannot finish. Purchase history shows what you actually use, not what last month’s invoice guessed.",
      "Waste drops because prep matches recipes. Emergency supplier runs drop because the alert hit in the morning. The kitchen and the till finally agree on what left the shelf.",
    ],
  },
  {
    slug: "sms-marketing",
    category: "Marketing",
    title: "Event-Based SMS Marketing for Cafes",
    excerpt:
      "Automate welcome texts, loyalty discounts after repeat orders, debt reminders, and win-back campaigns with custom codes.",
    readTime: "6 min",
    date: "2 April 2026",
    featureSlug: "sms-marketing",
    body: [
      "Most cafe marketing dies in a draft. Event-based SMS runs without a campaign calendar. A new guest gets a welcome. A second and third order can unlock a code. An inactive regular gets a win-back. A tab can get a polite reminder.",
      "Each event has its own message and an optional discount code with an expiry. Codes are unique enough to track, short enough to type at the till. Nothing is blasted to the whole list at 8am on a Monday unless you choose that.",
      "Win-backs are the quiet revenue. Monday afternoons fill again because last month’s regulars got a reason to return, not because someone sat down to write 200 texts.",
      "You stay in control of tone and timing. The system fires the event; you wrote the copy once. That is the “set and forget” layer owners actually keep using.",
    ],
  },
  {
    slug: "analytics",
    category: "Analytics",
    title: "Analytics & Reporting for Cafe Owners",
    excerpt:
      "Track revenue, profit, discounts, payment mix, and bestsellers with reports built for daily decisions—not accountant spreadsheets.",
    readTime: "7 min",
    date: "9 April 2026",
    featureSlug: "analytics",
    body: [
      "Collected revenue is not the same as tickets written. Discounts, comps, and unpaid tabs sit in between. The dashboard shows cash actually received, discounts given, and margin so a manager can close the day without exporting three CSVs.",
      "Payment mix tells you whether card fees or cash handling is the real story. Orders by table show which seats earn. Bestsellers tell the pastry case what to bake tomorrow, not what looked pretty on Instagram.",
      "Live wait times and active order value keep the floor honest during service. After close, daily revenue and peak-hour charts inform staffing for the next week.",
      "These reports are for the person opening the cafe at 6:30, not only for the accountant in May. If a number cannot change a decision today, it does not sit on the home dashboard.",
    ],
  },
  {
    slug: "digital-menu",
    category: "Menus",
    title: "Digital Menu Builder with QR Codes",
    excerpt:
      "Publish branded digital menus with 33 themes, categories, photos, and instant QR codes—update prices without reprinting.",
    readTime: "5 min",
    date: "16 April 2026",
    featureSlug: "digital-menu",
    body: [
      "Printed menus age the moment milk prices move. A digital menu with a QR code on the table tent lets guests browse on their phone—no app install, no reprint, no “sorry, the board is wrong.”",
      "Pick from 33 themes, add categories, photos, and descriptions, then generate a QR code for the counter or every table. Price changes go live when you save. Seasonal drinks appear without a designer ticket.",
      "Guests can place orders from the same page when you enable it. The ticket still lands in the same order board the staff already use. Inventory still deducts. One menu, one source of truth.",
      "Printing costs drop to table tents and a counter sign. The menu itself stays as current as this morning’s specials.",
    ],
  },
];

export const roadmap = {
  comingSoon: [
    {
      tag: "CRM",
      title: "Customer Behavior Analytics",
      description:
        "Track order patterns, favorite items, visit frequency, and spending habits. Identify VIP customers, predict churn risk, and personalize marketing campaigns.",
      outcome: "Boost customer retention",
    },
    {
      tag: "Operations",
      title: "Automated Rush Hour Alerts",
      description:
        "Get SMS/push notifications 30–60 minutes before predicted rush periods, with suggested actions: call backup staff, prep popular items, adjust availability.",
      outcome: "Stay ahead of demand",
    },
    {
      tag: "Analytics",
      title: "Advanced Analytics Dashboard",
      description:
        "Deep-dive analytics with profit margins by item, peak hour analysis, staff performance, customer acquisition cost, and lifetime value.",
      outcome: "Data-driven decisions",
    },
    {
      tag: "Marketing",
      title: "WhatsApp Integration",
      description:
        "Send automated messages via WhatsApp in addition to SMS. Better engagement where WhatsApp is the primary messaging platform.",
      outcome: "Global reach",
    },
  ],
  inDevelopment: [
    {
      tag: "Integration",
      title: "POS System Integration",
      description:
        "Two-way sync with popular POS systems. Orders, payments, and inventory stay aligned without double entry.",
      outcome: "Eliminate double-entry",
    },
    {
      tag: "Mobile",
      title: "Mobile App for Staff",
      description:
        "iOS and Android apps for waitstaff to take orders tableside, check table status, view guest info, and get live order notifications.",
      outcome: "Faster table service",
    },
  ],
  planned: [
    {
      tag: "Analytics",
      title: "AI Demand Forecasting",
      description:
        "Predict rush and slow periods from history, weather, local events, and seasonality—forecasts up to 7 days ahead.",
      outcome: "Optimize staffing & inventory",
    },
    {
      tag: "Integration",
      title: "Multi-Channel Order Integration",
      description:
        "Connect delivery platforms so every order lands in one queue and syncs with inventory and the guest database.",
      outcome: "Expand revenue streams",
    },
    {
      tag: "Inventory",
      title: "Predictive Inventory Analytics",
      description:
        "Forecast when each ingredient will run out and generate purchase orders for suppliers.",
      outcome: "Never run out of stock",
    },
    {
      tag: "Supply Chain",
      title: "Supplier Portal & Auto-Ordering",
      description:
        "Suppliers view and fulfill orders. The system sends POs when stock hits reorder points.",
      outcome: "Streamline procurement",
    },
    {
      tag: "CRM",
      title: "Loyalty Program Engine",
      description:
        "Points, tiers, punch cards, birthday bonuses, and referrals—earned automatically on each purchase.",
      outcome: "Increase repeat business",
    },
    {
      tag: "Localization",
      title: "Multi-Currency & Multi-Language",
      description:
        "Auto-conversion and a multi-language interface for international chains and tourist-heavy sites.",
      outcome: "International expansion",
    },
  ],
};

export const tools = [
  {
    slug: "qr-menu",
    title: "QR Menu Generator",
    description:
      "Build a digital menu with your cafe name and prices, then download a QR code for table tents or the counter.",
    cta: "Open tool",
  },
];

export const officers = [
  {
    role: "Secretary",
    name: "MOHAMMADEBRAHIM KOWSARI, Saber",
    status: "Active",
    appointed: "15 November 2022",
    address: "2nd Floor, College House, 17 King Edwards Road, Ruislip, London, United Kingdom, HA4 7AE",
  },
  {
    role: "Director",
    name: "MOHAMMADEBRAHIM KOWSARI, Saber",
    status: "Active",
    appointed: "15 November 2022",
    nationality: "Iranian",
    residence: "United Arab Emirates",
    dob: "December 1994",
    address: "2nd Floor, College House, 17 King Edwards Road, Ruislip, London, United Kingdom, HA4 7AE",
  },
];

export const activities = [
  "Publishing of computer games",
  "Interactive software development",
  "Information technology services",
  "Service activities",
];
