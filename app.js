/* ==========================================================================
   NovaLearn - Core Application Logic & State Management
   ========================================================================== */

// --- Global Academic Levels ---
// Value mapping: 'middle' (Middle School), 'high' (AP High School), 'university' (University), 'olympiad' (Elite Olympiad)
let currentGrade = 'high';
let chanceBonus = 0;
let activeSubjectIdInDrawer = null;
let currentActiveProblemId = null;
let currentSelectedOptionIndex = -1;
const solvedProblems = new Set();
let activeResearchFilter = 'all';
let researchSearchQuery = '';


// --- Subject Library Database (Differentiated by Grade) ---
const SUBJECTS_DB = [
  // MIDDLE SCHOOL
  {
    id: 'middle-algebra',
    grade: 'middle',
    title: 'Pre-Algebra & Ratios',
    domain: 'math',
    domainLabel: 'Mathematics',
    difficulty: 'Middle School',
    description: 'Learn the foundations of algebraic reasoning. Topics include ratios, proportions, simple linear equations, and coordinates.',
    concepts: ['Ratios', 'Proportions', 'Variables', 'Linear Basics'],
    authorName: 'Sarah Jenkins',
    authorInitials: 'SJ',
    syllabus: ['Intro to Variables & Equations', 'Ratios, Rates and Proportions', 'The Cartesian Coordinate Plane', 'Simplifying Expressions'],
    papers: [{ title: 'Visual Ratios in Early Mathematics Instruction', journal: 'Education Science Journal (2024)' }]
  },
  {
    id: 'middle-physics',
    grade: 'middle',
    title: 'Newtonian Laws & Forces',
    domain: 'physics',
    domainLabel: 'General Science',
    difficulty: 'Middle School',
    description: 'Explore the physics of movement. Learn about mass, acceleration, friction, and Newton\'s Three Laws of Motion.',
    concepts: ['Inertia', 'Friction', 'F=ma', 'Action-Reaction'],
    authorName: 'Dr. Marcus Vance',
    authorInitials: 'MV',
    syllabus: ['What is a Force?', 'Newton\'s First Law: Inertia', 'Newton\'s Second Law: F=ma', 'Friction & Drag Forces'],
    papers: [{ title: 'Inquiry-Based Physics in Middle School Classrooms', journal: 'American Physics Teacher (2025)' }]
  },
  {
    id: 'middle-coding',
    grade: 'middle',
    title: 'Intro to Algorithms & Scratch',
    domain: 'ai',
    domainLabel: 'Intro Coding',
    difficulty: 'Middle School',
    description: 'Discover how to think like a programmer. Build algorithms using loops, variables, and logical statements.',
    concepts: ['Loops', 'If Statements', 'Logic Gates', 'Sequences'],
    authorName: 'Alex Mercer',
    authorInitials: 'AM',
    syllabus: ['Algorithm Flowcharts', 'Loops: Repeating Tasks', 'If-Else Conditionals', 'Variables & Data Inputs'],
    papers: [{ title: 'Block-Based Coding vs Syntax Coding in Grades 6-8', journal: 'ACM Computing Education (2025)' }]
  },

  // AP HIGH SCHOOL
  {
    id: 'ap-calculus',
    grade: 'high',
    title: 'AP Calculus BC: Derivatives & Limits',
    domain: 'math',
    domainLabel: 'Mathematics',
    difficulty: 'High School',
    description: 'Master rate of change, limits, derivatives, Taylor series, and optimization. Prepares students for the College Board AP exam.',
    concepts: ['Limits', 'Derivatives', 'Optimization', 'Taylor Series'],
    authorName: 'Arthur Pendelton',
    authorInitials: 'AP',
    syllabus: ['Understanding Limits and Continuity', 'Derivative Rules: Chain, Product, Quotient', 'Related Rates & Optimization Problems', 'Taylor and Maclaurin Series'],
    papers: [{ title: 'Advanced Calculus Pathways for Competitive Admissions', journal: 'College Board Review (2025)' }]
  },
  {
    id: 'ap-physics',
    grade: 'high',
    title: 'AP Physics C: Classical Mechanics',
    domain: 'physics',
    domainLabel: 'AP Physics',
    difficulty: 'High School',
    description: 'Calculus-based physics covering kinematics, rotational dynamics, work, energy, and harmonic motion.',
    concepts: ['Kinematics', 'Rotational Inertia', 'Conservation of Energy', 'SHM'],
    authorName: 'Dr. Marcus Vance',
    authorInitials: 'MV',
    syllabus: ['1D & 2D Kinematics with Calculus', 'Newton\'s Laws of Motion', 'Work, Energy, and Power Conservation', 'Angular Momentum & Rotational Inertia'],
    papers: [{ title: 'Teaching Rotational Mechanics Using Interactive Labs', journal: 'Physics Education Journal (2026)' }]
  },
  {
    id: 'ap-compsci',
    grade: 'high',
    title: 'AP Computer Science A: Java',
    domain: 'ai',
    domainLabel: 'Computer Science',
    difficulty: 'High School',
    description: 'Object-oriented programming in Java, focus on algorithms, array traversals, search, sorting, and recursion.',
    concepts: ['OOP', 'Inheritance', 'Arrays', 'Recursion'],
    authorName: 'Prof. Helen Chen',
    authorInitials: 'HC',
    syllabus: ['Primitive Types & Objects', 'If Statements & Iteration Loops', 'Writing Custom Classes & Inheritance', 'Array traversals, ArrayLists & 2D Arrays'],
    papers: [{ title: 'Object-Oriented Programming Performance in High Schools', journal: 'SIGCSE Bulletin (2025)' }]
  },

  // UNIVERSITY
  {
    id: 'quantum-physics',
    grade: 'university',
    title: 'Quantum Physics & Operator Theory',
    domain: 'physics',
    domainLabel: 'Space & Quantum Physics',
    difficulty: 'Undergraduate',
    description: 'A rigorous formulation of quantum mechanics covering wave functions, Hilbert spaces, Hamiltonian operators, and the Dirac notation. Includes perturbation theory.',
    concepts: ['Schrödinger Eq.', 'Dirac Notation', 'Hilbert Space', 'Perturbation Theory'],
    authorName: 'Dr. Marcus Vance',
    authorInitials: 'MV',
    syllabus: [
      'State Vectors and Bra-Ket Operator Algebra',
      'The Postulates of Quantum Mechanics & Observables',
      'One-Dimensional Potentials & Harmonic Oscillators',
      'Angular Momentum & the Hydrogen Atom Spectrometry',
      'Time-Independent Perturbation Theory & Helium Atom'
    ],
    papers: [
      { title: 'A Hilbert Space Formulation of Superconducting Qubits', journal: 'Physical Review Letters (2025)' },
      { title: 'Operator Algebra in Non-Hermitian Open Quantum Systems', journal: 'Journal of Mathematical Physics (2026)' }
    ]
  },
  {
    id: 'advanced-ai',
    grade: 'university',
    title: 'Advanced AI: Transformer Architectures',
    domain: 'ai',
    domainLabel: 'Advanced AI & CS',
    difficulty: 'Advanced Research',
    description: 'Deep dive into self-attention mechanisms, multi-head attention, structural optimization of encoders/decoders, and large-scale parallel processing models.',
    concepts: ['Self-Attention', 'Positional Encoding', 'LLMs', 'Neural Cells'],
    authorName: 'Prof. Helen Chen',
    authorInitials: 'HC',
    syllabus: [
      'Attention Mechanisms: Scaled Dot-Product vs Multi-Head',
      'Positional Embeddings & Sequence Encoding Strategies',
      'Layer Normalization and Residual Connections in Transformers',
      'Autoregressive Decoding & Masking Techniques',
      'Fine-Tuning & Quantization Methods for High-Throughput Inference'
    ],
    papers: [
      { title: 'Attention Over Attention: Scaling Tokens in Sparse Networks', journal: 'NeurIPS (2025)' },
      { title: 'Optimizing Recurrent Attention Mechanisms on Edge TPU Architectures', journal: 'IEEE Transactions on Computers (2026)' }
    ]
  },
  {
    id: 'abstract-algebra',
    grade: 'university',
    title: 'Higher Mathematics: Abstract Algebra',
    domain: 'math',
    domainLabel: 'Higher Mathematics',
    difficulty: 'University Core',
    description: 'An advanced exploration of group theory, ring theory, fields, and Galois theory. Perfect preparation for Olympiad proof questions and math contests.',
    concepts: ['Group Theory', 'Ring Homomorphisms', 'Galois Fields', 'Sylow Theorems'],
    authorName: 'Dr. Arthur Pendelton',
    authorInitials: 'AP',
    syllabus: [
      'Monoids, Groups, and Lagrange Theorem Proofs',
      'Normal Subgroups, Isomorphism Theorems & Sylow Subgroups',
      'Integral Domains, Polynomial Rings, and Unique Factorization',
      'Field Extensions & Splitting Fields',
      'Galois Groups and Solvability by Radicals'
    ],
    papers: [
      { title: 'Classification of Finite Simple Groups: A Computerized Review', journal: 'Annals of Mathematics (2024)' },
      { title: 'Galois Connections in Multi-Agent Knowledge Representation', journal: 'Mathematical Structures in CS (2026)' }
    ]
  },
  {
    id: 'organic-chemistry',
    grade: 'university',
    title: 'Organic Chemistry: Retro-Synthesis',
    domain: 'chemistry',
    domainLabel: 'Theoretical Chemistry',
    difficulty: 'Undergraduate',
    description: 'Deconstruct complex carbon complexes into simple precursor molecules using retro-synthetic analysis, organometallic reaction pathways, and spectroscopic structures.',
    concepts: ['Retro-synthesis', 'Organometallics', 'NMR Spectroscopy', 'Enolates'],
    authorName: 'Prof. Sarah Lin',
    authorInitials: 'SL',
    syllabus: [
      'Disconnective Design: Disconnection Rules and Synthons',
      'C-C Bond Formations via Grignard and Organolithium Reagents',
      'Protecting Groups in Complex Multi-Step Synthesis',
      'Stereochemical Control and Asymmetric Induction',
      'Deciphering NMR and Mass Spectra for Structure Elucidation'
    ],
    papers: [
      { title: 'Automated Synthesis Design using Graph Neural Networks', journal: 'Journal of Organic Chemistry (2025)' },
      { title: 'Stereoselective Synthesis of Chiral Polyketides', journal: 'Angewandte Chemie (2025)' }
    ]
  },

  // ELITE OLYMPIAD
  {
    id: 'usamo-combinatorics',
    grade: 'olympiad',
    title: 'USAMO Combinatorics & Invariants',
    domain: 'math',
    domainLabel: 'Olympiad Mathematics',
    difficulty: 'Olympiad Level',
    description: 'Rigorous proofs for Olympiad combinatorics. Master mathematical invariants, double counting, graph colorings, and algebraic inequalities.',
    concepts: ['Invariance', 'Double Counting', 'Extremal Principle', 'Graph Colorings'],
    authorName: 'Dr. Arthur Pendelton',
    authorInitials: 'AP',
    syllabus: ['The Pigeonhole Principle & Monochromatic Subgraphs', 'Monocyclic Graphs & Vertex Double Counting', 'Coloring Invariants & State Transitions', 'Extremal Element Search in Discrete Geometry'],
    papers: [{ title: 'Invariance Principles in Contest Level Math Olympiads', journal: 'Olympiad Expositions (2025)' }]
  },
  {
    id: 'usapho-electrodynamics',
    grade: 'olympiad',
    title: 'USAPhO Electrodynamics & Waveguides',
    domain: 'physics',
    domainLabel: 'Olympiad Physics',
    difficulty: 'Olympiad Level',
    description: 'Advanced electrodynamics matching the USAPhO and IPhO standards. Focuses on waveguides, boundary conditions, and relativistic transforms.',
    concepts: ['Waveguides', 'Poynting Vector', 'Lorentz Transforms', 'Maxwell Equations'],
    authorName: 'Dr. Marcus Vance',
    authorInitials: 'MV',
    syllabus: ['Boundary Wave Solutions for Maxwell\'s Equations', 'Poynting Vectors & Power Flow in Waveguides', 'Lorentz Space-Time Coordinates & E-B Field Tensors', 'Liénard-Wiechert Potential Fields for Point Charges'],
    papers: [{ title: 'Waveguide Cutoffs in Olympiad Preparation Matrices', journal: 'International Physics Review (2026)' }]
  },
  {
    id: 'usaco-graphs',
    grade: 'olympiad',
    title: 'USACO Platinum: Trees & Graphs',
    domain: 'ai',
    domainLabel: 'Competitive CS',
    difficulty: 'Olympiad Level',
    description: 'USACO Platinum algorithms. Study centroid decomposition, heavy-light decomposition, segment trees, and dynamic programming optimization.',
    concepts: ['Centroids', 'HLD', 'DP Optimization', 'Dynamic Trees'],
    authorName: 'Prof. Helen Chen',
    authorInitials: 'HC',
    syllabus: ['Tree Centroid Decomposition Algorithms', 'Heavy-Light Decomposition on Variable Length Paths', 'Dynamic Programming Submask Modulo Optimizations', 'Segment Trees & Lazy Propagations'],
    papers: [{ title: 'Tree Centroids in Graph Path Optimization Computations', journal: 'Journal of Algorithms (2026)' }]
  }
];

// --- Academic Preprints Database ---
const RESEARCH_DB = [
  {
    id: 'paper-aero-opt',
    type: 'Review Article',
    date: 'Published May 2026',
    domain: 'cs',
    title: 'Neural Topologies for Topology Optimization in Aerospace Materials',
    authors: 'Ethan Avery, Dr. Liang Wu',
    abstract: 'This study explores neural cellular automata trained to optimize 3D lattice configurations for aerospace struts, achieving a 14% improvement in shear stress resistance over classical numerical methods.'
  },
  {
    id: 'paper-quantum-walk',
    type: 'Preprint (arXiv)',
    date: 'Submitted June 2026',
    domain: 'physics',
    title: 'Quantum walk simulation on noisy intermediate-scale quantum devices',
    authors: 'Ethan Avery',
    abstract: 'We design and evaluate a multi-state discrete-time quantum walk circuit on superconducting qubits. We outline error mitigation techniques that preserve phase coherence over eight execution layers.'
  },
  {
    id: 'paper-primordial-bh',
    type: 'Peer-Reviewed Letter',
    date: 'Published April 2026',
    domain: 'physics',
    title: 'Primordial Black Holes and Dark Matter Abundances in Early-Universe Inflation',
    authors: 'Sarah Jenkins, Dr. Alistair Croft',
    abstract: 'We model density perturbations during hybrid inflationary phases to constrain primordial black hole formation. Our simulations indicate that sub-solar mass PBHs can account for up to 35% of dark matter density under specific bubble-nucleation configurations.'
  },
  {
    id: 'paper-polyhedral-bound',
    type: 'Preprint (arXiv)',
    date: 'Submitted March 2026',
    domain: 'math',
    title: 'A Polyhedral Bound Method for Integer Linear Programs in High Dimensions',
    authors: 'Prof. Marcus Vane, Clara Dupont',
    abstract: 'We introduce an algorithmic boundary contraction method for solving high-dimensional Knapsack and TSP-variant integer programs. By dynamically pruning non-optimal polytopes, we demonstrate a 3x speedup in verification runtimes compared to traditional branch-and-bound techniques.'
  },
  {
    id: 'paper-crispr-maize',
    type: 'Short Communication',
    date: 'Published May 2026',
    domain: 'bio-chem',
    title: 'CRISPR-Cas12b Orthologs for High-Fidelity Epigenetic Base Editing in Maize',
    authors: 'Dr. Kenji Sato, Maria Gomez, Chloe Bennett',
    abstract: 'This paper presents a novel CRISPR-Cas12b variant isolated from thermophilic bacteria, engineered to optimize targeted transcriptional suppression in Zea mays. Off-target mutations were reduced to less than 0.02% across test loci.'
  },
  {
    id: 'paper-robust-fed',
    type: 'Conference Proceeding (IEEE)',
    date: 'Published June 2026',
    domain: 'cs',
    title: 'Decentralized Federated Learning under Asymmetric Byzantine Failure Modes',
    authors: 'Leo Vance, Dr. Elena Rostova',
    abstract: 'We propose RobustFed, a Byzantine-fault-tolerant consensus scheme for decentralized optimization. By employing robust geometric median estimators in local gradient updates, we prove convergence bounds despite up to 30% malicious actor collusion.'
  },
  {
    id: 'paper-enantio-cat',
    type: 'Research Article',
    date: 'Published January 2026',
    domain: 'bio-chem',
    title: 'Enantioselective Catalysis of SN2\' Displacement Reactions via Chiral Phosphoric Acids',
    authors: 'Dr. Clara Sterling, Noah Kim',
    abstract: 'We report the first highly enantioselective SN2\' nucleophilic substitution of allylic carbonates using a newly synthesized binol-derived phosphoric acid catalyst. Yields averaged 94% with enantiomeric excesses exceeding 98%.'
  },
  {
    id: 'paper-rl-portfolio',
    type: 'Working Paper',
    date: 'Published June 2026',
    domain: 'cs',
    title: 'Deep Reinforcement Learning for Dynamic Portfolio Optimization in Volatile Regimes',
    authors: 'Alexander Wright, Prof. David Mercer',
    abstract: 'We formulate a Markov Decision Process (MDP) model of asset allocation across highly volatile equity and derivative indexes. Our PPO-agent design incorporates customized Sharpe-ratio reward shaping, outperforming standard buy-and-hold benchmarks during simulated market shocks.'
  },
  {
    id: 'paper-tda-anomaly',
    type: 'Preprint (arXiv)',
    date: 'Submitted May 2026',
    domain: 'math',
    title: 'Topological Data Analysis (TDA) for Anomaly Detection in High-Dimensional Time Series',
    authors: 'Maya Patel, Dr. Julian Thorne',
    abstract: 'This paper applies persistent homology to discover topological invariants in multivariate telemetry datasets from internet servers. Persistent diagram bottlenecks are shown to predict systemic failures up to 12 minutes prior to onset.'
  },
  {
    id: 'paper-coherent-spin',
    type: 'Peer-Reviewed Article',
    date: 'Published February 2026',
    domain: 'physics',
    title: 'Direct Observation of Coherent Spin Transfer in Transition Metal Dichalcogenides',
    authors: 'Prof. H. R. Vance, Liam O\'Connor',
    abstract: 'Using sub-picosecond transient absorption spectroscopy, we measure spin-polarized charge transfer across MoS2-WSe2 heterostructure interfaces. Coherent spin preservation is observed at room temperature up to 120 picoseconds.'
  },
  {
    id: 'paper-sodium-sulfur',
    type: 'Research Paper',
    date: 'Published March 2026',
    domain: 'bio-chem',
    title: 'High-Throughput Synthesis of Solid-State Electrolytes for Room-Temperature Sodium-Sulfur Batteries',
    authors: 'Dr. Fiona Gallagher, Dr. Raj Patel',
    abstract: 'We evaluate 450 glass-ceramic compositions in the Na-P-S-Se system. The optimal sodium ion conductor exhibits an ionic conductivity of 2.1 mS/cm at 25°C and remains stable against dendrite growth under long-term cycling.'
  },
  {
    id: 'paper-optogenetic-retinal',
    type: 'Research Article (Nature Prep)',
    date: 'Published April 2026',
    domain: 'bio-chem',
    title: 'Optogenetic Restoration of Retinal Ganglion Cells in Dystrophic Murine Models',
    authors: 'Dr. Sarah Vance, Dr. Kenji Sato',
    abstract: 'We express red-shifted channelrhodopsin (ReaChR) in mouse models of Retinitis Pigmentosa. Multielectrode array recordings demonstrate restoration of basic light-avoidance reflexes and direction-selective firing behaviors under low-intensity illumination.'
  }
];

