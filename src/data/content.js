/* ============================================================================
 *  CodeCult — SINGLE SOURCE OF CONTENT
 *  Everything on the site is edited from this one file.
 *  Search for  TODO  to find the placeholders you should personalise.
 * ========================================================================= */

export const site = {
  name: 'CodeCult',
  // TODO: replace with your actual college / university
  college: 'KIET GROUP OF INSTITUTIONS',
  tagline: 'We don’t just learn the cloud. We build on it.',
  description:
    'CodeCult is a student collective shipping real-world AWS projects — hands-on, in public, one deployment at a time.',
  url: 'https://codecult.dev',
  email: 'hello@codecult.dev',
  ogImage: '/og.svg',
};

export const socials = {
  github: 'https://github.com/codecult',
  linkedin: 'https://www.linkedin.com/company/codecult-community/about/?viewAsMember=true',
  discord: 'https://discord.gg/codecult',
  email: `mailto:${site.email}`,
};

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Mentor', href: '#mentor' },
  { label: 'Team', href: '#team' },
  { label: 'Journey', href: '#journey' },
  { label: 'Join', href: '#join' },
];

/* ---------------------------------------------------------------- hero term */
export const terminalLines = [
  { cmd: 'aws s3 mb s3://codecult-static', out: 'make_bucket: codecult-static' },
  { cmd: 'terraform apply -auto-approve', out: 'Apply complete! 14 added, 0 changed.' },
  { cmd: 'aws lambda invoke --function-name shortener out.json', out: '{ "StatusCode": 200 }' },
  { cmd: 'aws cloudfront create-invalidation --paths "/*"', out: 'Status: InProgress → Completed' },
  { cmd: 'deploying codecult.dev', out: '✓ success — live in 4 regions' },
];

/* ------------------------------------------------------------------- about */
export const features = [
  {
    icon: 'FlaskConical',
    title: 'Hands-on Labs',
    body:
      'Weekly build sessions in a real AWS account. No slideware — you leave with a console tab open and something running.',
    tag: 'lab/',
  },
  {
    icon: 'Rocket',
    title: 'Real Deployments',
    body:
      'Every project ships to a public URL with IaC, CI/CD and a cost budget. If it is not deployed, it is not done.',
    tag: 'ship/',
  },
  {
    icon: 'Users',
    title: 'Peer Learning',
    body:
      'Pair-built architectures, open design reviews and a Discord that answers at 2am. Seniors mentor, juniors break things.',
    tag: 'peers/',
  },
  {
    icon: 'BadgeCheck',
    title: 'Certifications',
    body:
      'Structured study pods for Cloud Practitioner, Solutions Architect and Developer Associate — with mock exams.',
    tag: 'cert/',
  },
];

/* ------------------------------------------------------------------- stats */
export const stats = [
  { value: 24, suffix: '+', label: 'Projects Deployed' },
  { value: 31, suffix: '', label: 'AWS Services Used' },
  { value: 68, suffix: '', label: 'Members' },
  { value: 19, suffix: '', label: 'Certifications Earned' },
];

/* ---------------------------------------------------------------- marquee */
export const services = [
  'EC2', 'S3', 'Lambda', 'DynamoDB', 'API Gateway', 'CloudFront', 'RDS', 'IAM',
  'CloudWatch', 'ECS', 'SNS', 'SQS', 'Route 53', 'Glue', 'Athena', 'Cognito',
  'Step Functions', 'EventBridge', 'ECR', 'CodePipeline', 'Amplify', 'Bedrock',
  'Kinesis', 'Secrets Manager', 'CloudFormation', 'EKS',
];

/* --------------------------------------------------------------- projects */
export const filters = ['All', 'Serverless', 'Data', 'DevOps', 'Web Hosting'];

