export interface PolicyBlock {
  subheading?: string;
  paragraphs?: string[];
  bullets?: string[];
  closingParagraphs?: string[];
}

export interface PolicySection {
  id: string;
  number: number;
  title: string;
  blocks: PolicyBlock[];
}

export const PRIVACY_POLICY_META = {
  title: "GEEVEE™ Privacy Policy",
  effectiveDate: "6 December 2026",
  version: "1.0",
  operator: "Collings Media Pty Ltd as trustee for the Collings Media Unit Trust (ABN 88 300 448 325)",
  email: "hello@geevee.com",
} as const;

export const PRIVACY_POLICY_SECTIONS: PolicySection[] = [
  {
    id: "introduction",
    number: 1,
    title: "Introduction",
    blocks: [
      {
        paragraphs: [
          "GEEVEE™ is an artificial intelligence and technology platform designed to help businesses and property professionals work smarter through intelligent automation, digital employees, property intelligence and business management software.",
          "We recognise that privacy, security and trust are fundamental to the relationships we build with our customers, users and business partners.",
          "GEEVEE™ is operated by Collings Media Pty Ltd as trustee for the Collings Media Unit Trust (ABN 88 300 448 325), referred to throughout this Privacy Policy as “GEEVEE”, “we”, “us” or “our”.",
          "This Privacy Policy explains how we collect, hold, use, disclose and protect personal information.",
          "We are committed to handling personal information in accordance with the Privacy Act 1988 (Cth), the Australian Privacy Principles and other applicable privacy laws.",
        ],
      },
    ],
  },
  {
    id: "scope",
    number: 2,
    title: "Scope of this Privacy Policy",
    blocks: [
      {
        paragraphs: ["This Privacy Policy applies to:"],
        bullets: [
          "GEEVEE websites and landing pages.",
          "Waitlists and early-access registrations.",
          "Marketing and promotional activities.",
          "Customer enquiries and communications.",
          "Product demonstrations and pilot programs.",
          "GEEVEE software and mobile applications as they become available.",
          "Artificial intelligence and digital employee services.",
          "Property intelligence and data services.",
          "Associated integrations and digital services.",
        ],
        closingParagraphs: [
          "Certain products and services may be subject to additional privacy notices, customer agreements and data processing terms.",
        ],
      },
    ],
  },
  {
    id: "information-we-collect",
    number: 3,
    title: "Information We Collect",
    blocks: [
      {
        paragraphs: [
          "Depending on how you interact with GEEVEE and which services are available, we may collect the following information.",
        ],
      },
      {
        subheading: "Personal and Business Information",
        bullets: [
          "Full name.",
          "Email address.",
          "Telephone number.",
          "Business or agency name.",
          "Employment details and professional role.",
          "Business address and location.",
          "Account and registration information.",
          "Communication preferences.",
        ],
      },
      {
        subheading: "Website and Technical Information",
        bullets: [
          "IP address.",
          "Browser and device information.",
          "Website usage and interaction data.",
          "Referral sources.",
          "Cookies and analytics information.",
          "Security and authentication information.",
        ],
      },
      {
        subheading: "Customer and Operational Information",
        paragraphs: [
          "When our software services become available, information processed through authorised customer accounts may include:",
        ],
        bullets: [
          "Customer relationship management records.",
          "Buyer, seller, landlord and tenant information.",
          "Property information and transaction records.",
          "Property preferences and enquiry history.",
          "Business communications and correspondence.",
          "Documents and contractual information.",
          "Tasks, appointments and workflow information.",
          "Authorised call recordings and transcripts.",
          "Artificial intelligence prompts, instructions and generated outputs.",
          "Information obtained through authorised third-party integrations.",
          "Business performance and operational information.",
        ],
        closingParagraphs: [
          "We seek to collect only information reasonably necessary for our business functions and the services we provide.",
          "We do not intentionally collect sensitive information unless it is reasonably necessary, legally permitted and any required consent has been obtained.",
        ],
      },
    ],
  },
  {
    id: "how-we-collect",
    number: 4,
    title: "How We Collect Information",
    blocks: [
      {
        paragraphs: ["We may collect personal information through:"],
        bullets: [
          "Website forms and waitlist registrations.",
          "Direct communications with individuals and businesses.",
          "Account registrations and product usage.",
          "Customer-authorised data imports.",
          "Third-party software integrations.",
          "Publicly available information and lawfully accessible data sources.",
          "Licensed property and business data providers.",
          "Website analytics and cookies.",
          "Authorised business communications and recordings.",
          "Product demonstrations and customer onboarding.",
        ],
        closingParagraphs: [
          "Where practicable, we collect personal information directly from the individual concerned.",
          "Where information is supplied by a business customer or third-party provider, we require that information to be provided and handled in accordance with applicable laws and contractual obligations.",
        ],
      },
    ],
  },
  {
    id: "how-we-use",
    number: 5,
    title: "How We Use Information",
    blocks: [
      {
        paragraphs: ["We may use personal information to:"],
        bullets: [
          "Provide, operate and maintain our services.",
          "Manage waitlists and early-access registrations.",
          "Communicate product updates and announcements.",
          "Respond to enquiries and provide customer support.",
          "Authenticate users and manage account access.",
          "Deliver artificial intelligence and automation functionality.",
          "Provide property intelligence and business analytics.",
          "Facilitate authorised software integrations.",
          "Generate reports, recommendations and workflow assistance.",
          "Personalise authorised product functionality.",
          "Monitor and improve service performance.",
          "Detect and prevent fraud, misuse and security incidents.",
          "Comply with legal and regulatory obligations.",
          "Manage our business operations and customer relationships.",
        ],
        closingParagraphs: [
          "We will not use personal information for unrelated purposes unless permitted by law or appropriately authorised.",
        ],
      },
    ],
  },
  {
    id: "ai-and-automated-processing",
    number: 6,
    title: "Artificial Intelligence and Automated Processing",
    blocks: [
      {
        paragraphs: [
          "GEEVEE is developing artificial intelligence technology designed to assist businesses with administrative, operational, analytical, marketing and communication tasks.",
          "As these services become available, artificial intelligence may be used to:",
        ],
        bullets: [
          "Analyse information and identify relevant business opportunities.",
          "Match property information with customer preferences.",
          "Generate recommendations and reports.",
          "Summarise documents and communications.",
          "Transcribe and analyse authorised conversations.",
          "Draft correspondence and marketing content.",
          "Prioritise tasks and recommend actions.",
          "Assist with business prospecting and customer relationship management.",
          "Analyse property market information.",
          "Execute authorised business workflows.",
          "Support business planning and decision-making.",
        ],
        closingParagraphs: [
          "Depending on the feature, AI systems may process contact information, property information, communication records, customer preferences and business operational data.",
          "Artificial intelligence outputs may contain inaccuracies and should be reviewed where appropriate.",
          "Our AI services are intended to operate within defined permissions, access controls and authorisation settings.",
          "Before introducing automated decision-making functionality that could significantly affect an individual's rights or interests, we will provide relevant information about the categories of personal information used, the types of decisions involved and the role of automated processing, as required by applicable privacy laws.",
          "Individuals may contact us to raise concerns about automated processing or request further information.",
        ],
      },
    ],
  },
  {
    id: "data-architecture-ownership-independence",
    number: 7,
    title: "Data Architecture, Ownership and Independence",
    blocks: [
      {
        paragraphs: [
          "GEEVEE is being developed around a data architecture designed to support shared property intelligence while protecting the confidentiality, independence and commercial interests of individual businesses, property professionals and their customers.",
          "Our approach is founded on the principle that access to shared property intelligence does not provide access to another business's private customer information.",
        ],
      },
      {
        subheading: "7.1 Property Brain and Shared Property Intelligence",
        paragraphs: [
          "GEEVEE is developing a centralised property intelligence infrastructure known as Property Brain.",
          "Property Brain is designed to organise, connect and analyse property-related information through consistent property identifiers, structured data and intelligent technology.",
          "Information within Property Brain may include:",
        ],
        bullets: [
          "Property addresses and geographical information.",
          "Unique property identifiers.",
          "Property characteristics and attributes.",
          "Historical property information.",
          "Property market statistics and trends.",
          "Publicly available property information.",
          "Appropriately licensed third-party property information.",
          "Planning, zoning and geographical information.",
          "Property market analytics and intelligence.",
          "Appropriately de-identified or aggregated statistical information.",
        ],
        closingParagraphs: [
          "Access to shared property intelligence is subject to applicable privacy laws, data licensing arrangements, source restrictions and user permissions.",
          "The inclusion of a property within Property Brain does not automatically make confidential information associated with that property available to other customers.",
        ],
      },
      {
        subheading: "7.2 Private Agency and Business Data",
        paragraphs: [
          "GEEVEE is designed to maintain separate, permission-controlled data environments for individual business customers.",
          "Private agency and business information may include:",
        ],
        bullets: [
          "Customer and contact databases.",
          "Buyer, seller, landlord and tenant profiles.",
          "Customer preferences and requirements.",
          "Private and off-market property listings.",
          "Appraisals and vendor opportunities.",
          "Prospecting records and lead information.",
          "Offers, negotiations and transaction information.",
          "Business communications and correspondence.",
          "Internal notes and documents.",
          "Financial and business performance information.",
          "Customer-specific artificial intelligence instructions, memory and insights.",
        ],
        closingParagraphs: [
          "This information is intended to remain accessible only to the relevant business customer, its authorised users and authorised service personnel or systems where necessary to provide, maintain and secure the services.",
          "Private agency information is not intended to form part of an unrestricted shared database accessible to other businesses.",
        ],
      },
      {
        subheading: "7.3 Property and Person Identifiers",
        paragraphs: [
          "GEEVEE may use unique property and person identifiers to organise information, identify duplicate records, maintain data accuracy and support authorised functionality across its technology infrastructure.",
          "The existence of a common identifier does not grant access to all information associated with a property or individual.",
          "Access to underlying records, relationships, communications and personal information is governed by applicable permissions, customer authorisations, privacy requirements and data source restrictions.",
          "Where multiple businesses maintain records relating to the same property or individual, each business's confidential relationship information is intended to remain separately protected.",
        ],
      },
      {
        subheading: "7.4 Agency Isolation and Access Controls",
        paragraphs: [
          "GEEVEE is developing an agency-level data isolation framework, internally referred to as Agency Key.",
          "This framework is designed to associate private business information with the relevant customer organisation and restrict access according to authorised permissions.",
          "The intended framework applies to:",
        ],
        bullets: [
          "Customer databases and records.",
          "Property and contact relationships.",
          "Documents and file storage.",
          "Search functionality.",
          "Artificial intelligence services and memory.",
          "Reporting and analytics.",
          "Software integrations and APIs.",
          "Automated workflows.",
          "Data exports.",
          "Communications and messaging.",
        ],
        closingParagraphs: [
          "Access is intended to be restricted at the underlying system and data levels, rather than relying solely on restrictions within the user interface.",
          "GEEVEE intends to implement appropriate access monitoring, audit logging and security testing to support these controls before making commercial multi-agency services available.",
        ],
      },
      {
        subheading: "7.5 Independence from Affiliated Businesses",
        paragraphs: [
          "GEEVEE is being developed as a technology platform intended to support independent businesses, including businesses that may compete with one another.",
          "Common ownership, directors, shareholders, management or commercial relationships do not automatically authorise access to another customer's confidential information.",
          "This principle applies equally to Collings Real Estate and any other affiliated or related business.",
          "Where an affiliated business uses GEEVEE, its access to customer-facing services and private business information is intended to be governed by the same applicable access controls and permissions as other business customers.",
          "GEEVEE's intended commercial commitments are that:",
        ],
        bullets: [
          "Private customer databases will not be made available to competing real estate agencies for their commercial advantage.",
          "Confidential buyer, seller, landlord and tenant information will not be used to generate business opportunities for affiliated real estate agencies.",
          "Customer leads will not be redirected to affiliated businesses without appropriate authorisation.",
          "Private business information will not be sold to competing businesses.",
          "Confidential customer information will not be used to provide affiliated businesses with an unfair commercial advantage.",
        ],
        closingParagraphs: [
          "Any authorised transfer of personal information between GEEVEE and an affiliated business must comply with applicable privacy laws, customer agreements and relevant consent requirements.",
        ],
      },
      {
        subheading: "7.6 Customer Data Rights and Control",
        paragraphs: [
          "Business customers retain their existing ownership and other applicable rights in the information they lawfully provide to GEEVEE.",
          "Providing information to GEEVEE does not, by itself, transfer ownership of a customer's confidential business database to GEEVEE.",
          "GEEVEE processes customer information for authorised service delivery, security, maintenance and other disclosed and lawful purposes.",
          "Subject to applicable agreements, licensing restrictions and legal obligations, customers will be able to request access to, export, correction, return or deletion of their information.",
          "Nothing in this section removes the privacy rights of individuals whose personal information is held within a business customer's database.",
        ],
      },
      {
        subheading: "7.7 Third-Party Data and Licensing",
        paragraphs: [
          "GEEVEE may obtain information from licensed property data providers, government sources, authorised software integrations and other lawful sources.",
          "Third-party information may be subject to restrictions concerning:",
        ],
        bullets: [
          "Access and permitted users.",
          "Storage and retention.",
          "Display and distribution.",
          "Artificial intelligence processing.",
          "Data exports.",
          "Commercial use.",
          "Sharing between products or businesses.",
        ],
        closingParagraphs: [
          "Access to third-party information through GEEVEE does not automatically grant ownership or unrestricted rights to use or redistribute that information.",
          "GEEVEE intends to maintain appropriate data source identification, licensing controls and permission frameworks to support compliance with these restrictions.",
        ],
      },
      {
        subheading: "7.8 Aggregated and De-Identified Intelligence",
        paragraphs: [
          "GEEVEE may use appropriately aggregated or de-identified information to understand market trends, evaluate service performance, improve technology and develop general property and business intelligence.",
          "Such information must be processed in a manner that appropriately addresses the risk of identifying individuals or revealing confidential customer information.",
          "Removing names or contact details alone does not necessarily constitute effective de-identification.",
          "Private agency information will not be made available to competing businesses through aggregated analytics where doing so would disclose confidential commercial information or enable the identification of protected customer records.",
        ],
      },
      {
        subheading: "7.9 Artificial Intelligence Data Boundaries",
        paragraphs: [
          "GEEVEE's artificial intelligence services are designed to operate within applicable customer, agency and individual permissions.",
          "An artificial intelligence employee or automated workflow acting for one business is not intended to access another business's confidential information without specific lawful authorisation.",
          "Customer-specific artificial intelligence memory, instructions, communications and operational insights are intended to remain subject to the relevant customer's data access boundaries.",
          "Confidential customer information will not be used to train general-purpose or shared artificial intelligence models without appropriate authorisation and compliance with applicable privacy requirements.",
        ],
      },
      {
        subheading: "7.10 Data Sharing Between GEEVEE and Other Platforms",
        paragraphs: [
          "GEEVEE may integrate with other technology platforms, including authorised third-party customer relationship management systems.",
          "Integration between platforms does not automatically authorise unrestricted access to personal information or confidential business data.",
          "Information may only be transferred or accessed where supported by appropriate permissions, contractual arrangements, applicable licensing rights and privacy requirements.",
          "Where personal information is transferred for an independent business purpose, appropriate notice, consent or another lawful basis must be established where required.",
        ],
      },
      {
        subheading: "7.11 Ongoing Data Governance",
        paragraphs: [
          "GEEVEE is committed to developing and maintaining appropriate data governance practices, including access controls, data classification, source identification, audit logging, retention management and security testing.",
          "As GEEVEE's products become commercially available, these principles will be supported by applicable customer agreements, data processing arrangements and verified technical controls.",
          "Our data governance framework will continue to evolve alongside our technology, regulatory obligations and customer requirements.",
        ],
      },
    ],
  },
  {
    id: "ai-model-training",
    number: 8,
    title: "Artificial Intelligence Model Training",
    blocks: [
      {
        paragraphs: [
          "Our intended approach is that confidential customer CRM records, private communications, uploaded documents and identifiable customer business data will not be used to train general-purpose or shared artificial intelligence models without appropriate authorisation.",
          "This approach will extend to third-party AI providers through appropriate provider selection, contractual arrangements and technical configuration.",
          "We may use appropriately de-identified or aggregated information to evaluate service performance, improve functionality and identify general usage trends, subject to applicable privacy laws.",
          "Where personal information is used to improve or personalise authorised customer-specific functionality, such use will be subject to applicable customer agreements and privacy requirements.",
        ],
      },
    ],
  },
  {
    id: "voice-and-transcription",
    number: 9,
    title: "Voice, Call Recording and Transcription",
    blocks: [
      {
        paragraphs: [
          "Certain future GEEVEE services may provide voice recognition, call recording, transcription, conversation analysis and automated communication functionality.",
          "Where these features are available, information may be processed to:",
        ],
        bullets: [
          "Generate conversation summaries.",
          "Identify tasks and follow-up actions.",
          "Update authorised customer records.",
          "Assist with business communications.",
          "Provide operational insights and recommendations.",
          "Improve authorised customer workflows.",
        ],
        closingParagraphs: [
          "Recording and transcription functionality must be used in accordance with applicable privacy, telecommunications and surveillance laws.",
          "Where consent or notification is legally required, appropriate consent or notification must be obtained before recording or processing conversations.",
          "Additional terms and privacy notices may apply to these services.",
        ],
      },
    ],
  },
  {
    id: "disclosure",
    number: 10,
    title: "Disclosure of Personal Information",
    blocks: [
      {
        paragraphs: ["Where reasonably necessary, we may disclose personal information to:"],
        bullets: [
          "Cloud infrastructure and hosting providers.",
          "Artificial intelligence service providers.",
          "Software and technology integration partners.",
          "Licensed data providers.",
          "Authorised employees and contractors.",
          "Customer support and communication providers.",
          "Website analytics and marketing providers.",
          "Payment processing providers, when applicable.",
          "Professional advisers, auditors and insurers.",
          "Government authorities and regulators where legally required.",
        ],
        closingParagraphs: [
          "We may also disclose information where appropriately authorised by the individual or business customer concerned.",
          "We do not disclose personal information to unrelated businesses for their independent marketing purposes without appropriate authorisation.",
        ],
      },
    ],
  },
  {
    id: "international-data",
    number: 11,
    title: "International Data Processing",
    blocks: [
      {
        paragraphs: [
          "GEEVEE may use technology infrastructure, software providers and authorised personnel located outside Australia.",
          "Personal information may therefore be processed, stored or disclosed overseas where necessary to provide and support our services.",
          "The countries in which personal information may be processed or disclosed depend on the infrastructure, service providers and authorised personnel involved.",
          "Where applicable, we take reasonable steps to ensure overseas recipients handle personal information consistently with Australian privacy requirements.",
          "Information about relevant overseas processing and disclosure arrangements will be provided where required by applicable privacy laws.",
        ],
      },
    ],
  },
  {
    id: "data-security",
    number: 12,
    title: "Data Security",
    blocks: [
      {
        paragraphs: [
          "We recognise the importance of protecting personal information and confidential business data.",
          "We take reasonable steps to protect information from misuse, interference, loss, unauthorised access, modification and disclosure.",
          "Our security program is intended to include:",
        ],
        bullets: [
          "Access controls and permission management.",
          "Secure authentication.",
          "Encryption where appropriate.",
          "Separation of customer environments and information.",
          "Security monitoring and audit logging.",
          "Secure software development practices.",
          "Vulnerability management and security testing.",
          "Incident response procedures.",
          "Restricted access to production systems.",
          "Secure data storage and backup procedures.",
          "Appropriate employee and contractor confidentiality obligations.",
          "Monitoring and management of third-party technology integrations.",
        ],
        closingParagraphs: [
          "Security measures will be reviewed and developed as our services evolve.",
          "While we take reasonable precautions, no digital platform or method of electronic storage can guarantee absolute security.",
        ],
      },
    ],
  },
  {
    id: "cookies-and-analytics",
    number: 13,
    title: "Cookies and Website Analytics",
    blocks: [
      {
        paragraphs: ["Our websites may use cookies and similar technologies to:"],
        bullets: [
          "Support website functionality.",
          "Understand how visitors interact with our websites.",
          "Measure marketing effectiveness.",
          "Improve website performance and user experience.",
          "Support security and fraud prevention.",
          "Deliver relevant advertising where applicable.",
        ],
        closingParagraphs: [
          "Third-party analytics and advertising providers may process information in accordance with their own privacy policies and applicable contractual arrangements.",
          "You may manage or disable cookies through your browser settings or available website preference controls.",
          "Disabling certain cookies may affect website functionality.",
        ],
      },
    ],
  },
  {
    id: "marketing-communications",
    number: 14,
    title: "Marketing Communications",
    blocks: [
      {
        paragraphs: ["Where permitted by law, we may contact you regarding:"],
        bullets: [
          "Product launches and announcements.",
          "Early-access opportunities.",
          "New features and services.",
          "Educational content.",
          "Events and demonstrations.",
          "Relevant promotional offers.",
        ],
        closingParagraphs: [
          "You may unsubscribe from marketing communications using the unsubscribe facility provided or by contacting hello@geevee.com.",
          "We may continue to send essential service, account, security and legal communications where necessary.",
        ],
      },
    ],
  },
  {
    id: "data-retention",
    number: 15,
    title: "Data Retention and Deletion",
    blocks: [
      {
        paragraphs: [
          "We retain personal information only for as long as reasonably necessary to fulfil the purposes for which it was collected, meet contractual obligations, resolve disputes, maintain security and comply with applicable laws.",
          "When personal information is no longer required, we take reasonable steps to securely destroy or de-identify it, subject to lawful retention requirements.",
          "Customers may request the return, export or deletion of their information in accordance with applicable service agreements and legal obligations.",
          "Certain information may remain temporarily within secure backup systems until it is removed through established retention processes.",
        ],
      },
    ],
  },
  {
    id: "access-and-correction",
    number: 16,
    title: "Access and Correction",
    blocks: [
      {
        paragraphs: [
          "You may request access to personal information we hold about you or request that inaccurate, incomplete or outdated information be corrected.",
          "You may also contact us to:",
        ],
        bullets: [
          "Request deletion of information, where applicable.",
          "Withdraw consent where processing relies on consent.",
          "Update your communication preferences.",
          "Raise concerns about AI processing.",
          "Request further information about our privacy practices.",
        ],
        closingParagraphs: [
          "We may need to verify your identity before responding to certain requests.",
          "Where information is managed on behalf of a business customer, we may refer your request to that business where appropriate.",
          "We will respond within a reasonable period and in accordance with applicable legal requirements.",
          "Where access or correction is refused, we will provide reasons and information about available complaint mechanisms where required by law.",
        ],
      },
    ],
  },
  {
    id: "data-breaches",
    number: 17,
    title: "Data Breaches",
    blocks: [
      {
        paragraphs: [
          "If we become aware of a suspected or confirmed data breach, we will take appropriate steps to investigate, contain and address the incident.",
          "Where required under the Notifiable Data Breaches scheme or other applicable laws, we will notify affected individuals and relevant regulatory authorities.",
          "We will take reasonable steps to reduce the risk of further harm and address identified security vulnerabilities.",
        ],
      },
    ],
  },
  {
    id: "third-party-services",
    number: 18,
    title: "Third-Party Services and Integrations",
    blocks: [
      {
        paragraphs: [
          "Our websites and software may contain links to or integrations with third-party services, including:",
        ],
        bullets: [
          "Customer relationship management platforms.",
          "Email and communication platforms.",
          "Property data providers.",
          "Artificial intelligence providers.",
          "Identity verification providers.",
          "Calendar and productivity platforms.",
          "Payment and financial technology providers.",
        ],
        closingParagraphs: [
          "Third-party providers may have their own privacy policies and information-handling practices.",
          "We encourage users to review the relevant third-party privacy policies before authorising integrations or providing information directly to those providers.",
          "Access to third-party systems will be subject to applicable permissions, authorisations and contractual arrangements.",
        ],
      },
    ],
  },
  {
    id: "business-restructuring",
    number: 19,
    title: "Business Restructuring and Ownership Changes",
    blocks: [
      {
        paragraphs: [
          "As GEEVEE develops, its operating structure may change, including through incorporation, corporate restructuring or the transfer of business operations to another legal entity.",
          "Where personal information is transferred as part of a lawful business restructuring, appropriate confidentiality and privacy protections will apply.",
          "We will update this Privacy Policy and provide any notification required by applicable law.",
        ],
      },
    ],
  },
  {
    id: "privacy-complaints",
    number: 20,
    title: "Privacy Complaints",
    blocks: [
      {
        paragraphs: [
          "If you believe your personal information has been mishandled or that we have breached applicable privacy obligations, please contact us using the details provided below.",
          "We will acknowledge your complaint, investigate the circumstances and seek to provide a response within 30 days where reasonably practicable.",
          "If you are dissatisfied with our response, you may contact the Office of the Australian Information Commissioner (OAIC).",
          "Office of the Australian Information Commissioner",
          "Website: www.oaic.gov.au",
          "Telephone: 1300 363 992",
        ],
      },
    ],
  },
  {
    id: "changes",
    number: 21,
    title: "Changes to This Privacy Policy",
    blocks: [
      {
        paragraphs: [
          "We may update this Privacy Policy to reflect changes to our technology, services, business operations and legal obligations.",
          "The latest version will be made available on our website, together with its effective date.",
          "Where required, we will provide additional notice of material changes.",
        ],
      },
    ],
  },
];