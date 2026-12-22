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

const SITE = {
  name: "K Venugopala Rao",
  role: "Senior Lecturer, Electronic Science",
  college: "Sri GCSR Degree College, Rajam",
  email: "",            // public email, e.g. "name@example.com" (leave "" to hide)
  youtube: "",          // channel link (leave "" to hide)
};

/* What's new: newest first. Keep 3 to 5 lines. */
const NEWS = [
  { date: "Dec 2026", text: "New course: Robotics and Its Applications (V Semester), Units 1 to 5 added." },
  { date: "Dec 2026", text: "New course: Circuit Theory and Electronic Devices (III Semester), Units 2 to 5 added." },
  { date: "Dec 2026", text: "Digital Electronics lab: Experiments 4 and 5 added." },
  { date: "Dec 2026", text: "New course: AI Fundamentals (I Semester), Units 1 to 5 added." },
  { date: "Dec 2026", text: "New course: Applications of Artificial Intelligence (II Semester), Units 1 to 3 added." },
];

const COURSES = [
  {
    id: "aif",
    img: "photo-aif.webp",
    credit: { by: "mikemacmarketing", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Artificial_Neural_Network_with_Chip.jpg" },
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
    img: "photo-ai.webp",
    credit: { by: "Syced", license: "CC0", url: "https://commons.wikimedia.org/wiki/File:Humanoid_robot_at_Science_Square_Tsukuba.jpg" },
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
    id: "ct",
    img: "photo-ct.webp",
    credit: { by: "Kae", license: "Public domain", url: "https://commons.wikimedia.org/wiki/File:Componentes.JPG" },
    title: "Circuit Theory and Electronic Devices",
    cls: "III Semester",
    book: "",
    sections: [
      {
        heading: "Lecture notes",
        items: [
          { title: "Unit 1", pages: 0, drive: "", topics: "" },
          { title: "Unit 2: Passive Networks & Network Theorems", pages: 10,
            drive: "https://drive.google.com/file/d/1gn25AC-NpIxKrds1UuPL_gdmt06JsXiQ/view?usp=sharing",
            topics: "Branch current method, nodal analysis, superposition, Thevenin's, Norton's, maximum power transfer, Millman's and reciprocity theorems" },
          { title: "Unit 3: Frequency Response of RC, RL and RLC Circuits", pages: 18,
            drive: "https://drive.google.com/file/d/17oqpimV_Y0aZLRt1ZMKek7MRVhOO5Ly7/view?usp=sharing",
            topics: "RC and RL circuits as low-pass and high-pass filters, passive differentiator and integrator, series and parallel resonance, Q-factor" },
          { title: "Unit 4: BJT, FET and UJT", pages: 23,
            drive: "https://drive.google.com/file/d/1Rlm5yXTUC6i5qeZaSu8H5RBttjWR5Qd-/view?usp=sharing",
            topics: "BJT CE characteristics and h-parameters, JFET and MOSFET, advantages of FET over BJT, UJT and UJT relaxation oscillator" },
          { title: "Unit 5: Power Supplies & Photoelectric Devices", pages: 12,
            drive: "https://drive.google.com/file/d/1M054aKpyVg6NK15D08HP00rE8h5Vhle_/view?usp=sharing",
            topics: "Half-wave and full-wave rectifiers, efficiency, ripple factor, L-section and π-section filters, 78XX/79XX regulators, LED, photodiode, LDR" },
        ],
      },
    ],
  },
  {
    id: "de",
    img: "photo-de.webp",
    credit: { by: "Kimmo Palosaari", license: "Public domain", url: "https://commons.wikimedia.org/wiki/File:IC_DIP_chips.JPG" },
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
          { title: "Experiment 4: Half Adder and Full Adder Using Gates", pages: 6,
            drive: "https://drive.google.com/file/d/1Y60XrydC671jb3ssfE6C6VhdZxSNeMqF/view?usp=sharing",
            topics: "Design and verify half and full adders using EX-OR (7486), AND (7408) and OR (7432) gates" },
          { title: "Experiment 5: Half Subtractor and Full Subtractor Using Gates", pages: 5,
            drive: "https://drive.google.com/file/d/1NwRGZW-mQG9iPlI_g0wAEjG2c94IZvco/view?usp=sharing",
            topics: "Design and verify half and full subtractors using EX-OR (7486), AND (7408), OR (7432) and NOT (7404) gates" },
        ],
      },
    ],
  },
  {
    id: "rob",
    img: "photo-rob.webp",
    credit: { by: "Auledas", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:UR16e_robot_arm.png" },
    title: "Robotics and Its Applications",
    cls: "V Semester · IoT Minor",
    book: "",
    sections: [
      {
        heading: "Lecture notes",
        items: [
          { title: "Unit 1: Introduction and Foundations of Robotics", pages: 20,
            drive: "https://drive.google.com/file/d/1xGkSUnul9vKVF7laQKiFMiymjDQbc6NT/view?usp=sharing",
            topics: "Robot components and characteristics, brief history, types of robots, classification by arm configuration, science and technology of robots, AI in robotics" },
          { title: "Unit 2: Elements of Robots", pages: 29,
            drive: "https://drive.google.com/file/d/1o-F0SHIMVD7LZpymNrDHZEYbMhF7c6lj/view?usp=sharing",
            topics: "Links and joints, D-H parameters, link transformations, actuators, stepper and DC servo motors, transmission systems, sensors, encoders, tachometer, force/torque and proximity sensors, vision system" },
          { title: "Unit 3: End Effectors", pages: 22,
            drive: "https://drive.google.com/file/d/1sX5YRjNm_yjyBo9pHZmVNTjVDiaxxBy2/view?usp=sharing",
            topics: "Classification of end effectors, gripper drive systems, mechanical, adhesive, vacuum and magnetic grippers, hooks and scoops, gripper force analysis, gripper design, active and passive grippers" },
          { title: "Unit 4: Planning, Navigation and Vision Systems", pages: 29,
            drive: "https://drive.google.com/file/d/17jJn6_LbBR520FdNGK3U2Jtk_ZpxUKLm/view?usp=sharing",
            topics: "Path planning: road map, cell decomposition and potential field methods, obstacle avoidance; robotic vision, image representation, object recognition, depth measurement, image compression, visual inspection" },
          { title: "Unit 5: Robot Programming and Field & Service Robots", pages: 16,
            drive: "https://drive.google.com/file/d/1CxSTT05bXPoTg6RcmQb45pEWTX8zwTva/view?usp=sharing",
            topics: "Robot programming methods, robot languages, VAL and RAPID, motion instructions, pick-and-place, manual and automatic modes, subroutine and command-based programming" },
        ],
      },
    ],
  },
  /* To add another course, copy the block above (from { to },)
     and paste it here with a new short id. */
];