// --- Courseware Syllabus Reading Database ---
const COURSE_READINGS_DB = {
  'middle-algebra': [
    {
      title: 'Introduction to Variables and Constants',
      theory: 'A variable represents an unknown quantity, typically written as a letter like <i>x</i> or <i>y</i>. A constant is a value that remains fixed (like 5 or -12). In algebra, variables allow us to write general formulas instead of specific arithmetic examples.',
      formula: 'General Linear Form: <i>y = mx + b</i><br>Here, <i>x</i> and <i>y</i> are variables, while <i>m</i> (slope) and <i>b</i> (y-intercept) are constants.',
      takeaways: ['Variables stand in for unknown values.', 'Constants are immutable values.', 'Expressions combine variables and constants using arithmetic operations.']
    },
    {
      title: 'Ratios, Proportions, and Scaling Factors',
      theory: 'A ratio compares two quantities by division (e.g., 2:3 or 2/3). A proportion is an equation stating that two ratios are equal. Cross-multiplication is used to solve for an unknown variable in a proportion.',
      formula: 'Proportional Equivalence: <div class="math-frac" style="display:inline-block; vertical-align:middle; text-align:center;"><span class="math-num" style="display:block; border-bottom:1px solid; padding:0 2px;">a</span><span class="math-den" style="display:block; padding:0 2px;">b</span></div> = <div class="math-frac" style="display:inline-block; vertical-align:middle; text-align:center;"><span class="math-num" style="display:block; border-bottom:1px solid; padding:0 2px;">c</span><span class="math-den" style="display:block; padding:0 2px;">d</span></div> &rArr; <i>ad = bc</i>',
      takeaways: ['Ratios represent relational sizes.', 'Proportions equate two ratios.', 'Cross-multiplication solves unknown rates.']
    },
    {
      title: 'Basic Linear Equation Formulations',
      theory: 'A linear equation represents a straight line. The goal of solving a linear equation is to isolate the variable on one side by performing inverse operations (addition/subtraction, then multiplication/division) on both sides.',
      formula: 'Isolating Variable: <i>ax + b = c</i> &rArr; <i>ax = c - b</i> &rArr; <i>x = <div class="math-frac" style="display:inline-block; vertical-align:middle; text-align:center;"><span class="math-num" style="display:block; border-bottom:1px solid; padding:0 2px;">c - b</span><span class="math-den" style="display:block; padding:0 2px;">a</span></div></i>',
      takeaways: ['Whatever you do to one side of an equation, you must do to the other.', 'Inverse operations undo math operators (e.g., division undos multiplication).', 'Linear equations have at most one solution.']
    },
    {
      title: 'Solving Systems of Linear Equations Graphically',
      theory: 'A system of linear equations consists of two or more equations. Graphically, the solution to a system is the coordinates of the point where the lines intersect. If the lines are parallel, there is no solution; if they lie on top of each other, there are infinite solutions.',
      formula: 'Intersection: L<sub>1</sub> &cap; L<sub>2</sub> = P(x, y)',
      takeaways: ['Graphical solutions reveal intersection points.', 'Parallel lines mean inconsistent systems (no solution).', 'Same lines mean dependent systems (infinite solutions).']
    }
  ],
  'middle-physics': [
    {
      title: 'Newton\'s First Law: Inertia and Mass',
      theory: 'An object at rest stays at rest, and an object in motion stays in motion with a constant velocity, unless acted upon by a net external force. This property of matter is called inertia, and it is directly proportional to an object\'s mass.',
      formula: 'Equilibrium Condition: &Sigma;<i>F = 0</i> &rArr; <i>a = 0</i> (constant velocity)',
      takeaways: ['Inertia is the resistance to changes in motion.', 'Mass is a quantitative measure of inertia.', 'Zero net force means zero acceleration.']
    },
    {
      title: 'Force, Acceleration, and Newton\'s Second Law',
      theory: 'Newton\'s Second Law quantifies the relationship between force, mass, and acceleration. It states that the acceleration of an object is directly proportional to the net force acting on it and inversely proportional to its mass.',
      formula: 'Force Equation: <i>F = ma</i><br>Where <i>F</i> is force in Newtons (N), <i>m</i> is mass in kg, and <i>a</i> is acceleration in m/s<sup>2</sup>.',
      takeaways: ['Force causes acceleration.', 'Larger mass requires more force for the same acceleration.', 'Acceleration is in the direction of the net force.']
    },
    {
      title: 'Action-Reaction: Newton\'s Third Law',
      theory: 'For every action, there is an equal and opposite reaction. This means that forces always occur in pairs. If Object A exerts a force on Object B, Object B exerts an equal and opposite force on Object A.',
      formula: 'Interaction Pairs: <i>F<sub>A on B</sub> = -F<sub>B on A</sub></i>',
      takeaways: ['Forces always exist in pairs.', 'Action and reaction forces act on different objects.', 'The magnitudes are equal; the directions are opposite.']
    },
    {
      title: 'Introduction to Gravitational Fields',
      theory: 'Gravity is an attractive force that acts between any two objects with mass. Near Earth\'s surface, gravity accelerates all objects downward at approximately 9.8 m/s<sup>2</sup>, regardless of their mass (neglecting air resistance).',
      formula: 'Weight Equation: <i>W = mg</i><br>Where <i>g &approx; 9.8 m/s<sup>2</sup></i> is the local gravitational field strength.',
      takeaways: ['Gravity is an attractive force.', 'Weight is the force of gravity on an object.', 'Gravitational acceleration is constant near Earth\'s surface.']
    }
  ],
  'middle-coding': [
    {
      title: 'Variables, Data Types, and Operators',
      theory: 'In programming, variables store data that can be used and changed. Data types specify what kind of value a variable holds (e.g., Integer, Float, String, Boolean). Operators perform arithmetic or logical operations.',
      formula: 'Assignment Example: <code>let total = price + tax;</code>',
      takeaways: ['Variables store data in named memory locations.', 'Common data types include integers, strings, and booleans.', 'Operators (+, -, *, /) manipulate values.']
    },
    {
      title: 'Control Flow: If-Else Statements and Conditions',
      theory: 'Control flow structures determine which blocks of code execute based on boolean conditions. If-Else statements evaluate a condition; if true, the "if" block runs, otherwise the "else" block runs.',
      formula: 'Syntax Pattern:<br><code>if (score >= 90) { grade = "A"; } else { grade = "B"; }</code>',
      takeaways: ['Control flow redirects execution path.', 'Boolean conditions evaluate to true or false.', 'Else blocks handle default/alternate cases.']
    },
    {
      title: 'Iteration: For and While Loops',
      theory: 'Loops allow a block of code to execute repeatedly as long as a condition remains true. A <code>for</code> loop is typically used when the number of iterations is known, while a <code>while</code> loop runs until a condition changes.',
      formula: 'Loop Pattern:<br><code>for (let i = 0; i < 5; i++) { count += i; }</code>',
      takeaways: ['Iteration avoids code duplication.', 'Loops require termination conditions to avoid infinite loops.', 'Counters keep track of loop iterations.']
    },
    {
      title: 'Writing Reusable Functions and Scope',
      theory: 'A function is a block of organized, reusable code that performs a specific action. Scope determines the visibility of variables; local variables declared inside a function are invisible outside of it.',
      formula: 'Function Signature:<br><code>function add(a, b) { return a + b; }</code>',
      takeaways: ['Functions improve modularity and reuse.', 'Parameters accept inputs; return statements output results.', 'Scope prevents variable namespace collisions.']
    }
  ],
  'ap-calculus': [
    {
      title: 'Limits and Continuity Definition Proofs',
      theory: 'A limit describes the behavior of a function near a point, rather than at the point. A function <i>f(x)</i> is continuous at <i>x = c</i> if the limit of <i>f(x)</i> as <i>x</i> approaches <i>c</i> exists and is equal to <i>f(c)</i>.',
      formula: 'Formal Continuity: <i>lim<sub>x &rarr; c</sub> f(x) = f(c)</i>',
      takeaways: ['Limits analyze function behaviors near points.', 'Continuity requires no breaks, jumps, or holes.', 'The formal definition uses epsilon-delta bounds.']
    },
    {
      title: 'Derivatives: Chain Rule, Product, and Quotient Rules',
      theory: 'The derivative represents the instantaneous rate of change of a function. The product, quotient, and chain rules are core differentiation methods used to find derivatives of complex products, fractions, and nested compositions.',
      formula: 'Chain Rule: <i><div class="math-frac" style="display:inline-block; vertical-align:middle; text-align:center;"><span class="math-num" style="display:block; border-bottom:1px solid; padding:0 2px;">d</span><span class="math-den" style="display:block; padding:0 2px;">dx</span></div>[f(g(x))] = f\'(g(x)) &bull; g\'(x)</i>',
      takeaways: ['Derivatives are rates of change or tangent slopes.', 'Product rule: <i>(uv)\' = u\'v + uv\'</i>.', 'Quotient rule: <i>(u/v)\' = <div class="math-frac" style="display:inline-block; vertical-align:middle; text-align:center;"><span class="math-num" style="display:block; border-bottom:1px solid; padding:0 2px;">u\'v - uv\'</span><span class="math-den" style="display:block; padding:0 2px;">v<sup>2</sup></span></div></i>.']
    },
    {
      title: 'Tangents, Slopes, and Rate of Change Applications',
      theory: 'The tangent line to a curve at a point is the straight line that best approximates the curve near that point. Its slope is equal to the derivative at that point. Related rates solve for rates of change of related quantities over time.',
      formula: 'Point-Slope Tangent: <i>y - y<sub>1</sub> = f\'(x<sub>1</sub>)(x - x<sub>1</sub>)</i>',
      takeaways: ['The derivative at a point is the slope of the tangent line.', 'Normal lines are perpendicular to tangent lines.', 'Related rates apply chain rule differentiation with respect to time.']
    },
    {
      title: 'Definite Integrals and Fundamental Theorem of Calculus',
      theory: 'Integration calculates the accumulation of quantities, represented as the area under a curve. The Fundamental Theorem of Calculus connects differentiation and integration, stating that integration is the reverse operation of differentiation.',
      formula: 'Fundamental Theorem: <i>&int;<sub>a</sub><sup>b</sup> f(x) dx = F(b) - F(a)</i>, where <i>F\'(x) = f(x)</i>',
      takeaways: ['Integrals accumulate quantity over intervals.', 'FTC connects antiderivatives to area evaluations.', 'Definite integrals yield numerical values; indefinite integrals yield functions.']
    }
  ],
  'ap-physics': [
    {
      title: 'Coulomb\'s Law and Electrostatic Force Fields',
      theory: 'Coulomb\'s Law states that the electrical force between two stationary charged particles is directly proportional to the product of the charges and inversely proportional to the square of the distance between them.',
      formula: 'Coulomb\'s Law: <i>F = k<sub>e</sub><div class="math-frac" style="display:inline-block; vertical-align:middle; text-align:center;"><span class="math-num" style="display:block; border-bottom:1px solid; padding:0 2px;">|q<sub>1</sub>q<sub>2</sub>|</span><span class="math-den" style="display:block; padding:0 2px;">r<sup>2</sup></span></div></i><br>Where <i>k<sub>e</sub> &approx; 8.99 &times; 10<sup>9</sup> N&bull;m<sup>2</sup>/C<sup>2</sup></i>.',
      takeaways: ['Charges of the same sign repel; opposite signs attract.', 'Electrostatic force field is a conservative vector field.', 'Force decreases rapidly with distance (inverse square law).']
    },
    {
      title: 'Electric Flux and Gauss\'s Law Integrals',
      theory: 'Gauss\'s Law relates the net electric flux through a closed surface to the net charge enclosed within that surface. It is highly useful for calculating electric fields of highly symmetric charge distributions.',
      formula: 'Gauss\'s Law: <i>&Phi;<sub>E</sub> = &nbsp;&hoint; E &bull; dA = <div class="math-frac" style="display:inline-block; vertical-align:middle; text-align:center;"><span class="math-num" style="display:block; border-bottom:1px solid; padding:0 2px;">Q<sub>encl</sub></span><span class="math-den" style="display:block; padding:0 2px;">&epsilon;<sub>0</sub></span></div></i>',
      takeaways: ['Electric flux measures electric field lines passing through a surface.', 'Gauss\'s law holds for any closed surface (Gaussian surface).', 'Highly symmetric systems simplify field integrals.']
    },
    {
      title: 'Electric Potential Difference and Work',
      theory: 'Electric potential is the electric potential energy per unit charge. The potential difference (voltage) between two points is the work required to move a unit positive test charge between them.',
      formula: 'Potential Formula: <i>V<sub>B</sub> - V<sub>A</sub> = -&int;<sub>A</sub><sup>B</sup> E &bull; ds</i>',
      takeaways: ['Electric field points in the direction of decreasing potential.', 'Electric potential is a scalar field, whereas field is a vector field.', 'Equipotential surfaces are always perpendicular to field lines.']
    },
    {
      title: 'Capacitors, Dielectrics, and Energy Storage',
      theory: 'A capacitor is a device used to store electrical energy. Its capacitance measures its ability to store charge. Inserting a dielectric (insulating material) between plates increases capacitance by reducing the internal field.',
      formula: 'Capacitance & Energy: <i>C = <div class="math-frac" style="display:inline-block; vertical-align:middle; text-align:center;"><span class="math-num" style="display:block; border-bottom:1px solid; padding:0 2px;">Q</span><span class="math-den" style="display:block; padding:0 2px;">V</span></div>, \\quad U = <div class="math-frac" style="display:inline-block; vertical-align:middle; text-align:center;"><span class="math-num" style="display:block; border-bottom:1px solid; padding:0 2px;">1</span><span class="math-den" style="display:block; padding:0 2px;">2</span></div>CV<sup>2</sup></i>',
      takeaways: ['Capacitance depends only on physical geometry and materials.', 'Dielectrics polarize, reducing the voltage for a given charge.', 'Energy is stored in the electric field between plates.']
    }
  ],
  'ap-compsci': [
    {
      title: 'Object-Oriented Design & Class Structures',
      theory: 'Object-oriented programming (OOP) models software around real-world objects. Classes are blueprints containing fields (state) and methods (behavior). Key principles include encapsulation, inheritance, and polymorphism.',
      formula: 'Class Layout:<br><code>public class Student extends Person { ... }</code>',
      takeaways: ['Encapsulation restricts direct access via private fields.', 'Inheritance allows code reuse from parent classes.', 'Polymorphism allows a single interface to represent general actions.']
    },
    {
      title: 'Array & ArrayList Traversals and Methods',
      theory: 'Arrays are fixed-size collections of elements of the same type. ArrayLists are dynamic arrays that resize automatically. Traversal is typically achieved using standard `for` loops or enhanced `for-each` loops.',
      formula: 'Traversal Pattern:<br><code>for (int num : numbers) { sum += num; }</code>',
      takeaways: ['Arrays have static size; ArrayLists have dynamic size.', 'Accessing out of bounds throws IndexOutOfBoundsException.', 'Modifying an ArrayList while traversing with a standard for-each causes ConcurrentModificationException.']
    },
    {
      title: 'Recursion: Base Cases and Call Stacks',
      theory: 'Recursion is a programming technique where a method calls itself. A recursive method must have a base case to terminate execution, and a recursive step to progress toward the base case, using the JVM call stack.',
      formula: 'Factorial Example:<br><code>int fact(int n) { return (n <= 1) ? 1 : n * fact(n - 1); }</code>',
      takeaways: ['Base cases stop infinite recursion.', 'Each call pushes a new frame onto the stack.', 'Too many recursive calls lead to StackOverflowError.']
    },
    {
      title: 'Searching & Sorting Algorithms: Binary Search',
      theory: 'Searching finds elements in collections; sorting orders collections. Binary search is an efficient search algorithm that works on pre-sorted arrays by repeatedly dividing the search interval in half.',
      formula: 'Binary Search complexity: <i>O(log n)</i> vs Sequential search: <i>O(n)</i>',
      takeaways: ['Binary search requires the array to be sorted.', 'Selection, Insertion, and Merge sort are common sorting algorithms.', 'Merge sort runs in <i>O(n log n)</i> time.']
    }
  ],
  'quantum-physics': [
    {
      title: 'Wave-Particle Duality and De Broglie Relations',
      theory: 'Light and matter exhibit both wave-like and particle-like properties. De Broglie proposed that any moving particle has an associated wave with a wavelength inversely proportional to its momentum.',
      formula: 'De Broglie Wavelength: <i>&lambda; = <div class="math-frac" style="display:inline-block; vertical-align:middle; text-align:center;"><span class="math-num" style="display:block; border-bottom:1px solid; padding:0 2px;">h</span><span class="math-den" style="display:block; padding:0 2px;">p</span></div></i>, \\quad where <i>h</i> is Planck\'s constant.',
      takeaways: ['Matter exhibits interference and diffraction patterns.', 'High momentum particles have shorter wavelengths.', 'Duality bridges quantum and classical physics.']
    },
    {
      title: 'Schrodinger Wave Equation Formulations',
      theory: 'The Schrodinger equation is the fundamental equation of quantum mechanics. It describes how the wave function (which contains all physical information about a system) changes over time.',
      formula: 'Time-Independent Schrodinger Eq:<br><i>H |&psi;&rang; = E |&psi;&rang; &rArr; -<div class="math-frac" style="display:inline-block; vertical-align:middle; text-align:center;"><span class="math-num">&hbar;<sup>2</sup></span><span class="math-den">2m</span></div>&nabla;<sup>2</sup>&psi; + V&psi; = E&psi;</i>',
      takeaways: ['The wave function squared represents probability density.', 'The Hamiltonian operator corresponds to total energy.', 'Solving the equation yields quantized energy eigenstates.']
    },
    {
      title: 'Superposition and Dirac Bra-Ket Notations',
      theory: 'A quantum system can exist in a linear combination of multiple states simultaneously until it is measured. Dirac bra-ket notation provides a vector space framework for representing quantum states as vectors.',
      formula: 'State Superposition: <i>|&psi;&rang; = &alpha;|0&rang; + &beta;|1&rang;</i>, \\quad with <i>|&alpha;|<sup>2</sup> + |&beta;|<sup>2</sup> = 1</i>',
      takeaways: ['Superposition is the core mechanism of quantum computing.', 'Measurement collapses the wavefunction into a basis state.', 'Inner products represent transition probability amplitudes.']
    },
    {
      title: 'Quantum Entanglement & Bell Inequality Proofs',
      theory: 'Entanglement is a phenomenon where the quantum states of two or more particles are linked together, such that the state of one instantly determines the state of the other, regardless of distance. Bell\'s theorem proves that quantum mechanics violates local realism.',
      formula: 'Bell State: <i>|&Phi;<sup>+</sup>&rang; = <div class="math-frac" style="display:inline-block; vertical-align:middle; text-align:center;"><span class="math-num">|00&rang; + |11&rang;</span><span class="math-den">&radic;2</span></div></i>',
      takeaways: ['Entangled systems cannot be described as separate states.', 'Measurement correlation exceeds classical limits.', 'Entanglement is the basis of quantum teleportation and cryptography.']
    }
  ],
  'advanced-ai': [
    {
      title: 'Loss Functions and Gradient Descent Optimization',
      theory: 'Loss functions measure the error between predictions and target values. Gradient descent optimization iteratively updates model parameters (weights and biases) in the direction of steepest descent of the loss function to minimize error.',
      formula: 'Gradient Update: <i>&theta;<sub>t+1</sub> = &theta;<sub>t</sub> - &eta;&nabla;L(&theta;<sub>t</sub>)</i>',
      takeaways: ['Loss functions quantify network inaccuracy.', 'Learning rate determines step size.', 'Stochastic Gradient Descent (SGD) computes gradients on mini-batches.']
    },
    {
      title: 'Backpropagation and Automatic Differentiation',
      theory: 'Backpropagation is the algorithm used to calculate gradients of the loss function with respect to weights by applying the calculus chain rule backward through the network layers. Deep learning libraries use computational graphs to automate this.',
      formula: 'Chain Rule Gradient: <i><div class="math-frac" style="display:inline-block; vertical-align:middle; text-align:center;"><span class="math-num">&part;L</span><span class="math-den">&part;w</span></div> = <div class="math-frac" style="display:inline-block; vertical-align:middle; text-align:center;"><span class="math-num">&part;L</span><span class="math-den">&part;a</span></div> &bull; <div class="math-frac" style="display:inline-block; vertical-align:middle; text-align:center;"><span class="math-num">&part;a</span><span class="math-den">&part;z</span></div> &bull; <div class="math-frac" style="display:inline-block; vertical-align:middle; text-align:center;"><span class="math-num">&part;z</span><span class="math-den">&part;w</span></div></i>',
      takeaways: ['Backpropagation efficiently passes error derivatives backward.', 'Automatic differentiation builds computational graphs.', 'Vanishing gradients limit network depth.']
    },
    {
      title: 'Self-Attention Mechanisms in Transformer Networks',
      theory: 'Self-attention allows a neural network to model relationships between all tokens in a sequence, assigning attention weights dynamically. It calculates queries, keys, and values to construct context-aware representations.',
      formula: 'Scaled Dot-Product Attention:<br><i>Attention(Q, K, V) = softmax(<div class="math-frac" style="display:inline-block; vertical-align:middle; text-align:center;"><span class="math-num">QK<sup>T</sup></span><span class="math-den">&radic;d<sub>k</sub></span></div>)V</i>',
      takeaways: ['Self-attention captures global dependencies.', 'Scaling prevents gradient saturation in softmax.', 'Multi-head attention routes representations across subspaces.']
    },
    {
      title: 'Regularization Techniques: Dropout and Weight Decay',
      theory: 'Regularization prevents overfitting in neural networks, ensuring they generalize to unseen data. Dropout randomly deactivates neurons during training, while weight decay adds an L2 penalty to the loss function.',
      formula: 'Regularized Loss: <i>L<sub>reg</sub> = L<sub>0</sub> + <div class="math-frac" style="display:inline-block; vertical-align:middle; text-align:center;"><span class="math-num">&lambda;</span><span class="math-den">2</span></div>&Sigma;w<sub>i</sub><sup>2</sup></i>',
      takeaways: ['Overfitting occurs when model memorizes training noise.', 'Dropout simulates ensemble model training.', 'Weight decay forces weights to stay small, reducing complexity.']
    }
  ],
  'abstract-algebra': [
    {
      title: 'Group Theory: Subgroups, Cosets, and Lagrange\'s Theorem',
      theory: 'A group is a set equipped with a binary operation satisfying closure, associativity, identity, and inverse axioms. Lagrange\'s Theorem states that for any finite group G, the order (size) of any subgroup H divides the order of G.',
      formula: 'Lagrange\'s Theorem: <i>|G| = [G : H] &bull; |H|</i>',
      takeaways: ['Groups model mathematical symmetries.', 'Cosets partition the group into equal-sized blocks.', 'Lagrange\'s theorem restricts possible subgroup sizes.']
    },
    {
      title: 'Ring Theory: Ideals, Homomorphisms, and Quotient Rings',
      theory: 'A ring is an algebraic structure with addition and multiplication operations. Ideals are special subgroups of rings that allow the construction of quotient rings, analogous to normal subgroups in group theory.',
      formula: 'Quotient Ring: <i>R/I = { r + I | r &isin; R }</i>',
      takeaways: ['Rings generalize number systems.', 'Ideals absorb multiplication (absorptive property).', 'Homomorphisms preserve addition and multiplication structure.']
    },
    {
      title: 'Field Extensions and Galois Theory Foundations',
      theory: 'A field extension is a pair of fields F &sube; E. Galois theory establishes a profound connection between field extensions and group theory, mapping the symmetry group of polynomial roots to subgroups of field extensions.',
      formula: 'Fundamental Theorem of Galois Theory: <i>[E : F] = |Gal(E/F)|</i>',
      takeaways: ['Field extensions describe algebraic number expansions.', 'Galois groups measure symmetry of polynomial solutions.', 'Galois correspondence converts field problems to group problems.']
    },
    {
      title: 'Sylow Theorems and Finite Simple Groups',
      theory: 'Sylow theorems provide partial converses to Lagrange\'s Theorem, guaranteeing the existence of subgroups of prime power size (Sylow p-subgroups). They are fundamental to the classification of finite groups.',
      formula: 'Sylow 3rd Theorem: <i>n<sub>p</sub> &equiv; 1 \\pmod p \\quad \\text{and} \\quad n<sub>p</sub> | |G|</i>',
      takeaways: ['Sylow subgroups exist for any prime divisor of group size.', 'Sylow theorems bound the number of Sylow subgroups.', 'Finite simple groups act as the basic building blocks of groups.']
    }
  ],
  'organic-chemistry': [
    {
      title: 'SN1 vs SN2 Substitution Reaction Mechanisms',
      theory: 'Nucleophilic substitution reactions replace a leaving group on a carbon atom. SN1 is a two-step, unimolecular reaction with a carbocation intermediate (favored by tertiary carbons). SN2 is a one-step, bimolecular reaction with inversion of stereochemistry.',
      formula: 'SN2 Inversion: <i>Nu<sup>-</sup> + R-LG &rArr; [Nu&bull;&bull;&bull;R&bull;&bull;&bull;LG]<sup>&Dagger;</sup> &rArr; Nu-R + LG<sup>-</sup></i>',
      takeaways: ['SN1 depends only on substrate concentration; SN2 depends on both substrate and nucleophile.', 'SN1 leads to racemization; SN2 leads to Walden inversion.', 'Polar protic solvents favor SN1; polar aprotic solvents favor SN2.']
    },
    {
      title: 'Electrophilic Addition to Alkenes & Regiochemistry',
      theory: 'Alkenes have a nucleophilic pi-bond that reacts with electrophiles. Markovnikov\'s rule states that the electrophile adds to the carbon with more hydrogens, creating the more stable carbocation intermediate.',
      formula: 'Regiochemical Rule: <i>H-X + R-CH=CH<sub>2</sub> &rArr; R-CH(X)-CH<sub>3</sub></i>',
      takeaways: ['Markovnikov addition is driven by carbocation stability.', 'Carbocations can rearrange via hydride or alkyl shifts.', 'Anti-Markovnikov addition occurs in hydroboration-oxidation.']
    },
    {
      title: 'Spectroscopy: IR, 1H-NMR, and Mass Spectrometry',
      theory: 'Spectroscopy identifies organic molecules. Infrared (IR) spectroscopy measures bond vibrations to identify functional groups. Proton Nuclear Magnetic Resonance (1H-NMR) measures chemical environments of hydrogens.',
      formula: 'Chemical Shift range: Alkane 0-2 ppm, Alkene 4.5-6 ppm, Aromatic 6-8 ppm, Carbonyl 9-10 ppm.',
      takeaways: ['IR reveals functional groups (e.g., O-H stretch at ~3300 cm<sup>-1</sup>).', 'NMR integration indicates hydrogen ratios; splitting indicates neighboring hydrogens.', 'Mass spectrometry determines molecular weight and fragmentation patterns.']
    },
    {
      title: 'Organometallic Reagents in Carbon-Carbon Bond Synthesis',
      theory: 'Organometallic reagents (like Grignard reagents RMgX and organolithium reagents RLi) have nucleophilic carbon atoms. They attack electrophilic carbonyl carbons to form new carbon-carbon single bonds.',
      formula: 'Grignard Reaction: <i>R-MgX + R\'-C(=O)-R\'\' &rArr; R-C(OH)(R\')(R\'\')</i>',
      takeaways: ['Grignard reagents are strong bases and strong nucleophiles.', 'They must be prepared in anhydrous conditions (no water).', 'Reaction with aldehydes yields secondary alcohols; ketones yield tertiary alcohols.']
    }
  ],
  'usamo-combinatorics': [
    {
      title: 'The Pigeonhole Principle & Double Counting',
      theory: 'The Pigeonhole Principle states that if <i>n</i> items are put into <i>m</i> containers and <i>n > m</i>, at least one container must contain more than one item. Double counting is a proof technique that counts a set in two different ways to establish identities.',
      formula: 'Double Counting Identity: <i>&Sigma;<sub>v&isin;V</sub> deg(v) = 2|E|</i>',
      takeaways: ['Pigeonhole principle guarantees existence of overlaps.', 'Double counting equates two sums representing the same count.', 'Handshaking lemma is a classic double counting example.']
    },
    {
      title: 'Generating Functions for Recurrence Relations',
      theory: 'Generating functions represent sequences as coefficients of formal power series. They convert complex recurrence relations into algebraic equations that can be solved and expanded back into closed-form sequences.',
      formula: 'Generating Function: <i>A(x) = &Sigma;<sub>n=0</sub><sup>&infin;</sup> a<sub>n</sub> x<sup>n</sup></i>',
      takeaways: ['Generating functions bridge sequences and polynomials.', 'Recurrences are converted into functional equations.', 'Fibonacci sequence has generating function: <i><div class="math-frac" style="display:inline-block; vertical-align:middle; text-align:center;"><span class="math-num" style="display:block; border-bottom:1px solid; padding:0 2px;">x</span><span class="math-den" style="display:block; padding:0 2px;">1 - x - x<sup>2</sup></span></div></i>.']
    },
    {
      title: 'Graph Theory: Hamiltonian Paths and Planar Graphs',
      theory: 'A Hamiltonian path visits every vertex in a graph exactly once. A planar graph can be drawn on a plane without crossing edges. Euler\'s Formula defines a topological invariant for connected planar graphs.',
      formula: 'Euler\'s Planar Formula: <i>V - E + F = 2</i>',
      takeaways: ['Hamiltonian path existence is NP-complete.', 'Kuratowski\'s theorem defines planar graphs based on minor exclusions.', 'Planar graphs satisfy: <i>E &le; 3V - 6</i>.']
    },
    {
      title: 'Probabilistic Method in Extremal Combinatorics',
      theory: 'The probabilistic method, pioneered by Paul Erdős, proves the existence of a mathematical object with a specific property by showing that a randomly selected object has that property with a probability strictly greater than zero.',
      formula: 'Probabilistic Bound: <i>P(A) > 0 &rArr; \\text{Object exists}</i>',
      takeaways: ['The method is non-constructive (proves existence, not how to build).', 'Expectation bounds prove existence of average-violating configurations.', 'Used extensively in Ramsey theory bounds.']
    }
  ],
  'usapho-electrodynamics': [
    {
      title: 'Maxwell\'s Equations in Free Space & Matter',
      theory: 'Maxwell\'s equations unify electricity and magnetism. In vacuum, they predict the existence of electromagnetic waves traveling at the speed of light. In matter, they incorporate polarization and magnetization fields.',
      formula: 'Maxwell\'s Equations:<br><i>&nabla;&bull;E = <div class="math-frac" style="display:inline-block; vertical-align:middle; text-align:center;"><span class="math-num">&rho;</span><span class="math-den">&epsilon;<sub>0</sub></span></div>, \\quad &nabla;&bull;B = 0, \\quad &nabla;&times;E = -<div class="math-frac" style="display:inline-block; vertical-align:middle; text-align:center;"><span class="math-num">&part;B</span><span class="math-den">&part;t</span></div>, \\quad &nabla;&times;B = &mu;<sub>0</sub>J + &mu;<sub>0</sub>&epsilon;<sub>0</sub><div class="math-frac" style="display:inline-block; vertical-align:middle; text-align:center;"><span class="math-num">&part;E</span><span class="math-den">&part;t</span></div></i>',
      takeaways: ['Gauss\'s laws govern static fields.', 'Faraday\'s law governs magnetic induction.', 'Maxwell\'s correction (displacement current) establishes electromagnetic wave solutions.']
    },
    {
      title: 'Poynting Vector & Electromagnetic Energy Flow',
      theory: 'The Poynting Vector represents the directional energy flux density (rate of energy transfer per unit area) of an electromagnetic field. Its surface integral equals the total power flowing through a boundary.',
      formula: 'Poynting Vector: <i>S = <div class="math-frac" style="display:inline-block; vertical-align:middle; text-align:center;"><span class="math-num">1</span><span class="math-den">&mu;<sub>0</sub></span></div> (E &times; B)</i>',
      takeaways: ['S points in the direction of electromagnetic wave propagation.', 'Energy density: <i>u = <div class="math-frac" style="display:inline-block; vertical-align:middle; text-align:center;"><span class="math-num">1</span><span class="math-den">2</span></div>(&epsilon;<sub>0</sub>E<sup>2</sup> + <div class="math-frac" style="display:inline-block; vertical-align:middle; text-align:center;"><span class="math-num">1</span><span class="math-den">&mu;<sub>0</sub></span></div>B<sup>2</sup>)</i>.', 'Conservation of energy is governed by Poynting\'s Theorem.']
    },
    {
      title: 'Relativistic Electrodynamics & Field Tensors',
      theory: 'Electrodynamics is naturally Lorentz-covariant. Maxwell\'s equations can be written compactly using the electromagnetic field tensor F<sup>&mu;&nu;</sup>, which unifies E and B fields into a single four-dimensional tensor.',
      formula: 'Field Tensor: <i>F<sup>&mu;&nu;</sup> = &part;<sup>&mu;</sup>A<sup>&nu;</sup> - &part;<sup>&nu;</sup>A<sup>&mu;</sup></i>',
      takeaways: ['E and B fields transform into each other under Lorentz boosts.', 'Charge density and current form a four-current vector J<sup>&mu;</sup>.', 'The electromagnetic field is represented by a four-potential A<sup>&mu;</sup>.']
    },
    {
      title: 'Radiation Fields of Moving Point Charges',
      theory: 'Accelerating point charges produce radiation fields that carry energy away to infinity. The fields are calculated using Lienard-Wiechert potentials, which account for light-travel delay times.',
      formula: 'Larmor Formula: <i>P = <div class="math-frac" style="display:inline-block; vertical-align:middle; text-align:center;"><span class="math-num">&mu;<sub>0</sub> q<sup>2</sup> a<sup>2</sup></span><span class="math-den">6 &pi; c</span></div></i>',
      takeaways: ['Static or constant-velocity charges do not radiate.', 'Radiation fields decay as 1/r, whereas static fields decay as 1/r<sup>2</sup>.', 'Larmor formula gives total radiated power for non-relativistic acceleration.']
    }
  ],
  'usaco-graphs': [
    {
      title: 'Tree Centroid Decomposition Algorithms',
      theory: 'A tree centroid is a vertex whose removal splits the tree into components of size at most N/2. Centroid decomposition is a divide-and-conquer technique that builds a centroid tree of depth O(log N), allowing efficient path queries.',
      formula: 'Centroid Condition: <i>|subtree(C<sub>child</sub>)| &le; <div class="math-frac" style="display:inline-block; vertical-align:middle; text-align:center;"><span class="math-num">N</span><span class="math-den">2</span></div></i>',
      takeaways: ['Every tree has at least one centroid.', 'Centroid decomposition takes <i>O(N log N)</i> time.', 'Allows solving path queries involving distances or node conditions.']
    },
    {
      title: 'Heavy-Light Decomposition on Variable Length Paths',
      theory: 'Heavy-Light Decomposition (HLD) partitions a tree into disjoint paths by choosing the edge to the child with the largest subtree as the "heavy" edge. This maps path queries on a tree to range queries on an array (e.g. using Segment Trees).',
      formula: 'HLD Depth limit: <i>O(log N)</i> heavy path transitions',
      takeaways: ['Heavy edges lead to subtree roots containing > N/2 nodes.', 'Reduces tree path queries to segment tree range queries.', 'Runtimes average <i>O(log<sup>2</sup> N)</i> per query.']
    },
    {
      title: 'Dynamic Programming Submask Modulo Optimizations',
      theory: 'Dynamic Programming over submasks is a technique used in subset-based DP. By iterating over submasks of masks efficiently, runtimes are reduced from O(3<sup>N</sup>) compared to O(4<sup>N</sup>) naive iterations.',
      formula: 'Submask Loop:<br><code>for (int s = m; s > 0; s = (s - 1) & m) { ... }</code>',
      takeaways: ['Loops over submasks in <i>O(3<sup>N</sup>)</i> total time.', 'Uses bitwise operators (bitwise AND with mask).', 'Crucial for traveling salesman or subset partitioning problems.']
    },
    {
      title: 'Segment Trees & Lazy Propagation',
      theory: 'Segment Trees store intervals of an array in a binary tree format. Lazy propagation optimizes range updates by delaying adjustments to children nodes until they are visited, maintaining O(log N) performance.',
      formula: 'Range Update Complexity: <i>O(log N)</i> with Lazy tags',
      takeaways: ['Segment trees enable range query and updates.', 'Lazy tags cache updates to subtrees.', 'Essential for range addition, range maximum, and range sum queries.']
    }
  ]
};

