const dict = {
  productName: "Lumina AI",
  productSlogan: "Next-Gen All-in-One AI Assistant",
  productDescription: "One platform, unlock AI's full potential. From creative writing to code generation, from data analysis to marketing automation, Lumina AI boosts your productivity by 10x.",

  nav: {
    capabilities: "Capabilities",
    useCases: "Use Cases",
    features: "Features",
    howItWorks: "How It Works",
    data: "Benchmarks",
    testimonials: "Testimonials",
    pricing: "Pricing",
    faq: "FAQ",
  },

  hero: {
    badge: "🚀 Trusted by 100,000+ businesses worldwide",
    title: "Redefine Your",
    titleHighlight: "Way of Working",
    subtitle: "Lumina AI integrates GPT-4, Claude, Gemini, and other top-tier models into one platform. Smart conversations, document analysis, image generation, code assistance, data analytics, and workflow automation — all in one place. No more switching between tools.",
    cta: "Get Started Free",
    ctaSecondary: "Watch Demo",
    stats: [
      { value: "100K+", label: "Active Users" },
      { value: "50+", label: "Languages" },
      { value: "99.9%", label: "Uptime" },
      { value: "ISO 27001", label: "Certified" },
    ],
  },

  capabilities: {
    title: "What Lumina AI Can Do",
    subtitle: "Six core capabilities covering all your work scenarios",
    items: [
      {
        icon: "💬",
        title: "Smart Conversations",
        description: "Switch between GPT-4, Claude 3.5, Gemini 2.5 and more. 200K token context window handles lengthy content with ease. Multi-turn conversation memory, topic tracking, and intent understanding built-in.",
      },
      {
        icon: "📄",
        title: "Document Understanding",
        description: "Upload PDF, Word, Excel, PPT, images and more. AI automatically extracts key information. Supports contract review, paper summarization, financial report analysis, and other professional scenarios.",
      },
      {
        icon: "🎨",
        title: "Image Generation",
        description: "Integrated with DALL·E 3 and Stable Diffusion. Generate high-quality images from text descriptions. Style control, custom dimensions, batch generation for design and marketing needs.",
      },
      {
        icon: "💻",
        title: "Code Assistant",
        description: "50+ programming languages supported. Code generation, explanation, debugging, refactoring, and review. GitHub Copilot-level capabilities available directly in your IDE.",
      },
      {
        icon: "📊",
        title: "Data Analysis",
        description: "Connect databases or upload CSV/Excel. Describe your analysis needs in natural language. Auto-generate charts, insights, and predictive models. SQL auto-generation and execution.",
      },
      {
        icon: "⚡",
        title: "Workflow Automation",
        description: "Drag-and-drop workflow orchestration. Chain AI capabilities into automated processes. Scheduled triggers, conditional logic, API calls — automate daily reports, customer follow-ups, and content publishing.",
      },
    ],
  },

  useCases: {
    title: "Use Cases",
    subtitle: "Wherever you work, Lumina AI is your capable assistant",
    categories: [
      {
        icon: "✍️",
        title: "Content & Writing",
        items: [
          { title: "Blog Writing", desc: "From topic ideation to final draft, AI assists in creating high-quality long-form content with SEO optimization suggestions." },
          { title: "Marketing Copy", desc: "One-click generation of social media posts, ad copy, and email marketing content, adapted for different platform styles." },
          { title: "Academic Papers", desc: "Literature review, outline generation, grammar polishing, and formatting — accelerate your academic writing workflow." },
          { title: "Video Scripts", desc: "Generate professional scripts for short videos, live streams, and courses, with shot suggestions and timing control." },
        ],
      },
      {
        icon: "💻",
        title: "Software Development",
        items: [
          { title: "Code Generation", desc: "Describe requirements in natural language, get high-quality code for React, Python, Go, and other popular stacks." },
          { title: "Bug Fixing", desc: "Paste error messages or code snippets, AI quickly identifies issues and provides fix solutions." },
          { title: "Code Review", desc: "Automatically review code quality, security vulnerabilities, and performance issues with specific improvement suggestions." },
          { title: "API Documentation", desc: "Auto-generate API docs, README files, and architecture docs from your codebase." },
        ],
      },
      {
        icon: "🎓",
        title: "Education",
        items: [
          { title: "Personalized Tutoring", desc: "Custom learning plans based on student level, adaptive exercises, and instant Q&A support." },
          { title: "Courseware Generation", desc: "Input a syllabus, auto-generate slides, handouts, and quiz questions." },
          { title: "Language Learning", desc: "Real-time conversation practice, grammar correction, writing feedback. 50+ languages for translation and learning." },
          { title: "Exam Preparation", desc: "Intelligent mock exam generation, auto-grading, and weak-point analysis." },
        ],
      },
      {
        icon: "🏢",
        title: "Enterprise Services",
        items: [
          { title: "Smart Customer Service", desc: "24/7 automated customer support with multi-turn conversations and automatic ticket creation." },
          { title: "Contract Review", desc: "Auto-identify key clauses, risk points, and irregularities, generating comprehensive review reports." },
          { title: "Recruitment", desc: "Intelligent resume screening, interview question generation, and candidate fit analysis." },
          { title: "Meeting Minutes", desc: "Speech-to-text transcription with automatic extraction of action items, decisions, and key takeaways." },
        ],
      },
      {
        icon: "📈",
        title: "Marketing & Growth",
        items: [
          { title: "SEO Content Strategy", desc: "Keyword research, competitive analysis, and content planning to boost search engine rankings." },
          { title: "A/B Testing Copy", desc: "Batch generation of ad copy and landing page variants with automatic conversion analysis." },
          { title: "User Persona Analysis", desc: "Generate user personas from behavioral data for targeted marketing strategies." },
          { title: "Social Media Management", desc: "Auto-generate publishing calendars, engagement responses, and sentiment monitoring reports." },
        ],
      },
      {
        icon: "🔬",
        title: "Data & Analytics",
        items: [
          { title: "BI Reports", desc: "Connect to databases, ask questions in natural language, get visualization reports and trend analysis." },
          { title: "Predictive Modeling", desc: "Auto-build predictive models from historical data for sales forecasting, risk assessment, and more." },
          { title: "Anomaly Detection", desc: "Real-time metric monitoring with automatic anomaly detection and alert notifications." },
          { title: "Competitive Analysis", desc: "Auto-collect competitor data and generate comparison reports with market insights." },
        ],
      },
    ],
  },

  features: {
    title: "Feature Deep Dive",
    subtitle: "Every detail crafted for an exceptional user experience",
    items: [
      {
        icon: "🧠",
        title: "Multi-Model Fusion Engine",
        description: "Lumina AI's proprietary model routing engine automatically selects the best AI model for each task type. Writing tasks use Claude, coding tasks use GPT-4, image tasks use DALL·E — optimal model for every task while reducing costs by 60%.",
        highlights: ["Smart Model Routing", "Auto Failover", "60% Cost Reduction", "3x Faster Response"],
      },
      {
        icon: "🔌",
        title: "Open API & Integrations",
        description: "Full REST API and WebSocket interfaces with seamless integration for Slack, Teams, Lark, DingTalk, and more. Multi-language SDKs for Python, JavaScript, Java — get integrated in under 10 minutes.",
        highlights: ["REST & WebSocket API", "Multi-language SDKs", "Platform Integrations", "Webhook Support"],
      },
      {
        icon: "🔒",
        title: "Enterprise-Grade Security",
        description: "Encrypted data transmission and storage with private deployment and VPC network isolation options. SOC 2 Type II and ISO 27001 certified. Complete audit logs, RBAC, and data masking for finance, healthcare, and other compliance-heavy industries.",
        highlights: ["SOC 2 / ISO 27001", "AES-256 Encryption", "RBAC Access Control", "Private Deployment"],
      },
      {
        icon: "🎛️",
        title: "Custom AI Assistants",
        description: "Create specialized AI assistants without coding. Upload knowledge bases, define roles and behaviors, configure tool integrations. Publish as web chat widgets, API endpoints, or embed in your products. Each assistant has independent conversation history, usage stats, and feedback collection.",
        highlights: ["No-Code Creation", "Knowledge Base Upload", "Role Customization", "Multi-Channel Publishing"],
      },
      {
        icon: "📚",
        title: "RAG Knowledge Retrieval",
        description: "Built on Retrieval-Augmented Generation technology, transform your enterprise documents, product manuals, and FAQs into vector knowledge bases. AI responses cite original sources with 98% retrieval accuracy. Real-time knowledge base updates without retraining.",
        highlights: ["Hybrid Search", "98% Accuracy", "Real-time Updates", "Source Attribution"],
      },
      {
        icon: "🎙️",
        title: "Multimodal Interaction",
        description: "Support text, voice, image, and video input. Speech recognition in 50+ languages with natural-sounding synthesis. Image understanding for object recognition, text extraction, scene analysis — solve math problems by photo, get image descriptions, extract text with OCR.",
        highlights: ["Voice Input/Output", "Image Understanding", "Video Analysis", "50+ Language Recognition"],
      },
    ],
  },

  howItWorks: {
    title: "How to Use Lumina AI",
    subtitle: "Start your AI journey in three simple steps, no technical background needed",
    steps: [
      {
        step: "01",
        title: "Sign Up & Choose Plan",
        description: "Register with email or Google/WeChat account in seconds. Choose the plan that fits your needs. Free trial for 14 days — no credit card required.",
        details: "Get 10,000 free tokens upon registration to immediately experience all core features. Enterprise users can contact sales for custom solutions.",
      },
      {
        step: "02",
        title: "Create Your AI Workspace",
        description: "Choose from preset templates (writing, coding, analytics, etc.) or configure from scratch. Upload knowledge base documents, connect your tools and apps.",
        details: "50+ scenario templates available with one-click creation. Import content from Notion, Google Docs, Confluence, and other platforms.",
      },
      {
        step: "03",
        title: "Start Using & Optimize",
        description: "Chat with AI, create automated workflows, generate content — start boosting your productivity. The system continuously optimizes recommendations based on your usage patterns.",
        details: "The more you use it, the better AI understands your preferences. Detailed usage stats and productivity reports show your progress clearly.",
      },
    ],
  },

  data: {
    title: "Data Speaks",
    subtitle: "Real metrics that prove Lumina AI's superior performance",
    comparison: {
      title: "Lumina AI vs Other AI Tools",
      headers: ["Capability", "Lumina AI", "ChatGPT", "Claude", "Gemini"],
      rows: [
        ["Multi-Model", "✅ Full", "❌ Own only", "❌ Own only", "❌ Own only"],
        ["Context Window", "200K tokens", "128K", "200K", "100K"],
        ["Image Gen", "✅ Built-in", "✅ DALL·E", "❌ No", "✅ Imagen"],
        ["Code Execution", "✅ Sandbox", "✅ Limited", "❌ No", "❌ No"],
        ["Knowledge RAG", "✅ Built-in", "✅ GPTs", "❌ No", "❌ No"],
        ["Workflow Automation", "✅ Visual", "❌ No", "❌ No", "❌ No"],
        ["Private Deploy", "✅ Supported", "❌ Enterprise", "❌ No", "❌ No"],
        ["Chinese Optimization", "✅ Deep", "⚠️ Basic", "⚠️ Basic", "⚠️ Basic"],
      ],
    },
    metrics: [
      { label: "Content Creation Speed", value: "300%", desc: "Average writing speed improvement" },
      { label: "Response Time Reduced", value: "85%", desc: "Average customer service response time" },
      { label: "Fewer Code Bugs", value: "67%", desc: "Code quality after AI Code Review" },
      { label: "ROI Return on Investment", value: "520%", desc: "Average first-year enterprise user return" },
    ],
    benchmark: {
      title: "Authoritative Benchmark Scores",
      items: [
        { name: "MMLU (Multi-task Language Understanding)", score: "91.2%" },
        { name: "HumanEval (Code Generation)", score: "88.7%" },
        { name: "GSM8K (Math Reasoning)", score: "94.5%" },
        { name: "C-Eval (Chinese Capability)", score: "90.1%" },
      ],
    },
  },

  testimonials: {
    title: "What Users Say",
    subtitle: "Real reviews from 100,000+ users worldwide",
    items: [
      {
        name: "Wei Zhang",
        role: "CTO",
        company: "Top E-commerce Platform",
        avatar: "👨‍💻",
        rating: 5,
        text: "Lumina AI is the most comprehensive AI platform we've ever used. The code assistant has at least doubled our development efficiency, and workflow automation saves us 3 hours of repetitive work daily. The multi-model routing feature is brilliant — it saves us significant API costs while maintaining top quality.",
      },
      {
        name: "Sarah Chen",
        role: "Content Marketing Director",
        company: "TechGrowth Inc.",
        avatar: "👩‍💼",
        rating: 5,
        text: "As someone managing a 20-person content team, Lumina AI has completely transformed how we work. From topic planning to SEO optimization, multilingual translation to social media publishing — everything happens on one platform. Our content output has tripled while quality has actually improved.",
      },
      {
        name: "Haoran Li",
        role: "Indie Developer",
        company: "Indie Hacker",
        avatar: "🧑‍🚀",
        rating: 5,
        text: "As a solo developer, I handle frontend, backend, design, and operations all by myself. Lumina AI is like having a technical co-founder — it helps me write code, create designs, and draft documentation. My new product went from idea to launch in just 3 weeks, which would've taken at least 3 months before.",
      },
      {
        name: "Emily Watson",
        role: "Head of Data Science",
        company: "DataPulse Analytics",
        avatar: "👩‍🔬",
        rating: 5,
        text: "The data analysis features are incredibly powerful! Complex data queries and visualizations can be done in natural language — no more tedious SQL writing. The predictive modeling helped us identify supply chain risks 2 weeks in advance, saving the company millions. Highly recommended for all data teams.",
      },
      {
        name: "Xiaoming Wang",
        role: "University Professor",
        company: "Peking University",
        avatar: "👨‍🏫",
        rating: 5,
        text: "Lumina AI has saved me enormous amounts of preparation time in teaching. Auto-generated courseware, intelligent exam composition, and paper grading are all incredibly useful. My students use it for learning assistance too — the language learning feature is especially helpful for international students. Education pricing is also very affordable.",
      },
      {
        name: "Alex Johnson",
        role: "VP of Engineering",
        company: "CloudStack Solutions",
        avatar: "👨‍🔧",
        rating: 5,
        text: "We evaluated nearly every AI platform on the market and chose Lumina AI. The key factors were its private deployment capability, enterprise-grade security, and comprehensive API ecosystem. Migration was smooth and tech support response time has been impressive. Our engineering team's NPS score is up 30 points.",
      },
    ],
  },

  pricing: {
    title: "Choose Your Plan",
    subtitle: "From individuals to enterprises, flexible options. All plans include a 14-day free trial.",
    plans: [
      {
        name: "Free",
        price: "$0",
        period: "/mo",
        description: "For individuals trying AI for the first time",
        features: [
          "10,000 tokens/month",
          "Basic chat functionality",
          "Single model access (GPT-4o mini)",
          "5 document uploads/month",
          "10 image generations/month",
          "Community support",
        ],
        cta: "Start Free",
        highlighted: false,
      },
      {
        name: "Pro",
        price: "$14",
        period: "/mo",
        description: "For professional power users",
        features: [
          "500,000 tokens/month",
          "All model access",
          "Unlimited document uploads",
          "500 image generations/month",
          "Full code assistant",
          "Knowledge RAG (10K docs)",
          "Priority email support",
        ],
        cta: "Start Trial",
        highlighted: true,
      },
      {
        name: "Team",
        price: "$42",
        period: "/user/mo",
        description: "For collaborative teams of 5-50",
        features: [
          "2,000,000 tokens/user",
          "All Pro features",
          "Team workspaces",
          "Workflow automation",
          "API access",
          "Knowledge RAG (100K docs)",
          "Full data analysis",
          "Dedicated CSM",
        ],
        cta: "Contact Sales",
        highlighted: false,
      },
      {
        name: "Enterprise",
        price: "Custom",
        period: "",
        description: "For large organizations of 50+",
        features: [
          "Unlimited tokens",
          "All features unlimited",
          "Private deployment",
          "SSO / SAML",
          "99.9% SLA",
          "Custom model fine-tuning",
          "VPC network isolation",
          "24/7 dedicated support",
          "Custom security audit",
        ],
        cta: "Contact Us",
        highlighted: false,
      },
    ],
  },

  faq: {
    title: "Frequently Asked Questions",
    subtitle: "Answers to common questions about Lumina AI",
    items: [
      {
        q: "How is Lumina AI different from other AI tools?",
        a: "Lumina AI is an all-in-one AI platform that integrates multiple top-tier AI models rather than being limited to a single one. Our multi-model routing engine automatically selects the optimal model for each task type, reducing costs while maintaining quality. We also offer enterprise features like knowledge base RAG, workflow automation, and private deployment that standalone model services don't provide.",
      },
      {
        q: "How is my data secured?",
        a: "We use AES-256 encryption for data transmission and storage, and are SOC 2 Type II and ISO 27001 certified. Enterprise plans support private deployment and VPC network isolation, ensuring your data stays fully under your control. We never use customer data to train models, and all conversation records can be deleted on demand.",
      },
      {
        q: "Which programming languages are supported?",
        a: "The code assistant supports 50+ programming languages including JavaScript/TypeScript, Python, Java, Go, Rust, C/C++, Ruby, PHP, Swift, Kotlin, and more, plus SQL, HTML/CSS, and Shell. Major frameworks like React, Vue, Django, and Spring Boot are also supported.",
      },
      {
        q: "What are the limitations of the free plan?",
        a: "The free plan provides 10,000 tokens per month for basic chat, document understanding, and image generation using GPT-4o mini. For full access to all features and models, you can try the Pro plan free for 14 days (no credit card required).",
      },
      {
        q: "How do I migrate from another platform?",
        a: "We provide one-click migration tools that import conversation history, documents, and configurations from ChatGPT, Claude, Notion, and other platforms. Migration typically completes within 10 minutes with no service interruption. Enterprise users also get a dedicated migration advisor for personalized guidance.",
      },
      {
        q: "Can I customize AI assistant behavior?",
        a: "Absolutely! You can describe the assistant's role, behavior rules, and domain expertise in natural language, or upload knowledge base documents to customize its knowledge scope. Each assistant can independently configure model selection, temperature, response style, and more. Publish as web chat widgets, API endpoints, or SDK embeds.",
      },
      {
        q: "How does the Team plan manage members and billing?",
        a: "The Team plan includes a full admin dashboard for member invitations, role-based permissions, usage monitoring, and cost analysis. Admins can view per-member usage reports and set usage caps with alert thresholds. Flexible monthly or annual billing — annual plans get 20% off.",
      },
      {
        q: "What support channels are available?",
        a: "We offer multi-tier support: Community forum (free users), Email support (Pro users, <4hr response), Live chat (Team users, <1hr response), Dedicated CSM (Enterprise, 24/7). We also provide comprehensive help docs, API documentation, and video tutorials.",
      },
    ],
  },

  footer: {
    product: {
      title: "Product",
      links: ["Core Features", "Use Cases", "Pricing", "Changelog", "Roadmap"],
    },
    company: {
      title: "Company",
      links: ["About Us", "Careers", "News", "Partners", "Contact"],
    },
    resources: {
      title: "Resources",
      links: ["Help Center", "API Docs", "Community", "Tutorials", "Blog"],
    },
    legal: {
      title: "Legal",
      links: ["Privacy Policy", "Terms of Service", "DPA", "Security Whitepaper"],
    },
    copyright: "© 2026 Lumina AI. All rights reserved.",
    slogan: "Empowering everyone to achieve more with AI",
  },
};

export default dict;
export type Dictionary = typeof dict;
