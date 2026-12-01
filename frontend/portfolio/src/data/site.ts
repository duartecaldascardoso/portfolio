const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export const links = {
    github: 'https://github.com/duartecaldascardoso',
    linkedin: 'https://www.linkedin.com/in/duartecardoso/',
    email: 'mailto:126091251+duartecaldascardoso@users.noreply.github.com',
    cv: asset('Duarte_Cardoso_CV.pdf'),
    certifications: 'https://www.linkedin.com/in/duartecardoso/details/certifications/',
};

export const profileImage = asset('images/profile.jpg');

export type Project = {
    name: string;
    year: string;
    summary: string;
    description: string;
    stack: string[];
    // The GitHub repository; left out for projects whose code is not public.
    href?: string;
    website?: string;
    package?: string;
    icon?: string;
    image?: string;
    imageDark?: string;
    featured?: boolean;
};

export const projectId = (name: string) => name.replace(/\s+/g, '-').toLowerCase();

export const projects: Project[] = [
    {
        name: 'complydoc',
        year: '2026',
        summary: 'Checks documents before they reach an LLM.',
        description:
            'Open-source observability for document ingestion pipelines, published on PyPI. It traces every loading, splitting and embedding step with timing, token counts and cost, and puts each loader’s reading side by side with the source page, a diff for extracted documents, so you can see lost headings, broken tables or dropped lines and pick the loader that fits your documents. complydoc check adds YAML policies and a GitHub Action that gate ingestion in CI, flagging personal and financial identifiers, hidden text and prompt-injection passages, masked until reviewed. It runs fully locally, with outbound network blocked by default, and compares 9+ parsers, including LangChain, LlamaIndex, Unstructured, Haystack, Docling, LlamaParse, Marker and Azure Document Intelligence, with per-document evals of the facts every reading must keep. Its local-first MCP server, listed in the MCP Registry and packaged for Claude Desktop, Claude Code, VS Code and Cursor, opens documents with checksum-validated personal and financial identifiers masked and hidden prompt-injection text removed.',
        stack: ['Python', 'CLI', 'MCP', 'GitHub Actions', 'LangChain', 'LlamaIndex', 'Docling'],
        href: 'https://github.com/complydoc/complydoc',
        website: 'https://complydoc.github.io/complydoc/',
        package: 'https://pypi.org/project/complydoc/',
        icon: asset('config/projects/complydoc.svg'),
        image: asset('images/complydoc-traces-light.webp'),
        imageDark: asset('images/complydoc-traces-dark.webp'),
        featured: true,
    },
    {
        name: 'Veil',
        year: '2026',
        summary: 'Models that mask personal data in documents.',
        description:
            'A family of PII NER models that mask personal data in documents served through the complydoc MCP server. Veil 1 Mini (280M parameters) runs offline on a laptop CPU and reaches 84.6 F1 on unseen documents versus 78.3 for GLiNER-PII, with 3.4% wrong flags versus 15.2%. Veil is still in training, and teams can ask for early access.',
        stack: ['NER', 'PII masking', 'MCP'],
        website: 'https://veil.complydoc.io/',
        image: asset('images/veil.jpg'),
        featured: true,
    },
    {
        name: 'caldas-stack',
        year: '2026',
        summary: 'My development environment for agentic work, built on Herdr.',
        description:
            'The development environment I use to run a whole project lifecycle with agents, built as Herdr mods and following pstack’s engineering playbooks. Every project has a plain-text kanban board in markdown that agents can read and change: starting a card makes a worktree and a branch and hands the card to an agent, which works through the matching playbook (bug fix, feature, refactor and more) and reports its steps back on the card. A native port of snappy-diff reviews the result like a GitHub pull request and sends the comments back to the agent, and cards move to Review and Ship as their pull requests open and merge.',
        stack: ['JavaScript', 'Herdr', 'Claude Code', 'pstack', 'Markdown'],
        href: 'https://github.com/duartecaldascardoso/caldas-stack',
        image: asset('images/caldas-stack.jpg'),
        featured: true,
    },
    {
        name: 'snappy-diff',
        year: '2026',
        summary: 'An insanely fast side-by-side diff viewer.',
        description:
            'A fast side-by-side diff viewer for git branches, uncommitted changes and patch files, served from a small Rust binary with an embedded React UI. Run it in any repository, pipe a diff into it, or drop a patch onto the page, then search files with / and jump between them with j and k. One-line installers cover macOS, Linux and Windows.',
        stack: ['Rust', 'React', 'TypeScript'],
        href: 'https://github.com/duartecaldascardoso/snappy-diff',
        image: asset('images/snappy-diff.jpg'),
        featured: true,
    },
    {
        name: 'article-explainer',
        year: '2025',
        summary: 'A swarm of agents that explains scientific articles.',
        description:
            'Uses LangGraph’s Swarm architecture to hand each question about an article to a specialised agent, answering with analogies, code samples and summaries. Supports hosted and local models. Featured twice by LangChain on their LinkedIn.',
        stack: ['LangGraph', 'Multi-agent', 'Python', 'Streamlit'],
        href: 'https://github.com/duartecaldascardoso/article-explainer',
        featured: true,
    },
    {
        name: 'me-agent',
        year: '2025',
        summary: 'An end-to-end agentic RAG system.',
        description:
            'An end-to-end agentic RAG system for personal documents: PDF, DOCX and Markdown are ingested into a vector store, retrieved, and answered by an agent with that context, served through a streaming FastAPI endpoint and a CLI.',
        stack: ['Python', 'LangChain', 'FastAPI', 'uv'],
        href: 'https://github.com/duartecaldascardoso/me-agent',
        featured: true,
    },
];

