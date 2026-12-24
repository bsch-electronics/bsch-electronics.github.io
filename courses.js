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
  { date: "Dec 2026", text: "New course: Computer Organization (III Semester), Units 1 to 5 and Experiments 1 to 7 added." },
  { date: "Dec 2026", text: "New course: Robotics and Its Applications (V Semester), Units 1 to 5 added." },
  { date: "Dec 2026", text: "New course: Circuit Theory and Electronic Devices (III Semester), Units 2 to 5 added." },
  { date: "Dec 2026", text: "Digital Electronics lab: Experiments 4 and 5 added." },
  { date: "Dec 2026", text: "New course: AI Fundamentals (I Semester), Units 1 to 5 added." },
];

const COURSES = [
  {
    id: "aif",
    img: "icon-aif.webp",
    credit: { by: "Tokumeigakarinoaoshima", license: "CC0", url: "https://commons.wikimedia.org/wiki/File:SoftBank_pepper.JPG" },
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
    img: "icon-ai.webp",
    credit: { by: "Alexis Doine", license: "CC0", url: "https://commons.wikimedia.org/wiki/File:Jaguar_I-Pace_Waymo_driverless_car_in_Century_City_(August_2024).jpg" },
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
    img: "icon-ct.webp",
    credit: { by: "Cyril Mechkov", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Biasing_battery_diode_vom_1000.jpg" },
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
    id: "co",
    img: "icon-co.webp",
    credit: { by: "Davidson F", license: "CC0", url: "https://commons.wikimedia.org/wiki/File:PCWare_IPM41-D3_Motherboard_(53162988285).jpg" },
    title: "Computer Organization",
    cls: "III Semester · Course 7",
    book: "",
    sections: [
      {
        heading: "Lecture notes",
        items: [
          { title: "Unit 1: Register Transfer Language and Micro Operations", pages: 29,
            drive: "https://drive.google.com/file/d/1QVO9nkJDY_o_JPzuqHz96_10ps65_6Hu/view?usp=sharing",
            topics: "Functional units, computer registers, register transfer language, bus and memory transfers, arithmetic, logic and shift micro-operations, arithmetic logic shift unit, instruction codes, instruction cycle, interrupt" },
          { title: "Unit 2: CPU and Micro Programmed Control", pages: 16,
            drive: "https://drive.google.com/file/d/13dRjlNv3cbyHtSHB0WaZQdjC2D0KZvZ2/view?usp=sharing",
            topics: "Central processing unit, instruction formats, addressing modes, control memory, address sequencing, hardwired and microprogrammed control" },
          { title: "Unit 3: Memory Organization", pages: 13,
            drive: "https://drive.google.com/file/d/1FgP2BxzaqJWK66ONl6GNPOhlDEkKHhWc/view?usp=sharing",
            topics: "Memory hierarchy, main memory (RAM and ROM chips), auxiliary memory, associative memory, cache memory, hit ratio" },
          { title: "Unit 4: Input-Output Organization", pages: 18,
            drive: "https://drive.google.com/file/d/1Bev1jBxMpSoPecxYe-HCukUCpHcbMbc4/view?usp=sharing",
            topics: "Peripheral devices, I/O interface, asynchronous data transfer (strobe and handshaking), modes of transfer, priority interrupt, DMA, I/O processor" },
          { title: "Unit 5: Computer Arithmetic", pages: 13,
            drive: "https://drive.google.com/file/d/1hDnRv9IFbUxz3yx6Y1AFpp5E54dkc9ep/view?usp=sharing",
            topics: "Fixed-point and floating-point (IEEE-754) representation, 2's complement addition and subtraction, overflow, shift-and-add and Booth multiplication" },
        ],
      },
      {
        heading: "Lab experiments",
        items: [
          { title: "Experiment 1: Register Transfer Operations", pages: 4,
            drive: "https://drive.google.com/file/d/1yuPPVi_OCRFQUKdgakionMkM54taViJP/view?usp=sharing",
            topics: "8-bit register transfer circuit designed and simulated in Logisim Evolution" },
          { title: "Experiment 2: Micro-programmed Control Unit", pages: 4,
            drive: "https://drive.google.com/file/d/1OQSq3fOdZx1DvipFnhHIyl8fueufsoAq/view?usp=sharing",
            topics: "Simple microprogrammed control unit adding two 4-bit registers, in Logisim Evolution" },
          { title: "Experiment 3: Register Transfers and Arithmetic Operations Using EMU8086", pages: 3,
            drive: "https://drive.google.com/file/d/1Y75dKtW9jEBrkxtwGc1SBNsvsfvqDyPq/view?usp=sharing",
            topics: "Register transfer and arithmetic programs on the EMU8086 simulator" },
          { title: "Experiment 4: Addressing Modes (Immediate, Register, Direct, Indexed) in EMU8086", pages: 3,
            drive: "https://drive.google.com/file/d/13h1hC__aNaxzAXcElqQbw5yYlvnV-Ai8/view?usp=sharing",
            topics: "Programs demonstrating immediate, register, direct and indexed addressing on EMU8086" },
          { title: "Experiment 5: Subroutines Using CALL and RET in EMU8086", pages: 3,
            drive: "https://drive.google.com/file/d/1clyf7nVSVqUsZgw7jkwJqPDglGrPNnXk/view?usp=sharing",
            topics: "Assembly program implementing a subroutine with CALL and RET on EMU8086" },
          { title: "Experiment 6: Assembly Language Code to Compute A + B × (C − D)", pages: 4,
            drive: "https://drive.google.com/file/d/1I7VaviWBR0Cet4eKAdON7qtkioEAFA6d/view?usp=sharing",
            topics: "Evaluating A + B × (C − D) with the two-address instruction format on EMU8086" },
          { title: "Experiment 7: Assembly Language Code to Compute A + B × C", pages: 3,
            drive: "https://drive.google.com/file/d/1M5q9-RaW3HGtc6_bHXN46vPq3jA735gQ/view?usp=sharing",
            topics: "Evaluating A + B × C using different addressing modes on EMU8086" },
        ],
      },
    ],
  },
  {
    id: "de",
    img: "icon-de.webp",
    credit: { by: "RetroEditor", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:LED-7-Segment-Display.jpg" },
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
    img: "icon-rob.webp",
    credit: { by: "Dependability", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:ASEA_and_ABB_industrial_robots.jpg" },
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