// --- Platform Stats State ---
const userStats = {
  totalSolved: 14,
  streak: 5,
  accuracy: 82,
  xp: 380,
  rigorHours: 42.5
};

// --- Active Quiz Controller State ---
let activeQuiz = {
  subject: '',
  questions: [],
  currentIndex: 0,
  score: 0,
  userSelectedIdx: -1,
  timerInterval: null,
  secondsElapsed: 0,
  startTime: null
};

// --- Practice Category Topics list mapped by Grade ---
const GRADE_PRACTICE_THEMES = {
  middle: [
    { subject: 'math', title: 'Pre-Algebra & Ratios', subtopics: ['Ratios', 'Proportions', 'Variables', 'Linear Basics'] },
    { subject: 'physics', title: 'Newtonian Forces', subtopics: ['Inertia', 'Friction', 'F=ma', 'Action-Reaction'] },
    { subject: 'cs', title: 'Intro to Scratch & Loops', subtopics: ['Algorithm Flowcharts', 'Loops', 'Conditionals'] },
    { subject: 'chemistry', title: 'General Science basics', subtopics: ['Molecules', 'Water chemistry', 'Ph scale'] },
    { subject: 'biology', title: 'General Life Science', subtopics: ['Photosynthesis', 'Cell components', 'Food chains'] }
  ],
  high: [
    { subject: 'math', title: 'AP Calculus BC Prep', subtopics: ['Limits', 'Derivatives', 'Optimization', 'Taylor Series'] },
    { subject: 'physics', title: 'AP Physics C Mechanics', subtopics: ['Kinematics', 'Energy Conservation', 'SHM'] },
    { subject: 'cs', title: 'AP Computer Science A', subtopics: ['OOP', 'Inheritance', 'Array Traversal', 'Recursion'] },
    { subject: 'chemistry', title: 'AP Chemistry Prep', subtopics: ['Stoichiometry', 'Ideal Gas Law', 'Thermodynamics'] },
    { subject: 'biology', title: 'AP Biology Foundations', subtopics: ['Genetics', 'Mitosis', 'ATP Cycle', 'Ecology'] }
  ],
  university: [
    { subject: 'math', title: 'Abstract Algebra', subtopics: ['Group Theory', 'Fields', 'Galois Fields', 'Sylow Theorems'] },
    { subject: 'physics', title: 'Quantum Mechanics', subtopics: ['Schrödinger Eq.', 'Dirac Notation', 'Hilbert Space'] },
    { subject: 'cs', title: 'Advanced AI & CS Theory', subtopics: ['Self-Attention', 'Transformer Encoders', 'Optimization'] },
    { subject: 'chemistry', title: 'Organic Chemistry', subtopics: ['Retro-synthesis', 'Organometallics', 'NMR Analysis'] },
    { subject: 'biology', title: 'CRISPR & Gene Tech', subtopics: ['Cas9 Kinetics', 'Prime Editing', 'Viral Delivery'] }
  ],
  olympiad: [
    { subject: 'math', title: 'USAMO Prep', subtopics: ['Invariants', 'Pigeonhole Principle', 'Double Counting'] },
    { subject: 'physics', title: 'USAPhO Prep', subtopics: ['Electrodynamics', 'Lorentz Transforms', 'Waveguides'] },
    { subject: 'cs', title: 'USACO Platinum', subtopics: ['Centroids', 'HLD', 'Submask DP', 'Segment Trees'] },
    { subject: 'chemistry', title: 'Chemistry Olympiad', subtopics: ['Organic Mechanisms', 'Atomic Orbitals', 'Kinetics'] },
    { subject: 'biology', title: 'Biology Olympiad', subtopics: ['Cellular Pathways', 'Biosynthesis', 'Taxonomy'] }
  ]
};

