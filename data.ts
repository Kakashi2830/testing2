import { ServiceItem, TechnologyNode, ProjectItem, StatItem, TestimonialItem, FAQItem } from './types';

export const servicesData: ServiceItem[] = [
  {
    id: 'ai-solutions',
    title: 'Artificial Intelligence',
    description: 'Autonomous neural architectures, LLM pipelines, computer vision systems, and predictive modeling structures adapted for high-throughput enterprise scale.',
    iconName: 'Brain',
    category: 'core',
    details: [
      'Custom LLM Fine-Tuning & Quantization',
      'Retrieval-Augmented Generation (RAG) Architectures',
      'Real-time Computer Vision & Object Recognition',
      'Predictive Classification & Forecasting Models',
      'Voice-to-JSON Pipeline Processing Systems'
    ],
    techStack: ['PyTorch', 'TensorFlow', 'Gemini Ultra', 'Llama-3', 'VectorDBs'],
    metrics: { label: 'Decision Automation Speedup', value: '410%' }
  },
  {
    id: 'custom-software',
    title: 'Software Engineering',
    description: 'High-availability corporate platforms, distributed web engines, and fault-tolerant APIs designed to operate flawlessly with extreme request densities.',
    iconName: 'Code',
    category: 'core',
    details: [
      'Highly Concurrent Go / Rust Microservices',
      'Fault-Tolerant Distributed DB Systems',
      'Full-Stack Edge-Optimized Interfaces',
      'Event-Driven Messaging & Event Sourcing',
      'Automated Zero-Downtime Blue/Green Pipelines'
    ],
    techStack: ['TypeScript', 'Golang', 'Rust', 'GraphQL', 'Next.js'],
    metrics: { label: 'Operational Availability', value: '99.999%' }
  },
  {
    id: 'crm-systems',
    title: 'CRM Solutions',
    description: 'Next-generation hyper-personalized client relationship consoles using predictive analytics to optimize customer life cycles.',
    iconName: 'Database',
    category: 'platform',
    details: [
      'Intelligent Pipeline Scoring & Lead Prioritization',
      'Interactive Omni-Channel Context Trackers',
      'Real-Time Customer Sentiment Evaluation Engines',
      'Highly Dynamic Automated Outreach Protocols',
      'Universal Legacy Sync Integration Hooks'
    ],
    techStack: ['React', 'Drizzle', 'Node.js', 'PostgreSQL', 'Kafka'],
    metrics: { label: 'Conversion Velocity Gain', value: '+64%' }
  },
  {
    id: 'erp-solutions',
    title: 'ERP Systems',
    description: 'Hyper-consolidated resource planning engines aligning logistics, financial Ledgers, talent pools, and operations in a real-time ledger.',
    iconName: 'Layers',
    category: 'platform',
    details: [
      'Automated Supply Chain Ledger Management',
      'Double-Entry Cryptographically Sealed General Ledgers',
      'Real-Time Predictive Resource Allocators',
      'Unified Corporate Operations Central Panel',
      'Cross-Border Compliant Regulatory Audit Tools'
    ],
    techStack: ['Java', 'Kubernetes', 'Redis', 'D3.js', 'Apache Flink'],
    metrics: { label: 'Inventory Holding Savings', value: '34%' }
  },
  {
    id: 'mobile-applications',
    title: 'Mobile Engineering',
    description: 'Blistering fast, native iOS & Android architectures configured with reactive logic and offline-first state synchronicity.',
    iconName: 'Smartphone',
    category: 'core',
    details: [
      'Native Swift & Kotlin Fluid Architecture',
      'Cross-Platform Declarative Performance Mastery',
      'Offline-First Local DB Encryption Sync',
      'Custom GPU-Driven Layout & Fluid Transitions',
      'Ultra-Low Battery Push Telemetry Sockets'
    ],
    techStack: ['SwiftUI', 'Kotlin Compose', 'Flutter', 'SQLite', 'WebRTC'],
    metrics: { label: 'App Store Store Rating Mean', value: '4.91/5' }
  },
  {
    id: 'iot-smart',
    title: 'IoT & Smart Technology',
    description: 'Low-latency edge orchestration meshes capturing sensor arrays, handling real-time telemetry, and deploying localized AI models.',
    iconName: 'Cpu',
    category: 'infrastructure',
    details: [
      'Hardware-Isolated Edge Computing Architectures',
      'High-Throughput MQTT / CoAP Stream Clusters',
      'Localized Vector AI Models for MCU Cores',
      'Over-the-Air Cryptographically Verified Firmware',
      'Industrial Modbus & CAN Bus Smart Integrations'
    ],
    techStack: ['C++', 'Rust-Embedded', 'FreeRTOS', 'ESP32', 'MQTT'],
    metrics: { label: 'Sensor-to-Cloud Latency', value: '<12ms' }
  },
  {
    id: 'cloud-solutions',
    title: 'Cloud Services',
    description: 'Sovereign cloud setups, dynamic Kubernetes grids, and serverless infrastructures engineered for zero-touch horizontal scalability.',
    iconName: 'Cloud',
    category: 'infrastructure',
    details: [
      'Multi-Zone Highly Available Kubernetes Grids',
      'Terraform / Pulumi Real-Time IaC Infrastructure',
      'Advanced Edge Cache Routing & Content Meshes',
      'Strict Zero-Trust Perimeter & Identity Access',
      'Dynamic Horizontal Auto-Scaling Configurations'
    ],
    techStack: ['GCP', 'AWS', 'Docker', 'Kubernetes', 'Terraform'],
    metrics: { label: 'Infrastructure Cost Decrease', value: '45%' }
  },
  {
    id: 'process-automation',
    title: 'Process Automation',
    description: 'Cognitive agent bots and automated orchestration layers that connect legacy APIs, crunch invoices, and coordinate cross-department flows.',
    iconName: 'Workflow',
    category: 'platform',
    details: [
      'Robotic Cognitive Agent Bot Orchestration',
      'Intelligent OCR & Schema-Free Document Extraction',
      'Self-Healing Execution Trees with Fallbacks',
      'Unified Business Process Telemetry Interfaces',
      'Dynamic Event Broker Action Frameworks'
    ],
    techStack: ['Python', 'Temporal.io', 'Node.js', 'Docker', 'OpenCV'],
    metrics: { label: 'FTE Repetitive Hours Freed', value: '18,500hr' }
  }
];

