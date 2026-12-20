import earthquake from "../assets/earthquake.jpg";
import flood from "../assets/flood.jpg";
import cyclone from "../assets/cyclone.jpg";
import fire from "../assets/fire.jpg";

const disasters = [
  {
    id: "earthquake",
    name: "Earthquake",
    image: earthquake,
    icon: "🌎",
    shortDescription:
      "Learn how to protect yourself before, during, and after an earthquake.",

    overview:
      "An earthquake occurs when energy is suddenly released beneath the Earth's surface, causing the ground to shake. Earthquakes can damage buildings, roads, bridges, and other infrastructure.",

    before: [
      "Prepare an emergency kit.",
      "Identify safe areas inside your home or workplace.",
      "Secure heavy furniture and objects.",
      "Learn the emergency evacuation routes.",
      "Keep important documents in a safe location."
    ],

    during: [
      "Stay calm and avoid panic.",
      "Drop to the ground.",
      "Take Cover under a sturdy table or desk.",
      "Hold On until the shaking stops.",
      "Stay away from windows and glass.",
      "Do not use elevators."
    ],

    after: [
      "Check yourself and others for injuries.",
      "Move away from damaged buildings.",
      "Watch for broken electrical wires.",
      "Follow official emergency instructions.",
      "Be prepared for possible aftershocks."
    ],

    dos: [
      "Stay calm.",
      "Protect your head and neck.",
      "Follow official instructions.",
      "Keep an emergency kit ready."
    ],

    donts: [
      "Do not use elevators.",
      "Do not stand near windows.",
      "Do not enter damaged buildings.",
      "Do not spread unverified information."
    ]
  },

  {
    id: "flood",
    name: "Flood",
    image: flood,
    icon: "🌊",
    shortDescription:
      "Understand flood risks and learn how to stay safe before and during flooding.",

    overview:
      "Flooding happens when water covers normally dry land. Heavy rainfall, overflowing rivers, storms, and drainage problems can cause floods.",

    before: [
      "Monitor weather and flood warnings.",
      "Prepare an emergency kit.",
      "Move important documents to a safe location.",
      "Know your evacuation route.",
      "Keep emergency contacts available."
    ],

    during: [
      "Move to higher ground.",
      "Follow evacuation orders.",
      "Avoid walking or driving through floodwater.",
      "Stay away from electrical equipment.",
      "Keep listening to official warnings."
    ],

    after: [
      "Avoid contaminated floodwater.",
      "Do not enter damaged buildings.",
      "Check for structural damage.",
      "Use safe drinking water.",
      "Follow instructions from authorities."
    ],

    dos: [
      "Move to higher ground.",
      "Keep an emergency kit ready.",
      "Follow evacuation instructions.",
      "Stay informed."
    ],

    donts: [
      "Do not walk through moving water.",
      "Do not drive through flooded roads.",
      "Do not touch electrical equipment in wet areas.",
      "Do not drink contaminated water."
    ]
  },

  {
    id: "cyclone",
    name: "Cyclone",
    image: cyclone,
    icon: "🌪️",
    shortDescription:
      "Learn how to prepare for strong winds, heavy rain, and cyclone conditions.",

    overview:
      "A cyclone is a large weather system associated with strong winds and heavy rainfall. Severe cyclones can cause flooding, storm surges, property damage, and power outages.",

    before: [
      "Monitor official weather warnings.",
      "Secure doors, windows, and loose outdoor objects.",
      "Prepare food, water, medicines, and batteries.",
      "Charge mobile phones and power banks.",
      "Know your evacuation route."
    ],

    during: [
      "Stay indoors in a safe location.",
      "Stay away from windows.",
      "Keep emergency supplies nearby.",
      "Follow evacuation instructions.",
      "Do not go outside during the storm."
    ],

    after: [
      "Wait for official confirmation before going outside.",
      "Avoid fallen electrical wires.",
      "Check your surroundings for hazards.",
      "Help injured people if it is safe to do so.",
      "Continue monitoring official updates."
    ],

    dos: [
      "Stay indoors.",
      "Keep emergency supplies ready.",
      "Monitor official warnings.",
      "Follow evacuation orders."
    ],

    donts: [
      "Do not stand near windows.",
      "Do not go outside unnecessarily.",
      "Do not touch fallen power lines.",
      "Do not ignore evacuation warnings."
    ]
  },

  {
    id: "fire",
    name: "Fire",
    image: fire,
    icon: "🔥",
    shortDescription:
      "Learn fire prevention, evacuation procedures, and basic fire safety.",

    overview:
      "Fires can spread quickly and produce heat, smoke, and toxic gases. Early detection and safe evacuation are essential during a fire emergency.",

    before: [
      "Install and maintain smoke alarms.",
      "Keep fire extinguishers accessible.",
      "Avoid overloading electrical outlets.",
      "Learn emergency exit routes.",
      "Keep flammable materials away from heat sources."
    ],

    during: [
      "Raise the alarm and call emergency services.",
      "Leave the building using a safe exit.",
      "Stay low if there is smoke.",
      "Never use an elevator during a fire.",
      "If a door is hot, do not open it."
    ],

    after: [
      "Do not re-enter a damaged building.",
      "Wait for authorities to declare the area safe.",
      "Report injuries and damage.",
      "Follow emergency instructions."
    ],

    dos: [
      "Raise the alarm.",
      "Leave using a safe exit.",
      "Stay low in smoke.",
      "Call emergency services."
    ],

    donts: [
      "Do not use elevators.",
      "Do not hide inside a building.",
      "Do not re-enter a burning building.",
      "Do not ignore smoke alarms."
    ]
  },

  {
    id: "landslide",
    name: "Landslide",
    icon: "⛰️",
    shortDescription:
      "Learn how to recognize landslide risks and respond safely.",

    overview:
      "A landslide occurs when rock, soil, or debris moves rapidly down a slope. Heavy rainfall, earthquakes, and human activities can increase landslide risks.",

    before: [
      "Learn whether your area is landslide-prone.",
      "Monitor heavy rainfall warnings.",
      "Identify safe evacuation routes.",
      "Avoid building near unstable slopes.",
      "Prepare an emergency kit."
    ],

    during: [
      "Move away from the landslide path.",
      "Move toward stable ground if it is safe.",
      "Stay alert for additional landslides.",
      "Follow emergency instructions."
    ],

    after: [
      "Avoid the affected area.",
      "Watch for additional movement.",
      "Report damaged roads or infrastructure.",
      "Do not return until authorities say it is safe."
    ],

    dos: [
      "Move away from unstable slopes.",
      "Monitor warnings.",
      "Follow evacuation instructions."
    ],

    donts: [
      "Do not approach the landslide area.",
      "Do not ignore evacuation warnings.",
      "Do not assume the area is safe immediately."
    ]
  },

  {
    id: "tsunami",
    name: "Tsunami",
    icon: "🌊",
    shortDescription:
      "Learn the warning signs of a tsunami and how to evacuate safely.",

    overview:
      "A tsunami is a series of powerful waves usually caused by disturbances such as undersea earthquakes. Coastal areas can be particularly vulnerable.",

    before: [
      "Know whether you live in a tsunami-risk area.",
      "Learn evacuation routes to higher ground.",
      "Prepare an emergency kit.",
      "Know local warning systems."
    ],

    during: [
      "Move immediately to higher ground if warned.",
      "Follow official evacuation routes.",
      "Stay away from beaches and coastal areas.",
      "Do not return after the first wave."
    ],

    after: [
      "Wait for official instructions before returning.",
      "Avoid floodwater and damaged structures.",
      "Continue monitoring emergency information."
    ],

    dos: [
      "Move to higher ground.",
      "Follow official warnings.",
      "Stay away from the coast."
    ],

    donts: [
      "Do not go to the beach to watch waves.",
      "Do not return after the first wave.",
      "Do not ignore evacuation orders."
    ]
  },

  {
    id: "drought",
    name: "Drought",
    icon: "☀️",
    shortDescription:
      "Learn how communities can prepare for prolonged periods of water shortage.",

    overview:
      "Drought is a prolonged period of unusually low rainfall that can lead to water shortages and affect agriculture, ecosystems, and communities.",

    before: [
      "Use water efficiently.",
      "Store water where appropriate.",
      "Repair leaking taps and pipes.",
      "Learn local water conservation guidelines."
    ],

    during: [
      "Follow water-use restrictions.",
      "Prioritize essential water needs.",
      "Avoid unnecessary water consumption.",
      "Follow official guidance."
    ],

    after: [
      "Continue conserving water.",
      "Support responsible water management.",
      "Follow local recovery guidance."
    ],

    dos: [
      "Conserve water.",
      "Fix leaks.",
      "Follow local guidelines."
    ],

    donts: [
      "Do not waste water.",
      "Do not ignore water restrictions.",
      "Do not contaminate water sources."
    ]
  },

  {
    id: "lightning",
    name: "Lightning",
    icon: "⚡",
    shortDescription:
      "Learn how to stay safe during thunderstorms and lightning activity.",

    overview:
      "Lightning is a powerful electrical discharge associated with thunderstorms. It can cause injuries, fires, and damage to electrical systems.",

    before: [
      "Check weather forecasts during storms.",
      "Know where safe indoor shelter is available.",
      "Unplug sensitive electrical equipment when appropriate."
    ],

    during: [
      "Move indoors when thunderstorms approach.",
      "Stay away from windows.",
      "Avoid open fields and isolated tall objects.",
      "Do not shelter under isolated trees."
    ],

    after: [
      "Wait until the storm has passed before going outside.",
      "Check for damage if it is safe.",
      "Follow local emergency guidance."
    ],

    dos: [
      "Stay indoors.",
      "Monitor weather warnings.",
      "Stay away from exposed areas."
    ],

    donts: [
      "Do not stand under isolated trees.",
      "Do not remain in open fields.",
      "Do not ignore severe weather warnings."
    ]
  }
];

export default disasters;