// --- Question Bank (30+ Actual Preparation Questions) ---
const PRACTICE_QUESTIONS = [
  // MIDDLE SCHOOL Math
  {
    grade: 'middle', subject: 'math',
    title: 'Solving Linear Ratios',
    statement: 'If a car travels 180 miles in 3 hours, how many miles will it travel in 5 hours at the same constant speed?',
    options: ['240 miles', '280 miles', '300 miles', '320 miles'],
    correctIndex: 2,
    explanation: 'First, find the unit rate: Speed = Distance / Time = 180 miles / 3 hours = 60 miles per hour. Next, multiply the unit rate by the new time: 60 mph * 5 hours = 300 miles.'
  },
  {
    grade: 'middle', subject: 'math',
    title: 'Simplifying Algebraic Expressions',
    statement: 'Solve the equation for <i>x</i>: 3<i>x</i> + 7 = 22.',
    options: ['x = 4', 'x = 5', 'x = 6', 'x = 7'],
    correctIndex: 1,
    explanation: 'Subtract 7 from both sides of the equation: 3x = 15. Then, divide both sides by 3 to find x: x = 5.'
  },
  // MIDDLE SCHOOL Physics
  {
    grade: 'middle', subject: 'physics',
    title: 'Newton\'s First Law (Inertia)',
    statement: 'A passenger in a car slides forward when the brakes are slammed. This occurs because of which physics principle?',
    options: ['Newton\'s First Law: Inertia', 'Newton\'s Second Law: Force = Mass * Acceleration', 'Frictional drag coefficients', 'Gravity constant values'],
    correctIndex: 0,
    explanation: 'Newton\'s First Law (Inertia) states that an object in motion stays in motion at a constant speed unless acted on by an external net force. The passenger has inertia and continues moving forward when the car stops.'
  },
  {
    grade: 'middle', subject: 'physics',
    title: 'Calculating Average Velocity',
    statement: 'A student runs a 400-meter track in exactly 80 seconds. What is the student\'s average speed?',
    options: ['2 meters/sec', '4 meters/sec', '5 meters/sec', '8 meters/sec'],
    correctIndex: 2,
    explanation: 'Average Speed = Total Distance / Total Time = 400 meters / 80 seconds = 5 m/s.'
  },
  // MIDDLE SCHOOL CS
  {
    grade: 'middle', subject: 'cs',
    title: 'Deciphering Program Logic Loops',
    statement: 'If a block-code repeat loop is programmed to add 3 to a variable <i>counter</i> (which starts at 0) for 10 iterations, what is the final value of <i>counter</i>?',
    options: ['10', '13', '20', '30'],
    correctIndex: 3,
    explanation: 'Starting at 0 and adding 3 ten times is equivalent to multiplying 3 by 10. 3 * 10 = 30.'
  },
  // MIDDLE SCHOOL Chemistry
  {
    grade: 'middle', subject: 'chemistry',
    title: 'Molecular States of Water',
    statement: 'Which chemical elements make up a standard molecule of water?',
    options: ['Two Hydrogen atoms and one Oxygen atom', 'One Hydrogen atom and two Oxygen atoms', 'Carbon and Oxygen atoms', 'Hydrogen, Carbon, and Oxygen'],
    correctIndex: 0,
    explanation: 'Water has the chemical formula H<sub>2</sub>O, representing two Hydrogen atoms covalently bound to one Oxygen atom.'
  },
  // MIDDLE SCHOOL Biology
  {
    grade: 'middle', subject: 'biology',
    title: 'Organelle Identification',
    statement: 'Which cellular organelle is responsible for generating ATP energy and commonly referred to as the powerhouse of the cell?',
    options: ['The Nucleus', 'The Ribosome', 'The Mitochondria', 'The Chloroplast'],
    correctIndex: 2,
    explanation: 'Mitochondria are double-membraned organelles that perform cellular respiration, converting glucose inputs into ATP energy.'
  },

  // AP HIGH SCHOOL Math
  {
    grade: 'high', subject: 'math',
    title: 'AP Calculus BC: Power Rule Derivative',
    statement: 'What is the derivative of the function <i>f(x) = 4x<sup>3</sup> - 5x + 3</i> with respect to <i>x</i>?',
    options: ['f\'(x) = 12x<sup>2</sup> - 5', 'f\'(x) = 12x - 5', 'f\'(x) = 4x<sup>2</sup> - 5', 'f\'(x) = 12x<sup>3</sup> - 5'],
    correctIndex: 0,
    explanation: 'Apply the power rule (d/dx[x<sup>n</sup>] = n * x<sup>n-1</sup>) to each term: d/dx[4x<sup>3</sup>] = 12x<sup>2</sup>; d/dx[-5x] = -5; d/dx[3] = 0. Combine: f\'(x) = 12x<sup>2</sup> - 5.'
  },
  {
    grade: 'high', subject: 'math',
    title: 'Tangent Lines and Slopes',
    statement: 'What is the slope of the line tangent to the curve <i>y = x<sup>2</sup></i> at the coordinate point (3, 9)?',
    options: ['Slope = 3', 'Slope = 6', 'Slope = 9', 'Slope = 2'],
    correctIndex: 1,
    explanation: 'The slope of the tangent line is the value of the derivative at that x-coordinate. y\' = 2x. At x = 3, y\' = 2(3) = 6.'
  },
  // AP HIGH SCHOOL Physics
  {
    grade: 'high', subject: 'physics',
    title: 'Conservation of Mechanical Energy',
    statement: 'A 2 kg mass is dropped from a height of 10 meters. Assuming no air resistance, what is its kinetic energy (KE) right before hitting the ground? (Use g = 9.8 m/s<sup>2</sup>)',
    options: ['KE = 98 Joules', 'KE = 196 Joules', 'KE = 20 Joules', 'KE = 0 Joules'],
    correctIndex: 1,
    explanation: 'By the conservation of energy, the initial potential energy (PE) converts fully into kinetic energy (KE). PE = m*g*h = 2 kg * 9.8 m/s<sup>2</sup> * 10 m = 196 Joules.'
  },
  {
    grade: 'high', subject: 'physics',
    title: 'AP Physics: Ohm\'s Law circuits',
    statement: 'If a 12-volt battery is connected across a series combination of a 4-ohm resistor and an 8-ohm resistor, what is the electric current flowing through the circuit?',
    options: ['1 Ampere', '2 Amperes', '3 Amperes', '4 Amperes'],
    correctIndex: 0,
    explanation: 'In a series circuit, total resistance is the sum of individual resistances: R<sub>total</sub> = 4 &Omega; + 8 &Omega; = 12 &Omega;. Apply Ohm\'s Law: Current (I) = Voltage (V) / Resistance (R) = 12V / 12&Omega; = 1 Ampere.'
  },
  // AP HIGH SCHOOL CS
  {
    grade: 'high', subject: 'cs',
    title: 'Array Indexing Bounds',
    statement: 'If a Java array <i>arr</i> is initialized as `int[] arr = {2, 4, 6, 8}`, what is the value returned by `arr[arr.length - 1]`?',
    options: ['2', '4', '6', '8'],
    correctIndex: 3,
    explanation: 'Array indexes are 0-based. `arr.length` is 4, so `arr.length - 1` points to index 3. The element at index 3 is 8.'
  },
  {
    grade: 'high', subject: 'cs',
    title: 'AP CS: Recursive Function Output',
    statement: 'Consider the Java method: `int sum(int n) { return n <= 1 ? 1 : n + sum(n-1); }`. What value does `sum(4)` return?',
    options: ['4', '7', '10', '15'],
    correctIndex: 2,
    explanation: 'The call stack unfolds as follows: sum(4) = 4 + sum(3); sum(3) = 3 + sum(2); sum(2) = 2 + sum(1); sum(1) = 1. Substituting back: sum(4) = 4 + 3 + 2 + 1 = 10.'
  },
  // AP HIGH SCHOOL Chemistry
  {
    grade: 'high', subject: 'chemistry',
    title: 'AP Chem: Ideal Gas Law calculation',
    statement: 'A gas occupies 2.0 liters at 300 K. If the pressure is held constant, what will its volume be when heated to 450 K?',
    options: ['1.33 liters', '2.0 liters', '3.0 liters', '4.5 liters'],
    correctIndex: 2,
    explanation: 'According to Charles\'s Law at constant pressure, V<sub>1</sub>/T<sub>1</sub> = V<sub>2</sub>/T<sub>2</sub>. 2.0L / 300K = V<sub>2</sub> / 450K. Solving for V<sub>2</sub> gives: V<sub>2</sub> = 2.0 * (450/300) = 3.0 liters.'
  },
  // AP HIGH SCHOOL Biology
  {
    grade: 'high', subject: 'biology',
    title: 'Mendelian Genetics inheritance',
    statement: 'In a monohybrid cross of two heterozygous pea plants (Pp &times; Pp), what is the expected genotypic ratio of the offspring?',
    options: ['3 : 1', '1 : 2 : 1', '9 : 3 : 3 : 1', '1 : 1'],
    correctIndex: 1,
    explanation: 'A Punnett square for Pp &times; Pp yields: 1 PP (homozygous dominant), 2 Pp (heterozygous), and 1 pp (homozygous recessive), giving a ratio of 1:2:1.'
  },

  // UNIVERSITY Math
  {
    grade: 'university', subject: 'math',
    title: 'Linear Algebra: Eigenvalues of Identity',
    statement: 'What are the eigenvalues of an <i>n &times; n</i> Identity matrix <i>I<sub>n</sub></i>?',
    options: ['0', '1 (with algebraic multiplicity n)', 'Any real numbers', '1 and -1'],
    correctIndex: 1,
    explanation: 'The identity matrix has 1s on the diagonal and 0s elsewhere. Its characteristic equation is det(I - &lambda;I) = (1 - &lambda;)<sup>n</sup> = 0, which has the single root &lambda; = 1 with a multiplicity of n.'
  },
  {
    grade: 'university', subject: 'math',
    title: 'Linear Independence conditions',
    statement: 'If a set of vectors v<sub>1</sub>, v<sub>2</sub>, v<sub>3</sub> is linearly independent, what does this imply about the equation c<sub>1</sub>v<sub>1</sub> + c<sub>2</sub>v<sub>2</sub> + c<sub>3</sub>v<sub>3</sub> = 0?',
    options: [
      'It has infinite solutions.',
      'It has only the trivial solution: c<sub>1</sub> = c<sub>2</sub> = c<sub>3</sub> = 0.',
      'One vector is a linear combination of the others.',
      'The determinant of the vectors is always zero.'
    ],
    correctIndex: 1,
    explanation: 'By definition, a set of vectors is linearly independent if and only if the vector equation c<sub>1</sub>v<sub>1</sub> + c<sub>2</sub>v<sub>2</sub> + ... + c<sub>k</sub>v<sub>k</sub> = 0 has only the trivial solution where all coefficients c<sub>i</sub> are zero.'
  },
  // UNIVERSITY Physics
  {
    grade: 'university', subject: 'physics',
    title: 'Quantum Physics: Position-Momentum Commutator',
    statement: 'What is the commutator [x, p<sub>x</sub>] where p<sub>x</sub> = -i&hbar; d/dx is the momentum operator?',
    options: ['i&hbar;', '-i&hbar;', '&hbar;', '0'],
    correctIndex: 0,
    explanation: 'Applying the commutator to a test function &psi;(x): [x, p<sub>x</sub>]&psi; = x p<sub>x</sub> &psi; - p<sub>x</sub> x &psi; = x(-i&hbar; d&psi;/dx) - (-i&hbar; d(x&psi;)/dx) = -i&hbar; x d&psi;/dx + i&hbar; &psi; + i&hbar; x d&psi;/dx = i&hbar; &psi;. Thus, [x, p<sub>x</sub>] = i&hbar;.'
  },
  {
    grade: 'university', subject: 'physics',
    title: 'Maxwell\'s Equations: Ampere\'s Law',
    statement: 'Which of Maxwell\'s equations explains that a time-varying electric field generates a magnetic field?',
    options: ['Gauss\'s Law for Electricity', 'Gauss\'s Law for Magnetism', 'Faraday\'s Law of Induction', 'Ampere-Maxwell Law'],
    correctIndex: 3,
    explanation: 'The Ampere-Maxwell Law states that magnetic fields are generated by electric currents and time-varying electric fields (displacement current): curl(B) = &mu;<sub>0</sub>(J + &epsilon;<sub>0</sub> dE/dt).'
  },
  // UNIVERSITY CS
  {
    grade: 'university', subject: 'cs',
    title: 'Transformer scaling factors',
    statement: 'Why is the dot product of queries and keys scaled by 1/&radic;d<sub>k</sub> in the Transformer self-attention formula?',
    options: [
      'To prevent the softmax function from entering regions with vanishing gradients.',
      'To keep the attention matrix orthogonal.',
      'To reduce computational complexity to linear bounds.',
      'To restrict the maximum score value to 1.'
    ],
    correctIndex: 0,
    explanation: 'As dimensions grow, dot products increase in magnitude, pushing softmax outputs into regions of extremely small gradients. Dividing by &radic;d<sub>k</sub> stabilizes the gradients.'
  },
  {
    grade: 'university', subject: 'cs',
    title: 'Neural Network Loss Functions',
    statement: 'What is the derivative of the binary cross-entropy loss function with respect to the predicted probability <i>p</i> for a true label <i>y = 1</i>?',
    options: ['-1 / p', '1 / (1 - p)', '-y / p', 'p - y'],
    correctIndex: 0,
    explanation: 'For y = 1, the loss L = -log(p). The derivative with respect to p is dL/dp = -1/p.'
  },
  // UNIVERSITY Chemistry
  {
    grade: 'university', subject: 'chemistry',
    title: 'Organic Chemistry: SN2 Reactions',
    statement: 'Which of the following reaction conditions favors an S<sub>N</sub>2 nucleophilic substitution mechanism over S<sub>N</sub>1?',
    options: [
      'A tertiary alkyl halide substrate in polar protic solvent.',
      'A primary alkyl halide substrate and a strong nucleophile in polar aprotic solvent.',
      'A primary alkyl halide substrate in water.',
      'A tertiary substrate and a weak nucleophile.'
    ],
    correctIndex: 1,
    explanation: 'S<sub>N</sub>2 reactions proceed via a backside attack in a single concerted step. They are highly favored by unhindered primary substrates (allowing nucleophile access) and polar aprotic solvents (which do not solvate/stabilize the nucleophile).'
  },
  // UNIVERSITY Biology
  {
    grade: 'university', subject: 'biology',
    title: 'CRISPR Cas9 targets',
    statement: 'What sequence is recognized as the Protospacer Adjacent Motif (PAM) by the wild-type Cas9 enzyme from Streptococcus pyogenes?',
    options: ['5\'-NGG-3\'', '5\'-AAG-3\'', '5\'-TTA-3\'', '5\'-GGC-3\''],
    correctIndex: 0,
    explanation: 'The SpCas9 enzyme recognizes the sequence 5\'-NGG-3\' on the non-target DNA strand as its PAM site, adjacent to the protospacer target site.'
  },

  // ELITE OLYMPIAD Math
  {
    grade: 'olympiad', subject: 'math',
    title: 'USAMO: Grid Graph Coloring Invariants',
    statement: 'An 8&times;8 grid of cells is colored with arbitrary black and white squares. A "flip" operation allows you to choose any row or column and invert all colors in that row/column. Which property is an INVARIANT under any sequence of flips?',
    options: [
      'The parity of the number of black cells in any 2&times;2 subgrid remains constant.',
      'The total number of black cells in the entire 8&times;8 grid is always even.',
      'The number of black cells along the primary diagonal is conserved modulo 2.',
      'The difference between row sums and column sums is conserved.'
    ],
    correctIndex: 0,
    explanation: 'For any 2&times;2 subgrid, performing a row or column flip affects exactly 0 or 2 of the cells in that subgrid. Flipping 2 cells changes the count of black cells by +2, -2, or 0. Flipping 0 cells changes it by 0. In all cases, the change in the number of black cells is even, meaning the parity of the count of black cells in any 2&times;2 subgrid is invariant.'
  },
  {
    grade: 'olympiad', subject: 'math',
    title: 'Olympiad Math: Quadratic Residues',
    statement: 'Let <i>p</i> be an odd prime. How many quadratic residues are there modulo <i>p</i> in the set {1, 2, &dots;, p-1}?',
    options: [
      '(<i>p</i> - 1) / 2',
      '<i>p</i> / 2',
      '&radic;(<i>p</i> - 1)',
      '<i>p</i> - 2'
    ],
    correctIndex: 0,
    explanation: 'The mapping f(x) = x<sup>2</sup> mod p is 2-to-1 on the set {1, 2, ..., p-1} because x<sup>2</sup> &equiv; (p-x)<sup>2</sup> mod p. Thus, exactly half of the non-zero elements are quadratic residues, giving exactly (p-1)/2 quadratic residues.'
  },
  // ELITE OLYMPIAD Physics
  {
    grade: 'olympiad', subject: 'physics',
    title: 'USAPhO: Waveguide dominant modes',
    statement: 'For a rectangular waveguide of dimensions <i>a</i> &times; <i>b</i> with <i>a > b</i>, what is the cut-off frequency <i>f<sub>c</sub></i> for the dominant mode (TE<sub>10</sub>)?',
    options: [
      '<i>f<sub>c</sub> = c / 2a</i>',
      '<i>f<sub>c</sub> = c / 2b</i>',
      '<i>f<sub>c</sub> = c / 2&radic;(a<sup>2</sup>+b<sup>2</sup>)</i>',
      '<i>f<sub>c</sub> = c / a</i>'
    ],
    correctIndex: 0,
    explanation: 'The cut-off wavenumber for the TE<sub>mn</sub> mode in a rectangular waveguide is given by k<sub>c</sub> = &radic;((m&pi;/a)<sup>2</sup> + (n&pi;/b)<sup>2</sup>). For the dominant TE<sub>10</sub> mode, m=1, n=0, which gives k<sub>c</sub> = &pi;/a. The cut-off frequency is f<sub>c</sub> = c * k<sub>c</sub> / (2&pi;) = c / 2a.'
  },
  {
    grade: 'olympiad', subject: 'physics',
    title: 'Olympiad Physics: 1D Lattice Gas partition',
    statement: 'In a 1D lattice gas of <i>N</i> sites, if each site can be occupied (energy 0) or empty (energy &epsilon;), what is the partition function <i>Z</i> of a single site at temperature <i>T</i>?',
    options: [
      '<i>Z = 1 + e<sup>-&epsilon; / k<sub>B</sub>T</sup></i>',
      '<i>Z = 1 + e<sup>&epsilon; / k<sub>B</sub>T</sup></i>',
      '<i>Z = e<sup>-&epsilon; / k<sub>B</sub>T</sup></i>',
      '<i>Z = cosh(&epsilon; / k<sub>B</sub>T)</i>'
    ],
    correctIndex: 0,
    explanation: 'A single site has two microstates: occupied with energy 0, and empty with energy &epsilon;. The partition function is the sum of the Boltzmann factors of all microstates: Z = e<sup>-0/k<sub>B</sub>T</sup> + e<sup>-&epsilon; / k<sub>B</sub>T</sup> = 1 + e<sup>-&epsilon; / k<sub>B</sub>T</sup>.'
  },
  // ELITE OLYMPIAD CS
  {
    grade: 'olympiad', subject: 'cs',
    title: 'USACO Platinum: Tree Centroid bounds',
    statement: 'Given a tree with <i>N</i> nodes, what is the maximum size of any subtree component remaining after removing a tree centroid?',
    options: [
      '<i>N / 2</i>',
      '<i>N / 3</i>',
      '<i>&radic;N</i>',
      '<i>log<sub>2</sub>N</i>'
    ],
    correctIndex: 0,
    explanation: 'A centroid of a tree is a node whose removal splits the tree into a forest of subtrees, each of size at most N/2. Every tree has at least one centroid, which forms the basis for Centroid Decomposition in tree queries, reducing the depth to O(log N).'
  },
  {
    grade: 'olympiad', subject: 'cs',
    title: 'USACO Platinum: Submask DP complexity',
    statement: 'What is the time complexity of iterating over all submasks of all masks of size <i>N</i> in a standard dynamic programming algorithm?',
    options: [
      '<i>O(3<sup>N</sup>)</i>',
      '<i>O(2<sup>N</sup>)</i>',
      '<i>O(4<sup>N</sup>)</i>',
      '<i>O(N &middot; 2<sup>N</sup>)</i>'
    ],
    correctIndex: 0,
    explanation: 'The number of pairs of (mask, submask) is given by the sum over all masks of size k from 0 to N: &sum;<sub>k=0</sub><sup>N</sup> (N choose k) * 2<sup>k</sup> = (1 + 2)<sup>N</sup> = 3<sup>N</sup>. Thus, the time complexity is O(3<sup>N</sup>).'
  }
];