export const techUniverseNodes: TechnologyNode[] = [
  { id: 'u-1', label: 'Neural Core AI', angle: 0, speed: 0.007, distance: 130, size: 10, color: '#06d6a0', category: 'Intelligence', details: 'Cognitive decision matrix models running 24/7', status: 'active' },
  { id: 'u-2', label: 'WebAssembly Grid', angle: 0.8, speed: 0.005, distance: 190, size: 8, color: '#3b82f6', category: 'Runtime', details: 'Sandboxed high performance client execution meshes', status: 'synced' },
  { id: 'u-3', label: 'Kafka Stream Mesh', angle: 1.6, speed: 0.004, distance: 230, size: 9, color: '#f59e0b', category: 'Data', details: 'High-throughput event queue feeding neural arrays', status: 'active' },
  { id: 'u-4', label: 'EdgeMCU firmware', angle: 2.4, speed: 0.006, distance: 160, size: 7, color: '#ec4899', category: 'Hardware', details: 'Over-the-air firmware updates compiled in Rust', status: 'synced' },
  { id: 'u-5', label: 'K8s Cluster Node', angle: 3.2, speed: 0.003, distance: 280, size: 11, color: '#10b981', category: 'Infra', details: 'Self-healing horizontally autoscaling deployments', status: 'synced' },
  { id: 'u-6', label: 'Vector Database', angle: 4.0, speed: 0.0045, distance: 210, size: 8, color: '#8b5cf6', category: 'Semantic', details: 'High-dimensional embeddings semantic indexers', status: 'indexing' },
  { id: 'u-7', label: 'WebRTC Sockets', angle: 4.8, speed: 0.008, distance: 140, size: 6, color: '#06b6d4', category: 'Realtime', details: 'Peer-to-peer real-time video and data transport', status: 'active' },
  { id: 'u-8', label: 'Double Ledger', angle: 5.6, speed: 0.0035, distance: 260, size: 7, color: '#f43f5e', category: 'Ledger', details: 'Cryptographically locked immutable ledger accounts', status: 'active' }
];

