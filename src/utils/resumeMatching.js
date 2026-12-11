
import {
  cleanResumeText,
  normalizeTextForAnalysis,
  validateJobDescription,
  countWords,
} from './resumeUtils'

// ========================================
// PROFESSIONAL SKILLS DICTIONARY
// ========================================

const SKILL_DICTIONARY = {

  // Programming

  'Python': ['python'],
  'Java': ['java'],
  'JavaScript': ['javascript', 'js'],
  'TypeScript': ['typescript'],
  'C++': ['c++'],
  'C#': ['c#', 'c sharp'],
  'SQL': ['sql'],
  'PHP': ['php'],
  'HTML': ['html', 'html5'],
  'CSS': ['css', 'css3'],
  'R Programming': ['r programming', 'r language'],

  // Frontend and Backend

  'React.js': ['react', 'react.js', 'reactjs'],
  'Node.js': ['node.js', 'nodejs', 'node js'],
  'Next.js': ['next.js', 'nextjs'],
  'Express.js': ['express.js', 'expressjs'],
  'Angular': ['angular'],
  'Vue.js': ['vue.js', 'vuejs'],
  'Django': ['django'],
  'Flask': ['flask'],
  'REST APIs': ['rest api', 'rest apis', 'restful api', 'restful apis'],
  'GraphQL': ['graphql'],

  // Databases

  'MongoDB': ['mongodb', 'mongo db'],
  'MySQL': ['mysql'],
  'PostgreSQL': ['postgresql', 'postgres'],
  'Redis': ['redis'],
  'Elasticsearch': ['elasticsearch'],
  'Oracle': ['oracle database', 'oracle sql'],
  'Database Management': ['database management', 'database administration'],

  // Cloud and DevOps

  'AWS': ['aws', 'amazon web services'],
  'Azure': ['azure', 'microsoft azure'],
  'Google Cloud': ['google cloud', 'gcp'],
  'Docker': ['docker'],
  'Kubernetes': ['kubernetes', 'k8s'],
  'Terraform': ['terraform'],
  'Git': ['git'],
  'GitHub': ['github'],
  'CI/CD': ['ci/cd', 'continuous integration', 'continuous delivery'],
  'Linux': ['linux'],
  'PowerShell': ['powershell'],

  // Artificial Intelligence and Data

  'Machine Learning': ['machine learning'],
  'Artificial Intelligence': ['artificial intelligence', 'ai'],
  'Deep Learning': ['deep learning'],
  'Natural Language Processing': ['natural language processing', 'nlp'],
  'Computer Vision': ['computer vision'],
  'Data Analysis': ['data analysis', 'data analytics'],
  'Data Visualization': ['data visualization', 'data visualisation'],
  'Pandas': ['pandas'],
  'NumPy': ['numpy'],
  'Scikit-learn': ['scikit-learn', 'sklearn'],
  'TensorFlow': ['tensorflow'],
  'PyTorch': ['pytorch'],
  'Tableau': ['tableau'],
  'Power BI': ['power bi', 'powerbi'],
  'Statistics': ['statistics', 'statistical analysis'],

  // Software Development

  'Agile': ['agile'],
  'Scrum': ['scrum'],
  'Software Testing': ['software testing'],
  'Unit Testing': ['unit testing', 'unit tests'],
  'Debugging': ['debugging'],
  'Code Review': ['code review', 'code reviews'],
  'Technical Documentation': ['technical documentation'],
  'Cybersecurity': ['cybersecurity', 'cyber security'],
  'Troubleshooting': ['troubleshooting', 'troubleshoot'],

  // Microsoft Office

  'Microsoft Office': ['microsoft office', 'ms office', 'office suite'],
  'Microsoft 365': ['microsoft 365', 'office 365', 'm365'],
  'Microsoft Excel': ['microsoft excel', 'ms excel', 'excel'],
  'Microsoft Word': ['microsoft word', 'ms word'],
  'Microsoft PowerPoint': ['powerpoint', 'power point'],
  'Microsoft Outlook': ['microsoft outlook', 'outlook'],
  'Microsoft Teams': ['microsoft teams', 'ms teams'],
  'SharePoint': ['sharepoint'],
  'OneDrive': ['onedrive'],

  // Administration

  'Office Administration': ['office administration', 'administrative support'],
  'Data Entry': ['data entry'],
  'Records Management': ['records management', 'record keeping', 'recordkeeping'],
  'Scheduling': ['scheduling', 'appointment scheduling'],
  'Calendar Management': ['calendar management'],
  'Document Management': ['document management', 'document control'],
  'Report Preparation': ['report preparation', 'report writing'],
  'Correspondence': ['correspondence'],
  'Confidentiality': ['confidentiality', 'confidential information'],
  'Payroll': ['payroll'],
  'Invoicing': ['invoicing', 'invoice processing'],
  'Procurement': ['procurement', 'purchasing'],
  'Vendor Management': ['vendor management', 'vendor coordination'],

  // Customer Service and Retail

  'Customer Service': ['customer service', 'customer support'],
  'Cash Handling': ['cash handling', 'cash management'],
  'POS Systems': ['point of sale', 'pos system', 'pos systems'],
  'Inventory Management': ['inventory management', 'inventory control'],
  'Merchandising': ['merchandising'],
  'Sales': ['sales'],
  'Complaint Resolution': ['complaint resolution', 'customer complaints'],
  'Loss Prevention': ['loss prevention'],
  'Retail Operations': ['retail operations'],
  'Food Safety': ['food safety'],

  // Leadership and Management

  'Leadership': ['leadership', 'team leadership'],
  'Team Management': ['team management', 'staff management'],
  'Staff Training': ['staff training', 'employee training'],
  'Supervision': ['supervision', 'supervising'],
  'Project Management': ['project management'],
  'Operations Management': ['operations management'],
  'Performance Management': ['performance management'],
  'Conflict Resolution': ['conflict resolution'],
  'Delegation': ['delegation', 'delegating'],
  'Strategic Planning': ['strategic planning'],

  // Logistics and Dispatch

  'Dispatching': ['dispatching', 'dispatch'],
  'Route Planning': ['route planning', 'route scheduling'],
  'Logistics': ['logistics'],
  'Supply Chain': ['supply chain'],
  'Transportation': ['transportation'],
  'Fleet Management': ['fleet management'],

  // Finance

  'Accounting': ['accounting'],
  'Bookkeeping': ['bookkeeping'],
  'Budgeting': ['budgeting', 'budget management'],
  'Financial Reporting': ['financial reporting'],
  'Financial Analysis': ['financial analysis'],
  'Accounts Payable': ['accounts payable'],
  'Accounts Receivable': ['accounts receivable'],
  'QuickBooks': ['quickbooks'],

  // Professional Skills

  'Communication': ['communication', 'communication skills'],
  'Teamwork': ['teamwork', 'team collaboration'],
  'Problem Solving': ['problem solving', 'problem-solving'],
  'Time Management': ['time management'],
  'Attention to Detail': ['attention to detail', 'detail-oriented'],
  'Organization': ['organizational skills', 'organisational skills'],
  'Multitasking': ['multitasking', 'multi-tasking'],
  'Adaptability': ['adaptability', 'adaptable'],
  'Critical Thinking': ['critical thinking'],
  'Decision Making': ['decision making', 'decision-making'],

}

