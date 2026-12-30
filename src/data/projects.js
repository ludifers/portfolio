export const projects = [
  {
    id: "warehouse-simulator",
    title: "Warehouse Simulator",
    image: "/projects/warehouse-simulator.png",
    imageFit: "screenshot",
    category: "SIMULATION",
    status: "COMPLETE",
    summary:
      "A C++ warehouse fleet simulator with autonomous robots, BFS and A* pathfinding, traffic coordination, and delivery performance tracking.",
    details:
      "Built with SFML 3, C++17, and CMake, the simulator supports up to twelve robots in a 30-by-20 warehouse grid, with configurable runs, route visualization, and a results dashboard.",
    problem:
      "Multiple warehouse robots must find routes through shared aisles, collect orders, and reach a common delivery station without overlapping. Congestion can reduce throughput or bring the fleet to a standstill.",
    solution:
      "Combine BFS and A* route planning with robot occupancy checks, rotating movement priority, configurable speeds, and gridlock detection. Track delivery throughput, movement, waits, and search performance throughout each run.",
    role:
      "Developed the simulation from a manually controlled robot prototype into a configurable autonomous fleet, adding pathfinding, traffic rules, visual controls, performance measurements, and results screens.",
    features: [
      "30-by-20 warehouse grid",
      "Configurable fleet of 1–12 robots",
      "BFS and A* pathfinding comparison",
      "Robot occupancy and collision checks",
      "Random pickups beside shelves",
      "Automatic pickup and delivery",
      "Configurable order targets and speeds",
      "Color-coded task locations",
      "Selected robot route visualization",
      "Manual Robot 1 controls",
      "Delivery station and fleet gridlock detection",
      "Live throughput and movement statistics",
      "Per-robot results dashboard",
    ],
    developmentProcess: {
      intro:
        "I started with a single keyboard-controlled robot and developed it into an autonomous fleet simulator. Along the way, I worked through dependency setup, movement timing, route planning, shared-space traffic, and performance tracking.",
      sections: [
        {
          title: "Getting the graphics prototype running",
          paragraphs: [
            "I started by downloading SFML from GitHub so I could draw the warehouse simulation in C++. During setup, the build tried to download an additional library called Mbed TLS. To get the graphics prototype running, I temporarily disabled audio and networking. Once the build succeeded, I launched a window displaying a green circle to confirm that rendering worked.",
          ],
        },
        {
          title: "Controlling movement with a clock",
          paragraphs: [
            "Next, I added a blue robot and connected its movement to the WASD keys. Initially, the robot moved too quickly because the program checked for keyboard input every frame. I added a clock-based delay so the robot could move one grid cell every 0.15 seconds, making its movement easier to control.",
          ],
        },
        {
          title: "Building the warehouse and delivery loop",
          paragraphs: [
            "I organized the warehouse into a grid with 30 columns and 20 rows, using 40-pixel cells. A two-dimensional array represented floors, walls, and shelves. Boundary walls defined the edges, while repeating shelf groups created storage areas with open aisles between them.",
            "Before allowing movement, I checked whether the destination was open floor. This prevented the robot from passing through walls or shelves. I then searched for open cells beside shelves and used them as possible random pickup locations.",
            "I added a fixed delivery station and a carrying state. Reaching a pickup automatically collected an order; reaching the station completed it, increased the order counter, and generated another pickup. Yellow pickup markers, a purple station, and window-title instructions made the task clear.",
          ],
        },
        {
          title: "Adding a configurable setup screen",
          paragraphs: [
            "After building the single-robot prototype, I added a setup screen for the fleet version. Users can choose one to twelve robots, an order target from 10 to 200, BFS or A* pathfinding, robot speed, and a gridlock timeout. Keyboard and mouse controls let users change these settings without editing the source code.",
            "I kept the clock-based movement system and made its interval configurable: 0.24 seconds per cell for slow movement, 0.16 for normal, and 0.09 for fast. Each interval triggers one simulation step while the window continues rendering at up to 60 frames per second.",
          ],
        },
        {
          title: "Expanding from one robot to a fleet",
          paragraphs: [
            "I created a robot structure to store each robot’s position, assigned pickup, carrying state, planned route, deliveries, steps, and waits. Each robot has its own color, numbered label, and starting position.",
            "Pickup markers have yellow centers surrounded by the assigned robot’s color. When assigning new pickups, the program avoids locations already assigned to other robots that are still collecting orders.",
          ],
        },
        {
          title: "Implementing BFS and A* pathfinding",
          paragraphs: [
            "I added automatic route planning so robots navigate to their pickups and then to the delivery station. Breadth-first search explores neighboring cells outward until it finds a route. A* prioritizes cells using the cost traveled so far and an estimate of the remaining distance.",
            "For A*, I used Manhattan distance, which adds the horizontal and vertical separation between two cells. This matches the grid’s up, down, left, and right movement rules. Both searches record how cells were reached, then reconstruct the route from the destination back to the starting point.",
          ],
        },
        {
          title: "Coordinating traffic in shared aisles",
          paragraphs: [
            "Multiple robots can block each other or compete for the delivery station. I added occupancy checks so each robot treats the other robots’ current positions as temporary obstacles. Before moving, it checks that its next cell is unoccupied, and it recalculates its route each simulation step to respond to changing traffic.",
            "I also rotate the order in which robots receive their movement turns, avoiding giving the same robot first access every time. These rules prevent overlapping positions while still allowing congestion and deadlock scenarios to occur.",
          ],
        },
        {
          title: "Measuring pathfinding performance",
          paragraphs: [
            "For each autonomous routing decision, I run both BFS and A* against the same warehouse and robot-position snapshot. The selected algorithm determines which route the robot follows.",
            "I record explored nodes and search duration in microseconds. Average node counts appear during the simulation, while the results screen also shows average search timings. This lets users examine how much work each algorithm performs under the same immediate conditions.",
          ],
        },
        {
          title: "Visualizing routes and keeping manual controls",
          paragraphs: [
            "I added dots showing the selected robot’s planned route, with Tab cycling through the fleet. Pressing M switches Robot 1 between autonomous movement and WASD control while the other robots continue operating automatically.",
            "Manual movement follows the same wall, shelf, and robot collision rules. This makes it possible to interact with the fleet and deliberately create traffic problems for testing.",
          ],
        },
        {
          title: "Detecting gridlock",
          paragraphs: [
            "I added checks for an autonomous fleet that cannot move for the selected timeout of 6, 12, or 20 simulated seconds. When that happens, the run ends with a fleet deadlock message.",
            "I also check for manually controlled Robot 1 occupying the delivery station while loaded robots wait nearby. If that blockage lasts for the selected timeout, the simulator reports delivery station gridlock. If Robot 1 is on the station and all accessible neighboring cells remain occupied for approximately 1.5 simulated seconds, it reports that the robot is trapped.",
          ],
        },
        {
          title: "Tracking fleet and individual performance",
          paragraphs: [
            "I expanded the order counter into a live dashboard showing completed orders, simulated time, orders per minute, total cells traveled, and blocked or waiting events. Simulated time is calculated from the number of simulation steps and the selected movement interval.",
            "The utilization measure divides successful movements by successful movements plus recorded waits. Each robot separately tracks deliveries, steps, and waits so users can compare individual contributions as well as overall fleet activity.",
          ],
        },
        {
          title: "Finishing with controls and a results screen",
          paragraphs: [
            "I organized the application into setup, simulation, and results screens. Users can pause, switch between BFS and A*, restart, or exit. A run ends when the order target is reached or a defined gridlock condition is detected.",
            "The results screen explains why the run ended and presents fleet statistics, algorithm measurements, and a per-robot breakdown. Users can run again with the same setup or return to the menu to explore different conditions.",
          ],
        },
      ],
    },
    stack: ["C++17", "SFML 3", "CMake", "BFS", "A*", "Simulation"],
    links: {
      github: "https://github.com/ludifers/Warehouse",
      demo: "",
    },
  },
  {
    id: "deadmans-tale",
    title: "Deadman's Tale",
    category: "GAME_DEVELOPMENT",
    status: "COMPLETE",
    summary:
      "A pirate adventure game developed in Unity with exploration, combat, progression, multiplayer systems, and a custom user interface.",
    image: "/projects/deadmans-tale.png",
    imageFit: "featured-banner",
    imagePosition: "object-[center_46%]",
    details:
      "A completed Unity game project focused on creating a clear player experience across objectives, progression, feedback, and interface systems.",
    problem:
      "The game needed a clear player experience that connected exploration, combat, objectives, level progression, and interface systems without overwhelming the player.",
    solution:
      "Develop a structured gameplay flow using environmental guidance, level progression, interactive prompts, responsive UI, combat feedback, and systems that communicate objectives and player status.",
    role:
      "I worked on the game's user interface, level-design elements, player feedback systems, progression flow, audio integration, and several gameplay systems while collaborating with the development team through Git and Unity.",
    features: [
      "Level selection and progression",
      "Environmental tutorials",
      "Player wayfinding",
      "Pause menu",
      "Hotbar and inventory UI",
      "Damage feedback",
      "Death screen",
      "Level-completion system",
      "Boss-defeat sequence",
      "Audio and sound effects",
      "Multiplayer interface elements",
      "Interactive prompts",
    ],
    stack: [
      "Unity",
      "C#",
      "Git",
      "UI Design",
      "Game Development",
      "Level Design",
    ],
    links: {
      github: "https://github.com/ludifers/deadmans-tale",
      demo: "",
    },
  },
  {
    id: "two-trials",
    title: "Two Trials",
    category: "GAME_DEVELOPMENT",
    status: "COMPLETE",
    summary:
      "A playable Roblox demo experience published as a compact game project for testing mechanics, pacing, and player flow.",
    details:
      "A Roblox-hosted demo that can be opened and played directly from the portfolio through the live experience page.",
    problem:
      "A demo game needs to communicate its core idea quickly while giving players a clear path into the experience without extra setup.",
    solution:
      "Build and publish a focused Roblox experience that lets players enter the demo directly, try the gameplay, and evaluate the project in its playable form.",
    role:
      "Designed and built the Roblox demo experience, then published it so it can be shared and tested through Roblox.",
    features: [
      "Playable Roblox experience",
      "Browser-accessible demo page",
      "Rapid gameplay prototyping",
      "Player-flow testing",
      "Published experience link",
    ],
    stack: ["Roblox Studio", "Lua", "Game Development", "Level Design"],
    links: {
      github: "",
      demo: "https://www.roblox.com/games/129945563747187/Two-Trials",
    },
  },
  {
    id: "energy-floor-tile",
    title: "Energy Floor Tile",
    category: "SUSTAINABLE_SYSTEMS",
    status: "PLANNED",
    summary:
      "A prototype floor system that explores how everyday pedestrian movement can be converted into measurable electrical energy.",
    details:
      "A planned sustainable systems prototype focused on footstep energy generation, measurement, and visible feedback.",
    problem:
      "People generate mechanical energy every time they walk through buildings and public spaces, but most of that energy is unused.",
    solution:
      "Design a floor tile that converts the force of a person's step into electrical energy and provides feedback showing how much energy was generated.",
    role:
      "Design the tile and mechanical system, create the prototype, integrate the electronics, and develop the system used to measure and display generated energy.",
    features: [
      "Step-powered energy generation",
      "Voltage and current monitoring",
      "Energy-per-step measurement",
      "Step counter",
      "Live energy display",
      "Microcontroller control",
    ],
    stack: ["CAD", "ESP32", "Electronics", "Prototyping", "Sustainable Design"],
    links: {
      github: "",
      demo: "",
    },
  },
  {
    id: "food-finder",
    title: "Food Finder App",
    category: "WEB_SYSTEMS",
    status: "COMPLETE",
    summary:
      "A completed restaurant discovery app prototype built to explore how users could find food by budget, distance, cravings, and vibe.",
    image: "/projects/food-finder.png",
    details:
      "Built as a front-end skeleton and product-flow prototype rather than a deployed website, with the code available on GitHub.",
    problem:
      "People often spend too much time deciding where to eat when they are balancing budget, distance, cravings, and the kind of place they feel like visiting.",
    solution:
      "Create a React-based app structure that organizes restaurant discovery around practical filters and softer preferences like cravings and vibe.",
    role:
      "Planned the product flow, structured the filtering concept, designed the interface direction, and built the foundation for the React codebase.",
    features: [
      "Budget and distance filtering",
      "Craving and vibe-based discovery",
      "Restaurant result cards",
      "React app structure",
      "Prototype user flow",
      "GitHub code archive",
    ],
    stack: ["React", "JavaScript", "MySQL", "UI Design", "Vite"],
    links: {
      github: "https://github.com/ludifers/food-finder",
      demo: "",
    },
  },
  {
    id: "contact-manager",
    title: "Contact Manager",
    category: "FULL_STACK_WEB",
    status: "COMPLETE",
    summary:
      "A full-stack contact manager where users can register, log in, and manage a personal address book with searchable contact records.",
    image: "/projects/contact-manager.png",
    imageFit: "soft-cover",
    details:
      "Built for COP4331 as a small team project with static HTML/CSS/JavaScript screens, PHP API endpoints, and a MySQL database.",
    problem:
      "Users need a simple way to store, search, update, and remove contact information while keeping each person's contact list tied to their own account.",
    solution:
      "Create a web-based contact manager with account registration, login, cookie-based session state, JSON API calls, and CRUD operations backed by MySQL.",
    role:
      "Contributed to the frontend and backend integration by working on the user flow, contact-management screens, JavaScript API calls, and PHP endpoint behavior.",
    features: [
      "User registration and login",
      "Password hashing",
      "Contact search",
      "Show-all contacts toggle",
      "Add contact form",
      "Edit contact workflow",
      "Delete contact action",
      "PHP JSON API endpoints",
      "MySQL-backed data",
    ],
    stack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    links: {
      github: "https://github.com/ludifers/contact-manager",
      demo: "",
    },
  },
  {
    id: "outlookai-template",
    title: "OutlookAI Template",
    category: "AI_TOOLS",
    status: "COMPLETE",
    summary:
      "A public Outlook add-in template that helps developers build their own AI email assistant without using my private backend or API key.",
    image: "/projects/outlookai-template.png",
    imageFit: "logo",
    details:
      "A reusable skeleton of my OutlookAI add-in with placeholder frontend and backend URLs, a sample Express/OpenAI backend, production build support, and step-by-step setup instructions.",
    problem:
      "Using AI while replying to email can be inconvenient when you have to switch tabs, copy email context into a separate tool, bring the response back into Outlook, and keep the original thread intact.",
    solution:
      "Publish a sanitized template repo that keeps the Outlook add-in structure intact while requiring each user to bring their own OpenAI API key, backend deployment, and hosting domain.",
    role:
      "Converted the private working add-in into a public-safe template by replacing personal service URLs with placeholders, adding setup documentation, preserving Outlook compose functionality, and validating the manifest/build flow.",
    features: [
      "Outlook Mail add-in manifest",
      "Message compose task pane",
      "Generate Reply flow",
      "Apply Instruction flow",
      "Insert Into Outlook action",
      "Express backend example",
      "OpenAI API environment setup",
      "Production manifest generation",
      "Step-by-step README",
    ],
    stack: ["Office.js", "JavaScript", "Webpack", "Node.js", "Express", "OpenAI"],
    links: {
      github: "https://github.com/ludifers/OutlookAI-Template",
      demo: "",
    },
  },
  {
    id: "studyrewards",
    title: "StudyRewards",
    category: "FULL_STACK_WEB",
    status: "COMPLETE",
    summary:
      "A full-stack study platform where users create flashcard sets, take quizzes, earn points, and unlock reward themes while studying.",
    details:
      "Built for COP4331 as a team large project with a React/TypeScript frontend, Express API, MongoDB models, authentication flows, rewards logic, and a companion Flutter mobile app.",
    problem:
      "Students need a study tool that keeps review organized and gives them extra motivation to come back, practice, and track progress over time.",
    solution:
      "Create a learning app that combines study sets, flashcards, quizzes, login and email flows, points, streaks, reward history, and unlockable visual themes in one connected experience.",
    role:
      "I worked on the frontend side of the large project, building user-facing screens, shaping the study flow, and connecting the flashcard, quiz, dashboard, authentication, and rewards interfaces to the rest of the app.",
    features: [
      "User login and registration",
      "Email verification and password reset",
      "Study set dashboard",
      "Flashcard review flow",
      "Quiz generation from cards",
      "Points and streak rewards",
      "Unlockable theme store",
      "Reward history",
      "Express API routes",
      "MongoDB data models",
      "Flutter mobile companion app",
    ],
    stack: [
      "React",
      "TypeScript",
      "Express",
      "REST APIs",
      "MongoDB",
      "Mongoose",
      "Flutter",
      "Vite",
    ],
    links: {
      github: "https://github.com/ludifers/studyrewards",
      demo: "",
    },
  },
  {
    id: "projection-mapping-installation",
    title: "Projection Mapping Installation",
    category: "INTERACTIVE_MEDIA",
    status: "PLANNED",
    summary:
      "An interactive installation that combines physical design, projected animation, and sensors to transform a static surface into a responsive environment.",
    details:
      "A planned interactive media installation using projection mapping, sensor input, animation, and a custom physical surface.",
    problem:
      "Physical walls and installations are normally static and provide little visual interaction with the people experiencing them.",
    solution:
      "Create a designed physical surface that uses projection mapping and sensors to change its appearance based on movement, touch, or proximity.",
    role:
      "Design the installation, model the projection surface, create the visual animations, and develop the hardware and software that connect user interaction to the projected environment.",
    features: [
      "Projection-mapped animation",
      "Motion and proximity detection",
      "Interactive visuals",
      "Custom physical surface",
      "Real-time responses",
      "Optional sound interaction",
    ],
    stack: [
      "Blender",
      "Projection Mapping",
      "Sensors",
      "Animation",
      "Raspberry Pi",
    ],
    links: {
      github: "",
      demo: "",
    },
  },
  {
    id: "interactive-desktop-aquarium",
    title: "Interactive Desktop Aquarium",
    category: "EMBEDDED_SYSTEMS",
    status: "IN_PROGRESS",
    image: "/projects/interactive-desktop-aquarium-octopus.png",
    hoverImage: "/projects/aquarium.gif",
    imageAlt: "Purple pixel-art octopus with cyan highlights",
    imageFit: "contain",
    summary:
      "An ESP32-S3 desktop aquarium prototype with a TFT display, an ambient light sensor, and a custom enclosure.",
    details:
      "I’m building an interactive desktop aquarium as a personal embedded hardware project.",
    problem:
      "The project brings a display, a light sensor, and a controller together in a compact desktop enclosure.",
    solution:
      "I’m pairing an ESP32-S3 with a TFT display and ambient light sensor, and designing a 3D-printable enclosure in Autodesk Fusion.",
    role:
      "I’m assembling the electronics, checking connections with a multimeter, testing with a bench power supply, and designing the enclosure.",
    features: [
      "ESP32-S3, TFT display, and ambient light sensing",
      "Soldered electronics assembly and bench testing",
      "3D-printable enclosure with component mounting and cable management",
    ],
    stack: ["ESP32-S3", "TFT Display", "Autodesk Fusion", "Electronics Assembly"],
    links: {
      github: "",
      demo: "",
    },
  },
  {
    id: "navi-smart-wheelchair",
    title: "N.A.V.I. Smart Wheelchair",
    category: "EMBEDDED_SYSTEMS",
    status: "COMPLETE",
    summary:
      "A joystick-controlled powered wheelchair prototype that combines computer vision, distance sensing, and embedded safety controls.",
    image: "/projects/navi-smart-wheelchair.webp",
    imageAlt: "Front view of the N.A.V.I. prototype with its joystick, display, and wiring",
    imageFit: "portrait",
    imagePosition: "object-[center_10%]",
    details:
      "N.A.V.I. was built as a UCF computer and electrical engineering senior design project. A Raspberry Pi 5 handled computer vision and the user interface, while an ESP32 handled joystick input, local sensor checks, and safety overrides.",
    problem:
      "We wanted to add obstacle awareness to a powered wheelchair while preserving manual joystick control and allowing the embedded controller to respond if communication with the vision computer was lost.",
    solution:
      "We used the Raspberry Pi for camera processing and sent a safety flag to the ESP32 over USB-to-UART. The ESP32 handled the emergency stop, communication watchdog, ultrasonic checks, and tilt monitoring. Steering remained under joystick control in the final prototype.",
    futureWork:
      "With more time, we would add machine learning so the wheelchair could detect objects and identify what they are, rather than only sensing that something is in the way.",
    systemDesign: {
      paths: [
        {
          title: "Sensing and safety",
          nodes: [
            { title: "Camera and ToF sensor", description: "Video and distance readings" },
            { title: "Raspberry Pi 5", description: "Processes camera and distance data, runs the display, and sends a safety flag over USB-to-UART." },
            { title: "ESP32", description: "Reads the safety flag, emergency stop, ultrasonic sensors, and tilt sensor. Controls the relay cutoff." },
          ],
        },
        {
          title: "Manual steering",
          nodes: [
            { title: "Joystick", description: "The rider steers manually." },
            { title: "Relay cutoff", description: "The ESP32 can interrupt joystick control." },
            { title: "Wheelchair controls", description: "Receive joystick input when the cutoff is inactive." },
          ],
        },
      ],
      diagrams: [
        {
          title: "Raspberry Pi Software Flow",
          image: "/projects/navi-raspberry-pi-flow.png",
          alt: "Flowchart of Raspberry Pi startup, display inputs, hazard checks, and safety flag updates",
        },
        {
          title: "ESP32 Safety Control Flow",
          image: "/projects/navi-esp32-safety-flow.png",
          alt: "Flowchart of ESP32 checks for emergency stop, communication loss, hazards, obstacles, and tilt before commanding the relays",
        },
      ],
    },
    role:
      "I worked on the software architecture, vision integration, wiring plan, and prototype testing. I also presented how the Raspberry Pi and ESP32 communicated and how the ESP32 handled safety overrides.",
    keyResults: [
      { label: "Red-object detection", value: "100%", note: "11 of 11 trials (target ≥95%)" },
      { label: "ToF distance accuracy", value: "±0.5%", note: "Cutoff at 1,533–1,537 mm (target ±5%)" },
      { label: "Emergency stop halt", value: "≤10 ms", note: "Target ≤500 ms" },
    ],
    prototypeTesting: {
      criticalResults: [
        {
          title: "Webcam red detection accuracy",
          target: "≥95%",
          result: "Detected the red object in 11 of 11 trials (100%).",
          outcome: "Pass",
        },
        {
          title: "ToF distance detection accuracy",
          target: "±5%",
          result: "Cutoff triggered at 1,533–1,537 mm (−0.5% to −0.2%).",
          outcome: "Pass",
        },
        {
          title: "Emergency stop response",
          target: "≤500 ms",
          result: "The relays opened during the E-stop interrupt. The ESP32 confirmed halt in ≤10 ms.",
          outcome: "Pass",
        },
      ],
      overallResults: [
        {
          title: "Emergency stop button",
          trials: 10,
          rearm: "100%",
          cut: "100%",
          confirmation: "Handled on the ESP32. Halt confirmed in ≤10 ms.",
          notes: "Relays opened during the interrupt.",
        },
        {
          title: "Red object (webcam)",
          trials: 11,
          rearm: "100%",
          cut: "100%",
          confirmation: "16–75 ms, mean 51 ms",
          notes: "0.5 s clear hold before re-arm.",
        },
        {
          title: "ToF (moving object)",
          trials: 4,
          rearm: "100%",
          cut: "100%",
          confirmation: "35–82 ms, mean 62 ms",
          notes: "Triggered at 1,533–1,537 mm.",
        },
        {
          title: "ToF (stationary object)",
          trials: 10,
          rearm: "100%",
          cut: "100%",
          confirmation: "13–75 ms, mean 53 ms",
        },
        {
          title: "Tilt (IMU)",
          trials: 5,
          rearm: "100%",
          cut: "100%",
          confirmation: "Handled on the ESP32.",
          notes: "±15° from the measured level.",
        },
      ],
    },
    stack: ["Raspberry Pi 5", "ESP32", "Python", "OpenCV", "UART"],
    links: {
      github: "https://github.com/willjucf/NAVI",
      demo: "https://www.youtube.com/watch?v=WfCmjrXcVtw",
      demoLabel: "Watch Senior Design Demo ↗",
    },
  },
  {
    id: "nova-outdoor-light",
    title: "Novas Outdoor Light",
    image: "/projects/lamp-wall-down.svg",
    imageAlt: "A corner lamp shining a warm beam onto a front door’s keyhole and handle",
    imagePosition: "outdoor-light",
    category: "POWER_ELECTRONICS",
    status: "IN_PROGRESS",
    showOnHomepage: false,
    summary:
      "A rechargeable light designed to illuminate my front door when someone approaches after dark, without permanent wiring.",
    details:
      "Novas Outdoor Light is a rechargeable, motion-activated lighting system designed to illuminate my front door entrance at night. The project involves developing a custom PCB, designing the power circuitry, integrating sensors, and creating a 3D-printed enclosure.",
    role:
      "Independent hardware and embedded systems development, including component selection, circuit design, power calculations, PCB design, firmware development, and mechanical design.",
    problem:
      "When returning home at night, insufficient lighting around my front door makes it difficult to locate the keyhole and unlock the door. I wanted an automatic lighting solution that could operate without permanent electrical wiring or frequent recharging.",
    solution:
      "I’m developing a rechargeable outdoor light that uses motion detection and ambient light sensing to automatically illuminate the entrance when someone approaches after dark. The system is designed to minimize standby power consumption and target approximately one month of operation between charges.",
    requirements: [
      "Brightness target of 200 lumens",
      "Motion-activated illumination",
      "Nighttime-only operation based on ambient light",
      "Runtime target of approximately 30 days between charges",
      "USB-C rechargeable battery",
      "Standalone ESP32",
      "Custom PCB",
      "3D-printed enclosure",
      "Installation beneath a covered entrance",
    ],
    systemDesign: {
      paths: [
        {
          title: "Power path",
          nodes: [
            { title: "USB-C charging", description: "Recharge the battery between uses." },
            { title: "Battery", description: "Power the light without permanent wiring." },
            { title: "Power circuitry", description: "Drive the LED and supply the ESP32 and sensors." },
          ],
        },
        {
          title: "Lighting control",
          nodes: [
            { title: "Motion and ambient light", description: "Detect an approach and check whether it’s dark." },
            { title: "Standalone ESP32", description: "Activate the light only when both conditions are met." },
            { title: "LED lighting", description: "Illuminate the entrance and keyhole." },
          ],
        },
      ],
    },
    engineeringSections: [
      {
        title: "Component Selection",
        text: "I’m comparing LED datasheets to estimate the drive current needed for the 200-lumen target. For the motion and ambient light sensors, I’m weighing standby current against the ability to detect an approach and distinguish daylight from darkness under the covered entrance.",
      },
      {
        title: "Electrical Design & Calculations",
        text: "I’ll compare the battery’s operating voltage range with the LED’s forward voltage at the intended current to evaluate driver options. The custom PCB also needs USB-C charging circuitry and a regulated supply for the ESP32 and sensors.",
        pending: ["Circuit schematic", "Driver and regulator calculations", "Custom PCB renders"],
      },
      {
        title: "Power Consumption & Battery Life",
        text: "To assess the 30-day target, I’ll estimate daily energy use from standby current, the number of nighttime activations, and how long the light stays on each time. I’ll compare that budget with usable battery capacity, accounting for conversion losses.",
        pending: ["Power budget and battery life calculations"],
      },
      {
        title: "Mechanical Design",
        text: "I plan to model the 3D-printed enclosure in Fusion 360 for mounting beneath the covered entrance. The layout needs to direct light toward the lock, keep the sensors unobstructed, and leave the USB-C port accessible for charging.",
        pending: ["Enclosure CAD models"],
      },
      {
        title: "Development Progress",
        text: "I’ve established the initial requirements and system architecture. I’m now selecting components and designing the electrical circuits. Light output and time between charges still need to be verified on a prototype.",
        pending: ["Prototype photographs"],
      },
    ],
    stack: ["ESP32", "Power Electronics", "LED Driver", "Battery Management", "PCB Design", "Embedded Systems", "Fusion 360"],
    links: {},
  },
].sort((a, b) => a.title.localeCompare(b.title))

export const ledgerProjects = [
  "navi-smart-wheelchair",
  "interactive-desktop-aquarium",
  "nova-outdoor-light",
  "deadmans-tale",
].map((id) => projects.find((project) => project.id === id))

export const homepageProjects = ledgerProjects.filter((project) => project.showOnHomepage !== false)