export const projectsData: ProjectItem[] = [
  {
    id: 'apex-logistics',
    title: 'Apex IoT Ledger & ERP integration',
    client: 'Apex Global Logistics',
    category: 'Logistics & Smart Ledger',
    description: 'We built a unified ERP ledger synchronized with 45,000 active ocean cargo shipping IoT transceivers, optimizing route drift.',
    longDescription: 'Apex required a seamless general ledger architecture that could intake real-time GPS, temperature, and acceleration streams from 45,000 active vessels and containers. We engineered a Rust-based stream pipeline feeding a partitioned PostgreSQL ledger alongside an interactive dashboard. This setup uses a predictive model to alert controllers to container seal failures, temperature shifts, or shipping delay deviations 12 hours before they occur.',
    tags: ['IoT Sensors', 'Rust Stream Engine', 'Dynamic ERP Ledger', 'Predictive Alerting'],
    metrics: { label: 'Route Fuel Burn Cut', value: '14.2%', trend: 'up' },
    color: '#06b6d4',
    dashboardSnapshot: {
      labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00'],
      data: [120, 155, 142, 185, 210, 195, 220]
    }
  },
  {
    id: 'neural-health',
    title: 'Synapse Diagnostic Intelligence Suite',
    client: 'Synapse Clinique Network',
    category: 'Autonomous AI MedTech',
    description: 'A fully HIPAA-compliant secure medical vision tool classifying MRI slice abnormalities with custom edge-quantized CNN models.',
    longDescription: 'Collaborating with the Synapse Medical Network, we designed an automated imaging diagnosis suite. It leverages an advanced Convolutional Neural Network (CNN) architecture trained on verified anonymous research datasets. The platform processes raw medical scans on the hospital premises using secure GPU servers. It detects minute visual micro-lesions, scoring them on a multi-vector urgency chart with a false positive margin of less than 0.04%.',
    tags: ['Computer Vision', 'PyTorch CNN', 'HIPAA Cryptography', 'Edge Inferencing'],
    metrics: { label: 'Early Detection Accuracy', value: '99.4%', trend: 'up' },
    color: '#3b82f6',
    dashboardSnapshot: {
      labels: ['Q1', 'Q2', 'Q3', 'Q4', 'Y1', 'Y2', 'Y3'],
      data: [72, 85, 91, 96, 98, 99.1, 99.4]
    }
  },
  {
    id: 'equinox-crm',
    title: 'Equinox FinTech Sales Engine & CRM',
    client: 'Equinox Asset Management',
    category: 'FinTech Sales CRM',
    description: 'An AI-driven FinTech relations suite combining lead scoring, sentiment parsing, and email pipeline generators.',
    longDescription: 'Equinox managed hundreds of ultra-high-net-worth investor relationships across isolated communications apps. We orchestrated a consolidated FinTech CRM. It analyzes investor sentiment across mail logs, logs verbal call highlights via audio AI, and computes historical investment propensity. Crucially, the system predicts when an investor is primed for portfolio rebalancing, assisting financial advisors with automatically generated briefs.',
    tags: ['CRM Architecture', 'LLM Mail Analysis', 'Sentiment Scoring', 'FinTech Telemetry'],
    metrics: { label: 'Advisor Relationship Volume', value: '+180%', trend: 'up' },
    color: '#8b5cf6',
    dashboardSnapshot: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
      data: [340, 480, 590, 710, 840, 950, 1120]
    }
  }
];

export const statisticsData: StatItem[] = [
  { id: 'stat-1', label: 'Projects Delivered', value: 10, suffix: '+', prefix: '', description: 'Production-grade enterprise and web deployments globally.', trend: 'Active' },
  { id: 'stat-2', label: 'AI Solutions Configured', value: 6, suffix: '+', prefix: '', description: 'Active custom cognitive models, LLM workflows, and intelligent modules.', trend: 'Highly Accurate' },
  { id: 'stat-4', label: 'Mobile Apps Developed', value: 4, suffix: '+', prefix: '', description: 'Declarative iOS & Android applications in active mobile app stores.', trend: '5.0 Rating' },
  { id: 'stat-3', label: 'Clients Served', value: 8, suffix: '+', prefix: '', description: 'Tech innovators, fast-growing startup founders, and brand partners.', trend: '100% Retained' }
];

export const testimonialsData: TestimonialItem[] = [
  {
    id: 't-1',
    author: 'Elena Rostova',
    role: 'VP of Engineering',
    company: 'NexaLogistics Logistics',
    quote: 'Cygnatrix engineered our logistics IoT stream engine. It handles our massive telemetry stream with millisecond-grade performance. Their dedication to architectural excellence is outstanding.',
    avatarSeed: 'elena',
    impactMetric: '30% Transit Delay Avoided'
  },
  {
    id: 't-2',
    author: 'Devon Vance',
    role: 'Chief Technology Officer',
    company: 'AeroGroup Aviation',
    quote: 'Our custom core ERP system was ancient and brittle. Cygnatrix replaced it with a Go and React double-entry ledger that syncs our Global Hangars. They are hands down the best premium team.',
    avatarSeed: 'devon',
    impactMetric: '$4.2M Yearly Cost Savings'
  },
  {
    id: 't-3',
    author: 'Dr. Jun-Ho Park',
    role: 'Director of AI & Diagnostics',
    company: 'Seoul Biotech Systems',
    quote: 'The image recognition suite Cygnatrix developed for our MRI scanners outperformed our previous model. It integrated smoothly with our HIPAA guidelines and is simple for doctors to interact with.',
    avatarSeed: 'junho',
    impactMetric: 'MRI Anomalies Picked in 1.4s'
  }
];

export const faqData: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How do you structure the design and discovery sprint of new enterprise plans?',
    answer: 'We deploy an immersive architectural discovery run. Over two weeks, our senior software architects map your legacy code, model data ingestion shapes, and outline precise target APIs to design a complete system spec.'
  },
  {
    id: 'faq-2',
    question: 'Can your proprietary AI implementations process data offline or on-premise?',
    answer: 'Absolutely. We specialize in edge-isolation. We compile, quantize, and deploy bespoke neural models directly onto your internal GPU configurations or isolated cloud architectures, fully protecting sensitive customer data.'
  },
  {
    id: 'faq-3',
    question: 'How are client support agreements and microservice scaling agreements handled?',
    answer: 'We provide dedicated tier-3 Site Reliability Engineering cohorts offering around-the-clock service. Each service block is backed by an enterprise-tier Service Level Agreement committing to 99.999% system availability.'
  }
];