// ========================================
// COMMON WORDS TO EXCLUDE
// ========================================

const STOP_WORDS = new Set([

  'a', 'an', 'the', 'and', 'or', 'but',
  'in', 'on', 'at', 'to', 'for', 'of',
  'with', 'by', 'from', 'as', 'is',
  'are', 'was', 'were', 'be', 'been',
  'being', 'have', 'has', 'had',
  'do', 'does', 'did', 'will',
  'would', 'should', 'could', 'can',
  'may', 'must', 'this', 'that',
  'these', 'those', 'it', 'its',
  'you', 'your', 'we', 'our',
  'they', 'their', 'he', 'she',
  'not', 'all', 'any', 'other',
  'more', 'most', 'such', 'also',
  'than', 'then', 'there', 'here',
  'into', 'about', 'through',
  'during', 'within', 'including',
  'job', 'role', 'position',
  'candidate', 'applicant',
  'company', 'employer',
  'required', 'preferred',
  'requirements', 'qualifications',
  'responsibilities', 'ability',
  'experience', 'years', 'year',
  'work', 'working', 'skills',
  'knowledge', 'strong', 'excellent',
  'successful', 'looking',

])

// ========================================
// ESCAPE REGULAR EXPRESSION
// ========================================

function escapeRegex(text) {

  return text.replace(
    /[.*+?^${}()|[\]\\]/g,
    '\\$&'
  )

}

// ========================================
// CHECK WHETHER A SKILL EXISTS
// ========================================

function containsSkill(text, aliases) {

  return aliases.some(alias => {

    const escapedAlias = escapeRegex(alias)

    const pattern = new RegExp(
      `(^|[^a-z0-9])${escapedAlias}(?=$|[^a-z0-9])`,
      'i'
    )

    return pattern.test(text)

  })

}

// ========================================
// EXTRACT IDENTIFIED SKILLS
// ========================================

export function extractSkills(text) {

  const normalizedText =
    normalizeTextForAnalysis(text)

  return Object.entries(SKILL_DICTIONARY)
    .filter(([, aliases]) =>
      containsSkill(normalizedText, aliases)
    )
    .map(([skill]) => skill)

}

