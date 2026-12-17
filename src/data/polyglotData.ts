export interface PolyglotNodeData {
  id: string;
  title: string;
  shortTitle: string;
  layer: 'Java Enterprise Layer' | 'Python Applied AI Layer';
  stack: string;
  role: string;
  summary: string;
  bullets: string[];
  accentDark: string;
  accentLight: string;
  position: [number, number, number];
  geometryType: 'box' | 'cylinder' | 'octahedron' | 'dodecahedron' | 'torus' | 'icosahedron';
}

export const POLYGLOT_NODES: PolyglotNodeData[] = [
  {
    id: 'gateway',
    title: 'Spring Cloud Gateway',
    shortTitle: 'Spring Gateway',
    layer: 'Java Enterprise Layer',
    stack: 'Java · Spring Security · JWT · OAuth 2.0',
    role: 'Tenant Authentication, API Routing & Polyglot Integration',
    summary:
      'Entry gateway authenticating organization-aware JWTs and HttpOnly refresh tokens, resolving tenant context, and routing requests between Java services and Python AI APIs.',
    bullets: ['Tenant Authentication', 'API Routing', 'Polyglot API Integration'],
    accentDark: '#00D9A0',
    accentLight: '#059B78',
    position: [-4.15, 1.15, 0.25],
    geometryType: 'octahedron',
  },
  {
    id: 'erp',
    title: 'Java ERP & SaaS Services',
    shortTitle: 'Java ERP & SaaS',
    layer: 'Java Enterprise Layer',
    stack: 'Spring Boot · Hibernate/JPA · Flyway · MySQL',
    role: 'Business Workflows & Tenant Database Isolation',
    summary:
      'Spring Boot microservices handling Admission, Academics, Examination, Finance, LMS, parallel tenant DB provisioning (~1 min → 10s), and dynamic datasource isolation.',
    bullets: ['Business Workflows', 'Tenant Database Isolation', 'Multi-Gateway Fee & SaaS Billing'],
    accentDark: '#00E5FF',
    accentLight: '#009FBD',
    position: [-4.15, -1.15, -0.2],
    geometryType: 'box',
  },
  {
    id: 'fastapi',
    title: 'FastAPI AI Microservice',
    shortTitle: 'FastAPI AI',
    layer: 'Python Applied AI Layer',
    stack: 'Python · FastAPI · Streaming SSE',
    role: 'Polyglot Python AI Inference Endpoint',
    summary:
      'Receives authenticated requests from Spring Cloud Gateway over REST, coordinates RAG ingestion, streaming Tutor AI responses, voice synthesis, and NL2SQL pipelines.',
    bullets: ['Polyglot REST AI Endpoints', 'Document Processing & Streaming', 'Voice Interaction APIs'],
    accentDark: '#168BFF',
    accentLight: '#2878E7',
    position: [4.0, 1.55, 0.25],
    geometryType: 'cylinder',
  },
  {
    id: 'langgraph',
    title: 'LangGraph & LLM Engine',
    shortTitle: 'LangGraph & LLM',
    layer: 'Python Applied AI Layer',
    stack: 'LangChain · LangGraph · Prompt Engineering',
    role: 'Agentic Workflows & Session Memory',
    summary:
      'Orchestrates intent detection, multi-service query planning, conversational session memory, and structured study tools (Study Guides, Roadmaps, Practice Exams).',
    bullets: ['Agentic State & Memory', 'Multi-Service Query Planning', 'LLM Prompt Orchestration'],
    accentDark: '#963CFF',
    accentLight: '#8050D8',
    position: [4.35, 0.52, -0.25],
    geometryType: 'dodecahedron',
  },
  {
    id: 'qdrant',
    title: 'Qdrant Vector Store',
    shortTitle: 'Qdrant Vector DB',
    layer: 'Python Applied AI Layer',
    stack: 'Qdrant · Embeddings · Semantic Retrieval',
    role: 'Tenant-Isolated Vector Collections',
    summary:
      'Maintains tenant-isolated collections for Tutor AI documents, Edumaat User Guide manuals, and dynamic ERP database schema retrieval.',
    bullets: ['Dynamic Schema Indexing', 'Tenant Collection Lifecycle', 'Semantic Vector Retrieval'],
    accentDark: '#B66CFF',
    accentLight: '#8050D8',
    position: [4.35, -0.55, 0.25],
    geometryType: 'icosahedron',
  },
  {
    id: 'sqlglot',
    title: 'NL2SQL + SQLGlot Guard',
    shortTitle: 'SQLGlot Guard',
    layer: 'Python Applied AI Layer',
    stack: 'SQLGlot · MySQL AST Validation',
    role: 'SELECT-Only, Table, Column & JOIN Validation',
    summary:
      'Parses and validates generated SQL ASTs before execution—enforcing SELECT-only restrictions and verifying valid tables, columns, and JOIN structures.',
    bullets: ['SELECT-Only Validation', 'Table & Column Checks', 'JOIN Structure Verification'],
    accentDark: '#FFB52E',
    accentLight: '#D99412',
    position: [4.0, -1.58, -0.2],
    geometryType: 'torus',
  },
];

export const POLYGLOT_EDGES: [string, string][] = [
  ['gateway', 'center'],
  ['erp', 'center'],
  ['gateway', 'erp'],
  ['center', 'fastapi'],
  ['center', 'langgraph'],
  ['center', 'qdrant'],
  ['center', 'sqlglot'],
  ['fastapi', 'langgraph'],
  ['langgraph', 'qdrant'],
  ['langgraph', 'sqlglot'],
  ['qdrant', 'sqlglot'],
];
