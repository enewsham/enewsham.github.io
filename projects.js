/* =====================================================================
   PROJECT CONTENT — edit this one file and both pages update.

   Fields (anything left out or set to "" is simply skipped on the project page):
     cover      "spruce/img1.png"   cover for the grid and project page (path from the site root)
     coverPos   "left center"       which part to keep when the cover is cropped
     coverFit   "contain"           show a logo whole on coverBg instead of cropping it
     coverText  "Strong\nTogether3D"  no image yet? show this text on coverBg (coverInk = text color)
     gallery    [{ src: "spruce/sketch.png", caption: "Early sketch" }, ...]   slideshow in the Process section
                add  bg: "#FFFFFF"  to an image with a transparent background
                add  pixel: true    to small pixel art so it scales up crisp instead of blurry
     video      one link, or a list:  [{ src: "https://youtu.be/ID", caption: "Trailer" }, ...]
                normal YouTube/Vimeo links work (no need for the embed link),
                and so do video files in the repo, e.g.  src: "my-project/clip.mp4"
     highlights a list ["...", "..."] (a single "..." also works)
     team       [["Name", "What they did"], ...]   shown in Credits
     cats       drive the filter chips on the home page
     tags       shown on cards and the project page (keep to two)
   Text in [brackets] is a placeholder for you to replace.
   ===================================================================== */