// ========================================
// TOKENIZE TEXT
// ========================================

export function tokenizeText(text) {

  const normalizedText =
    normalizeTextForAnalysis(text)

  return normalizedText

    .replace(/[^a-z0-9\s]/g, ' ')

    .split(/\s+/)

    .filter(word =>

      word.length >= 3 &&

      !STOP_WORDS.has(word) &&

      !/^\d+$/.test(word)

    )

}

// ========================================
// WORD FREQUENCY
// ========================================

function getWordFrequency(tokens) {

  const frequency = new Map()

  tokens.forEach(token => {

    frequency.set(
      token,
      (frequency.get(token) || 0) + 1
    )

  })

  return frequency

}

// ========================================
// EXTRACT IMPORTANT KEYWORDS
// ========================================

export function extractKeywords(text, limit = 40) {

  const tokens = tokenizeText(text)

  const frequency =
    getWordFrequency(tokens)

  return Array.from(frequency.entries())

    .sort((a, b) =>
      b[1] - a[1] ||
      a[0].localeCompare(b[0])
    )

    .slice(0, limit)

    .map(([keyword]) => keyword)

}

// ========================================
// CALCULATE KEYWORD COVERAGE
// ========================================

function calculateKeywordCoverage(
  resumeText,
  jobDescription
) {

  const resumeTokens =
    new Set(tokenizeText(resumeText))

  const jobKeywords =
    extractKeywords(jobDescription)

  const matchedKeywords =
    jobKeywords.filter(keyword =>
      resumeTokens.has(keyword)
    )

  const missingKeywords =
    jobKeywords.filter(keyword =>
      !resumeTokens.has(keyword)
    )

  const coverage = jobKeywords.length > 0

    ? (
        matchedKeywords.length /
        jobKeywords.length
      ) * 100

    : null

  return {

    matchedKeywords,

    missingKeywords,

    coverage,

  }

}

// ========================================
// GENERATE RECOMMENDATIONS
// ========================================

function generateRecommendations({

  resumeText,

  matchedSkills,

  missingSkills,

  missingKeywords,

  skillCoverage,

  keywordCoverage,

}) {

  const recommendations = []

  // Missing Skills

  if (missingSkills.length > 0) {

    recommendations.push({

      id: 'missing-skills',

      title: 'Review Missing Job Skills',

      category: 'Skills & Qualifications',

      priority: 'High',

      description:
        `The following job-related skills were not detected in your resume: ${missingSkills.slice(0, 10).join(', ')}.`,

      actions: [

        'Review which missing skills are genuinely relevant to your experience.',

        'Add supporting projects, certifications or professional experience where applicable.',

        'Consider developing skills that you do not currently possess.',

      ],

    })

  }

  // Keyword Alignment

  if (
    keywordCoverage !== null &&
    keywordCoverage < 65 &&
    missingKeywords.length > 0
  ) {

    recommendations.push({

      id: 'keyword-alignment',

      title: 'Improve Keyword Alignment',

      category: 'Resume Relevance',

      priority: 'Medium',

      description:
        `Some job description terms were not detected in your resume, including: ${missingKeywords.slice(0, 8).join(', ')}.`,

      actions: [

        'Review these terms in the context of the original job description.',

        'Use relevant terminology when describing your actual experience.',

        'Avoid keyword stuffing or adding inaccurate qualifications.',

      ],

    })

  }

  // Quantifiable Achievements

  const hasQuantifiedAchievements =
    /\b\d+(?:\.\d+)?\s*%|\b\d+\s+(?:customers|clients|projects|employees|users|reports|orders|applications|hours|tickets|transactions)\b/i
      .test(resumeText)

  if (!hasQuantifiedAchievements) {

    recommendations.push({

      id: 'quantifiable-achievements',

      title: 'Review Measurable Achievements',

      category: 'Experience & Impact',

      priority: 'Medium',

      description:
        'The analysis did not detect common patterns of measurable achievements. Review whether your experience could be described using meaningful results.',

      actions: [

        'Include measurable outcomes where accurate and relevant.',

        'Mention team sizes, completed projects or improvements when supported by your experience.',

        'Use actual figures rather than invented statistics.',

      ],

      example:
        'Coordinated weekly schedules for [actual number] employees while maintaining operational coverage.',

    })

  }

  // Resume Length

  const resumeWordCount =
    countWords(resumeText)

  if (resumeWordCount < 150) {

    recommendations.push({

      id: 'resume-detail',

      title: 'Review Resume Detail',

      category: 'Resume Content',

      priority: 'Medium',

      description:
        'Your extracted resume contains fewer than 150 words. Check whether important information is missing or was not extracted correctly.',

      actions: [

        'Review the extracted resume preview.',

        'Include relevant professional experience and accomplishments.',

        'Add applicable education, projects and certifications.',

      ],

    })

  }

  // Highlight Existing Strengths

  if (matchedSkills.length > 0) {

    recommendations.push({

      id: 'highlight-strengths',

      title: 'Highlight Your Matching Skills',

      category: 'Professional Strengths',

      priority: 'Low',

      description:
        `Your resume contains relevant skills such as ${matchedSkills.slice(0, 6).join(', ')}.`,

      actions: [

        'Make relevant qualifications easy to locate.',

        'Support important skills with examples from your experience.',

        'Prioritize accomplishments related to the target role.',

      ],

    })

  }

  // Strong Skill Coverage

  if (
    skillCoverage !== null &&
    skillCoverage >= 80
  ) {

    recommendations.push({

      id: 'strong-coverage',

      title: 'Maintain Relevant Skill Coverage',

      category: 'Resume Strengths',

      priority: 'Low',

      description:
        'Your resume contains most of the skills identified by the current skills dictionary.',

      actions: [

        'Ensure the matching skills are supported by relevant experience.',

        'Review the remaining job requirements manually.',

        'Tailor your professional summary to the opportunity.',

      ],

    })

  }

  // General Recommendation

  recommendations.push({

    id: 'final-review',

    title: 'Complete a Final Resume Review',

    category: 'Quality Assurance',

    priority: 'Low',

    description:
      'Automated text matching cannot evaluate every aspect of your resume or the employer’s expectations.',

    actions: [

      'Check spelling, grammar and formatting.',

      'Verify contact information and employment dates.',

      'Review mandatory education, licensing and experience requirements.',

      'Confirm that all information is accurate.',

    ],

  })

  return recommendations

}