export type Paper = { title: string; venue: string; date: string; note?: string; href: string };

export const papers: Paper[] = [
    {
        title: 'Product Validation Accelerator Engine',
        venue: 'IEEE ISSRE 2026 (ReSAISE)',
        date: 'Oct 2026',
        note: 'First author',
        href: 'https://resaise.github.io/2026/html/program.html',
    },
    {
        title: 'Simplifying Complex Insurance Product Management with AI',
        venue: 'SEI 2025',
        date: 'Nov 2025',
        note: 'Best Paper Award',
        href: 'https://sei.dei.isep.ipp.pt/wp-content/uploads/2026/01/SEI25-LdA.pdf',
    },
    {
        title: 'Automated Extraction of Insurance Product Characteristics',
        venue: 'SEI 2025',
        date: 'Nov 2025',
        href: 'https://sei.dei.isep.ipp.pt/wp-content/uploads/2026/01/SEI25-LdA.pdf',
    },
];

export type Talk = { title: string; event: string; place: string; date: string; summary: string; href?: string };

export const talks: Talk[] = [
    {
        title: 'Before the Agent: Observability for document pipelines',
        event: 'Porto Tech Hub Conference 2026',
        place: 'Alfândega do Porto',
        date: 'Nov 2026',
        summary:
            'The pipeline that loads, reads and embeds documents, where the failures are quiet: a scanned page that loads no text, white text a person can’t see but a model can, an IBAN that ends up in a vector store. None of them raise an error, and all of them change the answer.',
        href: 'https://portotechhub.com/conference-2026/schedule/',
    },
    {
        title: 'Product Validation Accelerator Engine',
        event: 'ReSAISE at IEEE ISSRE 2026',
        place: 'Limassol, Cyprus',
        date: 'Oct 2026',
        summary:
            'Presenting the paper from my Master’s thesis at FEUP, which combines generative AI with deterministic test-generation techniques to validate insurance product configurations, generating targeted tests at scale.',
        href: 'https://resaise.github.io/2026/html/program.html',
    },
];

export type Course = { title: string; provider: string; date: string };

export const certificationInProgress = 'AWS GenAI Professional certification';

export const courses: Course[] = [
    { title: 'Natural Language Processing (NLP) in Python', provider: 'DataCamp', date: 'Aug 2026' },
    { title: 'Natural Language Processing with spaCy', provider: 'DataCamp', date: 'Aug 2026' },
    { title: 'Claude with Amazon Bedrock', provider: 'Anthropic', date: 'Mar 2026' },
    { title: 'LangSmith Essentials', provider: 'LangChain', date: 'Feb 2026' },
    { title: 'Machine Learning Model Development', provider: 'Databricks', date: 'Feb 2026' },
    { title: 'Introduction to Model Context Protocol', provider: 'Anthropic', date: 'Feb 2026' },
    { title: 'Model Context Protocol: Advanced Topics', provider: 'Anthropic', date: 'Feb 2026' },
];

// cover: an image in public/ to use; otherwise isbns are the editions to look a cover up for.
export type Book = { title: string; author: string; cover?: string; isbns: string[]; note: string; href: string };

export const books: Book[] = [
    {
        title: 'A Philosophy of Software Design',
        author: 'John Ousterhout',
        cover: asset('images/books/a-philosophy-of-software-design.jpg'),
        isbns: ['9781732102217', '9781732102200'],
        note: 'How to fight complexity with deep modules, information hiding and interfaces that are simple to use.',
        href: 'https://web.stanford.edu/~ouster/cgi-bin/book.php',
    },
    {
        title: 'AI Engineering',
        author: 'Chip Huyen',
        isbns: ['9781098166304'],
        note: 'Production-oriented guidance for designing and operating AI applications end to end.',
        href: 'https://www.oreilly.com/library/view/ai-engineering/9781098166298/',
    },
    {
        title: 'Designing Data-Intensive Applications',
        author: 'Martin Kleppmann',
        isbns: ['9781449373320'],
        note: 'A practical foundation for building reliable, scalable and maintainable data systems.',
        href: 'https://dataintensive.net/',
    },
    {
        title: 'Architecture Patterns with Python',
        author: 'Harry J.W. Percival and Bob Gregory',
        isbns: ['9781492052203'],
        note: 'Clear architecture and domain modelling patterns for maintainable Python systems.',
        href: 'https://www.cosmicpython.com/',
    },
];

