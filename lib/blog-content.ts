export type GuideSection = { heading: string; paragraphs: string[] };
export type GuideFaq = { question: string; answer: string };
export type PatientGuide = {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  relatedPath: string;
  relatedLabel: string;
  sections: GuideSection[];
  faqs: GuideFaq[];
  reviewedBy: string;
};

export const patientGuides: PatientGuide[] = [
  {
    slug: "malaria-test-cost-nigeria",
    title: "How Much Is a Malaria Test in Nigeria?",
    description:
      "Malaria test prices were not supplied by Inova Diagnostics. Learn what to ask for when requesting a current quote in Abuja and how to plan your visit.",
    excerpt:
      "A practical guide to requesting a current malaria test quote, confirming availability and asking about preparation and turnaround in Abuja.",
    relatedPath: "/services/malaria-test",
    relatedLabel: "Malaria test availability enquiry",
    reviewedBy: "TODO — name and credentials of a qualified medical reviewer",
    sections: [
      {
        heading: "There is no confirmed price on this website",
        paragraphs: [
          "Inova Diagnostics has not supplied a malaria test price for publication. For that reason, this guide does not quote a number, price range, discount, or payment promise. Prices can change, and an online figure from another provider may not describe the exact test, collection setting, or service you need. The most reliable step is to ask the laboratory directly for its current price before travelling.",
          "The page title reflects a common question, but it is not a price list. Inova’s current test catalogue also has not been supplied, so availability at this location must be checked. Call or WhatsApp 0903 526 1055 and say that you are asking about a malaria test. Ask the person responding to confirm whether the requested investigation is currently offered and what it costs today.",
        ],
      },
      {
        heading: "Ask for an exact, current quote",
        paragraphs: [
          "When you request a quote, use the exact wording on a clinician’s request if you have one. If you do not have a written request, explain that you are asking about a malaria test and let the provider tell you which service names are available. Do not assume that similarly named tests use the same method or cost the same amount. A laboratory can clarify the exact service it is quoting.",
          "Ask whether the amount is the total payable for the requested service or whether another charge applies. This website does not know Inova’s current billing or collection arrangements, so it cannot say which items are included. You can also ask whether payment is due before collection, which payment methods are accepted, and whether an appointment is needed. These are questions to confirm, not policies stated by this page.",
        ],
      },
      {
        heading: "Confirm availability before making a journey",
        paragraphs: [
          "The confirmed Inova address is No 29 Port Harcourt Crescent, Off Gimbiya Street, Opposite FIRS, Garki II Abuja. The supplied business hours state that the location is open 24 hours every day. Those hours do not mean that every test or sample collection arrangement is available at every hour. Before travelling, ask whether the malaria investigation you have in mind can be collected at the time you plan to arrive.",
          "If you are coming from outside Garki II, use the location page’s map link to plan your route. The website does not confirm other branches or coverage areas, and it does not provide travel times, parking information, or public transport directions. Ask the laboratory if you are uncertain that the address is appropriate for your request. Do not share a diagnosis or detailed medical history in an ordinary message unless you have confirmed that the channel is suitable.",
        ],
      },
      {
        heading: "Preparation and clinical questions",
        paragraphs: [
          "This page cannot tell you whether a malaria test is clinically appropriate or explain symptoms. A clinician should advise you about whether to test and what to do about symptoms. If a clinician requested the investigation, follow the instructions they gave you and ask them or the laboratory if a preparation detail is unclear. Do not start, stop, or change a medicine because of a general web article.",
          "No test-specific preparation instructions have been supplied for Inova. Ask the laboratory whether you need to bring a written request, whether the sample must be collected at a certain time, and whether any preparation applies to your exact investigation. If you are asking on behalf of a child or another person, mention that when asking for practical instructions; do not assume the process is identical in every case.",
        ],
      },
      {
        heading: "Ask about result timing as a separate question",
        paragraphs: [
          "Inova has not provided a turnaround time for malaria testing. Do not rely on a general estimate from another laboratory or on statements such as same-day results unless Inova confirms them for the specific service and current circumstances. Ask when the result is expected, how the laboratory will tell you that it is ready, and what identification or reference details you may need to access it.",
          "A result should be discussed with a qualified healthcare professional who knows the reason for testing and the relevant health history. A website cannot interpret a report or recommend treatment. If you need help getting a report from the laboratory, use the contact information on the Contact page. If you feel unwell or need urgent care, contact a clinician or appropriate emergency service rather than waiting for an online enquiry response.",
        ],
      },
      {
        heading: "How to contact Inova Diagnostics",
        paragraphs: [
          "Call 0903 526 1055 or open WhatsApp to the same number. You can also email info@inovadiagnosticsng.com. When asking about cost, include only the test name, whether you have a clinician’s request, and the time you hope to visit. Ask the responder to confirm the current price, whether the test is available, any preparation instructions, and the estimated turnaround before you set out.",
          "The appointment enquiry form on the website creates an email draft in your own email application. It does not automatically send information to Inova. If you choose to use it, review the draft and decide whether to send it. Inova’s response time has not been supplied, so the site does not promise when someone will reply. For a time-sensitive question, call or WhatsApp directly and use your clinical care team for health advice.",
        ],
      },
    ],
    faqs: [
      { question: "What is Inova Diagnostics’ malaria test price?", answer: "No current price was supplied for this site. Call or WhatsApp 0903 526 1055 to confirm availability and request today’s quote." },
      { question: "Does Inova offer malaria testing at night?", answer: "The supplied opening hours say 24 hours every day, but test availability by hour is not confirmed. Contact the laboratory before travelling." },
      { question: "How long does a malaria test take?", answer: "A turnaround time was not supplied. Ask Inova about the exact investigation when you request a quote." },
    ],
  },
  {
    slug: "how-to-prepare-full-blood-count-test",
    title: "How to Prepare for a Full Blood Count Test in Abuja",
    description:
      "Preparation instructions depend on the test request and patient. Learn what to confirm before a full blood count visit in Abuja; clinician review is pending.",
    excerpt:
      "A cautious checklist for confirming test-specific preparation, documents, timing and result access before a full blood count appointment.",
    relatedPath: "/services/full-blood-count",
    relatedLabel: "Full blood count availability enquiry",
    reviewedBy: "TODO — name and credentials of a qualified medical reviewer",
    sections: [
      {
        heading: "First confirm the exact test and that it is available",
        paragraphs: [
          "A full blood count, sometimes abbreviated as FBC, is a test name that a clinician may include on a request. This article is general information only and does not establish that Inova Diagnostics currently offers the test. The business’s official test list was not supplied for the website. Call or WhatsApp 0903 526 1055 before travelling and ask whether the exact request can be handled at the Garki II location.",
          "If you have a clinician’s request, read the wording from that document when you contact the laboratory. If the request includes more than one investigation, mention that rather than assuming each item has the same preparation. Confirm the current price and expected result turnaround at the same time. Inova has not supplied a price or timing for an FBC, so this page does not quote either.",
        ],
      },
      {
        heading: "Ask the ordering clinician about personal instructions",
        paragraphs: [
          "Preparation is not something to guess from a test name alone. A healthcare professional who knows why the test was requested and your circumstances can tell you which instructions apply. If you were given written instructions, follow those instructions. If you are uncertain whether you need to fast, whether a medicine affects the test, or when you should attend, ask the clinician who requested the test or the laboratory before changing your plans.",
          "Do not stop or alter a prescribed medicine, supplement, or treatment because of advice in a general article. If you take medicines or have a concern that may affect collection, raise it with a clinician or the collection professional. The [East Yorkshire NHS patient guide to blood-test preparation](https://www.hey.nhs.uk/wp/wp-content/uploads/2024/07/PI1183-HEY1443-Preparing-for-a-blood-test-v4.pdf) notes that special instructions should come from the healthcare professional requesting the test and that instructions can differ. Inova’s own procedure still needs to be confirmed.",
        ],
      },
      {
        heading: "Use a simple visit checklist",
        paragraphs: [
          "Before you leave, make sure you know the correct address, the time you plan to arrive, and whether the test is available then. The confirmed address is No 29 Port Harcourt Crescent, Off Gimbiya Street, Opposite FIRS, Garki II Abuja. The business information supplied for the site says the location is open 24 hours every day; it does not confirm that every investigation or sample collection service operates at all hours.",
          "Bring the clinician’s request if you have one and any preparation instructions you were given. Ask Inova what information it needs to identify your enquiry or explain result access. The site does not state an identification policy, so do not assume a particular document is required. If you need assistance arranging the visit, call 0903 526 1055 or use WhatsApp on the same number before you travel.",
        ],
      },
      {
        heading: "What to clarify about collection",
        paragraphs: [
          "When you contact the laboratory, ask how the sample for the requested test is collected, whether you need an appointment, and whether any practical preparation applies. The website does not provide Inova’s collection procedure, so it cannot promise a particular collection method, waiting time, or level of support. If you have previously had difficulty with sample collection or feel anxious, you may ask the provider how it can accommodate that concern.",
          "If you are enquiring for another person, including a child, ask whether any additional arrangement is needed. Do not rely on this article to decide whether someone should attend, whether a test should be postponed, or whether any preparation can be skipped. The person’s healthcare professional should advise on those decisions. The laboratory can answer operational questions about its current process and availability.",
        ],
      },
      {
        heading: "Ask how and when the result will be available",
        paragraphs: [
          "No turnaround time for a full blood count was given to Inova’s website. Ask for an estimate for the specific request and ask how the laboratory will make the result available. Confirm whether you need any reference or appointment details to retrieve a report. The online CheckLab screen on this site is currently a fictional demonstration and is not a live results account; do not use it to look for a real report or enter health information.",
          "A test report needs to be understood in context. The clinician who requested the test is an appropriate person to discuss what a result means for your care. This article does not interpret values, diagnose a condition, or say what treatment to take. If you cannot access a result, contact the laboratory through its published phone, WhatsApp, or email details and ask for its current process.",
        ],
      },
      {
        heading: "Book or enquire before visiting",
        paragraphs: [
          "Use the appointment page if you want to prepare an email enquiry. The form creates a draft addressed to info@inovadiagnosticsng.com; it does not submit the enquiry automatically. Review the draft and choose whether to send it using your email provider. For quicker confirmation of test availability, price, preparation, or timing, call or WhatsApp 0903 526 1055.",
          "Inova Diagnostics is at the address above in Garki II, Abuja. Other branches, service areas outside this address, home collection, accreditation, and named medical reviewers have not been supplied as verified facts. Contact Inova about the specific test and speak to your clinician about health questions. The information here is a planning checklist, not a substitute for local instructions or professional medical advice.",
        ],
      },
    ],
    faqs: [
      { question: "Do I need to fast for an FBC?", answer: "Follow the instructions from the clinician who requested the test and confirm with the laboratory. Do not assume fasting is required or change medication based on this article." },
      { question: "Is an FBC available at Inova Diagnostics?", answer: "Availability has not been confirmed for this website. Call or WhatsApp 0903 526 1055 before travelling." },
      { question: "When will my result be ready?", answer: "Inova has not supplied an FBC turnaround time. Ask for the current estimate when you enquire." },
    ],
  },
  {
    slug: "where-to-get-hiv-test-abuja",
    title: "Where to Get an HIV Test in Abuja",
    description:
      "A practical guide to asking about HIV testing services in Abuja, privacy and next steps. Inova’s test availability is unconfirmed; medical review is pending.",
    excerpt:
      "Questions to ask a healthcare provider about HIV test availability, privacy, counselling and next steps before arranging a visit in Abuja.",
    relatedPath: "/services/diagnostics",
    relatedLabel: "Ask about test availability",
    reviewedBy: "TODO — name and credentials of a qualified medical reviewer",
    sections: [
      {
        heading: "Start with a qualified testing provider",
        paragraphs: [
          "If you are looking for an HIV test in Abuja, contact a qualified healthcare or testing provider directly to ask what service is available and how to access it. This article cannot diagnose HIV, recommend a test for a particular person, or explain an individual result. Testing pathways and the meaning of a result depend on the specific test and circumstances, so questions about timing, a possible exposure, symptoms, or follow-up should go to a qualified clinician or testing professional.",
          "Inova Diagnostics is located at No 29 Port Harcourt Crescent, Off Gimbiya Street, Opposite FIRS, Garki II Abuja. Its current official test catalogue was not supplied for this website, so this page does not claim that HIV testing is available at Inova. Call or WhatsApp 0903 526 1055 and ask directly whether the service is currently offered before you travel. You can also ask the provider where else to seek care if it is not available.",
        ],
      },
      {
        heading: "Ask what the service includes",
        paragraphs: [
          "When contacting a testing provider, you can ask what type of testing is offered, whether a conversation with a trained professional is available, how privacy is handled, how results are communicated, and where to seek support afterwards. These are questions to verify with the provider; this website does not state that Inova offers HIV testing or counselling. You may ask whether there are specific appointment arrangements and what identification or documents, if any, you should bring.",
          "The World Health Organization describes HIV testing services as including testing together with counselling or information, linkage to prevention, treatment and care, and coordination with laboratory services to support quality assurance. Read the [WHO overview of HIV testing services](https://www.who.int/teams/global-hiv-hepatitis-and-stis-programmes/hiv/testing-diagnostics/hiv-testing-services/). The exact local service pathway must be confirmed with the provider you choose; this page does not certify any provider or replace Nigeria’s current clinical guidance.",
        ],
      },
      {
        heading: "Privacy is a reasonable question to ask",
        paragraphs: [
          "Before sharing personal information, ask the provider how your enquiry and test information will be handled and who may receive the result. Use a communication channel you consider suitable and share only what is needed to arrange care. The website appointment enquiry is not a secure patient-record system. It prepares an email draft on your device, and the draft is sent only if you open your email application and choose Send.",
          "The CheckLab page linked on this website is a demonstration containing fictional names, messages and records. It is not an account for real patients. Do not enter real health information into that screen and do not rely on it to receive a real HIV test result. Contact the testing provider directly for its actual report-delivery process and use professional support if you have questions about what a result means.",
        ],
      },
      {
        heading: "Preparation and timing need professional guidance",
        paragraphs: [
          "There is no universal preparation instruction that this website can safely give for every HIV testing situation. Ask the service provider what applies to the exact test it offers, and ask a qualified professional if your question relates to a recent exposure, symptoms, medication, pregnancy, or another health circumstance. Do not infer an answer from a general web article or delay care while waiting for a website response.",
          "If a professional has asked you to attend at a particular time or return for another step, follow their instructions or contact them for clarification. This page does not specify a window period, test algorithm, retesting schedule or treatment pathway because those details need current clinical verification and individual context. The WHO resource linked above provides broader service guidance, but it is not a personal assessment.",
        ],
      },
      {
        heading: "Ask about fees and result access before you go",
        paragraphs: [
          "No HIV test price or turnaround time has been supplied for Inova Diagnostics. If you contact the laboratory, ask whether the test is offered, what the current price is, when a result is expected, and how it will be communicated. Confirm whether any additional service is included in a quote rather than comparing unverified figures from different sources. Do not treat a price or timeline from another centre as Inova’s current information.",
          "If you are attending another facility, ask that provider those same questions. It can explain its service, costs, privacy practices, and result process. The point is not to choose based on an unsupported ‘best’ claim; it is to confirm the facts relevant to your needs and to use a qualified service. If there is an urgent health concern, seek timely care from a clinician.",
        ],
      },
      {
        heading: "Contact and location information for Inova",
        paragraphs: [
          "To ask Inova about HIV testing availability, call or WhatsApp 0903 526 1055 or email info@inovadiagnosticsng.com. The location supplied for the business is No 29 Port Harcourt Crescent, Off Gimbiya Street, Opposite FIRS, Garki II Abuja. The stated hours are 24 hours every day, but the page does not claim that a particular testing service is available at every hour.",
          "The service list, current test fees, preparation instructions, turnaround, accreditation details, and service areas beyond the Garki II address need business confirmation. The medical reviewer for this guide is also not identified. Until a qualified person reviews the clinical sections and Inova confirms availability, use this article only as a list of questions to ask and not as medical advice.",
        ],
      },
    ],
    faqs: [
      { question: "Does Inova Diagnostics offer HIV testing?", answer: "The service list has not been confirmed. Call or WhatsApp 0903 526 1055 to ask before travelling." },
      { question: "Can a website tell me whether I have HIV?", answer: "No. A qualified testing provider or clinician should advise on testing and explain results in context." },
      { question: "Is the CheckLab page a real results portal?", answer: "No. It is a fictional demonstration and must not be used for real health information or results." },
    ],
  },
  {
    slug: "fasting-blood-test-preparation",
    title: "How to Prepare for a Fasting Blood Test in Abuja",
    description:
      "Fasting instructions depend on the test and the person. Review questions to ask your clinician and laboratory before a fasting blood test in Abuja.",
    excerpt:
      "A safety-focused checklist for confirming if fasting is needed, when it begins and how medicines or personal circumstances affect preparation.",
    relatedPath: "/services/laboratory-testing",
    relatedLabel: "Laboratory test availability enquiry",
    reviewedBy: "TODO — name and credentials of a qualified medical reviewer",
    sections: [
      {
        heading: "Confirm that your test actually requires fasting",
        paragraphs: [
          "Do not assume that every blood test requires fasting. Whether preparation is needed depends on the requested investigation and the instructions from the healthcare professional who arranged it. The East Yorkshire NHS blood-test guide says that most blood tests do not need preparation, while some require special instructions. Read its [patient guide](https://www.hey.nhs.uk/wp/wp-content/uploads/2024/07/PI1183-HEY1443-Preparing-for-a-blood-test-v4.pdf) for general context, then follow the instructions given by your own clinician and laboratory.",
          "If you were told to fast but are unsure what that means for your specific test, ask the person who requested it or the laboratory before starting. Confirm when the fasting period begins, what you may drink, and what to do if the appointment time changes. Do not copy a fasting duration from another test, another website, or another person. This page cannot provide a personal fasting plan.",
        ],
      },
      {
        heading: "Ask before changing medicines or supplements",
        paragraphs: [
          "Do not stop, delay, or change a prescribed medicine because a website article suggests it. If you think a medicine, supplement, meal, or other factor may affect a result, contact the prescribing clinician or testing provider and ask for an instruction that fits your circumstances. The answer can depend on the specific test and your health needs. If you cannot reach the clinician, ask the laboratory whether it can advise on collection requirements or direct you to the right professional.",
          "Tell the clinician or collection professional about relevant medicines or supplements if they ask. This is a prompt to ask a qualified person, not a direction to disclose sensitive information through an ordinary email or social message. Ask what information is needed and use a suitable channel. This website’s appointment form is not a secure medical-record system and should not be used to send test results or a detailed medical history.",
        ],
      },
      {
        heading: "Plan the timing in advance",
        paragraphs: [
          "If fasting is confirmed, arrange a suitable collection time with the provider and write down the exact instructions you were given. A changed appointment can affect timing, so ask what to do if you are delayed. The website does not know Inova’s booking process or collection arrangements. Call or WhatsApp 0903 526 1055 to ask whether the test is available at the time you plan to attend and what preparation applies.",
          "The supplied address for Inova Diagnostics is No 29 Port Harcourt Crescent, Off Gimbiya Street, Opposite FIRS, Garki II Abuja. The stated business hours are 24 hours every day, but this does not confirm that a particular test is collected or processed at every hour. Confirm availability before starting a fast or travelling, especially if your clinician has asked for a particular time.",
        ],
      },
      {
        heading: "Keep the clinician’s request and instructions handy",
        paragraphs: [
          "If the test was requested by a clinician, keep the request accessible and use its exact wording when contacting the laboratory. Ask whether the provider needs to see the request and what else, if anything, you should bring. The website has not been given Inova’s identification or paperwork policy, so it does not state that a particular document is required. Confirm any requirement directly and avoid bringing unnecessary personal information.",
          "If you were given written preparation instructions, use them rather than trying to reconstruct details from memory. If you lost them or one instruction seems inconsistent with another, ask the clinician or laboratory to clarify. Do not combine several different online instructions. A test may need to be rescheduled if preparation was not followed, but only the provider can explain its policy for the exact test.",
        ],
      },
      {
        heading: "Ask about price and result timing separately",
        paragraphs: [
          "A price and a result turnaround time are different details to confirm. Inova has not supplied either for specific investigations. Ask for the current cost of the exact test and when the result is expected. If there is more than one investigation on a clinician’s request, ask about each one. Do not rely on an online price from another provider or a generic estimate presented without a test name and date.",
          "Ask how the report will be delivered and what details you need to keep. The CheckLab screen on this website is a fictional demonstration rather than a live patient service. Contact Inova for its current report access process. A qualified clinician should explain what a result means and decide whether any next step is appropriate.",
        ],
      },
      {
        heading: "If you feel unwell or have a personal concern",
        paragraphs: [
          "If a fasting instruction causes concern because of a health condition, medication, pregnancy, age, or another personal circumstance, contact your healthcare professional before beginning. This article does not advise who should or should not fast. Do not delay urgent care to complete a test-preparation plan. If symptoms feel urgent, contact an appropriate medical service for timely advice.",
          "This guide was prepared as general information because Inova’s test list and specific preparation protocols were not provided. A named medical reviewer has not been supplied, so the content is marked for clinical review and is kept out of the search index until that review is completed. The current local instructions from the clinician and laboratory take precedence over this general checklist.",
        ],
      },
    ],
    faqs: [
      { question: "How many hours should I fast?", answer: "Ask the clinician who ordered the exact test or the laboratory. Do not assume a duration from a general web page." },
      { question: "Can I take my usual medication?", answer: "Do not change prescribed medicines without advice from the clinician responsible for your care." },
      { question: "Does every blood test require fasting?", answer: "No general rule applies to every test. Confirm whether your exact request needs preparation." },
    ],
  },
  {
    slug: "home-sample-collection-abuja",
    title: "Is Home Sample Collection Available in Abuja?",
    description:
      "Inova Diagnostics has not confirmed home sample collection or coverage areas. Use this guide to ask a laboratory the right questions before arranging a visit.",
    excerpt:
      "What to confirm about availability, location, sample handling, fees, preparation and results when asking about home sample collection in Abuja.",
    relatedPath: "/services/home-collection",
    relatedLabel: "Home collection availability enquiry",
    reviewedBy: "TODO — name and credentials of a qualified medical reviewer",
    sections: [
      {
        heading: "Inova’s home collection status is not confirmed",
        paragraphs: [
          "The business information supplied for Inova Diagnostics confirms a Garki II address but does not confirm whether home sample collection is offered. It also does not list coverage areas, fees, appointment lead times, or which tests may be collected at home. This article therefore does not promise a home visit. Call or WhatsApp 0903 526 1055 and ask whether the service is currently available for your exact location and requested investigation.",
          "If home collection is not offered or does not cover your area, ask the laboratory or your clinician about other suitable arrangements. Do not assume that another provider’s service terms apply to Inova. If the requested test has a specific collection method or timing, ask the provider how it can be arranged and follow the instructions given by the clinician who requested it.",
        ],
      },
      {
        heading: "Questions to ask before arranging collection",
        paragraphs: [
          "First ask whether a collector can attend your specific address on the day and at the time you need. Ask which investigations can be collected at home, whether the service requires an advance booking, and what the current fee is. Confirm whether the quoted amount covers the collection, the investigation, and any other service you have discussed. Those details are not published on this site and must come from the provider directly.",
          "Ask how the provider will confirm the appointment and how you can contact the collection team if plans change. Confirm what you should have ready and whether the collector needs to see a clinician’s request. The website does not publish Inova’s collection procedures or identification policy, so it cannot specify what the collector will do or what documentation you must provide.",
        ],
      },
      {
        heading: "Confirm preparation for the exact test",
        paragraphs: [
          "Preparation depends on the requested test and the person. Ask the clinician who requested it what preparation applies, then confirm any collection-specific instructions with the laboratory. Do not assume that a home collection changes a fasting instruction, medication instruction, sample timing, or other test requirement. Do not stop or adjust a prescribed medicine based on this article.",
          "If the appointment is for a child, an older person, or someone with a particular health concern, ask the provider whether any additional arrangement is needed. This is a question for the clinician or collection service, not a statement that a particular adjustment is required. Give the provider only the information needed to arrange the request and use a communication channel you consider suitable for sensitive details.",
        ],
      },
      {
        heading: "Ask how a sample will be handled and tracked",
        paragraphs: [
          "You may ask the provider how a collected sample is identified, transported, and connected to a report. These are sensible operational questions, but this website does not know or describe Inova’s sample handling procedures. Request the provider’s own explanation for the test you need. If something about the arrangement is unclear, ask before collection rather than relying on assumptions or a general online description.",
          "Confirm what reference details you should keep after collection and whom to contact if you need to ask about the sample or result. Inova has not supplied turnaround times, and this page does not estimate them. Ask when the result is expected and how it will be delivered. For medical interpretation, speak with a qualified healthcare professional who knows the reason for testing.",
        ],
      },
      {
        heading: "Check cost, timing and availability separately",
        paragraphs: [
          "Availability, collection coverage, collection fee, test fee, and result turnaround are different details. Ask about each one. A service could be available in one area but not another, and the site does not state whether any such distinction applies to Inova. Ask for a current quote for the test and address you have in mind and confirm whether there is an appointment window to plan around.",
          "If the provider cannot confirm the information when you first enquire, ask how and when you should follow up. Do not treat a website form as an immediate appointment: Inova’s form prepares an email draft in your device, and you must choose to send that draft. A collection appointment should be considered confirmed only after you receive confirmation from the service.",
        ],
      },
      {
        heading: "Inova Diagnostics contact and location",
        paragraphs: [
          "Inova Diagnostics’ confirmed location is No 29 Port Harcourt Crescent, Off Gimbiya Street, Opposite FIRS, Garki II Abuja. The supplied hours state 24 hours every day at that location. This does not confirm that home collection, every test, or a collection team is available around the clock. The website has no confirmed coverage areas beyond the address.",
          "Call or WhatsApp 0903 526 1055 or email info@inovadiagnosticsng.com to ask about your address and test. Tell the person responding the area you are in and the investigation name, then ask whether a home visit can be arranged, what the total cost is, what preparation applies, and how result access works. If home collection is not confirmed, ask about visiting the Garki II address instead.",
        ],
      },
    ],
    faqs: [
      { question: "Does Inova offer home sample collection in Abuja?", answer: "That has not been confirmed. Call or WhatsApp 0903 526 1055 with your area and test to ask." },
      { question: "Which areas are covered?", answer: "Coverage areas were not supplied. Confirm your exact location with Inova before relying on a home visit." },
      { question: "What does home collection cost?", answer: "No fee was provided. Ask Inova for a current quote for the requested test and address." },
    ],
  },
  {
    slug: "how-long-do-lab-results-take-abuja",
    title: "How Long Do Medical Lab Results Take in Abuja?",
    description:
      "Result turnaround varies by investigation. Learn what to confirm with a laboratory in Abuja and why Inova Diagnostics does not publish an unverified estimate.",
    excerpt:
      "How to ask about result timing, report delivery and next steps without relying on a generic turnaround promise.",
    relatedPath: "/services/laboratory-testing",
    relatedLabel: "Ask about test availability and timing",
    reviewedBy: "TODO — name and credentials of a qualified medical reviewer",
    sections: [
      {
        heading: "There is no single turnaround for every test",
        paragraphs: [
          "A search for laboratory results timing may show broad estimates, but a general estimate does not confirm when a particular laboratory will release a particular result. The test name, collection details, and the provider’s current process matter. Inova Diagnostics has not supplied a turnaround schedule for its website, so this article does not promise same-day, next-day, or any other completion time. Ask directly for the current estimate for the exact investigation you need.",
          "If a clinician requested multiple tests, ask about the expected timing for each one rather than assuming that all reports will be ready together. Ask whether the estimate starts when a sample is collected or when it is received for processing, and what the laboratory will do if additional time is needed. These are questions for the service provider; this site does not describe Inova’s internal workflow or claim a particular laboratory process.",
        ],
      },
      {
        heading: "Confirm availability before asking about the clock",
        paragraphs: [
          "The list of tests currently offered by Inova was not supplied for publication. First ask whether the exact test is available, then ask when the result is expected. If you have a clinician’s request, use the wording on it. This helps the provider identify the service you mean, especially if the request contains more than one investigation. Confirm the current price and any preparation instructions while you are speaking with the laboratory.",
          "Inova Diagnostics is located at No 29 Port Harcourt Crescent, Off Gimbiya Street, Opposite FIRS, Garki II Abuja. Its supplied opening hours are 24 hours every day. Those hours do not mean that every test is available at any time or that every result is released immediately. If timing matters for a planned visit, call or WhatsApp 0903 526 1055 before travelling and ask about the requested test and time.",
        ],
      },
      {
        heading: "Ask how the laboratory will share a report",
        paragraphs: [
          "A turnaround estimate is only one part of knowing when you can act on a result. Ask how the provider will notify you when a report is available, how you can access it, and whether you need to keep a reference number or other details. Inova has not supplied a report-delivery policy for this website, so do not assume a specific portal, email, message, or pick-up method.",
          "The CheckLab page linked on the Inova site is a fictional demonstration and is not connected to real patient records. It must not be used to check or enter real health information. Contact the laboratory directly to ask for the live report access process. If you cannot access a result, use the phone, WhatsApp, or email details on the Contact page and ask who can help with that operational issue.",
        ],
      },
      {
        heading: "Use the result with your clinician",
        paragraphs: [
          "A laboratory report is not a complete medical decision by itself. The professional who requested the test or another qualified clinician can explain what it means in context, discuss whether a follow-up is needed, and answer questions about your health. This article does not interpret a result, set a treatment plan, or say whether a particular result is urgent. If a clinician has already told you to seek prompt care, follow their instructions rather than waiting for a general website reply.",
          "If a result is taking longer than the estimate you were given, contact the laboratory to ask for an update. Keep the test date and any request or reference details ready if the provider asks for them, but do not send sensitive information through a channel you have not confirmed is suitable. If the delay affects a clinical decision, tell the clinician who requested the test so they can advise on next steps.",
        ],
      },
      {
        heading: "Plan around an estimate, not an assumption",
        paragraphs: [
          "If you need a result before a particular appointment or decision, explain that timing when you contact the provider. Ask whether the laboratory can give a current estimate, whether any steps must happen before collection, and whom to contact if the report is not available at the expected time. Do not make a medical or employment decision based on an assumed release date. Use the estimate as a planning detail and ask your clinician about any clinical deadline.",
          "There may be practical questions about price, collection hours, or how to receive the report. Inova has not supplied policies for those details, so this page leaves them for the laboratory to confirm. A statement that a business is open for 24 hours describes the supplied location hours; it does not guarantee that a particular test, staff member, or report-delivery channel operates continuously.",
        ],
      },
      {
        heading: "Contact Inova Diagnostics in Garki II",
        paragraphs: [
          "Call 0903 526 1055 or use WhatsApp on that number. You can email info@inovadiagnosticsng.com. Ask the laboratory to confirm that your test is offered, the current price, preparation requirements, expected turnaround, and report access. If you are visiting in person, use the location page’s map and confirm that the Garki II address is appropriate for your request.",
          "The online appointment enquiry prepares an email draft; it does not send a request or reserve a visit until you choose to send the message and receive confirmation. The service catalogue, prices, specific result times, accreditation details, and coverage areas are not yet confirmed for the site. The named medical reviewer for this article is also TODO. Until that review and business verification happen, this page stays out of the search index and should be treated as general planning information only.",
        ],
      },
    ],
    faqs: [
      { question: "How long do Inova lab results take?", answer: "Inova has not provided test-specific turnaround times. Ask for the current estimate for the exact investigation." },
      { question: "Does 24-hour opening mean results are ready at night?", answer: "No such result schedule was supplied. Confirm test collection and result timing directly with the laboratory." },
      { question: "Can I check results in the CheckLab demo?", answer: "No. CheckLab is a fictional interface demonstration, not a live results portal." },
    ],
  },
];
