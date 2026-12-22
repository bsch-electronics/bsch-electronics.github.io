/* =====================================================================
   COURSE CONTENT: this is the ONLY file you need to edit.

   To add a PDF:
     1. Upload the PDF to Google Drive.
     2. Share it: "Anyone with the link" -> Viewer, and in the share
        settings (gear icon) turn OFF download / print / copy for viewers.
     3. Copy its link, e.g.
        https://drive.google.com/file/d/1AbCdEfGh.../view?usp=sharing
     4. Paste the WHOLE link between the quotes after  drive:
   Items with drive: "" show as "Coming soon".
   ===================================================================== */

/* Course icons (drawn as simple line art; colour is set per course below). */
const ICONS = {
  network: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M10 14l14-4M10 14l14 10M10 14l14 14M10 34l14-24M10 34l14-10M10 34l14 4M24 10l14 14M24 24l14 0M24 38l14-14"/><circle cx="10" cy="14" r="4" fill="#fff"/><circle cx="10" cy="34" r="4" fill="#fff"/><circle cx="24" cy="10" r="4" fill="#fff"/><circle cx="24" cy="24" r="4" fill="#fff"/><circle cx="24" cy="38" r="4" fill="#fff"/><circle cx="38" cy="24" r="4.5" fill="currentColor"/></svg>',
  robot: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M24 6v6"/><circle cx="24" cy="5" r="2" fill="currentColor"/><rect x="9" y="12" width="30" height="24" rx="7"/><circle cx="18" cy="23" r="3" fill="currentColor"/><circle cx="30" cy="23" r="3" fill="currentColor"/><path d="M19 30h10M5 21v8M43 21v8M17 36v6h14v-6"/></svg>',
  gate: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 11h9a13 13 0 0 1 0 26h-9z"/><path d="M4 18h11M4 30h11M37 24h7"/><circle cx="4" cy="18" r="1.6" fill="currentColor"/><circle cx="4" cy="30" r="1.6" fill="currentColor"/><circle cx="44" cy="24" r="1.6" fill="currentColor"/><text x="22" y="28" font-family="Arial" font-size="10" font-weight="bold" fill="currentColor" stroke="none" text-anchor="middle">&amp;</text></svg>',
};

const SITE = {
  name: "K Venugopala Rao",
  role: "Senior Lecturer, Electronic Science",
  college: "Sri GCSR Degree College, Rajam",
  email: "",            // public email, e.g. "name@example.com" (leave "" to hide)
  youtube: "",          // channel link (leave "" to hide)
};

/* What's new: newest first. Keep 3 to 5 lines. */
const NEWS = [
  { date: "Dec 2026", text: "New course: AI Fundamentals (I Semester), Units 1 to 5 added." },
  { date: "Dec 2026", text: "New course: Applications of Artificial Intelligence (II Semester), Units 1 to 3 added." },
  { date: "Dec 2026", text: "Digital Electronics lab manual, Experiments 1 to 3, added." },
  { date: "Dec 2026", text: "Digital Electronics lecture notes, Units 1 to 5, added." },
];