const PROJECTS = [
  /* Anemoia is featured first, then the rest are newest first. This order sets the home page grid AND the Next/Previous links on project pages. */

     // ----- ANEMOIA ----------------------------------------------------------------------------------------------------------------------------------

  { id: "anemoia", title: "Anemoia", year: "2026", kind: "Team project", context: "English Capstone",
    cover: "img/anemoia/cover/anemoia-cover.png", coverPos: "left center",
    roleShort: "Project Manager, Narrative Designer, Lead Artist", duration: "One Semester",
    tags: ["VR", "Narrative design", "Unity"], cats: ["VR", "Narrative", "Games"], lobes: 9,
    summary: "A VR narrative for Meta Quest 2 about a transgender student coming back home from college and stepping into the objects of a childhood they never felt present in.",
    overview: "Anemoia is a virtual reality game for the Meta Quest 2, built in Unity, about a queer student returning home from college for break. The player examines objects in their childhood bedroom and steps into them, triggering flashback minigames that gradually reveal the protagonist's experiences with queerness and family. The title comes from The Dictionary of Obscure Sorrows, where anemoia means nostalgia for a time you never experienced.",
    challenge: "Can VR create emotions, empathy, and an understanding of queer stories where other mediums struggle? The game explores gender, memory, family trauma, and survival through a childhood the protagonist lived but never felt present in.",
    role: "As project manager, I led the team through the capstone, pacing our work, keeping communication going, and guiding decisions we made as a group. I also designed the narrative and created the character, environment, and object concept art and the storyboards for the opening sequence.",
    highlights: [
      "Led the pivot from our original horror concept, The Heart, to Anemoia",
      "Reworked the game from a walking simulator into interactive minigames based on classmate playtesting",
      "Designed the King Arthur sword-in-the-stone scene and the photograph scene",
      "Created the character, environment, and object concept art and storyboarded the opening sequence",
      "Released a playable build on SideQuest"
    ],
    process: "We started with research into VR immersion, spatial audio, walking simulators, the relationship between players and their avatars, and transgender representation in games. From rough sketches and concept art, we built the basics in Unity. Playtesting in class workshops showed that players responded most to physical interaction, especially a scene where they swing a sword, so we turned each object in the bedroom into its own minigame.",
    myWork: [
      { src: "anemoia-design/images/mm.png", caption: "Finished concept art" },
      { src: "anemoia-design/images/refMC-outfit1.png", caption: "Main character outfit reference" },
      { src: "anemoia-design/images/3.jpg", caption: "Early concept art for the main character's bedroom" },
      { src: "anemoia-design/images/BookObjectPng.png", caption: "The medieval town where the King Arthur story takes place" },
      { src: "anemoia-design/images/objectsSketches-book.png", caption: "Concept art for the book object" },
      { src: "anemoia-design/images/objectsSketches-photograph.png", caption: "Concept art for the photograph object" },
      { src: "anemoia-design/images/START.jpg", caption: "Early main menu design" }
    ],
    gallery: [
      { src: "anemoia-design/images/early1.png", caption: "Early Unity build" },
      { src: "anemoia-design/images/early2.png", caption: "Early Unity build" },
      { src: "anemoia-design/images/bdsc.png", caption: "Unity development screenshot" },
      { src: "anemoia-design/images/Screenshot%202026-04-27%20173716.png", caption: "Unity development screenshot, April 27" }
    ],
    video: "",
    outcome: "The final capstone build moves between scenes, starting in the bedroom. Each object opens a playable scene where the player explores and completes a task. It's a finished foundation for continued development.",
    reflection: "This was my first time as a project manager. It taught me what structure helps me work better as both a designer and a leader: how to pace work, communicate, and make decisions for and as a group.",
    tools: ["Unity", "Meta VR Toolkit", "GitHub", "Visual Studio Code", "Meta Quest 2", "SideQuest"],
    links: [
      { href: "anemoia-design/index.html", label: "Read the full design narrative" },
      { href: "https://sidequestvr.com/app/55470", label: "Play on SideQuest" },
      { href: "https://github.com/CaleMoore28/TheHeart", label: "GitHub repo" }
    ] },
    

     // ----- SCI CAPSTONE ----------------------------------------------------------------------------------------------------------------------------------

  { id: "strongtogether3d", title: "Strong Together", year: "2026", kind: "Team project", context: "SCI Capstone",
    cover: "strong-together-3D-project/3d/hospitalRoomCreation.png",
    coverText: "Strong\nTogether3D", coverBg: "#2A3A52", coverInk: "#E3F1EE",
    roleShort: "Narrative Design, Level Design, Asset Direction", duration: "One Semester",
    tags: ["3D", "Unity"], cats: ["Games", "3D", "Unity", "Narrative"], lobes: 6,
    summary: "SCI Capstone and multidisciplinary research project between the Pitt School of Nursing and School of Computer Science to help cancer patients develop better self advocacy skills. Utilizes AI chatbot API to simulate conversation between the player and NPCs.",
    overview: [
      "Strong Together (or StrongTogether3D) is a work-in-progress game built in collaboration with staff from Pitt's School of Nursing. The player moves through a hospital (a lobby, hallways, a doctor's office, a patient room, a pharmacy, and a social worker's office) and practices navigating situations cancer patients commonly face during treatment. This is simulated through the use of an AI Chatbot API."
    ],
    challenge: "",
    highlights: [
      "Built the hospital rooms using purchased Unity assets as a foundation",
      "Chose the first set of Unity assets the team bought, then fixed imported models whose materials and textures didn't carry over",
      "Built the introduction scene where the player meets with a social worker",
      "Made progress on an in-game phone with a lock screen, home screen, and dialer, the start of a MyChart-style app for checking appointments",
      "Rebuilt every room as a 2D side-scrolling demo",
      "Participated in weekly team meetings"
    ],
    process: [
      "Most rooms started from purchased asset packs. The packs saved time and helped get an initial idea for designing the hospital rooms. The whole team worked through their own forks of the project on GitHub. While they worked on face syncing with NPCs, writing scripts, and programming the AI chat bot, I spent my time working within the Unity project designing the scenes. Using the list of purchased Unity assets I had curated, I had a good foundation for the initial base for scenes. I drafted out layouts for rooms based on these assets. After this, I redesigned the rooms to fit better, make sense within the bounds of how they are connected together, and to fit a more visually cohesive theme.",
      "One part that I made some progress on but ultimately did not finish in time was an in-game phone system. This was meant to allow the player (patient) to simulate interacting with a MyChart style Health application.",
      "Alongside the 3D game, we wanted to test out a 2D version, to judge if we wanted to continue the project as a 3D game or not. This was due to feedback about the possibility for 3D causing an uncanny feeling for players. I converted the 3D project to a 2D side-scrolling version. This was done through placing an orthographic camera beside each room and recording it with Unity's Recorder, which essentially creates screenshots of the 3D rooms, turning them into flat backgrounds that still match the intended scenes. The images below are the 2D conversions of the scenes that I created."
    ],
    myWork: [
      { src: "strong-together-3D-project/3d/creatingLobby.png", caption: "The lobby's reception desk and waiting area, in the Unity editor" },
      { src: "strong-together-3D-project/3d/hospitalRoomCreation.png", caption: "The patient room" },
      { src: "strong-together-3D-project/3d/pharmacycreation.png", caption: "The pharmacy, with the pharmacist behind the counter" },
      { src: "strong-together-3D-project/3d/3rdpersonSOCIALWORKERPOV.png", caption: "The social worker's office" },
      { src: "strong-together-3D-project/3d/socialworkerofficePOV.png", caption: "The social worker's office from the player's view" },
      { src: "strong-together-3D-project/3d/phonesystemWIP.png", caption: "In-game phone: lock screen" },
      { src: "strong-together-3D-project/3d/phonesystemWIP-home.png", caption: "In-game phone: home screen" },
      { src: "strong-together-3D-project/3d/phonesysWIP-dialing.png", caption: "In-game phone: dialer" }
    ],
    gallery: [
      { src: "strong-together-3D-project/2d/LOBBY-SIDE-2D.png", caption: "2D demo: the lobby" },
      { src: "strong-together-3D-project/2d/hallway/2D-HALL-LOBBYDOOR-SIDE.png", caption: "2D demo: the hallway outside the lobby" },
      { src: "strong-together-3D-project/2d/2D-DROFFICE-SIDE.png", caption: "2D demo: the doctor's office" },
      { src: "strong-together-3D-project/2d/2D-HOSROOM-SIDE.png", caption: "2D demo: the patient room" },
      { src: "strong-together-3D-project/2d/2D-PHARMACY-SIDE.png", caption: "2D demo: the pharmacy" },
      { src: "strong-together-3D-project/2d/2D-SOCIALWORKER-SIDE.png", caption: "2D demo: the social worker's office" }
    ],
    video: "",
    reflection: "Before this project, I had little experience within the realm of multidisciplinary work, and had never worked on a research project team before either. This project ultimately taught me how valuable it is for each team member to come at a project from their own diverse perspectives and set of skills.",
    tools: ["Unity", "GitHub"], links: [] },

     // ----- NINE TO FIVE ----------------------------------------------------------------------------------------------------------------------------------

  { id: "ninetofive", title: "Nine to Five", year: "2026", kind: "Team project", context: "2026 Games 4 Social Impact Game Jam",
    cover: "nine-to-five/Q0Bjte.png",
    coverText: "Nine\nto Five", coverBg: "#2A3A52", coverInk: "#E3F1EE",
    roleShort: "Level Designer, Asset Direction", duration: "48 Hours",
    tags: ["Unity", "3D"], cats: ["Games", "Unity", "3D"], lobes: 7,
    summary: "A 3D game made in 48 hours for the 2026 Games 4 Social Impact Game Jam. You play as a 'Jamazon' worker with three minutes to pack and ship a minimum of 30 orders.",
    overview: [
      "Nine to Five puts the player on their first shift as a Jamazon warehouse employee. The player packs each customer's items into a box, stacks the boxes on a dolly, and wheels them out to the delivery truck. The quota is 30 boxes, and the whole shift lasts three minutes.",
      "The jam's theme was \"dolly.\" We used it two ways: the hand truck the player hauls boxes with, and Dolly Parton, whose song \"9 to 5\" gave the game its name."
    ],
    challenge: "Games 4 Social Impact asks for games about real issues, and ours is about the pressure of warehouse quotas. The shift timer and the box count stay at the top of the screen the entire time. Hitting 30 boxes in three minutes means rushing every order, and we wanted the player to feel how little room that leaves.",
    role: "I helped come up with the concept, then built the warehouse level in Unity and set the game's look, including the shader, the HUD, and the main menu.",
    highlights: [
      "Designed and built the whole level, from the shelving and packing tables to the loading dock and the yard where the truck waits",
      "Chose and placed the 3D assets that fill the warehouse",
      "Applied a low-poly shader across the game so every asset shares one style",
      "Designed the HUD, with the shift timer and box count that stay on screen all shift",
      "Designed the main menu, with the title art over a view of the warehouse yard"
    ],
    process: [ "We started from the theme and built the idea out from Dolly Parton's song: a nine-to-five job where you use a dolly because you are a factory / warehouse employee. The gameplay loop consists of packing an order, loading it onto the dolly, and delivering it to the truck until three minutes is up and the clock runs out.",
    "We brainstormed this concept relatively quickly after discovering the theme for the game jam, allowing us to get to work as soon as possible. Keeping scope in mind, we set out to make a single shift playable to keep the project doable.",
    "We ran into quite a few bumps on the road through the game jam process, especially in regards to programming and GitHub merge problems. Luckily these were overcome by the time of submission, and our finished project is completely playable with little to no bugs."
    ],
    gallery: [
      { src: "nine-to-five/Q0Bjte.png", caption: "Main menu" },
      { src: "nine-to-five/EZ77qn.png", caption: "The delivery truck waiting in the yard outside the warehouse" },
      { src: "nine-to-five/2HcZJY.png", caption: "Packing an order, with the shift timer and box count at the top of the screen" },
      { src: "nine-to-five/vts97q.png", caption: "The warehouse floor, with the dolly in front and the truck past the loading door" },
      { src: "nine-to-five/nineToFiveTitle.png", caption: "Title art", bg: "#2A3A52" }
    ],
    video: [{ src: "https://youtu.be/JteiiFaTx_g", caption: "Gameplay" }],
    reflection: "",
    tools: ["Unity", "GitHub", "Blender", "Visual Studio Code"],
    links: [
      { href: "https://sonicdrives.itch.io/nine-to-five", label: "Play on itch.io" }
    ] },

    // ----- SPRUCE ----------------------------------------------------------------------------------------------------------------------------------

  { id: "spruce", title: "Spruce", year: "2026", kind: "Team project", context: "Pitt Design Jam 2026",
    cover: "spruce/applogo1.png", coverFit: "contain", coverBg: "#243F2E",
    roleShort: "Designer", duration: "One Week",
    tags: ["Physical design", "UX"], cats: ["Physical", "UX"], lobes: 5,
    summary: "Winner of Best All-Around Project at the 2026 Pitt Design Jam. A connectable playground tower that adds amenities like charging, plus an app that helps local families meet.",
    overview: [
      "The 2026 Pitt Design Jam gave every team the same theme, playgrounds, and a set of personas to design for. Our answer was Spruce: playground modules built around a central tower, and a companion app that helps families find playgrounds and meet each other.",
      "The tower adds things most playgrounds don't have, like a place to charge a phone or laptop, and other modules, like a fountain, connect to it so a park can add what it needs. In the app, families can check a playground's hours and features, find towers on a map, and save local events."
    ],
    challenge: "We designed for two of the jam's personas. Celeste, 20, who likes working around people while using her laptop. Alex, 37, who has a two-year-old and a baby and wants to meet other families. Neither of them goes to a playground for the equipment, so Spruce had to make the park useful for the adults who are there too.",
    role: "I worked on the app's visual design and color palette, drew early concept art for the playground modules, and designed the app's icons.",
    highlights: [
      "Helped design the Spruce app and its palette, a deep forest green with mint and soft whites",
      "Drew early concept art for the tower module",
      "Designed the app's profile picture icon and tried it in several colorways",
      "Presented Spruce to the judges with my team, where it won Best All-Around Project"
    ],
    process: [
      "We started with the storyboards for the given personas, Celeste and Alex, and walked through what each of them would actually use on a playground or at a park. Those scenes decided what the tower needed: outlets for Celeste, and events and a way to meet other parents for Alex.",
      "The modules are built around a central tower that other pieces connect to. Early sketches show the tower with panels and outlets built into its sides. At the same time, we sketched the app's playground page, with the playground's name, location, and hours at the top, then one section for the tower's features and one for the playground's.",
      "One teammate modeled the modules in Blender so they could connect to each other. We 3D printed the models and brought them to the final presentation so the judges could see them in person."
    ],
    myWork: [
      { src: "spruce/15f71719-6355-400e-bf7b-f163aa8ad9e7.png", caption: "Concept art for the tower module", bg: "#F0FBF5" },
      { src: "spruce/b8eb98a7-0140-4a8c-a867-f17ea76340b9.png", caption: "The Spruce color palette", bg: "#FFFFFF" },
      { src: "spruce/img1.png", caption: "Profile picture icon", bg: "#F0FBF5" },
      { src: "spruce/d723d801-f0df-4305-96b0-cfb7bf7da72a.png", caption: "Profile picture icon in mint", bg: "#F0FBF5" },
      { src: "spruce/78828d13-bc7b-47a9-a659-b19b59d3932b.png", caption: "Profile picture icon in an earlier sage and tan colorway", bg: "#F0FBF5" }
    ],
    gallery: [
      { src: "spruce/personas.png", caption: "Storyboard for Celeste, who needs to charge her laptop in a hurry", bg: "#FFFFFF" },
      { src: "spruce/storyboards.png", caption: "Storyboard for Alex, who wants to meet other families", bg: "#FFFFFF" },
      { src: "spruce/roughmodulesketch.png", caption: "Rough sketch of the tower", bg: "#FFFFFF" },
      { src: "spruce/fea9cee4-6491-44a0-8b1b-7994c8901417.png", caption: "Early sketch of the app's playground page", bg: "#FFFFFF" },
      { src: "spruce/fountain.png", caption: "3D model of the fountain module", bg: "#FFFFFF" },
      { src: "spruce/modules.jpg", caption: "The 3D-printed modules, ready for the presentation", bg: "#FFFFFF" },
      { src: "spruce/applogo1.png", caption: "The Spruce app logo", bg: "#243F2E" },
      { src: "spruce/spruce%20app%20design.png", caption: "The Spruce app's sign-in screen", bg: "#000000" }
    ],
    reflection: "Spruce taught me how to design for user personas, how thinking about physical design differs from digital design, and how to give a stronger pitch presentation.",
    tools: ["Figma", "Blender", "3D Modeling", "3D Printing"] },

     // ----- ANOMOLY GPS ARG  ----------------------------------------------------------------------------------------------------------------------------------

  { id: "anomaly", title: "Arduino Anomaly Detector", year: "2025", kind: "Team project", context: "DNID Course Final Project",
    cover: "arduino-anomaly-device/20251122_160230.jpg",
    roleShort: "Designer, Concept Artist", duration: "One Semester",
    tags: ["ARG", "Arduino"], cats: ["Physical", "Narrative"], lobes: 8,
    summary: "A handheld Arduino device with a GPS module that drives a physically interactive ARG.",
    overview: "A handheld \"anomaly containment\" device that turns real-world locations into an alternate reality game. Built on an Arduino Uno with a GPS module, a 16x2 LCD screen, and push buttons, it sends the player to GPS checkpoints to track down an anomaly, which talks back through the screen. It was programmed in the Arduino IDE.",
    role: "Concept design and storyboarding. With my teammate, I mapped out the narrative flow and the device's screens, and I storyboarded the anomaly's face that appears on the attached LCD screen.",
    highlights: [
      "Designed and mapped out the initial ARG concept and narrative flow with my teammate",
      "Designed the storyboard for the anomaly face graphics",
      "Assisted in the process of hardware assembly",
      "Worked with teammate to troubleshoot GPS direction output",
    ],
    process: "We started on paper: sketches of the containment device and a containment protocol booklet, a list of possible screens (\"Containment unavailable,\" \"Anomaly fix 50m west,\" \"Proceed to checkpoint\"), and a narrative flow from the first anomaly ping to the player's choice to save or contain it. The logic sketch had the device generate three random GPS points at the start and trigger random \"stabilize\" events, where the player enters a directional sequence on the buttons. From there, we wired the LCD, prototyped the screens, and tested the GPS module. <br><br> A large portion of time was spent coding the GPS feature and getting it to properly detect player movement, and output directions through 'North, West, East, South', rather than degrees.",
    gallery: [
      { src: "arduino-anomaly-device/20251122_160230.jpg", caption: "The assembled prototype: Arduino Uno, breadboard, buttons, LCD, and GPS module" },
      { src: "arduino-anomaly-device/notebook-storyboard.jpg", caption: "Rough storyboard ideas and sketches for the project, drawn by myself" },
      { src: "arduino-anomaly-device/2.png", caption: "Concept sketches: the containment device, protocol booklet, possible screens, and narrative flow" },
      { src: "arduino-anomaly-device/1.png", caption: "Interface mockup and logic sketch, with three random GPS points and stabilize events" },
      { src: "arduino-anomaly-device/face.png", caption: "LCD mockup of the anomaly's face" },
      { src: "arduino-anomaly-device/lcd_configure.png", caption: "LCD wiring diagram" },
      { src: "arduino-anomaly-device/gps2.webp", caption: "Testing the GPS module" }
    ],
    video: [
      { src: "https://youtu.be/7kNi2z-AKh4", caption: "Project presentation" },
      { src: "arduino-anomaly-device/20251201_134944.mp4", caption: "The device running: containment starts, the anomaly wakes up, and the capture fails" }
    ],
    reflection: "This project was one of my first times working with and designing technical hardware, especially with using it to tell an interactive narrative. I aim to work on projects in the future that involve telling narratives through the use of physical hardware.",
    tools: ["Arduino", "Arduino IDE", "Hardware assembly skills"],
    links: [{ href: "arduino-anomaly-device/Device%20Presentation.pdf", label: "Presentation slides (PDF)" }] },

   // ----- PAPERWORKX ----------------------------------------------------------------------------------------------------------------------------------

  { id: "paperworkx", title: "Paperworkx", year: "2025", kind: "Team project", context: "2025 Games 4 Social Impact Game Jam",
    cover: "paperworkx/paperworkxCover.png",
    roleShort: "Narrative Designer, Artist", duration: "48 Hours",
    tags: ["2D", "Unity"], cats: ["Games", "2D", "Narrative", "Unity"], lobes: 4,
    summary: "Winner for Best Narrative Design at the 2025 Games 4 Social Impact Game Jam. Play as a robot on a post-apocalyptic Earth who fills out paperwork in order to immigrate to Mars.",
    overview: "Created for the 2025 Games 4 Social Impact Game Jam's theme of 'migration'. Earth is in a post-apocalyptic state, with humans having evacuated to Mars. The player is a robot who has to go through the Mars immigration office. This requires filling out paperwork, and they have to get it exactly right. Some of it is impossible to know the answer to. If the form has a single error, it's declined, and the robot has to start over. <br><br> This game was made to showcase, through a satirical lens, the absurdity of the United States immigration system and the number of hoops people hoping to immigrate are required to jump through. <br><br> We also had the opportunity to showcase our game at the Carnegie Science Center for one of their 21+ Gaming Night events.",
    role: "I worked on narrative design and art. Besides the paperwork questions, most of the world's story is told through the environment, so a lot of my work went into the writing and the posters on the walls: a recruitment ad asking if you have an essential skill, a \"See something, say something\" notice from the Immigration Authority, the office's rules for filling out the form, and a language-services line that offers Java, C++, Python, and COBOL.",
    highlights: [
      "Collaborated with my team through the process of designing and implementing the narrative, told through quiz style questions presented to the player",
      "Designed the office posters, each as a full-size design and a pixel-art version that hangs on the walls in the game",
      "Drew the title art, including the pixel-art rocket",
      "Did pixel art for various other sprites, such as the printer and terminal computer"
    ],
        process: [
      "We began by brainstorming ideas for the theme of ‘migration’. Once we solidified our project idea, we first spoke with an immigration expert who had volunteered to help teams at the game jam. She led us in a good direction, giving us tips on how to most appropriately address this issue while doing so through a satirical lens. One of my team’s main concerns was the balance between the humor of satire and the seriousness such an issue requires. She also provided insight into the immigration process in regards to paperwork, and some of the ridiculous questions presented.",
      "This led us with solid insight to developing the quiz questions, which took a significant amount of time. We wrote around 60 questions at first, placing them into a script that randomized the order they were presented in within the game. We then adjusted based on scope, as well as on feedback from peers who play tested our game during the development process."
    ],
    myWork: [
      { src: "paperworkx/e6020cad-f42a-4edb-b73f-83874dc599e1.png", caption: "Title art" },
      { src: "paperworkx/50f5ba64-e696-4f45-8935-2906a363b1cd.png", caption: "Alternate title screen" },
      { src: "paperworkx/ca6ac338-4d51-4ab2-9d50-ddb58f78fd28.png", caption: "Full-size poster designs for the office walls" },
      { src: "paperworkx/7fc59f41-f69c-4a12-b8c5-ca640a667a5e.png", caption: "Mars relocation recruitment poster" },
      { src: "paperworkx/e0c3dbef-f66c-4635-90ae-7e124a055a4e.png", caption: "Pixel-art version of the recruitment poster", pixel: true },
      { src: "paperworkx/70d69d8d-af95-403d-b7fa-9bb5c85c9a04.png", caption: "Pixel-art welcome sign with the office rules", pixel: true },
      { src: "paperworkx/aebef6ed-af35-4f19-87e9-d5871cf75a8e.png", caption: "Pixel-art language-services poster", pixel: true },
      
    ],
    
    gallery: [
      { src: "paperworkx/paperworkxCover.png", caption: "The immigration office, where the player's robot heads to a terminal" },
      { src: "paperworkx/ddcf4895-4348-4a9f-91db-110ec16f30c8.png", caption: "Terminal sprite", pixel: true },
      { src: "paperworkx/5207585a-c87c-48e6-a488-d52f08a99a1d.png", caption: "Printer sprite", pixel: true },
      { src: "paperworkx/8ed4a195-7e14-4d1e-8fed-809ca94246fb.png", caption: "Hand sprite", pixel: true }
      
    ],
    video: "",
    reflection: "Winning Best Narrative Design at my very first game jam made me incredibly proud. This project is what made me want to pursue working in narrative design, taught me my strengths and weaknesses in pixel art, and strengthened my skills in Unity and GitHub.",
    tools: ["Unity", "GitHub", "Visual Studio Code", "Aseprite"],
    links: [{ href: "https://sonicdrives.itch.io/paperworks", label: "Play on itch.io" }] },

     // ----- MACHINA : GENESIS ----------------------------------------------------------------------------------------------------------------------------------
/*
    { id: "genesis", title: "MACHINA : GENESIS", year: "Ongoing", kind: "Personal project", context: "Solo development",
    coverText: "MACHINA :\nGENESIS", coverBg: "#2A3A52", coverInk: "#E3F1EE",
    roleShort: "Solo Developer", duration: "Ongoing",
    tags: ["Narrative", "3D"], cats: ["Games", "Narrative"], lobes: 12,
    summary: "Game inspired by the original <i>Deus Ex</i>, set in a <i>Fallout</i>-style wasteland.",
    overview: "Heavily inspired by the original Deus Ex, with a wasteland world inspired by Fallout. Carries themes of self-discovery, finding your place in the world, the ethics of artificial intelligence, the social problems of the digital age, recovery, and making peace with the past.",
    role: "Solo developer",
    highlights: "Placeholder",
    process: "Placeholder",
    gallery: [],
    video: "",
    reflection: "Placeholder",
    tools: ["GitHub", "Blueprint Visual Scripting", "Unreal Engine"], links: [] }
*/
];

const FILTERS = ["All", "2D", "3D", "VR", "Narrative", "Physical", "UX"];