export const projects = [
  {
    id: 'url-shortener',
    name: 'Serverless URL Shortener',
    category: 'Serverless',
    blurb:
      'Links in, short codes out. Fully serverless, pay-per-request, with click analytics and custom slugs.',
    stack: ['API Gateway', 'Lambda', 'DynamoDB', 'CloudFront'],
    arch: ['API Gateway', 'Lambda', 'DynamoDB'],
    github: 'https://github.com/codecult/url-shortener',
    demo: 'https://short.codecult.dev',
    problem:
      'We kept pasting monstrous S3 console URLs into Discord. We wanted our own shortener that cost effectively nothing when idle and survived a front-page spike.',
    architecture:
      'CloudFront fronts an HTTP API on API Gateway. A single Lambda handles both POST /links and GET /{code}, writing to a DynamoDB table with an on-demand capacity mode and a TTL attribute for expiring links. Click events are pushed to a second table via DynamoDB Streams and aggregated nightly.',
    learned: [
      'On-demand DynamoDB is dramatically cheaper than provisioned for bursty student traffic.',
      'Base62 encoding of an atomic counter beats random codes for collision handling.',
      'Lambda cold starts dropped from 900ms to 180ms after we trimmed the SDK v2 bundle and moved to v3 modular clients.',
    ],
    metrics: [
      { k: 'p95 latency', v: '41 ms' },
      { k: 'Monthly cost', v: '$0.37' },
      { k: 'Links served', v: '112k' },
    ],
  },
  {
    id: 'portfolio-hosting',
    name: 'Static Portfolio Hosting',
    category: 'Web Hosting',
    blurb:
      'A one-command pipeline that gives any member a globally cached, HTTPS portfolio on their own subdomain.',
    stack: ['S3', 'CloudFront', 'Route 53', 'ACM'],
    arch: ['S3', 'CloudFront', 'Route 53'],
    github: 'https://github.com/codecult/portfolio-hosting',
    demo: 'https://codecult.dev',
    problem:
      'Fifteen members wanted portfolio sites and none wanted to pay for hosting or re-learn DNS every semester.',
    architecture:
      'A private S3 bucket per member, served through a shared CloudFront distribution using Origin Access Control. ACM issues one wildcard certificate for *.codecult.dev; Route 53 alias records map each subdomain. A GitHub Action syncs the build output and issues a targeted invalidation.',
    learned: [
      'Origin Access Control replaced legacy OAI and removed the need for public bucket policies entirely.',
      'CloudFront Functions are enough for pretty-URL rewrites — no Lambda@Edge required.',
      'Invalidate specific paths, not /*, or you burn the free tier in a week.',
    ],
    metrics: [
      { k: 'Cache hit rate', v: '96%' },
      { k: 'TTFB (India)', v: '28 ms' },
      { k: 'Sites hosted', v: '15' },
    ],
  },
  {
    id: 'data-pipeline',
    name: 'Campus Events Data Pipeline',
    category: 'Data',
    blurb:
      'Raw CSV dumps land in S3 and come out the other end as a queryable, partitioned lake with dashboards.',
    stack: ['S3', 'Glue', 'Athena', 'EventBridge', 'QuickSight'],
    arch: ['S3', 'Glue Crawler', 'Athena'],
    github: 'https://github.com/codecult/events-pipeline',
    demo: '',
    problem:
      'Three years of campus event attendance lived in forty inconsistent spreadsheets. Nobody could answer “which events actually bring people in?”',
    architecture:
      'Uploads hit a raw S3 prefix and trigger an EventBridge rule. A Glue job normalises schemas and writes Parquet into a date-partitioned curated prefix. A Glue Crawler maintains the Data Catalog; Athena serves ad-hoc SQL and feeds a QuickSight dashboard.',
    learned: [
      'Converting CSV to partitioned Parquet cut Athena scan cost by roughly 92%.',
      'Glue crawler schedules matter — crawling on every upload is a great way to waste money.',
      'Always set a workgroup data-scanned limit before handing SQL to students.',
    ],
    metrics: [
      { k: 'Scan cost cut', v: '92%' },
      { k: 'Rows curated', v: '2.4M' },
      { k: 'Query p50', v: '1.3 s' },
    ],
  },
  {
    id: 'ci-cd-platform',
    name: 'Containerised CI/CD Platform',
    category: 'DevOps',
    blurb:
      'Push to main, get a blue/green ECS Fargate rollout with automated health gates and one-click rollback.',
    stack: ['ECS', 'ECR', 'CodePipeline', 'CloudWatch', 'IAM'],
    arch: ['ECR', 'CodePipeline', 'ECS Fargate'],
    github: 'https://github.com/codecult/deploy-platform',
    demo: '',
    problem:
      'Our club API was deployed by whoever had the SSH key. Deploys were scary, undocumented and happened at 1am.',
    architecture:
      'CodePipeline builds an image, pushes to ECR with an immutable tag, then triggers a CodeDeploy blue/green deployment on an ECS Fargate service behind an ALB. CloudWatch alarms on 5xx rate and p99 latency auto-rollback the deployment.',
    learned: [
      'Immutable image tags end “works on my task definition” forever.',
      'Blue/green on Fargate is almost free to run and removes deploy anxiety completely.',
      'Least-privilege task roles are easier to write first than to retrofit.',
    ],
    metrics: [
      { k: 'Deploy time', v: '4 m 10 s' },
      { k: 'Failed rollbacks', v: '0' },
      { k: 'Deploys / month', v: '60+' },
    ],
  },
  {
    id: 'notes-rag',
    name: 'Lecture Notes Q&A Bot',
    category: 'Serverless',
    blurb:
      'Ask a question, get an answer cited from the actual lecture PDFs. Retrieval-augmented, fully managed.',
    stack: ['Bedrock', 'Lambda', 'S3', 'DynamoDB', 'Cognito'],
    arch: ['Cognito', 'Lambda', 'Bedrock'],
    github: 'https://github.com/codecult/notes-rag',
    demo: '',
    problem:
      'Exam week means 400 pages of scanned notes and no index. We wanted search that answers rather than search that lists.',
    architecture:
      'PDFs uploaded to S3 are chunked and embedded by a Lambda, with vectors stored alongside metadata in DynamoDB. Queries authenticate through Cognito, retrieve top-k chunks, and are answered by a Bedrock model with inline source citations.',
    learned: [
      'Chunk boundaries matter more than model choice — slide-aware splitting beat fixed 1000-char windows.',
      'Cognito hosted UI saved us an entire sprint of auth work.',
      'Caching embeddings by content hash cut re-indexing cost to near zero.',
    ],
    metrics: [
      { k: 'Docs indexed', v: '430' },
      { k: 'Answer p95', v: '2.1 s' },
      { k: 'Citation rate', v: '100%' },
    ],
  },
  {
    id: 'cost-watchdog',
    name: 'AWS Cost Watchdog',
    category: 'DevOps',
    blurb:
      'A bot that notices the forgotten NAT Gateway before the bill does, and pings Discord with the receipt.',
    stack: ['EventBridge', 'Lambda', 'SNS', 'CloudWatch', 'Cost Explorer'],
    arch: ['EventBridge', 'Lambda', 'SNS'],
    github: 'https://github.com/codecult/cost-watchdog',
    demo: '',
    problem:
      'A member left a NAT Gateway running over winter break. The bill taught us a lesson we only wanted to learn once.',
    architecture:
      'A scheduled EventBridge rule invokes a Lambda that queries Cost Explorer for day-over-day anomalies per service and tag. Findings above a threshold publish to SNS, which fans out to email and a Discord webhook. Idle-resource heuristics flag unattached EIPs, empty load balancers and zero-traffic NAT Gateways.',
    learned: [
      'Tagging discipline is what makes cost attribution possible at all.',
      'Budgets alert after the fact; anomaly detection on a daily cadence catches it in time.',
      'A loud Discord ping changes behaviour faster than any documentation.',
    ],
    metrics: [
      { k: 'Spend saved', v: '$1,240' },
      { k: 'Alerts fired', v: '37' },
      { k: 'Check cadence', v: '6 h' },
    ],
  },
];