const COURSES = [
  {
    id: "aif",
    icon: "network", color: "#4a5bb5",
    title: "AI Fundamentals",
    cls: "I Semester · Skill Enhancement Course 1",
    book: "",
    sections: [
      {
        heading: "Lecture notes",
        items: [
          { title: "Unit 1: AI and its Subfields", pages: 16,
            drive: "https://drive.google.com/file/d/1JN30syoQkspNg5eI85Nz595Qy9bNDFqD/view?usp=sharing",
            topics: "Introduction, history and definition of AI, artificial general intelligence, industry applications, challenges; knowledge engineering, machine learning, computer vision, NLP, robotics" },
          { title: "Unit 2: Applications of AI", pages: 16,
            drive: "https://drive.google.com/file/d/1KtIiBvuBuBpDrUv1sZqhd7zFUn3FZpeE/view?usp=sharing",
            topics: "AI in healthcare, finance, retail, agriculture, education and transportation" },
          { title: "Unit 3: Bias and Fairness in AI Systems", pages: 10,
            drive: "https://drive.google.com/file/d/1MqwmTEZJPkYoflxw8c2rQgA9fwc-Qrbb/view?usp=sharing",
            topics: "Ethics in AI, bias and fairness, transparency, accountability, security, privacy, inclusivity, sustainability, robustness, reliability" },
          { title: "Unit 4: AI in Research, Generative AI and Prompt Engineering", pages: 11,
            drive: "https://drive.google.com/file/d/18rrTzfqqhU72XK6oT5mqT-iY5e0DRJoK/view?usp=sharing",
            topics: "AI in experimentation and multidisciplinary research, generative AI, ChatGPT, Hugging Face, Gemini, Perplexity, prompt engineering, emerging trends" },
          { title: "Unit 5: Applications of Prompt Engineering", pages: 8,
            drive: "https://drive.google.com/file/d/1XGrKZNNAJM6eys9jRrjIMhI2if_qI8uP/view?usp=sharing",
            topics: "Prompt engineering in education, business and content creation: creative writing and design, video scripts, slides, thumbnails and channel branding" },
        ],
      },
    ],
  },
  {
    id: "ai",
    icon: "robot", color: "#b5533c",
    title: "Applications of Artificial Intelligence",
    cls: "II Semester · Skill Enhancement Course 2",
    book: "",
    sections: [
      {
        heading: "Lecture notes",
        items: [
          { title: "Unit 1: Infrastructure and Platforms for Building Applications using AI", pages: 17,
            drive: "https://drive.google.com/file/d/1ulc9ur64Y8FuvviJ0lc8gNUAvnvG9WP2/view?usp=sharing",
            topics: "AI hardware: CPU, GPU, TPU, NPU, RAM, VRAM, HDD, SSD; online and desktop platforms such as Google AutoML, H2O.ai and Teachable Machine" },
          { title: "Unit 2: Foundations of Data: Types, Ethics and Utility in Building Applications using AI", pages: 17,
            drive: "https://drive.google.com/file/d/1B_uzW9a21N7lEficHGOH3FJYUpdwpPtS/view?usp=sharing",
            topics: "Data as the fuel for AI, data vs information vs knowledge, structured and unstructured data, data modalities and formats, data repositories" },
          { title: "Unit 3: The AI Data Pipeline: From Collection to Model Readiness", pages: 14,
            drive: "https://drive.google.com/file/d/17jb37RJgArrdapjKndPI0SxG-4H3YeT3/view?usp=sharing",
            topics: "Pipeline stages and components, data collection methods (surveys, sensors and IoT, logs, web scraping, APIs), annotation, preprocessing, splitting" },
        ],
      },
    ],
  },
  {
    id: "de",
    icon: "gate", color: "#0f5c63",
    title: "Digital Electronics",
    cls: "IV Semester",
    book: "",
    sections: [
      {
        heading: "Lecture notes",
        items: [
          { title: "Unit 1: Number System & Codes", pages: 27, drive: "https://drive.google.com/file/d/1c7o2u34i_lNBaJAMj_yLHbJDFnka0HCh/view?usp=sharing",
            topics: "Electronic signals, number systems, radix conversion, complements, binary arithmetic, 1's & 2's complement subtraction, binary codes" },
          { title: "Unit 2: Boolean Algebra and Theorems", pages: 25, drive: "https://drive.google.com/file/d/1wW7KwIglx4L7o7kid18i8U9W8tzAcvC-/view?usp=sharing",
            topics: "Binary logic, Boolean axioms and theorems, logic gates, Boolean functions, NAND/NOR universal gates, Karnaugh maps" },
          { title: "Unit 3: Combinational Digital Circuits", pages: 28, drive: "https://drive.google.com/file/d/1upqi0hrSTsFqT4neLC-o6B9Sll7Ewn-X/view?usp=sharing",
            topics: "Design procedure, arithmetic circuits, decoders, encoders, multiplexers, de-multiplexers, magnitude comparator, IC logic families" },
          { title: "Unit 4: Sequential Digital Circuits", pages: 32, drive: "https://drive.google.com/file/d/1bzMA8QNrJ0kJPFfmNNu_S7tN2l608sfN/view?usp=sharing",
            topics: "Flip-flops, excitation tables, registers, counters" },
          { title: "Unit 5: Memory Devices", pages: 10, drive: "https://drive.google.com/file/d/13z50HIScdEILDmey0GyxlS6RyE5m5Ayv/view?usp=sharing",
            topics: "Memory operations, types of memory, PLA, PAL" },
        ],
      },
      {
        heading: "Lab experiments",
        items: [
          { title: "Experiment 1: Verification of the Truth Tables of Logic Gates", pages: 4,
            drive: "https://drive.google.com/file/d/1sQhE6gAPMFyoCxltNtl_9jzaQNpFz4n0/view?usp=sharing",
            topics: "AND, OR, NOT, EX-OR, NAND and NOR gates using ICs 7408, 7432, 7404, 7486, 7400, 7402" },
          { title: "Experiment 2: Realization of Basic Gates Using Discrete Components", pages: 4,
            drive: "https://drive.google.com/file/d/1lk4nuCsNHNVgVf4SnEvsRT9Rw3sP_Q_a/view?usp=sharing",
            topics: "AND, OR and NOT gates built with resistors, diodes (1N4007) and a transistor (BC107)" },
          { title: "Experiment 3: Realization of Basic Gates Using Universal Gates", pages: 4,
            drive: "https://drive.google.com/file/d/1u16zTwnJRoGRXRYbiZ4IX3ysX6uHIfwT/view?usp=sharing",
            topics: "Basic gates realized using NAND (7400) and NOR (7402) gates" },
        ],
      },
    ],
  },
  /* To add another course, copy the block above (from { to },)
     and paste it here with a new short id. */
];