// --- Navigation Tabs View switcher ---
const navItems = document.querySelectorAll('.sidebar .nav-item');
const views = document.querySelectorAll('.view-section');
const sidebar = document.getElementById('sidebar');
const mobileTopBar = document.getElementById('mobile-top-bar');
const menuToggle = document.getElementById('menu-toggle');

function switchView(targetViewId) {
  navItems.forEach(item => {
    if (item.getAttribute('data-target') === targetViewId) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  views.forEach(view => {
    if (view.id === `${targetViewId}-view`) {
      view.classList.add('active');
    } else {
      view.classList.remove('active');
    }
  });

  document.getElementById('main-content').scrollTop = 0;
  sidebar.classList.remove('active');

  // If entering practice tab, make sure Selection Hub is displayed and Quiz/Result summary are reset
  if (targetViewId === 'practice') {
    resetPracticeArenaUI();
  }
}

// Attach Event Listeners to Nav links
navItems.forEach(item => {
  const link = item.querySelector('a');
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = item.getAttribute('data-target');
    switchView(target);
  });
});

// Sidebar click close mobile toggle
document.getElementById('main-content').addEventListener('click', () => {
  if (window.innerWidth <= 1024) {
    sidebar.classList.remove('active');
  }
});
if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    sidebar.classList.toggle('active');
  });
}

// Hook up dashboard view prep link
document.getElementById('link-to-olympiad').addEventListener('click', (e) => {
  e.preventDefault();
  switchView('practice');
});


// --- GPA Simulator Gauge & Acceptance Probability Calculations ---
const sliderCurrentGPA = document.getElementById('slider-current-gpa');
const sliderTargetGPA = document.getElementById('slider-target-gpa');
const valCurrentGPA = document.getElementById('val-current-gpa');
const valTargetGPA = document.getElementById('val-target-gpa');
const gpaDisplay = document.getElementById('gpa-display');
const gpaDialProgress = document.getElementById('gpa-dial-progress');

// Target uni metrics elements
const uniChanceStanford = document.getElementById('uni-chance-stanford');
const uniProgressStanford = document.getElementById('uni-progress-stanford');
const uniChanceMIT = document.getElementById('uni-chance-mit');
const uniProgressMIT = document.getElementById('uni-progress-mit');
const uniChanceHarvard = document.getElementById('uni-chance-harvard');
const uniProgressHarvard = document.getElementById('uni-progress-harvard');

function updateGPASimulator() {
  const currentVal = parseFloat(sliderCurrentGPA.value);
  const targetVal = parseFloat(sliderTargetGPA.value);

  valCurrentGPA.textContent = currentVal.toFixed(2);
  valTargetGPA.textContent = targetVal.toFixed(2);
  gpaDisplay.textContent = currentVal.toFixed(2);

  // Dashoffset calculation (Max GPA 4.5 = full 440 dasharray progress)
  const maxGPA = 4.50;
  const percentage = Math.min(1.0, currentVal / maxGPA);
  const dashoffset = 440 - (440 * percentage);
  gpaDialProgress.style.strokeDashoffset = dashoffset;

  // Acceptance calculations based on academic level and simulated performance
  let stanfordBench = 4.35;
  let mitBench = 4.40;
  let harvardBench = 4.30;

  // Grade selectors influence scaling
  if (currentGrade === 'middle') {
    stanfordBench = 3.80; mitBench = 3.90; harvardBench = 3.75;
  } else if (currentGrade === 'high') {
    stanfordBench = 4.25; mitBench = 4.30; harvardBench = 4.20;
  } else if (currentGrade === 'university') {
    stanfordBench = 4.38; mitBench = 4.42; harvardBench = 4.35;
  }

  simulateUniversityProbability('stanford', currentVal, stanfordBench, 84);
  simulateUniversityProbability('mit', currentVal, mitBench, 75);
  simulateUniversityProbability('harvard', currentVal, harvardBench, 78);
}

