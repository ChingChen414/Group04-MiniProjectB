// Group 04's two stages of the Oshawa railway visualization.
window.SITE_CONFIG = {
  pageTitle: "Oshawa GO Station and Passenger Train Visualization | Group 04",
  homeUrl: "https://www.gotransit.com/en/find-a-station/os/station-details",
  hero: {
    profileImage: "assets/img/image1.jpg",
    courseTag: "SMRTTECH 4SC3 • Group 04",
    tagline: "Mini Project B · Smart Cities and Communities",
    studentName: "Ricardo Solis · Aris D’Silva · Shengyao Xu · Ching Chen",
    program: "Automation Systems Engineering Technology",
    university: "McMaster University"
  },
  disclaimer: {
    short: "Group 04 placed its station concept on the course-provided Oshawa railway and terrain. The visualization supports a planning review of the modelled layout.",
    long: "The fixed monoscopic camera lets a reviewer turn in place. It cannot measure real-world boarding clearance or recreate another observer position. A low side-on view and surveyed dimensions would help assess platform alignment."
  },
  theme: {heroBg: "#183b3b", heroText: "#ffffff", pageBg: "#f8faf9", accent: "#166149"},
  dividers: {dividerBg: "#f0f4f2", dividerText: "#f0f4f2"},
  footer: {
    footerBg: "#153032", footerText: "#ffffff", footerBorder: "#294744",
    homeLinkText: "GO Transit station information",
    templateCredit: "This academic showcase uses the RoadwayVR Lab 5 template.",
    templateCreditLinkText: "RoadwayVR course materials",
    templateCreditUrl: "https://github.com/RoadwayVR/SmartCities"
  },
  intro: {
    projectTitleLabel: "Mini Project B",
    projectTitle: "Oshawa GO Station and Passenger Train Visualization",
    heroVideo: "assets/video/video.mp4",
    heroVideoPoster: "assets/img/image1.jpg",
    heroVideoAlt: "A green-and-white locomotive approaches and passes the fixed passenger viewpoint, followed by matching coaches.",
    videoCaption: "This 24-second, normal-view excerpt follows the platform edge as the cab approaches and the coaches pass. It uses a fixed viewing direction from Group 04’s final Unity recording."
  },
  caseStudy: {
    title: "Study purpose and objectives",
    backgroundTitle: "Study area",
    backgroundBullets: [
      "Durham College Oshawa GO serves train and bus passengers at 915 Bloor Street West in Oshawa.",
      "The B1 concept places the station, platform and surroundings along the supplied rail corridor.",
      "The course supplied terrain, track geometry and aerial imagery.",
      "The red outline in the group’s concept plan marks the study boundary."
    ],
    problemTitle: "Planning question",
    problemBullets: [
      "How does a moving train relate to a proposed station when viewed from the platform?",
      "An aerial plan identifies which side of the tracks contains the entrance and waiting area.",
      "At eye level, benches, lamps and the yellow platform edge reveal the train’s relative scale.",
      "Can a reviewer follow the passing coaches and then turn to locate the station frontage?"
    ],
    objectivesTitle: "Project objectives",
    objectivesBullets: [
      "Prepare thirteen reusable, correctly scaled station and rolling-stock assets.",
      "Assemble the Oshawa scene and animate a locomotive with three aligned coaches.",
      "Evaluate a rendering change and communicate the train pass through a 360° recording."
    ]
  },
  overview: {
    title: "Methodology",
    steps: [
      {title:"Locate the corridor", text:"Identify the study boundary, station and railway tracks.", image:"assets/img/image2.jpg"},
      {title:"Prepare the assets", text:"Remesh and verify the selected Blender assets before Unity import.", image:"assets/img/image3.jpg"},
      {title:"Assemble and animate", text:"Place thirteen asset types and drive the train along a shared route.", image:"assets/img/image4.jpg"},
      {title:"Test and record", text:"Compare shadow settings and capture the pass from the fixed platform camera.", image:"assets/img/image5.jpg"}
    ]
  },
  implementation: {
    title: "Development methods",
    modules: [
      {
        title: "Study area and concept boundary", image: "assets/img/image2.jpg",
        alt: "Group 04’s B1 aerial map outlines the Oshawa GO study boundary in red and identifies A03 station, A01 locomotive, A02 coach and A04 platform.",
        caption: "Group 04’s Stage B1 concept on the course aerial image. A03 marks the station and A04 the platform beside the railway.",
        bullets: [
          {text:"Start with the B1 aerial layout and its thirteen proposed asset locations."},
          {text:"Locate the passenger platform beside the running line and the entrance on the station side."},
          {text:"Use the supplied railway geometry to position moving vehicles in the final model."}
        ]
      },
      {
        title: "Asset preparation in Blender", image: "assets/img/image3.jpg",
        alt: "Four final textured scene assets, labelled A01 locomotive, A03 station, A09 bench and A13 warning sign.",
        caption: "Four of the thirteen Blender-prepared assets after Unity import, shown at independent scales. Source: Group 04, Report B, figure 4.",
        bullets: [
          {text:"Prepare textured FBX assets with consistent IDs and check their dimensions, pivots and material maps."},
          {text:"Remesh the 19 m locomotive from 313,452 to 10,009 triangles and the matching 25 m coach from 157,618 to 9,834."},
          {text:"Check that the station glazing, locomotive livery, bench slats and warning lettering survive import."}
        ]
      },
      {
        title: "Unity scene and moving consist", image: "assets/img/image4.jpg",
        alt: "Group 04’s assembled Unity corridor, a locomotive approaching the platform, and a matching coach passing the same observer.",
        caption: "Unity overview and normal-view samples from the recorded pass. The platform camera stays fixed while the train moves.",
        bullets: [
          {text:"Place 46 instances of the thirteen asset types, including the station, platform, vegetation and furniture."},
          {text:"Sample 151 ordered markers on a 335.19 m route and orient each vehicle from its own front and rear samples."},
          {text:"Move the train at 4.2 m/s with coach centres 23, 49 and 75 m behind the locomotive."}
        ]
      },
      {
        title: "Shadow trial and 360° recording", image: "assets/img/image5.jpg",
        alt: "Camera view above the platform deck, an equirectangular frame, and values used by the project’s B2Capture.cs Unity Recorder settings.",
        caption: "The saved camera and the settings used by B2Capture.cs. The wide frame at lower left comes from the resulting spherical movie.",
        bullets: [
          {text:"Hold the camera and train pose fixed while changing the directional light from shadows off to hard shadows."},
          {text:"Set the stationary main camera 1.65 m above the platform and feed it to Recorder’s monoscopic 360° input."},
          {text:"Capture 930 frames at 30 fps and tag the 4096 × 2048 H.264 movie for spherical playback."}
        ]
      }
    ]
  },
  results: {
    title: "Shadow trial results",
    subtitle: "The two Unity Play Mode captures use the same scene, RTX 5070, 2048 × 960 Game view, camera and train position. Only directional shadows changed. Select either image to read the original Stats panel.",
    charts: {
      left: {title:"Before · directional shadows off", src:"assets/img/image6.jpg", alt:"Original Unity Game view Stats detail with shadows off. 1.4 million triangles, 234.1 fps, 4.3 ms and 0 shadow casters."},
      right: {title:"After · hard directional shadows", src:"assets/img/image7.jpg", alt:"Matching Unity Game view Stats detail with hard shadows. 6.9 million triangles, 181.8 fps, 5.5 ms and 236 shadow casters."}
    },
    discussionTitle: "What changed in the same view?",
    discussionBullets: [
      "Hard shadows gave platform fixtures clearer ground contact. Unity displayed 236 shadow casters and 6.9 million triangles in that view.",
      "Frame time rose by 1.2 ms, from 4.3 to 5.5 ms. The underlying models stayed identical in the two captures.",
      "The platform edge, livery and gaps remained legible with shadows disabled, so the team kept that setting for the final movie.",
      "Each reading is one snapshot. Repeat the trial at several train positions and camera angles to test whether the difference persists."
    ],
    summary: [
      ["Shadows off · final setting","1.4 million","234.1","4.3"],
      ["Hard shadows · trial","6.9 million","181.8","5.5"]
    ]
  },
  team: {
    title:"Team and sources", subtitle:"Group 04 · Mini Project B · McMaster University · Fall 2026",
    members:[
      {name:"Ricardo Solis",role:"B1 locomotive, coach and station (A01–A03). Shared B2 asset integration, materials and scene layout with Aris."},
      {name:"Aris D’Silva",role:"B1 platform, tree and shrub (A04–A06). Shared B2 asset integration, materials and scene layout with Ricardo."},
      {name:"Shengyao Xu",role:"B1 office, warehouse and bench (A07–A09). Shared B2 train movement, shadow trial and 360° capture with Ching."},
      {name:"Ching Chen",role:"B1 waste bin, lamp, fence and sign (A10–A13). Shared B2 train movement, shadow trial and 360° capture with Shengyao."}
    ],
    acknowledgments:[
      "Group 04’s Stage B1 development record and Report B supply the project images, motion settings and trial readings.",
      "The RailwayVR course distribution supplied the terrain, railway geometry, aerial imagery and environment. The team prepared the thirteen model assets using Meshy and Blender.",
      "SMRTTECH 4SC3, McMaster University. Course instructor Dr. Marjan Alavi and lab instructor Dr. Ahmad Mohammadi."
    ],
    repoLabel:"Website source",
    repoUrl:"https://github.com/ChingChen414/Group04-MiniProjectB"
  }
};