export type TimelineEntry = { title: string; place: string; period: string; details: string[] };

export const work: TimelineEntry[] = [
    {
        title: 'AI Engineer',
        place: 'DareData',
        period: 'Jul 2026 – now',
        details: [
            'AI consultant for Euronext, designing, developing and deploying cloud-native AI solutions on AWS and Azure that automate operational workflows.',
            'Main developer of a browser agent for Euronext, using Strands and AWS to automate analyst review workflows across 633 companies, targeting about 120 person-days saved a year across four review cycles.',
            'Built a self-healing pipeline that periodically re-evaluates the agents against analyst feedback and corrects regressions.',
        ],
    },
    {
        title: 'AI Engineer',
        place: 'msg insur:it Iberia',
        period: 'Aug 2024 – Jul 2026',
        details: [
            'Built the company’s official Document Intelligence tool on an Agentic RAG architecture, serving about 90 users company-wide since launch.',
            'Designed and developed Configure:it, a multi-agent Product Machine module that turns documents into product configurations and answers natural language questions about them.',
            'Built per-document evaluations for extraction and structured agent output, using text-similarity and content checks, accuracy baselines and regression tests on every change.',
            'Owned the whole validation engine of Product Machine, managing an intern and delivering a production-ready implementation.',
            'Built one of its components as my in-house Master’s thesis, the Product Validation Accelerator Engine, which combines LLM agents with combinatorial testing to turn a plain-language request into a complete test suite, cutting insurance product validation from about six months of manual client work to a handful of automated requests.',
            'Worked alongside two Master’s thesis students as their buddy at work, on LLM-based extraction of insurance product characteristics and natural-language exploration of product models, leading to two co-authored papers at SEI 2025, one awarded Best Paper.',
        ],
    },
    {
        title: 'Software Engineer',
        place: 'msg insur:it Iberia',
        period: 'Jun 2023 – Aug 2024',
        details: ['Full-stack engineer on an enterprise insurance web application for a North American client, in Java Spring, Backbone.js and PostgreSQL, contributing to a go-live with a single bug reported across the whole production setup.'],
    },
    {
        title: 'Intern',
        place: 'msg insur:it Iberia',
        period: 'Feb 2023 – Jun 2023',
        details: ['Built an end-to-end insurance product proof of concept, with workflows in Camunda (BPMN/DMN) integrated with Java services.'],
    },
];

export const education: TimelineEntry[] = [
    {
        title: 'MSc in Software Engineering',
        place: 'FEUP',
        period: 'Sep 2024 – Jul 2026',
        details: ['Final grade 18.4/20. Thesis, Product Validation Accelerator Engine, defended with 19/20 and published as a first-author paper at ReSAISE, IEEE ISSRE 2026, where I presented it in Limassol.'],
    },
    {
        title: 'BSc in Informatics and Computing Engineering',
        place: 'ISEP',
        period: 'Sep 2020 – Sep 2023',
        details: ['Final grade 14/20. Vice-president of NEI, the student association, leading a team of close to 40, and player in the volleyball team.'],
    },
];

// imagePosition: which part of the photo to keep when it is cropped to the card (CSS object-position).
export type Hobby = { title: string; detail: string; period: string; image: string; imagePosition?: string };

export const outsideWork: Hobby[] = [
    {
        title: 'Running and triathlon',
        detail: 'Ran the Porto Half Marathon in September 2026 and the Porto Marathon, and training for Ironman 70.3 Vilamoura.',
        period: '2026 – now',
        image: asset('images/running.jpg'),
        imagePosition: 'center 12%',
    },
    {
        title: 'Bass in Mantra Rota',
        detail: 'Playing and writing songs with the band.',
        period: '2023 – now',
        image: asset('images/bass.jpg'),
    },
    {
        title: 'Chess',
        detail: 'Player at Academia de Xadrez de Gaia, and coach at Focus Chess in 2022–23.',
        period: '2022 – now',
        image: asset('images/chess.jpg'),
    },
    {
        title: 'Classical guitar',
        detail: 'Studied to 5th grade at Academia de Música Vilar do Paraíso, and won first place at the Guitarrismos national contest.',
        period: '2009 – 2016',
        image: asset('images/guitar.jpg'),
    },
    {
        title: 'Volleyball',
        detail: 'Porto regional team and the national beach volleyball team. Under-16 national vice-champion in beach volleyball.',
        period: '2008 – 2019',
        image: asset('images/volleyball.jpg'),
    },
];