function simulateUniversityProbability(uniId, currentGPA, benchmarkGPA, baseChance) {
  let chanceText = '';
  let color = 'var(--text-secondary)';
  
  const gpaDelta = currentGPA - benchmarkGPA;
  let simulatedChance = baseChance + (gpaDelta * 80) + chanceBonus;

  simulatedChance = Math.max(5, Math.min(99, Math.round(simulatedChance)));

  if (simulatedChance >= 85) {
    chanceText = `Ready (${simulatedChance}%)`;
    color = 'var(--accent-green)';
  } else if (simulatedChance >= 70) {
    chanceText = `Competitive (${simulatedChance}%)`;
    color = 'var(--accent-orange)';
  } else if (simulatedChance >= 45) {
    chanceText = `Target Reach (${simulatedChance}%)`;
    color = 'var(--primary)';
  } else {
    chanceText = `High Reach (${simulatedChance}%)`;
    color = 'var(--text-tertiary)';
  }

  const chanceEl = document.getElementById(`uni-chance-${uniId}`);
  const progressEl = document.getElementById(`uni-progress-${uniId}`);

  if (chanceEl && progressEl) {
    chanceEl.textContent = chanceText;
    chanceEl.style.color = color;
    progressEl.style.width = `${simulatedChance}%`;
  }
}

sliderCurrentGPA.addEventListener('input', updateGPASimulator);
sliderTargetGPA.addEventListener('input', updateGPASimulator);


// --- Complete Knowledge Library Filtering & Search ---
const subjectsGrid = document.getElementById('subjects-grid');
const subjectSearchInput = document.getElementById('subject-search-input');
const filterTabs = document.querySelectorAll('.filter-tab');

let activeFilter = 'all';
let searchQuery = '';

function renderSubjects() {
  subjectsGrid.innerHTML = '';

  // Filter subjects based on BOTH Grade level and Category tag
  const filtered = SUBJECTS_DB.filter(subject => {
    // Grade matching
    const matchesGrade = subject.grade === currentGrade;
    
    // Domain matching
    const matchesFilter = activeFilter === 'all' || subject.domain === activeFilter;
    
    // Search query matching
    const normalizedQuery = searchQuery.toLowerCase().trim();
    const matchesSearch = normalizedQuery === '' ||
      subject.title.toLowerCase().includes(normalizedQuery) ||
      subject.description.toLowerCase().includes(normalizedQuery) ||
      subject.concepts.some(concept => concept.toLowerCase().includes(normalizedQuery));

    return matchesGrade && matchesFilter && matchesSearch;
  });

  if (filtered.length === 0) {
    subjectsGrid.innerHTML = `
      <div style="grid-column: span 3; text-align: center; padding: 4rem 0; color: var(--text-tertiary);">
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" style="margin: 0 auto 1rem; opacity: 0.5;">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
        <p>No specialties match your active filter or search query in this grade level.</p>
      </div>
    `;
    return;
  }

  filtered.forEach(subject => {
    const card = document.createElement('div');
    card.className = 'subject-card';
    card.setAttribute('data-id', subject.id);
    
    const conceptsMarkup = subject.concepts
      .map(concept => `<span class="concept-chip">${concept}</span>`)
      .join('');

    card.innerHTML = `
      <div>
        <div class="card-top">
          <span class="subject-domain-tag">${subject.domainLabel.split(' ')[0]}</span>
          <span class="subject-difficulty-badge">${subject.difficulty}</span>
        </div>
        <h3 class="subject-title">${subject.title}</h3>
        <p class="subject-description">${subject.description}</p>
        <div class="concept-chips-container">
          ${conceptsMarkup}
        </div>
      </div>
      <div class="card-bottom">
        <div class="card-author-info">
          <div class="author-initials">${subject.authorInitials}</div>
          <span class="author-name">${subject.authorName}</span>
        </div>
        <div class="card-arrow-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </div>
      </div>
    `;

    card.addEventListener('click', () => {
      openDetailDrawer(subject.id);
    });

    subjectsGrid.appendChild(card);
  });
}

// Hook up category tab listeners
filterTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    filterTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    activeFilter = tab.getAttribute('data-filter');
    renderSubjects();
  });
});

// Search input keypress
subjectSearchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderSubjects();
});


// --- Slide-out Detail Drawer Handlers ---
const detailDrawer = document.getElementById('detail-drawer');
const detailDrawerOverlay = document.getElementById('detail-drawer-overlay');
const drawerCloseBtn = document.getElementById('drawer-close-btn');

const drawerDomain = document.getElementById('drawer-domain');
const drawerTitle = document.getElementById('drawer-title');
const drawerDescription = document.getElementById('drawer-description');
const drawerSyllabus = document.getElementById('drawer-syllabus');
const drawerPapers = document.getElementById('drawer-papers');
const drawerPracticeBtn = document.getElementById('drawer-practice-btn');

function openDetailDrawer(subjectId) {
  const subject = SUBJECTS_DB.find(s => s.id === subjectId);
  if (!subject) return;

  activeSubjectIdInDrawer = subjectId;

  drawerDomain.textContent = subject.domainLabel.toUpperCase();
  drawerTitle.textContent = subject.title;
  drawerDescription.textContent = subject.description;

  drawerSyllabus.innerHTML = subject.syllabus
    .map((moduleText, index) => `
      <div class="syllabus-item">
        <span class="syllabus-num">0${index + 1}</span>
        <span class="syllabus-text">${moduleText}</span>
      </div>
    `)
    .join('');

  drawerPapers.innerHTML = subject.papers
    .map(paper => `
      <a href="#" class="drawer-paper-link" onclick="event.preventDefault();">
        <span class="drawer-paper-title">${paper.title}</span>
        <span class="drawer-paper-journal">${paper.journal}</span>
      </a>
    `)
    .join('');

  // Lock status on practice drawer button
  if (solvedProblems.has(subjectId)) {
    drawerPracticeBtn.textContent = 'Practice Solved ✓';
    drawerPracticeBtn.style.color = 'var(--accent-green)';
    drawerPracticeBtn.style.borderColor = 'var(--accent-green)';
  } else {
    drawerPracticeBtn.textContent = 'Solve Practice Problem';
    drawerPracticeBtn.style.color = 'var(--primary)';
    drawerPracticeBtn.style.borderColor = 'var(--primary)';
  }

  detailDrawerOverlay.classList.add('active');
  detailDrawer.classList.add('active');
}

function closeDetailDrawer() {
  detailDrawerOverlay.classList.remove('active');
  detailDrawer.classList.remove('active');
}

drawerCloseBtn.addEventListener('click', closeDetailDrawer);
detailDrawerOverlay.addEventListener('click', closeDetailDrawer);


// --- Interactive Practice Arena & Testing System ---

const practiceSubjectsGrid = document.getElementById('practice-subjects-grid');
const activeLevelIndicator = document.getElementById('active-level-indicator');

const selectionHub = document.getElementById('quiz-selection-hub');
const activeQuizPlayground = document.getElementById('active-quiz-playground');
const quizResultSummary = document.getElementById('quiz-result-summary');

const activeQuizCategory = document.getElementById('active-quiz-category');
const activeQuizTimer = document.getElementById('active-quiz-timer');
const quizQuestionCounter = document.getElementById('quiz-question-counter');
const quizPercentCompleted = document.getElementById('quiz-percent-completed');
const quizProgressBar = document.getElementById('quiz-progress-bar');
const quizQuestionStatement = document.getElementById('quiz-question-statement');
const quizOptionsContainer = document.getElementById('quiz-options-container');

const quizFeedbackPanel = document.getElementById('quiz-feedback-panel');
const quizExplanationPanel = document.getElementById('quiz-explanation-panel');
const quizExplanationText = document.getElementById('quiz-explanation-text');

const btnQuizSubmit = document.getElementById('btn-quiz-submit');
const btnQuizNext = document.getElementById('btn-quiz-next');
const btnQuitQuiz = document.getElementById('btn-quit-quiz');

const quizResultScoreLine = document.getElementById('quiz-result-score-line');
const quizResultAccuracy = document.getElementById('quiz-result-accuracy');
const quizResultPoints = document.getElementById('quiz-result-points');
const quizResultRigor = document.getElementById('quiz-result-rigor');
const btnQuizFinishReturn = document.getElementById('btn-quiz-finish-return');

// Render the grid of subjects to practice based on Selected Academic Grade
function renderPracticeArena() {
  practiceSubjectsGrid.innerHTML = '';
  
  // Get grade string label
  let gradeLabel = 'High School / AP';
  if (currentGrade === 'middle') gradeLabel = 'Middle School (Grades 6-8)';
  if (currentGrade === 'university') gradeLabel = 'University (Undergraduate)';
  if (currentGrade === 'olympiad') gradeLabel = 'Elite Olympiad';
  activeLevelIndicator.textContent = gradeLabel;

  // Get subjects corresponding to currentGrade
  const categories = GRADE_PRACTICE_THEMES[currentGrade];
  categories.forEach(cat => {
    const card = document.createElement('div');
    card.className = 'subject-card';
    card.style.height = 'auto';
    card.style.padding = '1.75rem';

    const subtopicsList = cat.subtopics
      .map(topic => `<li style="font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 0.25rem;">${topic}</li>`)
      .join('');

    card.innerHTML = `
      <div style="margin-bottom: 1.5rem;">
        <span class="subject-domain-tag" style="align-self: flex-start;">${cat.subject.toUpperCase()}</span>
        <h3 class="subject-title" style="margin-top: 0.75rem; font-size: 1.25rem;">${cat.title}</h3>
        <ul style="margin: 1rem 0; padding-left: 1.2rem; list-style: square;">
          ${subtopicsList}
        </ul>
      </div>
      <button class="btn btn-primary btn-start-quiz" data-subject="${cat.subject}" style="width: 100%; font-size: 0.8rem; padding: 0.6rem 1rem;">Start 5-Q Test</button>
    `;

    // Hook click listener to launch test
    card.querySelector('.btn-start-quiz').addEventListener('click', () => {
      startPracticeQuiz(cat.subject);
    });

    practiceSubjectsGrid.appendChild(card);
  });

  // Load stats counters
  updateStatsDisplay();
}

function updateStatsDisplay() {
  document.getElementById('stats-total-solved').textContent = userStats.totalSolved;
  document.getElementById('stats-streak').textContent = `${userStats.streak} days`;
  document.getElementById('stats-accuracy').textContent = `${userStats.accuracy}%`;
  document.getElementById('stats-xp').textContent = `${userStats.xp} XP`;
}

function resetPracticeArenaUI() {
  selectionHub.style.display = 'block';
  activeQuizPlayground.style.display = 'none';
  quizResultSummary.style.display = 'none';
  clearInterval(activeQuiz.timerInterval);
}

// Launch custom quiz session
function startPracticeQuiz(subject) {
  // Find matching questions from master pool
  const pool = PRACTICE_QUESTIONS.filter(q => q.grade === currentGrade && q.subject === subject);
  
  if (pool.length === 0) {
    alert('Practice modules for this subject are currently undergoing maintenance. Please select another subject.');
    return;
  }

  // Shuffle or select up to 5 questions
  const selectedQs = pool.sort(() => 0.5 - Math.random()).slice(0, 5);

  // Setup active state
  activeQuiz.subject = subject;
  activeQuiz.questions = selectedQs;
  activeQuiz.currentIndex = 0;
  activeQuiz.score = 0;
  activeQuiz.userSelectedIdx = -1;
  activeQuiz.secondsElapsed = 0;
  activeQuiz.startTime = Date.now();

  // Show quiz workspace
  selectionHub.style.display = 'none';
  quizResultSummary.style.display = 'none';
  activeQuizPlayground.style.display = 'block';

  // Start timer interval
  clearInterval(activeQuiz.timerInterval);
  activeQuizTimer.textContent = 'Time: 00:00';
  activeQuiz.timerInterval = setInterval(() => {
    activeQuiz.secondsElapsed++;
    const mins = Math.floor(activeQuiz.secondsElapsed / 60).toString().padStart(2, '0');
    const secs = (activeQuiz.secondsElapsed % 60).toString().padStart(2, '0');
    activeQuizTimer.textContent = `Time: ${mins}:${secs}`;
  }, 1000);

  renderQuizQuestion();
}

function renderQuizQuestion() {
  const problem = activeQuiz.questions[activeQuiz.currentIndex];
  activeQuiz.userSelectedIdx = -1;

  // Reset answer states
  quizFeedbackPanel.style.display = 'none';
  quizFeedbackPanel.className = '';
  quizExplanationPanel.style.display = 'none';
  btnQuizSubmit.style.display = 'block';
  btnQuizNext.style.display = 'none';

  // Counter texts
  const totalQs = activeQuiz.questions.length;
  const currentNum = activeQuiz.currentIndex + 1;
  quizQuestionCounter.textContent = `Question ${currentNum} of ${totalQs}`;
  
  const percentage = Math.round((currentNum / totalQs) * 100);
  quizPercentCompleted.textContent = `${percentage}% Complete`;
  quizProgressBar.style.width = `${percentage}%`;

  // Question headers
  activeQuizCategory.textContent = `${activeQuiz.subject.toUpperCase()} - ${currentGrade.toUpperCase()} LEVEL`;
  quizQuestionStatement.innerHTML = problem.statement;

  // Options cards
  quizOptionsContainer.innerHTML = '';
  problem.options.forEach((optText, idx) => {
    const card = document.createElement('div');
    card.className = 'option-card';
    card.setAttribute('data-index', idx);
    
    card.innerHTML = `
      <div class="option-radio">
        <div class="option-radio-dot"></div>
      </div>
      <span class="option-text">${optText}</span>
    `;

    card.addEventListener('click', () => {
      // If already evaluated, lock option cards
      if (btnQuizNext.style.display === 'block') return;

      activeQuiz.userSelectedIdx = idx;
      
      const cards = quizOptionsContainer.querySelectorAll('.option-card');
      cards.forEach(c => {
        if (parseInt(c.getAttribute('data-index')) === idx) {
          c.classList.add('selected');
        } else {
          c.classList.remove('selected');
        }
      });
    });

    quizOptionsContainer.appendChild(card);
  });
}

function submitQuizAnswer() {
  if (activeQuiz.userSelectedIdx === -1) {
    alert('Please pick an answer option to proceed.');
    return;
  }

  const problem = activeQuiz.questions[activeQuiz.currentIndex];
  
  // Show answer feedback
  btnQuizSubmit.style.display = 'none';
  btnQuizNext.style.display = 'block';

  // Toggle feedback panel state
  quizFeedbackPanel.style.display = 'block';
  quizExplanationPanel.style.display = 'block';
  quizExplanationText.innerHTML = problem.explanation;

  if (activeQuiz.userSelectedIdx === problem.correctIndex) {
    activeQuiz.score++;
    quizFeedbackPanel.className = 'success';
    quizFeedbackPanel.innerHTML = '✓ Correct! Excellent academic derivation.';
  } else {
    quizFeedbackPanel.className = 'error';
    quizFeedbackPanel.innerHTML = `✗ Incorrect. The correct answer was: <strong>${problem.options[problem.correctIndex]}</strong>`;
    
    // Highlight correct option in green, selected option in red
    const cards = quizOptionsContainer.querySelectorAll('.option-card');
    cards.forEach(card => {
      const idx = parseInt(card.getAttribute('data-index'));
      if (idx === problem.correctIndex) {
        card.style.borderColor = 'var(--accent-green)';
        card.style.backgroundColor = '#ecfdf5';
      } else if (idx === activeQuiz.userSelectedIdx) {
        card.style.borderColor = '#ef4444';
        card.style.backgroundColor = '#fef2f2';
      }
    });
  }

  // Adjust next button text if it is the final question
  if (activeQuiz.currentIndex === activeQuiz.questions.length - 1) {
    btnQuizNext.innerHTML = 'Finish Test &rarr;';
  } else {
    btnQuizNext.innerHTML = 'Next Question &rarr;';
  }
}

function nextQuizQuestion() {
  activeQuiz.currentIndex++;
  if (activeQuiz.currentIndex < activeQuiz.questions.length) {
    renderQuizQuestion();
  } else {
    finishQuizSession();
  }
}

function quitQuizSession() {
  if (confirm('Are you sure you want to quit this test? All active progress will be discarded.')) {
    resetPracticeArenaUI();
  }
}