// ========================================
// MAIN RESUME ANALYSIS ENGINE
// ========================================

export function analyzeResume(
  resumeText,
  jobDescription
) {

  const cleanedResume =
    cleanResumeText(resumeText)

  const cleanedJobDescription =
    cleanResumeText(jobDescription)

  if (!cleanedResume) {

    throw new Error(
      'Resume text is required for analysis.'
    )

  }

  const validation =
    validateJobDescription(
      cleanedJobDescription
    )

  if (!validation.valid) {

    throw new Error(validation.error)

  }

  // Extract Skills

  const resumeSkills =
    extractSkills(cleanedResume)

  const jobSkills =
    extractSkills(cleanedJobDescription)

  const resumeSkillSet =
    new Set(resumeSkills)

  // Compare Skills

  const matchedSkills =
    jobSkills.filter(skill =>
      resumeSkillSet.has(skill)
    )

  const missingSkills =
    jobSkills.filter(skill =>
      !resumeSkillSet.has(skill)
    )

  const skillCoverage =
    jobSkills.length > 0

      ? (
          matchedSkills.length /
          jobSkills.length
        ) * 100

      : null

  // Compare Keywords

  const keywordAnalysis =
    calculateKeywordCoverage(
      cleanedResume,
      cleanedJobDescription
    )

  const keywordCoverage =
    keywordAnalysis.coverage

  // Calculate Weighted Match Score

  let score = null

  if (
    skillCoverage !== null &&
    keywordCoverage !== null
  ) {

    score = Math.round(

      (skillCoverage * 0.7) +

      (keywordCoverage * 0.3)

    )

  } else if (skillCoverage !== null) {

    score = Math.round(skillCoverage)

  } else if (keywordCoverage !== null) {

    score = Math.round(keywordCoverage)

  }

  // Generate Recommendations

  const recommendations =
    generateRecommendations({

      resumeText: cleanedResume,

      matchedSkills,

      missingSkills,

      missingKeywords:
        keywordAnalysis.missingKeywords,

      skillCoverage,

      keywordCoverage,

    })

  // Return Complete Analysis

  return {

    score,

    resumeSkills,

    jobSkills,

    matchedSkills,

    missingSkills,

    matchedKeywords:
      keywordAnalysis.matchedKeywords,

    missingKeywords:
      keywordAnalysis.missingKeywords,

    skillCoverage:
      skillCoverage === null
        ? null
        : Math.round(skillCoverage),

    keywordCoverage:
      keywordCoverage === null
        ? null
        : Math.round(keywordCoverage),

    recommendations,

    resumeWordCount:
      countWords(cleanedResume),

    jobDescriptionWordCount:
      countWords(cleanedJobDescription),

    analyzedAt:
      new Date().toISOString(),

    engineVersion: '1.0.0',

    method:
      skillCoverage !== null &&
      keywordCoverage !== null

        ? 'Local rule-based analysis using 70% identified skill coverage and 30% keyword coverage. Results are estimates, not official ATS scores.'

        : 'Local rule-based analysis using available skill or keyword coverage. Results are estimates, not official ATS scores.',

  }

}