/* ----------------------------------------------------------------- mentor */
/* Faculty mentor. Details transcribed from his bold.pro profile.
   `photo` is optional -- without one an initials monogram is rendered. */
export const mentor = {
  name: 'Dr. Ankur Bhardwaj',
  role: 'Associate Professor · Faculty Mentor',
  title: 'Educator · Career Navigator',
  location: 'Ghaziabad, Uttar Pradesh',
  bio: 'Our faculty mentor and the reason half of this club knows what a deployment pipeline actually is. He teaches the DevOps and cloud track, reviews our architectures before they reach production, and keeps pushing the collective to build in public.',
  expertise: ['DevOps', 'AWS', 'CI/CD', 'Docker', 'Kubernetes'],
  links: {
    linkedin: 'https://www.linkedin.com/in/dr-ankur-bhardwaj-61ba5154',
    github: 'https://github.com/ankurbhardwajkiet',
    blog: 'https://ankurbhardwaj.hashnode.dev',
  },
};

/* ------------------------------------------------------------------- team */
/* TODO: swap in your real members. `photo` is optional — leave it out and a
   gradient initials avatar is generated automatically. */
export const team = [
  {
    name: 'Aviral Madhvan',
    // role: 'Founder · Cloud Architect',
    certs: ['SAA-C03', 'CLF-C02'],
    focus: 'Serverless & IaC',
    github: 'https://github.com/aviralMadhvan24',
    linkedin: 'https://www.linkedin.com/in/aviral-madhvan-801481218/',
  },
  {
    name: 'Arnav Gautam',
    // role: 'DevOps Lead',
    certs: ['DOP-C02'],
    focus: 'CI/CD & containers',
    github: 'https://github.com/arnavgautam0209',
    linkedin: 'https://www.linkedin.com/in/arnavgautam0209/',
  },
  {
    name: 'Ashish Sah',
    // role: 'Data Engineering Lead',
    certs: ['DEA-C01'],
    focus: 'Lakehouse & Athena',
    github: 'https://github.com/Ashish-Sah-2428',
    linkedin: 'https://www.linkedin.com/in/ashishsah01',
  },
  {
    name: 'Nishant Tripathi',
    // role: 'Security & IAM',
    certs: ['SCS-C02', 'CLF-C02'],
    focus: 'Least privilege, always',
    github: 'https://github.com/Tripathi-Nishant',
    linkedin: 'https://www.linkedin.com/in/nishant-tripathi-206560250/',
  },
  {
    name: 'Atharv Gupta',
    // role: 'Frontend & Hosting',
    certs: ['CLF-C02'],
    focus: 'S3 + CloudFront edge',
    github: 'https://github.com/Atharvgupta99',
    linkedin: 'https://www.linkedin.com/in/atharvgupta0408/',
  },
  {
    name: 'Vatsala Sahu',
    // role: 'Community & Labs',
    certs: ['CLF-C02'],
    focus: 'Workshops & onboarding',
    github: 'https://github.com/vatsala77',
    linkedin: 'https://www.linkedin.com/in/vatsala-sahu-918366362/',
  },
  {
    name: 'Rajeev Singh',
    // role: 'Cloud & Infrastructure',
    certs: ['CLF-C02'],
    focus: 'Terraform & AWS',
    github: 'https://github.com/RAJEEV-SINGH-rg',
    linkedin: 'https://www.linkedin.com/in/rajeev-singh-5026aa32b/',
  },
  {
    name: 'Avni Sharma',
    // role: 'Cloud & Infrastructure',
    certs: ['CLF-C02'],
    focus: 'Terraform & AWS',
    github: 'https://github.com/Avanisharma2005',
    linkedin: 'https://www.linkedin.com/in/avanisharma25/',
  },
  {
    name: 'Avni Khare',
    // role: 'Cloud & Infrastructure',
    certs: ['CLF-C02'],
    focus: 'Terraform & AWS',
    github: 'https://github.com/avnikhare',
    linkedin: 'https://www.linkedin.com/in/avni-khare-314a17328/',
  },
  {
    name: 'Anushka Sharma',
    // role: 'Backend & Serverless',
    certs: ['CLF-C02'],
    focus: 'Lambda & API Gateway',
    github: 'https://github.com/anushka-sharma2',
    linkedin: 'https://www.linkedin.com/in/anushka-sharma-b90bba327/',
  },
  {
    name: 'Shreya Gupta',
    // role: 'Cloud & DevOps',
    certs: ['CLF-C02'],
    focus: 'Containers & automation',
    github: 'https://github.com/Shreya-Gupta0485',
    linkedin: 'https://www.linkedin.com/in/shreya-gupta-501b76368/',
  },
  {
    name: 'Arsal Masood',
    // role: 'Cloud & Networking',
    certs: ['CLF-C02'],
    focus: 'VPC & edge routing',
    github: 'https://github.com/Aruu4u',
    linkedin: 'https://www.linkedin.com/in/arsal-masood-02b620327',
  },
  {
    name: 'Krishna Gupta',
    // role: 'Cloud & Systems',
    certs: ['CLF-C02'],
    focus: 'Linux & cloud tooling',
    github: 'https://github.com/Krishna-gupta11',
    linkedin: 'https://linkedin.com/in/',
  },
];