function finishQuizSession() {
  clearInterval(activeQuiz.timerInterval);
  activeQuizPlayground.style.display = 'none';
  quizResultSummary.style.display = 'block';

  // Calculate scores
  const totalQs = activeQuiz.questions.length;
  const correctCount = activeQuiz.score;
  const accuracyPct = Math.round((correctCount / totalQs) * 100);
  
  // XP = 15 points per correct answer + 10 completion bonus
  const xpGained = (correctCount * 15) + (correctCount === totalQs ? 25 : 10);
  const rigorEarned = parseFloat((activeQuiz.secondsElapsed / 3600 + (correctCount * 0.5)).toFixed(1));

  // Update global stats
  userStats.totalSolved += correctCount;
  userStats.xp += xpGained;
  // Recalculate average accuracy
  userStats.accuracy = Math.round((userStats.accuracy + accuracyPct) / 2);
  userStats.streak++; // increase streak on completing tests

  // Render summaries
  quizResultScoreLine.textContent = `You answered ${correctCount} out of ${totalQs} questions correctly in ${Math.floor(activeQuiz.secondsElapsed / 60)}m ${activeQuiz.secondsElapsed % 60}s.`;
  quizResultAccuracy.textContent = `${accuracyPct}%`;
  quizResultPoints.textContent = `+${xpGained} XP`;
  quizResultRigor.textContent = `+${rigorEarned}h`;

  // Log to dashboard timeline
  addTimelineEvent(
    `Completed ${activeQuiz.subject.toUpperCase()} Test`,
    `Completed a 5-question ${activeQuiz.subject} quiz at ${currentGrade} level. Score: ${correctCount}/${totalQs} (${accuracyPct}% accuracy).`
  );

  // Rewards: Update GPA and universities
  if (correctCount >= 3) {
    let currentVal = parseFloat(sliderCurrentGPA.value);
    // Grade based GPA scaling rewards
    const rewardAmt = correctCount === totalQs ? 0.06 : 0.03;
    currentVal = Math.min(4.50, currentVal + rewardAmt);
    sliderCurrentGPA.value = currentVal.toFixed(2);
    
    // Add admissions probability bonus
    chanceBonus += correctCount === totalQs ? 4.0 : 2.0;
  }
  
  // Re-run dashboard updaters
  updateRigorMetric(rigorEarned);
  updateGPASimulator();
  updateStatsDisplay();

  // Save stats
  saveStatsToLocalStorage();

  // Show notification
  showNotification(
    'Quiz Completed!',
    `Completed ${activeQuiz.subject.toUpperCase()} Test. Gained +${xpGained} XP!`,
    'success'
  );
}

// Hook Quiz Arena Buttons
btnQuizSubmit.addEventListener('click', submitQuizAnswer);
btnQuizNext.addEventListener('click', nextQuizQuestion);
btnQuitQuiz.addEventListener('click', quitQuizSession);
btnQuizFinishReturn.addEventListener('click', resetPracticeArenaUI);


// --- Detailed Subject Drawer Problem Solve Action ---
// Launches the solver directly for the active course topic
const solverModal = document.getElementById('solver-modal');
const solverModalOverlay = document.getElementById('solver-modal-overlay');
const solverCloseBtn = document.getElementById('solver-close-btn');

const solverCategory = document.getElementById('solver-category');
const solverTitle = document.getElementById('solver-title');
const solverStatement = document.getElementById('solver-statement');
const solverOptions = document.getElementById('solver-options');
const solverFeedback = document.getElementById('solver-feedback');
const solverSolutionBox = document.getElementById('solver-solution-box');
const solverSolutionText = document.getElementById('solver-solution-text');

const solverSubmitBtn = document.getElementById('solver-submit-btn');
const solverNextBtn = document.getElementById('solver-next-btn');

function openSolverModal(problemId) {
  // Seek in PRACTICE_QUESTIONS matching the course ID
  // Or fallback to master list match
  const problem = PRACTICE_QUESTIONS.find(q => q.grade === currentGrade && q.title.toLowerCase().includes(problemId.split('-')[1] || ''));
  // Or pick a random match under the subject's grade
  const backupQ = PRACTICE_QUESTIONS.find(q => q.grade === currentGrade) || PRACTICE_QUESTIONS[0];
  const activeQ = problem || backupQ;

  currentActiveProblemId = subjectIdToProblemMap(problemId) || 'quantum-physics';
  
  // Fetch from PROBLEMS_DB if exists, otherwise generate dynamically
  const targetProblem = PROBLEMS_DB_HELPER[currentActiveProblemId] || PROBLEMS_DB_HELPER['quantum-physics'];

  currentSelectedOptionIndex = -1;

  // Reset modal state
  solverFeedback.style.display = 'none';
  solverFeedback.className = 'panel-description';
  solverSolutionBox.style.display = 'none';
  solverSubmitBtn.style.display = 'block';
  solverSubmitBtn.textContent = 'Submit Answer';
  solverNextBtn.style.display = 'none';

  // Fill in contents
  solverCategory.textContent = targetProblem.category;
  solverTitle.textContent = targetProblem.title;
  solverStatement.innerHTML = targetProblem.statement;
  solverSolutionText.innerHTML = targetProblem.explanation;

  // Options
  solverOptions.innerHTML = '';
  targetProblem.options.forEach((optText, index) => {
    const card = document.createElement('div');
    card.className = 'option-card';
    card.setAttribute('data-index', index);
    
    card.innerHTML = `
      <div class="option-radio">
        <div class="option-radio-dot"></div>
      </div>
      <span class="option-text">${optText}</span>
    `;

    card.addEventListener('click', () => {
      if (solvedProblems.has(currentActiveProblemId)) return;
      selectSolverOption(index);
    });

    solverOptions.appendChild(card);
  });

  if (solvedProblems.has(currentActiveProblemId)) {
    selectSolverOption(targetProblem.correctIndex);
    showCorrectSolverFeedback(targetProblem.explanation);
  }

  solverModalOverlay.classList.add('active');
  solverModal.classList.add('active');
}

function subjectIdToProblemMap(subjectId) {
  // Maps library course ID to our mock problem DB key
  if (subjectId.includes('algebra')) return 'abstract-algebra';
  if (subjectId.includes('ai')) return 'advanced-ai';
  if (subjectId.includes('quantum')) return 'quantum-physics';
  if (subjectId.includes('chemistry')) return 'organic-chemistry';
  if (subjectId.includes('biology')) return 'molecular-biology';
  if (subjectId.includes('astro')) return 'astrophysics';
  return subjectId;
}

function selectSolverOption(index) {
  currentSelectedOptionIndex = index;
  const cards = solverOptions.querySelectorAll('.option-card');
  cards.forEach(card => {
    if (parseInt(card.getAttribute('data-index')) === index) {
      card.classList.add('selected');
    } else {
      card.classList.remove('selected');
    }
  });
}

function checkSolverAnswer() {
  const targetProblem = PROBLEMS_DB_HELPER[currentActiveProblemId] || PROBLEMS_DB_HELPER['quantum-physics'];
  
  if (currentSelectedOptionIndex === -1) {
    alert('Please pick an option.');
    return;
  }

  if (currentSelectedOptionIndex === targetProblem.correctIndex) {
    if (!solvedProblems.has(currentActiveProblemId)) {
      solvedProblems.add(currentActiveProblemId);
      targetProblem.onSolve();
    }
    showCorrectSolverFeedback(targetProblem.explanation);
  } else {
    solverFeedback.className = 'panel-description error';
    solverFeedback.style.display = 'block';
    solverFeedback.textContent = 'Incorrect answer. Analyze the axioms and try again.';
  }
}

function showCorrectSolverFeedback(explanationHtml) {
  solverFeedback.className = 'panel-description success';
  solverFeedback.style.display = 'block';
  solverFeedback.textContent = 'Correct! Verified solution and logged to timeline.';
  
  solverSolutionBox.style.display = 'block';
  solverSubmitBtn.style.display = 'none';
  solverNextBtn.style.display = 'block';
  solverNextBtn.textContent = 'Close Solver';
}

function closeSolverModal() {
  solverModalOverlay.classList.remove('active');
  solverModal.classList.remove('active');
}

solverSubmitBtn.addEventListener('click', checkSolverAnswer);
solverNextBtn.addEventListener('click', closeSolverModal);
solverCloseBtn.addEventListener('click', closeSolverModal);
solverModalOverlay.addEventListener('click', closeSolverModal);

// Drawer practice problem button listener
drawerPracticeBtn.addEventListener('click', (e) => {
  e.preventDefault();
  closeDetailDrawer();
  setTimeout(() => {
    openSolverModal(activeSubjectIdInDrawer);
  }, 300);
});

// Master helper solver question bank (course specific diagnostics)
const PROBLEMS_DB_HELPER = {
  'quantum-physics': {
    category: 'QUANTUM PHYSICS',
    title: 'Position-Momentum Commutator Proof',
    statement: 'What is the commutator [x, p<sub>x</sub>] where p<sub>x</sub> = -i&hbar; d/dx is the momentum operator?',
    options: ['i&hbar;', '-i&hbar;', '&hbar;', '0'],
    correctIndex: 0,
    explanation: 'Applying the commutator to a test function &psi;(x): [x, p<sub>x</sub>]&psi; = x p<sub>x</sub> &psi; - p<sub>x</sub> x &psi; = x(-i&hbar; d&psi;/dx) - (-i&hbar; d(x&psi;)/dx) = -i&hbar; x d&psi;/dx + i&hbar; &psi; + i&hbar; x d&psi;/dx = i&hbar; &psi;. Thus, [x, p<sub>x</sub>] = i&hbar;.',
    onSolve: () => { addRigorPoints(1.5, 'Quantum Mechanics Commutator'); }
  },
  'advanced-ai': {
    category: 'ADVANCED AI',
    title: 'Self-Attention Scaling Quotient',
    statement: 'Why is the dot product of queries and keys scaled by 1/&radic;d<sub>k</sub> in the Transformer self-attention formula?',
    options: [
      'To prevent the softmax function from vanishing gradients at large dimensions.',
      'To ensure that the self-attention matrix remains positive semi-definite.',
      'To restrict the computational complexity to linear bounds.',
      'To decouple the positional encoding values from the sequence length.'
    ],
    correctIndex: 0,
    explanation: 'As the dimension d<sub>k</sub> grows, the dot products grow large in magnitude, pushing the softmax function into regions with extremely small gradients (vanishing gradients). Dividing by &radic;d<sub>k</sub> keeps the variance at 1, ensuring stable backpropagation.',
    onSolve: () => { addRigorPoints(1.5, 'Self-Attention Scale Quotient'); }
  },
  'abstract-algebra': {
    category: 'ABSTRACT ALGEBRA',
    title: 'Lagrange\'s Group Theorem',
    statement: 'If <i>G</i> is a finite group and <i>H</i> is a subgroup of <i>G</i>, which of the following is true according to Lagrange\'s Theorem?',
    options: [
      'The order of <i>H</i> must divide the order of <i>G</i>.',
      'The order of <i>G</i> must divide the order of <i>H</i>.',
      'The quotient group <i>G/H</i> always exists and is abelian.',
      '<i>H</i> is always a normal subgroup of <i>G</i>.'
    ],
    correctIndex: 0,
    explanation: 'Lagrange\'s theorem states that for any finite group G, the order (number of elements) of every subgroup H of G divides the order of G. The quotient group only exists if H is a normal subgroup.',
    onSolve: () => { addRigorPoints(1.5, 'Lagrange\'s Subgroup Order'); }
  },
  'organic-chemistry': {
    category: 'ORGANIC CHEMISTRY',
    title: 'Grignard Reagents and Carbonyls',
    statement: 'What is the product of reacting phenylmagnesium bromide (a Grignard reagent) with acetone, followed by an acidic workup?',
    options: [
      '2-Phenylpropan-2-ol (a tertiary alcohol)',
      '1-Phenylpropan-2-ol (a secondary alcohol)',
      'Acetophenone (a ketone)',
      'Phenol and isopropyl alcohol'
    ],
    correctIndex: 0,
    explanation: 'The nucleophilic carbanion of the phenyl Grignard reagent attacks the electrophilic carbonyl carbon of acetone (a ketone). Acidic workup protonates the resulting alkoxide intermediate to yield 2-phenylpropan-2-ol, which is a tertiary alcohol.',
    onSolve: () => { addRigorPoints(1.5, 'Phenyl Grignard Carbonyl Attack'); }
  },
  'molecular-biology': {
    category: 'MOLECULAR BIOLOGY',
    title: 'CRISPR Cas9 Cleavage Site',
    statement: 'At what exact location relative to the Protospacer Adjacent Motif (PAM) does wild-type Cas9 typically introduce a double-strand break?',
    options: [
      '3 base pairs upstream of the PAM site.',
      'Directly at the PAM site.',
      '5 base pairs downstream of the PAM site.',
      '10 base pairs upstream of the PAM site.'
    ],
    correctIndex: 0,
    explanation: 'Wild-type Cas9 typically cleaves the target DNA on both strands exactly 3 base pairs upstream (5\' direction of the protospacer) of the NGG PAM sequence, producing blunt ends.',
    onSolve: () => { addRigorPoints(1.5, 'Cas9 Cleavage Distance'); }
  },
  'astrophysics': {
    category: 'ASTROPHYSICS',
    title: 'Chandrasekhar Mass Limit',
    statement: 'What physical phenomenon provides the outward pressure that supports a white dwarf star against gravitational collapse below the Chandrasekhar limit?',
    options: [
      'Electron degeneracy pressure.',
      'Neutron degeneracy pressure.',
      'Radiation pressure from hydrogen fusion.',
      'Thermal gas pressure from helium burning.'
    ],
    correctIndex: 0,
    explanation: 'White dwarfs are supported by electron degeneracy pressure, which arises from the Pauli Exclusion Principle restricting electrons from occupying the same quantum states. Above the Chandrasekhar limit of roughly 1.44 solar masses, this pressure is insufficient to halt gravitational collapse.',
    onSolve: () => { addRigorPoints(1.5, 'Degenerate Star Mass Limits'); }
  }
};



