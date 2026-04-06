export const scoringScale = [
  { score: 0, label: 'Unassessable', meaning: 'Fails to address the criterion or missing/incomplete information' },
  { score: 1, label: 'Poor', meaning: 'Criterion inadequately addressed, or serious inherent weaknesses' },
  { score: 2, label: 'Fair', meaning: 'Broadly addresses the criterion but significant weaknesses' },
  { score: 3, label: 'Good', meaning: 'Addresses the criterion well but a number of shortcomings present' },
  { score: 4, label: 'Very Good', meaning: 'Addresses the criterion very well but a small number of shortcomings' },
  { score: 5, label: 'Excellent', meaning: 'Successfully addresses all relevant aspects; any shortcomings are minor' },
];

export const thresholds = {
  individual: 3,
  overall: 10,
  maxPerCriterion: 5,
  maxTotal: 15,
  twoStageIndividual: 4,
};

export const criteria = {
  excellence: {
    name: 'Excellence',
    number: 1,
    subcriteria: [
      { id: '1.1', name: 'Objectives & Ambition', aspects: ['Clarity and pertinence of objectives', 'Ambition and going beyond the state of the art'] },
      { id: '1.2', name: 'Methodology', aspects: ['Soundness of methodology', 'Gender dimension in R&I content', 'Quality of open science practices', 'Citizen and end-user engagement'] },
    ],
  },
  impact: {
    name: 'Impact',
    number: 2,
    subcriteria: [
      { id: '2.1', name: 'Credibility of pathways to outcomes/impacts', aspects: ['Credibility of pathways to expected outcomes and impacts'] },
      { id: '2.2', name: 'Maximising outcomes and impacts', aspects: ['Suitability of dissemination and exploitation plan', 'Communication activities'] },
    ],
  },
  quality: {
    name: 'Quality and Efficiency of Implementation',
    number: 3,
    subcriteria: [
      { id: '3.1', name: 'Work Plan', aspects: ['Quality and effectiveness of work plan', 'Assessment of risks and mitigation', 'Appropriateness of resources'] },
      { id: '3.2', name: 'Consortium', aspects: ['Capacity and role of each participant', 'Necessary expertise of consortium'] },
    ],
  },
};

export const actionTypeGuidance = {
  RIA: {
    excellence: {
      stateOfArt: 'Thorough, critical review of existing literature and practice. Cite specific recent studies.',
      methodology: 'Full research design: theoretical framework, research questions, data collection, sampling, analysis, validation.',
      ambition: 'Advance knowledge in the field. Novelty must be epistemic.',
      gender: 'Embedded in research design: gendered analysis, gender-disaggregated sampling.',
      openScience: 'DMP required. Open access publications (Plan S). FAIR data.',
    },
    impact: {
      pathway: 'Knowledge -> Policy uptake / Societal change.',
      dissemination: 'Academic publications, policy briefs, stakeholder workshops, open datasets.',
      exploitation: 'Knowledge transfer and policy recommendations. NOT commercialisation.',
      kpis: 'Publications, policy briefs to named institutions, stakeholder events, datasets, citations.',
    },
    quality: {
      workplan: '5-8 WPs. Management, Framework, Research, Case Studies, Synthesis, Dissemination.',
      budget: 'Personnel 60-70%, travel/events 10-15%, subcontracting max 10-15%.',
      consortium: 'Research-heavy. Coordinator = university/research institute.',
      duration: '36-48 months.',
    },
  },
  IA: {
    excellence: {
      stateOfArt: 'Technology/solution landscape review. What exists? Limitations? Starting TRL 5-6.',
      methodology: 'Innovation approach: co-design, prototyping, pilot design, testing, scalability analysis.',
      ambition: 'TRL progression (5 to 7). Solution better than existing in performance, cost, scale.',
      gender: 'Embedded in solution design and pilot participant recruitment.',
      openScience: 'Balance openness with IP protection.',
    },
    impact: {
      pathway: 'Innovation -> Market/deployment uptake -> Societal/economic benefit.',
      dissemination: 'Industry events, trade publications, demonstration showcases.',
      exploitation: 'Detailed plan: business model, go-to-market, IP ownership, revenue projections.',
      kpis: 'Pilot users, adoption rate, performance metrics, investment attracted.',
    },
    quality: {
      workplan: '6-9 WPs. Management, User Needs, Development, Piloting (largest), Impact, Dissemination.',
      budget: 'Personnel 50-60%, piloting substantial, subcontracting up to 20-30%.',
      consortium: 'Balanced: research + industry/SMEs + end-users + pilot hosts.',
      duration: '24-36 months.',
    },
  },
  CSA: {
    excellence: {
      stateOfArt: 'State of play. Existing networks, gaps, why this CSA is needed.',
      methodology: 'NO research methodology. Coordination approach: governance, tools, engagement.',
      ambition: 'Added value over existing initiatives. What is structurally new?',
      gender: 'Embedded in coordination design and stakeholder engagement.',
      openScience: 'All outputs open access. No research data management expected.',
    },
    impact: {
      pathway: 'Coordination -> Structuring effect -> Policy/practice change.',
      dissemination: 'Community platforms, newsletters, policy dialogues, events.',
      exploitation: 'Institutional embedding. Network continuation plan.',
      kpis: 'Network members, events, guidelines published, policy recommendations.',
    },
    quality: {
      workplan: '4-6 WPs. Management, Mapping, Networking, Synthesis, Communication.',
      budget: 'Personnel 70-80%, events 10-20%, subcontracting 5-10%.',
      consortium: 'Institutional reach. Umbrella orgs, associations, policy bodies.',
      duration: '24-36 months.',
    },
  },
};

export const redFlags = {
  generic: [
    'Objectives not linked to Expected Outcomes',
    'Gender dimension is a paragraph add-on',
    'No Theory of Change',
    'Consortium roles generic or overlapping',
    'Budget not justified per WP',
    'Generic dissemination/exploitation plan',
  ],
  RIA: [
    'Surface-level methodology without concrete research methods',
    'Superficial or missing state-of-the-art review',
    'SSH contribution claimed but not operationalised',
    'Gender limited to "gender balance in the team"',
  ],
  IA: [
    'Starting TRL inflated without prior validation evidence',
    'No concrete pilot plan (no sites, no user access confirmed)',
    'Exploitation plan vague ("we will explore commercial opportunities")',
    'Business model missing or unrealistic',
    'Written as a RIA: too much research emphasis, not enough deployment',
  ],
  CSA: [
    'Written as a RIA: includes research questions, data analysis, hypotheses',
    'No added value over existing coordination initiatives',
    'Sustainability plan absent',
    'Consortium too academic, lacks institutional reach',
    'Budget too high for the coordination activities described',
  ],
};