/* ---------------------------------------------------------------- journey */
export const milestones = [
  {
    date: 'Aug 2024',
    title: 'CodeCult is founded',
    body: 'Six students, one shared AWS account and a free-tier budget we were determined not to blow.',
    tag: 'origin',
  },
  {
    date: 'Oct 2024',
    title: 'First real deployment',
    body: 'A static site on S3 behind CloudFront. It took a weekend, three IAM mistakes and one certificate we forgot to validate.',
    tag: 'ship',
  },
  {
    date: 'Jan 2025',
    title: 'First 10 certifications',
    body: 'Our Cloud Practitioner study pod cleared ten exams in one month. Mock-test spreadsheets became club canon.',
    tag: 'cert',
  },
  {
    date: 'Mar 2025',
    title: 'Winners — CampusCloud Hackathon',
    body: 'Built the serverless URL shortener in 36 hours and won the cloud-native track against twenty teams.',
    tag: 'win',
  },
  {
    date: 'Jul 2025',
    title: 'Everything moves to Terraform',
    body: 'Console clicking retired. Every project now ships as reviewable infrastructure code with remote state.',
    tag: 'iac',
  },
  {
    date: 'Nov 2025',
    title: '50 members, 20 projects',
    body: 'Weekly labs outgrew the lab. We split into serverless, data and DevOps tracks with their own leads.',
    tag: 'scale',
  },
  {
    date: 'Mar 2026',
    title: 'First open-source release',
    body: 'Cost Watchdog went public and picked up contributors from three other campuses.',
    tag: 'oss',
  },
  {
    date: 'Now',
    title: 'Building in public',
    body: 'Every project, postmortem and bill is documented on GitHub. Come break something with us.',
    tag: 'next',
  },
];