// --- Persistence & Notification System Helpers ---
function showNotification(title, message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast-notification ${type}`;
  
  // Custom SVG icon based on type
  let iconSvg = '';
  if (type === 'success') {
    iconSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="width:16px; height:16px; color:var(--accent-green); flex-shrink:0;"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
  } else if (type === 'info') {
    iconSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="width:16px; height:16px; color:var(--primary); flex-shrink:0;"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`;
  } else {
    iconSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="width:16px; height:16px; color:var(--accent-orange); flex-shrink:0;"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`;
  }

  toast.innerHTML = `
    ${iconSvg}
    <div class="toast-notification-body">
      <div class="toast-notification-title">${title}</div>
      <div class="toast-notification-message">${message}</div>
    </div>
  `;

  container.appendChild(toast);

  // Trigger slide-in
  setTimeout(() => {
    toast.classList.add('active');
  }, 10);

  // Remove toast after 3.5 seconds
  setTimeout(() => {
    toast.classList.remove('active');
    setTimeout(() => {
      container.removeChild(toast);
    }, 400);
  }, 3500);
}

function saveStatsToLocalStorage() {
  try {
    localStorage.setItem('novalearn_stats', JSON.stringify(userStats));
    localStorage.setItem('novalearn_solved', JSON.stringify(Array.from(solvedProblems)));
    localStorage.setItem('novalearn_chance_bonus', chanceBonus.toString());
    
    // Save custom subjects too
    const custom = SUBJECTS_DB.filter(s => s.isCustom);
    localStorage.setItem('novalearn_custom_subjects', JSON.stringify(custom));
  } catch (err) {
    console.error("Failed to save stats to local storage:", err);
  }
}

function loadStatsFromLocalStorage() {
  try {
    const savedStats = localStorage.getItem('novalearn_stats');
    if (savedStats) {
      Object.assign(userStats, JSON.parse(savedStats));
    }
    const savedSolved = localStorage.getItem('novalearn_solved');
    if (savedSolved) {
      const list = JSON.parse(savedSolved);
      list.forEach(id => solvedProblems.add(id));
    }
    const savedChance = localStorage.getItem('novalearn_chance_bonus');
    if (savedChance) {
      chanceBonus = parseFloat(savedChance);
    }
    
    // Load custom subjects
    const savedCustom = localStorage.getItem('novalearn_custom_subjects');
    if (savedCustom) {
      const custom = JSON.parse(savedCustom);
      custom.forEach(s => {
        if (!SUBJECTS_DB.some(orig => orig.id === s.id)) {
          s.isCustom = true;
          SUBJECTS_DB.push(s);
        }
      });
    }
  } catch (err) {
    console.error("Failed to load stats from local storage:", err);
  }
}


// --- Academic Dashboard Helper Routines ---

function addTimelineEvent(title, desc) {
  const timeline = document.querySelector('.research-timeline');
  if (!timeline) return;

  const event = document.createElement('div');
  event.className = 'timeline-event';
  
  const today = new Date();
  const options = { month: 'long', day: 'numeric', year: 'numeric' };
  const formattedDate = today.toLocaleDateString('en-US', options);

  event.innerHTML = `
    <div class="timeline-dot"></div>
    <span class="timeline-time">${formattedDate}</span>
    <span class="timeline-title">${title}</span>
    <p class="timeline-desc">${desc}</p>
  `;
  timeline.insertBefore(event, timeline.firstChild);
}

function updateRigorMetric(hours) {
  userStats.rigorHours += hours;
  const cards = document.querySelectorAll('.metric-card');
  cards.forEach(card => {
    const label = card.querySelector('.metric-label');
    if (label && label.textContent === 'Weekly Rigor') {
      const val = card.querySelector('.metric-value');
      if (val) {
        val.textContent = `${userStats.rigorHours.toFixed(1)} hrs`;
      }
    }
  });
}

function addRigorPoints(hours, exerciseName) {
  chanceBonus += 1.0;
  updateGPASimulator();
  
  updateRigorMetric(hours);
  addTimelineEvent(`Solved ${exerciseName}`, `Completed diagnostic practice. Verified proofs.`);
  
  // Show premium notification
  showNotification(
    'Problem Solved!',
    `Completed "${exerciseName}". Gained +${hours}h Weekly Rigor!`,
    'success'
  );

  // Persist progress
  saveStatsToLocalStorage();
}


// --- Global Grade Selector Logic ---
const globalGradeSelect = document.getElementById('global-grade-select');

function updatePlatformGradeLevel() {
  currentGrade = globalGradeSelect.value;
  
  // 1. Re-render Courses Grid
  renderSubjects();

  // 2. Re-render Practice Arena Category cards
  renderPracticeArena();

  // 3. Reset active quiz state to prevent bleedover
  resetPracticeArenaUI();

  // 4. Recalculate Dashboard Simulated benchmarks
  updateGPASimulator();

  // 5. Swap profile details on dashboard for realism
  const profileRole = document.querySelector('.sidebar-profile .profile-role');
  if (profileRole) {
    if (currentGrade === 'middle') profileRole.textContent = 'MathCounts Competitor';
    if (currentGrade === 'high') profileRole.textContent = 'Stanford Candidate \'27';
    if (currentGrade === 'university') profileRole.textContent = 'Undergrad Research Fellow';
    if (currentGrade === 'olympiad') profileRole.textContent = 'USAMO Finalist \'27';
  }
  
  // Log change
  addTimelineEvent(
    'Grade Tier Switched',
    `Updated platform academic curriculum focus to ${currentGrade.toUpperCase()} level preparation.`
  );
}

globalGradeSelect.addEventListener('change', updatePlatformGradeLevel);


// --- Connection Handlers for System & Course Tool Buttons ---

// 1. Portfolio Exporter
const btnExportProfile = document.getElementById('btn-export-profile');
if (btnExportProfile) {
  btnExportProfile.addEventListener('click', () => {
    // Compile data
    const exportData = {
      platformName: "NovaLearn",
      timestamp: new Date().toISOString(),
      studentProfile: {
        name: "Ethan Avery",
        role: document.querySelector('.sidebar-profile .profile-role').textContent,
        academicLevel: currentGrade
      },
      metrics: {
        gpa: parseFloat(sliderCurrentGPA.value),
        rigorHours: userStats.rigorHours,
        xp: userStats.xp,
        accuracy: userStats.accuracy,
        solvedProblemsCount: solvedProblems.size,
        solvedProblems: Array.from(solvedProblems)
      }
    };

    // Download JSON Blob
    const jsonString = JSON.stringify(exportData, null, 2);
    const blob = new Blob([jsonString], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "novalearn_portfolio.json";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Notify user via timeline log
    addTimelineEvent(
      'Portfolio Exported',
      'Downloaded academic portfolio credentials in JSON format. Ready for university applications and evaluations.'
    );
  });
}

// 2. Custom Course Creator Modal Controls
const btnAddSubject = document.getElementById('btn-add-subject');
const creatorModal = document.getElementById('creator-modal');
const creatorOverlay = document.getElementById('creator-modal-overlay');
const creatorCloseBtn = document.getElementById('creator-close-btn');
const creatorSubmitBtn = document.getElementById('creator-submit-btn');

if (btnAddSubject) {
  btnAddSubject.addEventListener('click', () => {
    creatorOverlay.classList.add('active');
    creatorModal.classList.add('active');
  });
}

function closeCourseCreator() {
  creatorOverlay.classList.remove('active');
  creatorModal.classList.remove('active');
}

if (creatorCloseBtn) {
  creatorCloseBtn.addEventListener('click', closeCourseCreator);
  creatorOverlay.addEventListener('click', closeCourseCreator);
}

if (creatorSubmitBtn) {
  creatorSubmitBtn.addEventListener('click', () => {
    const titleVal = document.getElementById('creator-title').value.trim();
    const domainVal = document.getElementById('creator-domain').value;
    const gradeVal = document.getElementById('creator-grade').value;
    const descVal = document.getElementById('creator-desc').value.trim();
    const syllabusVal = document.getElementById('creator-syllabus').value.trim();
    const instructorVal = document.getElementById('creator-instructor').value.trim();

    if (!titleVal || !descVal || !syllabusVal || !instructorVal) {
      alert('Please fill in all course parameters to publish.');
      return;
    }

    // Split syllabus by lines
    const syllabusArray = syllabusVal.split('\n').map(l => l.trim()).filter(l => l !== '');

    // Add to DB
    const newCourseId = `custom-${Date.now()}`;
    const domainLabelMap = {
      math: 'Mathematics',
      physics: 'Quantum & Space Physics',
      ai: 'Advanced AI & CS',
      chemistry: 'Theoretical Chemistry',
      biology: 'Molecular Biology'
    };
    const difficultyLabelMap = {
      middle: 'Middle School',
      high: 'High School',
      university: 'Undergraduate',
      olympiad: 'Olympiad Level'
    };

    SUBJECTS_DB.push({
      id: newCourseId,
      grade: gradeVal,
      title: titleVal,
      domain: domainVal,
      domainLabel: domainLabelMap[domainVal],
      difficulty: difficultyLabelMap[gradeVal],
      description: descVal,
      concepts: syllabusArray.slice(0, 3), // extract concepts
      authorName: instructorVal,
      authorInitials: instructorVal.split(' ').map(n => n[0]).join('').toUpperCase(),
      syllabus: syllabusArray,
      papers: [{ title: `Course Syllabus & Material Reference`, journal: 'NovaLearn Custom Catalog (2026)' }]
    });

    // Reset Inputs
    document.getElementById('creator-title').value = '';
    document.getElementById('creator-desc').value = '';
    document.getElementById('creator-syllabus').value = '';
    document.getElementById('creator-instructor').value = '';

    // Log to Timeline
    addTimelineEvent(
      'New Course Published',
      `Custom course "${titleVal}" has been added to the database under ${gradeVal.toUpperCase()} level.`
    );

    // Refresh Library rendering
    renderSubjects();

    // Save to local storage
    saveStatsToLocalStorage();

    // Show premium notification
    showNotification(
      'Course Published',
      `Custom course "${titleVal}" has been added to the database under ${gradeVal.toUpperCase()} level.`,
      'success'
    );

    closeCourseCreator();
  });
}

// 3. Courseware Launcher Reading Modal Controls
const launcherModal = document.getElementById('launcher-modal');
const launcherOverlay = document.getElementById('launcher-modal-overlay');
const launcherCloseBtn = document.getElementById('launcher-close-btn');
const launcherCompleteBtn = document.getElementById('launcher-complete-btn');
const launcherCourseTitle = document.getElementById('launcher-course-title');
const launcherReadingText = document.getElementById('launcher-reading-text');

const drawerStartBtn = document.getElementById('drawer-start-btn');
const drawerSyllabusBtn = document.getElementById('drawer-syllabus-btn');

function renderModuleContent(subject, idx) {
  const moduleTitle = document.getElementById('reading-module-title');
  const readingText = document.getElementById('launcher-reading-text');
  if (!moduleTitle || !readingText) return;

  const modName = subject.syllabus[idx];
  moduleTitle.textContent = `${idx + 1}. ${modName}`;

  // Find content in database
  let content = null;
  if (COURSE_READINGS_DB[subject.id] && COURSE_READINGS_DB[subject.id][idx]) {
    content = COURSE_READINGS_DB[subject.id][idx];
  } else {
    // Dynamic fallback for custom user-created courses
    content = {
      title: modName,
      theory: `This reading module covers detailed core concepts, methodologies, and textbook proofs for "${modName}" as part of the curriculum for "${subject.title}". Students should review this material carefully to prepare for final assessments.`,
      formula: `Standard Model Reference: \\quad \\Phi_{model}(x) = \\sum_{i=1}^{n} w_i \\phi_i(x)`,
      takeaways: [
        'Analyze structural relationships and coordinate transformation matrices.',
        'Review mathematical proofs and verify convergence rates.',
        'Apply models to solve core academic exercises.'
      ]
    };
  }

  // Generate HTML
  readingText.innerHTML = `
    <p style="margin-bottom: 1.25rem; font-size: 0.9rem; color: var(--text-primary); line-height: 1.7;">
      ${content.theory}
    </p>
    
    <div style="background-color: var(--purple-light); border-left: 4px solid var(--purple-accent); padding: 1rem 1.25rem; border-radius: 4px; margin-bottom: 1.5rem; font-family: 'Courier New', Courier, monospace; font-size: 0.85rem; color: var(--text-primary); word-break: break-all;">
      <span style="font-weight: 700; display: block; margin-bottom: 0.25rem; color: var(--purple-accent); font-family: var(--font-heading); font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.05em;">Key Formula / Proof:</span>
      ${content.formula}
    </div>
    
    <h5 style="font-weight: 700; font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-secondary); margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.25rem;">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="width: 14px; height: 14px; color: var(--accent-green);"><polyline points="20 6 9 17 4 12"></polyline></svg>
      Key Takeaways
    </h5>
    <ul style="padding-left: 1.2rem; margin-bottom: 0; line-height: 1.6; font-size: 0.85rem; color: var(--text-secondary);">
      ${content.takeaways.map(t => `<li style="margin-bottom: 0.25rem;">${t}</li>`).join('')}
    </ul>
  `;
}

if (drawerStartBtn) {
  drawerStartBtn.addEventListener('click', () => {
    const subject = SUBJECTS_DB.find(s => s.id === activeSubjectIdInDrawer);
    if (!subject) return;

    // Set Launcher window values
    launcherCourseTitle.textContent = subject.title;
    
    const tabsContainer = document.getElementById('reading-tabs-container');
    if (tabsContainer) {
      tabsContainer.innerHTML = '';
      subject.syllabus.forEach((modName, idx) => {
        const btn = document.createElement('button');
        btn.className = 'filter-tab' + (idx === 0 ? ' active' : '');
        btn.textContent = `Module ${idx + 1}`;
        btn.addEventListener('click', () => {
          tabsContainer.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          renderModuleContent(subject, idx);
        });
        tabsContainer.appendChild(btn);
      });
    }

    renderModuleContent(subject, 0);

    closeDetailDrawer();
    
    // Open Launcher Modal
    setTimeout(() => {
      launcherOverlay.classList.add('active');
      launcherModal.classList.add('active');
    }, 300);
  });
}

function closeStudyLauncher() {
  launcherOverlay.classList.remove('active');
  launcherModal.classList.remove('active');
}

if (launcherCloseBtn) {
  launcherCloseBtn.addEventListener('click', closeStudyLauncher);
  launcherOverlay.addEventListener('click', closeStudyLauncher);
}

if (launcherCompleteBtn) {
  launcherCompleteBtn.addEventListener('click', () => {
    // Add study hours credit
    updateRigorMetric(1.5);
    addTimelineEvent(
      'Completed Study Session',
      `Reviewed academic course modules for "${launcherCourseTitle.textContent}". Rigor hours updated.`
    );
    
    // Show premium toast notification
    showNotification(
      'Study Session Completed', 
      `Added +1.5h to Weekly Rigor. Academic portfolio synced!`, 
      'success'
    );
    
    // Persist stats in local storage
    saveStatsToLocalStorage();

    closeStudyLauncher();

    // Switch view to Dashboard immediately to see the updates
    switchView('dashboard');
  });
}

// 4. Download Course Syllabus Text File
if (drawerSyllabusBtn) {
  drawerSyllabusBtn.addEventListener('click', () => {
    const subject = SUBJECTS_DB.find(s => s.id === activeSubjectIdInDrawer);
    if (!subject) return;

    // Build plain text syllabus file content
    let textContent = `==================================================\n`;
    textContent += `NOVALEARN COURSE SYLLABUS REPORT\n`;
    textContent += `==================================================\n\n`;
    textContent += `Course: ${subject.title}\n`;
    textContent += `Category: ${subject.domainLabel}\n`;
    textContent += `Academic Level: ${subject.difficulty}\n`;
    textContent += `Instructor: ${subject.authorName}\n\n`;
    textContent += `Description:\n${subject.description}\n\n`;
    textContent += `Syllabus Study Modules:\n`;
    subject.syllabus.forEach((mod, idx) => {
      textContent += `  [0${idx+1}] ${mod}\n`;
    });
    textContent += `\n\nGenerated on: ${new Date().toLocaleDateString()}\n`;

    // Download text file
    const blob = new Blob([textContent], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${subject.title.replace(/\s+/g, '_')}_Syllabus.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    addTimelineEvent(
      'Syllabus Downloaded',
      `Syllabus file for "${subject.title}" was saved locally in TXT format.`
    );
  });
}

// 5. Research Hub Dynamic Renderer & Handlers
const researchSearchInput = document.getElementById('research-search-input');
const researchFilterTabs = document.querySelectorAll('#research-filter-tabs .filter-tab');

function renderResearchHub() {
  const grid = document.getElementById('research-papers-grid');
  if (!grid) return;

  grid.innerHTML = '';

  const filtered = RESEARCH_DB.filter(paper => {
    const matchesFilter = activeResearchFilter === 'all' || paper.domain === activeResearchFilter;
    const searchLower = researchSearchQuery.toLowerCase();
    const matchesSearch = paper.title.toLowerCase().includes(searchLower) ||
                          paper.abstract.toLowerCase().includes(searchLower) ||
                          paper.authors.toLowerCase().includes(searchLower);
    return matchesFilter && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: var(--text-tertiary);">
        <p style="font-size: 1.1rem; font-weight: 600; margin-bottom: 0.5rem; color: var(--text-secondary);">No preprints found</p>
        <p style="font-size: 0.85rem;">Try adjusting your keywords or selecting another category.</p>
      </div>
    `;
    return;
  }

  filtered.forEach(paper => {
    const card = document.createElement('div');
    card.className = 'paper-card';
    
    card.innerHTML = `
      <div class="paper-top">
        <div class="paper-tag-row">
          <span class="paper-type">${paper.type}</span>
          <span class="paper-date">${paper.date}</span>
        </div>
        <h3 class="paper-title">${paper.title}</h3>
        <p class="paper-abstract">${paper.abstract}</p>
      </div>
      <div class="paper-footer">
        <span class="paper-authors">${paper.authors}</span>
        <a href="#" class="paper-link">View Preprint &rarr;</a>
      </div>
    `;

    const link = card.querySelector('.paper-link');
    link.addEventListener('click', (e) => {
      e.preventDefault();
      
      launcherCourseTitle.textContent = paper.title;
      launcherReadingText.innerHTML = `
        <h5 style="font-weight: 700; margin-bottom: 0.5rem; color: var(--accent-green);">PREPRINT ABSTRACT REVIEW</h5>
        <p style="margin-bottom: 1rem; font-style: italic; color: var(--text-secondary);">Authors: ${paper.authors}</p>
        <div style="font-size: 0.85rem; line-height: 1.6; color: var(--text-primary); margin-bottom: 1.5rem;">
          ${paper.abstract}
        </div>
        <p style="font-size: 0.8rem; color: var(--text-tertiary);">Journal citation reference: ${paper.type} (${paper.date.split(' ').pop()}).</p>
      `;

      launcherOverlay.classList.add('active');
      launcherModal.classList.add('active');
    });

    grid.appendChild(card);
  });
}

// Hook Research Search & Filters
if (researchSearchInput) {
  researchSearchInput.addEventListener('input', (e) => {
    researchSearchQuery = e.target.value;
    renderResearchHub();
  });
}

if (researchFilterTabs.length > 0) {
  researchFilterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      researchFilterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeResearchFilter = tab.getAttribute('data-filter');
      renderResearchHub();
    });
  });
}


// --- Initial Page Load Sequence ---
document.addEventListener('DOMContentLoaded', () => {
  // Load saved progress from local storage
  loadStatsFromLocalStorage();

  // Populate first rendering
  renderSubjects();
  renderPracticeArena();
  renderResearchHub();

  // Sync metrics display
  updateStatsDisplay();

  // Set dial starting state
  updateGPASimulator();

  // Allow routing via URL hash changes if clicked
  const hash = window.location.hash.substring(1);
  if (['dashboard', 'library', 'research', 'practice'].includes(hash)) {
    switchView(hash);
  }
});
