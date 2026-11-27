/**
 * FixMistri AI Diagnosis Engine
 * Rule-based system that matches appliance + symptoms to known issues and pricing.
 * Fully client-side, no API key needed.
 */

const DIAGNOSIS_DB = {
  ac: {
    keywords: ['ac', 'air conditioner', 'air conditioning', 'split ac', 'window ac', 'cooling machine'],
    issues: [
      {
        symptoms: ['not cooling', 'warm air', 'hot air', 'no cooling', 'low cooling', 'weak cooling'],
        diagnosis: 'LOW REFRIGERANT GAS',
        description: 'Your AC is likely low on refrigerant gas due to a slow leak. Our technician will locate the leak point, braze it, and recharge with the correct gas type (R32/R410A).',
        priceRange: '₹1,200 – ₹2,200',
        avgPrice: '₹1,450',
        timeEstimate: '1–2 hours',
        urgency: 'medium'
      },
      {
        symptoms: ['water leak', 'water dripping', 'water coming', 'leaking water', 'drain', 'drip'],
        diagnosis: 'BLOCKED DRAIN PIPE',
        description: 'Water leaking from the indoor unit is usually caused by a clogged condensate drain pipe. This is a quick fix involving pipe flushing and cleaning.',
        priceRange: '₹300 – ₹600',
        avgPrice: '₹400',
        timeEstimate: '30–45 min',
        urgency: 'low'
      },
      {
        symptoms: ['noise', 'loud', 'vibrating', 'rattling', 'humming', 'buzzing', 'sound'],
        diagnosis: 'COMPRESSOR OR FAN MOTOR ISSUE',
        description: 'Unusual noise from the AC often indicates a failing fan motor bearing or compressor issue. Early intervention prevents costly compressor replacement.',
        priceRange: '₹800 – ₹2,500',
        avgPrice: '₹1,600',
        timeEstimate: '1–3 hours',
        urgency: 'medium'
      },
      {
        symptoms: ['not turning on', 'not starting', 'dead', 'no power', 'won\'t start', 'not working', 'stopped'],
        diagnosis: 'ELECTRICAL / PCB FAULT',
        description: 'The AC not powering on could be a faulty capacitor, relay, or the main PCB board. Our technician will test each component to identify the exact failure point.',
        priceRange: '₹500 – ₹3,500',
        avgPrice: '₹1,800',
        timeEstimate: '1–2 hours',
        urgency: 'high'
      },
      {
        symptoms: ['smell', 'bad smell', 'odour', 'odor', 'stink', 'musty'],
        diagnosis: 'DIRTY EVAPORATOR COIL / FILTER',
        description: 'Foul smell from the AC indicates mold or bacteria buildup on the evaporator coil and filters. A deep clean with anti-fungal treatment will fix this.',
        priceRange: '₹400 – ₹800',
        avgPrice: '₹600',
        timeEstimate: '45 min – 1 hour',
        urgency: 'low'
      },
      {
        symptoms: ['service', 'servicing', 'clean', 'maintenance', 'annual', 'regular'],
        diagnosis: 'ROUTINE AC SERVICE',
        description: 'Regular servicing includes filter cleaning, coil washing, gas pressure check, and drain pipe flush. Recommended every 6 months.',
        priceRange: '₹400 – ₹700',
        avgPrice: '₹500',
        timeEstimate: '45 min – 1 hour',
        urgency: 'low'
      }
    ]
  },
  fridge: {
    keywords: ['fridge', 'refrigerator', 'freezer', 'frigde', 'ref'],
    issues: [
      {
        symptoms: ['not cooling', 'warm', 'no cooling', 'not cold', 'food spoiling', 'ice melting'],
        diagnosis: 'GAS LEAK / COMPRESSOR ISSUE',
        description: 'Fridge not cooling is commonly caused by refrigerant gas leak or compressor failure. The technician will check the gas level and compressor health.',
        priceRange: '₹1,500 – ₹3,500',
        avgPrice: '₹2,200',
        timeEstimate: '1–3 hours',
        urgency: 'high'
      },
      {
        symptoms: ['noise', 'loud', 'vibrating', 'humming', 'clicking'],
        diagnosis: 'FAN MOTOR OR COMPRESSOR BEARING',
        description: 'Loud humming or clicking sounds usually indicate a failing compressor relay, fan motor, or worn-out bearings.',
        priceRange: '₹800 – ₹2,000',
        avgPrice: '₹1,200',
        timeEstimate: '1–2 hours',
        urgency: 'medium'
      },
      {
        symptoms: ['ice', 'frost', 'freezing', 'ice buildup', 'frosting'],
        diagnosis: 'DEFROST SYSTEM FAILURE',
        description: 'Excessive ice buildup inside the fridge points to a faulty defrost heater, thermostat, or timer. This prevents proper cooling cycles.',
        priceRange: '₹800 – ₹1,500',
        avgPrice: '₹1,100',
        timeEstimate: '1–2 hours',
        urgency: 'medium'
      },
      {
        symptoms: ['water leak', 'water', 'leaking', 'puddle', 'wet floor'],
        diagnosis: 'BLOCKED DEFROST DRAIN',
        description: 'Water pooling under or inside the fridge is usually a blocked defrost drain. A simple flush and cleaning will resolve this.',
        priceRange: '₹300 – ₹600',
        avgPrice: '₹400',
        timeEstimate: '30–45 min',
        urgency: 'low'
      },
      {
        symptoms: ['door', 'seal', 'gasket', 'not closing', 'rubber'],
        diagnosis: 'DOOR GASKET REPLACEMENT',
        description: 'A worn-out door seal lets warm air in, making the fridge overwork. Replacing the magnetic gasket restores the seal.',
        priceRange: '₹500 – ₹1,200',
        avgPrice: '₹800',
        timeEstimate: '30 min – 1 hour',
        urgency: 'low'
      }
    ]
  },
  washingMachine: {
    keywords: ['washing machine', 'washer', 'laundry', 'wm', 'washing', 'wash machine'],
    issues: [
      {
        symptoms: ['not spinning', 'won\'t spin', 'no spin', 'drum not moving', 'not rotating'],
        diagnosis: 'MOTOR OR BELT FAILURE',
        description: 'The drum not spinning is usually caused by a broken drive belt, faulty motor coupling, or a worn-out motor. Parts will be checked and replaced as needed.',
        priceRange: '₹1,000 – ₹2,500',
        avgPrice: '₹1,500',
        timeEstimate: '1–2 hours',
        urgency: 'high'
      },
      {
        symptoms: ['not draining', 'water stuck', 'water not going', 'drain', 'water remains'],
        diagnosis: 'DRAIN PUMP OR HOSE BLOCKAGE',
        description: 'Water not draining usually means a clogged drain filter, blocked hose, or failing drain pump. The technician will clear the blockage or replace the pump.',
        priceRange: '₹500 – ₹1,500',
        avgPrice: '₹800',
        timeEstimate: '45 min – 1.5 hours',
        urgency: 'medium'
      },
      {
        symptoms: ['noise', 'loud', 'vibrating', 'banging', 'shaking', 'moving'],
        diagnosis: 'SHOCK ABSORBER OR BEARING ISSUE',
        description: 'Excessive noise and vibration usually indicate worn-out shock absorbers, suspension springs, or drum bearings.',
        priceRange: '₹800 – ₹2,000',
        avgPrice: '₹1,200',
        timeEstimate: '1–2 hours',
        urgency: 'medium'
      },
      {
        symptoms: ['leak', 'leaking', 'water coming', 'water outside'],
        diagnosis: 'INLET VALVE OR DOOR SEAL LEAK',
        description: 'Leaking during a wash cycle could be from a faulty water inlet valve, worn door boot seal, or loose hose connections.',
        priceRange: '₹400 – ₹1,200',
        avgPrice: '₹700',
        timeEstimate: '45 min – 1.5 hours',
        urgency: 'medium'
      },
      {
        symptoms: ['error', 'error code', 'display error', 'blinking', 'e1', 'e2', 'e3', 'e4'],
        diagnosis: 'PCB / SENSOR FAULT',
        description: 'Error codes on the display typically point to a sensor malfunction (water level, temperature, or door lock sensor) or a main PCB issue.',
        priceRange: '₹800 – ₹3,000',
        avgPrice: '₹1,800',
        timeEstimate: '1–2 hours',
        urgency: 'high'
      },
      {
        symptoms: ['smell', 'bad smell', 'odour', 'stink', 'dirty'],
        diagnosis: 'DRUM CLEANING REQUIRED',
        description: 'Foul smell from the washing machine is caused by mold and detergent buildup in the drum and rubber gasket. A deep cleaning cycle is needed.',
        priceRange: '₹300 – ₹600',
        avgPrice: '₹400',
        timeEstimate: '30–45 min',
        urgency: 'low'
      }
    ]
  },
  ro: {
    keywords: ['ro', 'water purifier', 'purifier', 'water filter', 'kent', 'aquaguard'],
    issues: [
      {
        symptoms: ['no water', 'slow water', 'low flow', 'not giving water', 'trickle', 'low pressure'],
        diagnosis: 'MEMBRANE OR FILTER CLOGGED',
        description: 'Low or no water output indicates the RO membrane or pre-filters are clogged and need replacement. Recommended every 6–12 months.',
        priceRange: '₹1,800 – ₹2,800',
        avgPrice: '₹2,200',
        timeEstimate: '30–45 min',
        urgency: 'medium'
      },
      {
        symptoms: ['taste', 'bad taste', 'foul', 'salty', 'sweet', 'metallic'],
        diagnosis: 'POST-CARBON FILTER EXHAUSTED',
        description: 'Bad taste in purified water means the post-carbon filter or mineralizer cartridge needs replacement.',
        priceRange: '₹500 – ₹1,000',
        avgPrice: '₹700',
        timeEstimate: '20–30 min',
        urgency: 'medium'
      },
      {
        symptoms: ['leak', 'leaking', 'dripping', 'water outside'],
        diagnosis: 'FITTING OR MEMBRANE HOUSING LEAK',
        description: 'Water leaking from the RO unit could be from loose pipe fittings, a cracked membrane housing, or a faulty solenoid valve.',
        priceRange: '₹300 – ₹800',
        avgPrice: '₹500',
        timeEstimate: '20–45 min',
        urgency: 'medium'
      },
      {
        symptoms: ['noise', 'loud', 'motor', 'pump', 'vibrating'],
        diagnosis: 'BOOSTER PUMP ISSUE',
        description: 'A noisy RO unit usually means the booster pump is struggling or failing. Pump replacement or motor servicing is needed.',
        priceRange: '₹800 – ₹1,500',
        avgPrice: '₹1,100',
        timeEstimate: '30 min – 1 hour',
        urgency: 'medium'
      },
      {
        symptoms: ['service', 'annual', 'maintenance', 'filter change', 'regular'],
        diagnosis: 'ANNUAL MAINTENANCE SERVICE',
        description: 'Includes replacement of sediment, carbon, and RO membrane filters, plus sanitization of the storage tank. Recommended yearly.',
        priceRange: '₹1,500 – ₹2,500',
        avgPrice: '₹1,800',
        timeEstimate: '30–45 min',
        urgency: 'low'
      }
    ]
  },
  tv: {
    keywords: ['tv', 'television', 'led tv', 'smart tv', 'display', 'screen'],
    issues: [
      {
        symptoms: ['no display', 'blank', 'black screen', 'no picture', 'screen off'],
        diagnosis: 'BACKLIGHT OR T-CON BOARD FAILURE',
        description: 'A blank screen with sound usually means the LED backlight strips or the T-CON board has failed. Panel replacement may be needed in severe cases.',
        priceRange: '₹1,500 – ₹5,000',
        avgPrice: '₹3,000',
        timeEstimate: '1–3 hours',
        urgency: 'high'
      },
      {
        symptoms: ['no sound', 'audio', 'mute', 'speaker'],
        diagnosis: 'SPEAKER OR AUDIO IC FAULT',
        description: 'No audio could be a blown speaker, faulty audio IC on the mainboard, or a software glitch. The technician will diagnose and repair.',
        priceRange: '₹500 – ₹1,500',
        avgPrice: '₹800',
        timeEstimate: '45 min – 1.5 hours',
        urgency: 'low'
      },
      {
        symptoms: ['not turning on', 'dead', 'no power', 'won\'t start'],
        diagnosis: 'POWER SUPPLY BOARD FAILURE',
        description: 'TV not powering on is usually caused by a failed power supply board or blown capacitors. Board-level repair or replacement is needed.',
        priceRange: '₹1,000 – ₹3,000',
        avgPrice: '₹1,800',
        timeEstimate: '1–2 hours',
        urgency: 'high'
      },
      {
        symptoms: ['lines', 'vertical lines', 'horizontal lines', 'flickering', 'flashing'],
        diagnosis: 'PANEL OR RIBBON CABLE ISSUE',
        description: 'Lines on the screen indicate a damaged panel ribbon cable or a failing display panel. Repair depends on the severity.',
        priceRange: '₹1,000 – ₹4,000',
        avgPrice: '₹2,500',
        timeEstimate: '1–2 hours',
        urgency: 'medium'
      }
    ]
  },
  mobile: {
    keywords: ['mobile', 'phone', 'smartphone', 'cell', 'iphone', 'samsung', 'android'],
    issues: [
      {
        symptoms: ['screen', 'broken screen', 'cracked', 'display broken', 'touch not working'],
        diagnosis: 'SCREEN / DISPLAY REPLACEMENT',
        description: 'Cracked or unresponsive touch screen requires a full display assembly replacement. Original and compatible options available.',
        priceRange: '₹1,500 – ₹8,000',
        avgPrice: '₹3,500',
        timeEstimate: '30 min – 1 hour',
        urgency: 'high'
      },
      {
        symptoms: ['battery', 'drain', 'not charging', 'swollen', 'dies fast', 'charging'],
        diagnosis: 'BATTERY REPLACEMENT',
        description: 'Rapid battery drain or swelling indicates battery degradation. Replacement with an OEM-grade battery will restore normal usage.',
        priceRange: '₹500 – ₹2,000',
        avgPrice: '₹1,000',
        timeEstimate: '20–40 min',
        urgency: 'medium'
      },
      {
        symptoms: ['water', 'water damage', 'fell in water', 'wet'],
        diagnosis: 'WATER DAMAGE TREATMENT',
        description: 'Water-damaged phones need immediate ultrasonic cleaning and component-level inspection. Success depends on severity and time elapsed.',
        priceRange: '₹1,000 – ₹3,000',
        avgPrice: '₹2,000',
        timeEstimate: '2–4 hours',
        urgency: 'critical'
      }
    ]
  },
  laptop: {
    keywords: ['laptop', 'notebook', 'computer', 'pc', 'macbook', 'dell', 'hp', 'lenovo'],
    issues: [
      {
        symptoms: ['slow', 'hanging', 'lag', 'freeze', 'stuck', 'not responding'],
        diagnosis: 'RAM / STORAGE UPGRADE OR OS REPAIR',
        description: 'A slow laptop usually needs a RAM upgrade, HDD-to-SSD migration, or a fresh OS installation to restore performance.',
        priceRange: '₹1,000 – ₹4,000',
        avgPrice: '₹2,500',
        timeEstimate: '1–3 hours',
        urgency: 'medium'
      },
      {
        symptoms: ['screen', 'display', 'blank', 'flickering', 'cracked'],
        diagnosis: 'DISPLAY PANEL REPLACEMENT',
        description: 'Laptop screen replacement involves matching the exact panel type (IPS/TN, resolution). Compatible panels sourced and fitted.',
        priceRange: '₹3,000 – ₹8,000',
        avgPrice: '₹5,000',
        timeEstimate: '1–2 hours',
        urgency: 'high'
      },
      {
        symptoms: ['keyboard', 'keys not working', 'typing wrong', 'key stuck'],
        diagnosis: 'KEYBOARD REPLACEMENT',
        description: 'Faulty keys or liquid damage to the keyboard require a full keyboard replacement. Internal ribbon cable reconnection included.',
        priceRange: '₹800 – ₹2,500',
        avgPrice: '₹1,500',
        timeEstimate: '45 min – 1.5 hours',
        urgency: 'medium'
      },
      {
        symptoms: ['not turning on', 'dead', 'no power', 'won\'t start', 'black screen'],
        diagnosis: 'MOTHERBOARD OR POWER IC FAULT',
        description: 'Laptop not powering on could be a faulty charging IC, power rail issue, or dead motherboard. Board-level diagnosis needed.',
        priceRange: '₹1,500 – ₹5,000',
        avgPrice: '₹3,000',
        timeEstimate: '2–4 hours',
        urgency: 'high'
      }
    ]
  },
  geyser: {
    keywords: ['geyser', 'water heater', 'heater', 'hot water'],
    issues: [
      {
        symptoms: ['not heating', 'cold water', 'no hot water', 'lukewarm'],
        diagnosis: 'HEATING ELEMENT FAILURE',
        description: 'No hot water usually means the heating element has burned out or the thermostat has tripped. Element replacement is a quick fix.',
        priceRange: '₹800 – ₹1,500',
        avgPrice: '₹1,100',
        timeEstimate: '30 min – 1 hour',
        urgency: 'medium'
      },
      {
        symptoms: ['leak', 'leaking', 'dripping', 'rust', 'corrosion'],
        diagnosis: 'TANK CORROSION OR VALVE LEAK',
        description: 'Leaking geysers may have corroded inner tanks or faulty pressure relief valves. If the tank is corroded, replacement is recommended.',
        priceRange: '₹500 – ₹2,000',
        avgPrice: '₹1,000',
        timeEstimate: '30 min – 1.5 hours',
        urgency: 'high'
      }
    ]
  }
};

/**
 * Detect which appliance category the user is referring to.
 */
function detectAppliance(text) {
  const lower = text.toLowerCase();
  let bestMatch = null;
  let bestScore = 0;

  for (const [key, appliance] of Object.entries(DIAGNOSIS_DB)) {
    for (const keyword of appliance.keywords) {
      if (lower.includes(keyword)) {
        const score = keyword.length; // longer match = more specific
        if (score > bestScore) {
          bestScore = score;
          bestMatch = key;
        }
      }
    }
  }
  return bestMatch;
}

/**
 * Score how well a set of symptoms matches the user's description.
 */
function scoreSymptoms(text, symptoms) {
  const lower = text.toLowerCase();
  let matches = 0;
  for (const symptom of symptoms) {
    if (lower.includes(symptom)) {
      matches++;
    }
  }
  return matches;
}

/**
 * Main diagnosis function.
 * Returns a diagnosis result object or null if nothing could be matched.
 */
export function diagnose(userText) {
  if (!userText || userText.trim().length < 3) {
    return null;
  }

  const applianceKey = detectAppliance(userText);

  if (!applianceKey) {
    return {
      status: 'no_appliance',
      pill: 'APPLIANCE NOT IDENTIFIED',
      description: 'We couldn\'t identify the appliance from your description. Try mentioning the appliance name (e.g., "AC", "Washing Machine", "Fridge", "RO", "TV", "Laptop", "Mobile", "Geyser") along with the issue.',
      priceRange: null,
      avgPrice: null,
      timeEstimate: null,
      urgency: null,
      applianceName: null
    };
  }

  const appliance = DIAGNOSIS_DB[applianceKey];
  const applianceNames = {
    ac: 'Air Conditioner',
    fridge: 'Refrigerator',
    washingMachine: 'Washing Machine',
    ro: 'RO Water Purifier',
    tv: 'Television',
    mobile: 'Mobile Phone',
    laptop: 'Laptop',
    geyser: 'Geyser'
  };

  // Score each issue against the input
  let bestIssue = null;
  let bestScore = 0;

  for (const issue of appliance.issues) {
    const score = scoreSymptoms(userText, issue.symptoms);
    if (score > bestScore) {
      bestScore = score;
      bestIssue = issue;
    }
  }

  // If no symptom matched, return general inspection
  if (!bestIssue || bestScore === 0) {
    return {
      status: 'no_symptom',
      pill: `${applianceNames[applianceKey].toUpperCase()} — GENERAL INSPECTION`,
      description: `We identified your appliance as a ${applianceNames[applianceKey]}, but couldn't pinpoint the exact issue. A technician will perform a full inspection to diagnose and quote the repair.`,
      priceRange: '₹99 visiting charge (waived on repair)',
      avgPrice: '₹99',
      timeEstimate: '30–60 min',
      urgency: 'low',
      applianceName: applianceNames[applianceKey]
    };
  }

  return {
    status: 'diagnosed',
    pill: `${applianceNames[applianceKey].toUpperCase()} — ${bestIssue.diagnosis}`,
    description: bestIssue.description,
    priceRange: bestIssue.priceRange,
    avgPrice: bestIssue.avgPrice,
    timeEstimate: bestIssue.timeEstimate,
    urgency: bestIssue.urgency,
    applianceName: applianceNames[applianceKey]
  };
}

/**
 * Chat response function.
 * Maintains context by accepting conversation history.
 */
export function getChatResponse(userText, conversationHistory = []) {
  const lower = userText.toLowerCase();

  // Try diagnosis directly, or enrich with prior appliance context from history if needed
  let diagResult = diagnose(userText);
  if (diagResult && diagResult.status === 'no_appliance' && Array.isArray(conversationHistory)) {
    const priorAppliance = [...conversationHistory]
      .reverse()
      .filter((msg) => msg && msg.sender === 'user' && typeof msg.text === 'string' && msg.text !== userText)
      .map((msg) => detectAppliance(msg.text))
      .find(Boolean);

    if (priorAppliance) {
      const applianceKeyword = DIAGNOSIS_DB[priorAppliance]?.keywords?.[0];
      if (applianceKeyword) {
        diagResult = diagnose(`${applianceKeyword} ${userText}`);
      }
    }
  }

  // Greeting
  if (lower.match(/^(hi|hello|hey|namaste|hii+)\b/)) {
    return "Hello! 👋 I'm the FixMistri AI assistant. Tell me which appliance is giving you trouble and what's happening, and I'll help diagnose the issue.";
  }

  // Pricing questions
  if (lower.match(/\b(price|cost|charge|rate|kitna|kharcha|paisa|how much)\b/)) {
    if (diagResult && diagResult.status === 'diagnosed') {
      return `For ${diagResult.applianceName} — ${diagResult.pill}: the estimated cost is ${diagResult.priceRange}. The visiting charge is ₹99 (waived if you proceed with the repair). Want me to help you book a technician?`;
    }
    return "Prices depend on the appliance and specific issue. Tell me which appliance is having problems and I'll give you an estimate right away!";
  }

  // Booking
  if (lower.match(/\b(book|booking|schedule|visit|technician|repair|fix it)\b/)) {
    return "You can book a technician right away! Just scroll down to the booking form, or call us at +91 98123 45678. The visiting charge is just ₹99 (waived on repair).";
  }

  // Warranty
  if (lower.match(/\b(warranty|guarantee)\b/)) {
    return "We offer a 6-month warranty on spare parts and a 30-day warranty on the service itself. If the same issue recurs within the warranty period, we fix it for free.";
  }

  // Time / how long
  if (lower.match(/\b(how long|time|duration|kitni der|jaldi)\b/)) {
    if (diagResult && diagResult.status === 'diagnosed') {
      return `For ${diagResult.applianceName} — ${diagResult.pill}: the repair typically takes ${diagResult.timeEstimate}. Our technicians usually arrive within 75 minutes of booking.`;
    }
    return "Most repairs are completed within 1–2 hours. Our average technician arrival time is 75 minutes from booking.";
  }

  // Area / pincode
  if (lower.match(/\b(area|pincode|city|location|where|available|service area)\b/)) {
    return "We currently service 10+ major cities across India. Enter your 6-digit pincode in the checker on the homepage to see if we cover your area!";
  }

  // If we got a diagnosis from the text
  if (diagResult && diagResult.status === 'diagnosed') {
    return `🔍 **${diagResult.pill}**\n\n${diagResult.description}\n\n💰 Estimated cost: ${diagResult.priceRange}\n⏱ Repair time: ${diagResult.timeEstimate}\n\nWould you like to book a technician for this?`;
  }

  if (diagResult && diagResult.status === 'no_appliance') {
    return "I'd love to help! Could you mention which appliance is having issues? For example: AC, Fridge, Washing Machine, RO, TV, Mobile, Laptop, or Geyser.";
  }

  if (diagResult && diagResult.status === 'no_symptom') {
    return `I see you're having an issue with your ${diagResult.applianceName}. Could you describe what's happening? For example: "not cooling", "making noise", "leaking water", "not turning on", etc.`;
  }

  // Fallback
  return "I can help diagnose appliance issues and estimate repair costs! Just tell me which appliance (AC, Fridge, Washing Machine, RO, TV, Mobile, Laptop, Geyser) and what's going wrong.";
}

/**
 * Serviceable pincode checker.
 * Returns { serviceable: boolean, city: string | null, message: string }
 */
const SERVICEABLE_AREAS = {
  '110001': 'New Delhi', '110002': 'New Delhi', '110003': 'New Delhi', '110004': 'New Delhi', '110005': 'New Delhi',
  '110006': 'New Delhi', '110007': 'New Delhi', '110008': 'New Delhi', '110009': 'New Delhi', '110010': 'New Delhi',
  '110011': 'New Delhi', '110012': 'New Delhi', '110013': 'New Delhi', '110014': 'New Delhi', '110015': 'New Delhi',
  '110016': 'New Delhi', '110017': 'New Delhi', '110018': 'New Delhi', '110019': 'New Delhi', '110020': 'New Delhi',
  '110021': 'New Delhi', '110022': 'New Delhi', '110023': 'New Delhi', '110024': 'New Delhi', '110025': 'New Delhi',
  '110026': 'New Delhi', '110027': 'New Delhi', '110028': 'New Delhi', '110029': 'New Delhi', '110030': 'New Delhi',
  '110031': 'New Delhi', '110032': 'New Delhi', '110033': 'New Delhi', '110034': 'New Delhi', '110035': 'New Delhi',
  '110036': 'New Delhi', '110037': 'New Delhi', '110038': 'New Delhi', '110039': 'New Delhi', '110040': 'New Delhi',
  '110041': 'New Delhi', '110042': 'New Delhi', '110043': 'New Delhi', '110044': 'New Delhi', '110045': 'New Delhi',
  '110046': 'New Delhi', '110047': 'New Delhi', '110048': 'New Delhi', '110049': 'New Delhi', '110050': 'New Delhi',
  '110051': 'New Delhi', '110052': 'New Delhi', '110053': 'New Delhi', '110054': 'New Delhi', '110055': 'New Delhi',
  '110056': 'New Delhi', '110057': 'New Delhi', '110058': 'New Delhi', '110059': 'New Delhi', '110060': 'New Delhi',
  '110061': 'New Delhi', '110062': 'New Delhi', '110063': 'New Delhi', '110064': 'New Delhi', '110065': 'New Delhi',
  '110066': 'New Delhi', '110067': 'New Delhi', '110068': 'New Delhi', '110069': 'New Delhi', '110070': 'New Delhi',
  '110071': 'New Delhi', '110072': 'New Delhi', '110073': 'New Delhi', '110074': 'New Delhi', '110075': 'New Delhi',
  '110076': 'New Delhi', '110077': 'New Delhi', '110078': 'New Delhi', '110079': 'New Delhi', '110080': 'New Delhi',
  '110081': 'New Delhi', '110082': 'New Delhi', '110083': 'New Delhi', '110084': 'New Delhi', '110085': 'New Delhi',
  '110086': 'New Delhi', '110087': 'New Delhi', '110088': 'New Delhi', '110089': 'New Delhi', '110090': 'New Delhi',
  '110091': 'New Delhi', '110092': 'New Delhi', '110093': 'New Delhi', '110094': 'New Delhi', '110095': 'New Delhi',
  '110096': 'New Delhi',
  '400001': 'Mumbai', '400002': 'Mumbai', '400003': 'Mumbai', '400004': 'Mumbai', '400005': 'Mumbai',
  '400006': 'Mumbai', '400007': 'Mumbai', '400008': 'Mumbai', '400009': 'Mumbai', '400010': 'Mumbai',
  '400011': 'Mumbai', '400012': 'Mumbai', '400013': 'Mumbai', '400014': 'Mumbai', '400015': 'Mumbai',
  '400016': 'Mumbai', '400017': 'Mumbai', '400018': 'Mumbai', '400019': 'Mumbai', '400020': 'Mumbai',
  '400050': 'Mumbai', '400051': 'Mumbai', '400052': 'Mumbai', '400053': 'Mumbai', '400054': 'Mumbai',
  '400055': 'Mumbai', '400056': 'Mumbai', '400057': 'Mumbai', '400058': 'Mumbai', '400059': 'Mumbai',
  '400060': 'Mumbai', '400061': 'Mumbai', '400062': 'Mumbai', '400063': 'Mumbai', '400064': 'Mumbai',
  '400065': 'Mumbai', '400066': 'Mumbai', '400067': 'Mumbai', '400068': 'Mumbai', '400069': 'Mumbai',
  '400070': 'Mumbai', '400071': 'Mumbai', '400072': 'Mumbai', '400073': 'Mumbai', '400074': 'Mumbai',
  '400075': 'Mumbai', '400076': 'Mumbai', '400077': 'Mumbai', '400078': 'Mumbai', '400079': 'Mumbai',
  '400080': 'Mumbai', '400081': 'Mumbai', '400082': 'Mumbai', '400083': 'Mumbai', '400084': 'Mumbai',
  '400085': 'Mumbai', '400086': 'Mumbai', '400087': 'Mumbai', '400088': 'Mumbai', '400089': 'Mumbai',
  '400090': 'Mumbai', '400091': 'Mumbai', '400092': 'Mumbai', '400093': 'Mumbai', '400094': 'Mumbai',
  '400095': 'Mumbai', '400096': 'Mumbai', '400097': 'Mumbai', '400098': 'Mumbai', '400099': 'Mumbai',
  '400100': 'Mumbai', '400101': 'Mumbai', '400102': 'Mumbai', '400103': 'Mumbai', '400104': 'Mumbai',
  '560001': 'Bangalore', '560002': 'Bangalore', '560003': 'Bangalore', '560004': 'Bangalore', '560005': 'Bangalore',
  '560006': 'Bangalore', '560007': 'Bangalore', '560008': 'Bangalore', '560009': 'Bangalore', '560010': 'Bangalore',
  '560011': 'Bangalore', '560012': 'Bangalore', '560013': 'Bangalore', '560014': 'Bangalore', '560015': 'Bangalore',
  '560016': 'Bangalore', '560017': 'Bangalore', '560018': 'Bangalore', '560019': 'Bangalore', '560020': 'Bangalore',
  '560021': 'Bangalore', '560022': 'Bangalore', '560023': 'Bangalore', '560024': 'Bangalore', '560025': 'Bangalore',
  '560026': 'Bangalore', '560027': 'Bangalore', '560028': 'Bangalore', '560029': 'Bangalore', '560030': 'Bangalore',
  '560031': 'Bangalore', '560032': 'Bangalore', '560033': 'Bangalore', '560034': 'Bangalore', '560035': 'Bangalore',
  '560036': 'Bangalore', '560037': 'Bangalore', '560038': 'Bangalore', '560039': 'Bangalore', '560040': 'Bangalore',
  '560041': 'Bangalore', '560042': 'Bangalore', '560043': 'Bangalore', '560044': 'Bangalore', '560045': 'Bangalore',
  '560046': 'Bangalore', '560047': 'Bangalore', '560048': 'Bangalore', '560049': 'Bangalore', '560050': 'Bangalore',
  '560051': 'Bangalore', '560052': 'Bangalore', '560053': 'Bangalore', '560054': 'Bangalore', '560055': 'Bangalore',
  '560056': 'Bangalore', '560057': 'Bangalore', '560058': 'Bangalore', '560059': 'Bangalore', '560060': 'Bangalore',
  '560061': 'Bangalore', '560062': 'Bangalore', '560063': 'Bangalore', '560064': 'Bangalore', '560065': 'Bangalore',
  '560066': 'Bangalore', '560067': 'Bangalore', '560068': 'Bangalore', '560069': 'Bangalore', '560070': 'Bangalore',
  '500001': 'Hyderabad', '500002': 'Hyderabad', '500003': 'Hyderabad', '500004': 'Hyderabad', '500005': 'Hyderabad',
  '500006': 'Hyderabad', '500007': 'Hyderabad', '500008': 'Hyderabad', '500009': 'Hyderabad', '500010': 'Hyderabad',
  '500011': 'Hyderabad', '500012': 'Hyderabad', '500013': 'Hyderabad', '500014': 'Hyderabad', '500015': 'Hyderabad',
  '500016': 'Hyderabad', '500017': 'Hyderabad', '500018': 'Hyderabad', '500019': 'Hyderabad', '500020': 'Hyderabad',
  '500021': 'Hyderabad', '500022': 'Hyderabad', '500023': 'Hyderabad', '500024': 'Hyderabad', '500025': 'Hyderabad',
  '500026': 'Hyderabad', '500027': 'Hyderabad', '500028': 'Hyderabad', '500029': 'Hyderabad', '500030': 'Hyderabad',
  '500031': 'Hyderabad', '500032': 'Hyderabad', '500033': 'Hyderabad', '500034': 'Hyderabad', '500035': 'Hyderabad',
  '500036': 'Hyderabad', '500037': 'Hyderabad', '500038': 'Hyderabad', '500039': 'Hyderabad', '500040': 'Hyderabad',
  '600001': 'Chennai', '600002': 'Chennai', '600003': 'Chennai', '600004': 'Chennai', '600005': 'Chennai',
  '600006': 'Chennai', '600007': 'Chennai', '600008': 'Chennai', '600009': 'Chennai', '600010': 'Chennai',
  '600011': 'Chennai', '600012': 'Chennai', '600013': 'Chennai', '600014': 'Chennai', '600015': 'Chennai',
  '600016': 'Chennai', '600017': 'Chennai', '600018': 'Chennai', '600019': 'Chennai', '600020': 'Chennai',
  '600021': 'Chennai', '600022': 'Chennai', '600023': 'Chennai', '600024': 'Chennai', '600025': 'Chennai',
  '600026': 'Chennai', '600027': 'Chennai', '600028': 'Chennai', '600029': 'Chennai', '600030': 'Chennai',
  '600031': 'Chennai', '600032': 'Chennai', '600033': 'Chennai', '600034': 'Chennai', '600035': 'Chennai',
  '600036': 'Chennai', '600037': 'Chennai', '600038': 'Chennai', '600039': 'Chennai', '600040': 'Chennai',
  '700001': 'Kolkata', '700002': 'Kolkata', '700003': 'Kolkata', '700004': 'Kolkata', '700005': 'Kolkata',
  '700006': 'Kolkata', '700007': 'Kolkata', '700008': 'Kolkata', '700009': 'Kolkata', '700010': 'Kolkata',
  '700011': 'Kolkata', '700012': 'Kolkata', '700013': 'Kolkata', '700014': 'Kolkata', '700015': 'Kolkata',
  '700016': 'Kolkata', '700017': 'Kolkata', '700018': 'Kolkata', '700019': 'Kolkata', '700020': 'Kolkata',
  '411001': 'Pune', '411002': 'Pune', '411003': 'Pune', '411004': 'Pune', '411005': 'Pune',
  '411006': 'Pune', '411007': 'Pune', '411008': 'Pune', '411009': 'Pune', '411010': 'Pune',
  '411011': 'Pune', '411012': 'Pune', '411013': 'Pune', '411014': 'Pune', '411015': 'Pune',
  '411016': 'Pune', '411017': 'Pune', '411018': 'Pune', '411019': 'Pune', '411020': 'Pune',
  '411021': 'Pune', '411022': 'Pune', '411023': 'Pune', '411024': 'Pune', '411025': 'Pune',
  '411026': 'Pune', '411027': 'Pune', '411028': 'Pune', '411029': 'Pune', '411030': 'Pune',
  '411031': 'Pune', '411032': 'Pune', '411033': 'Pune', '411034': 'Pune', '411035': 'Pune',
  '411036': 'Pune', '411037': 'Pune', '411038': 'Pune', '411039': 'Pune', '411040': 'Pune',
  '411041': 'Pune', '411042': 'Pune', '411043': 'Pune', '411044': 'Pune', '411045': 'Pune',
  '411046': 'Pune', '411047': 'Pune', '411048': 'Pune',
  '380001': 'Ahmedabad', '380002': 'Ahmedabad', '380003': 'Ahmedabad', '380004': 'Ahmedabad', '380005': 'Ahmedabad',
  '380006': 'Ahmedabad', '380007': 'Ahmedabad', '380008': 'Ahmedabad', '380009': 'Ahmedabad', '380010': 'Ahmedabad',
  '380011': 'Ahmedabad', '380012': 'Ahmedabad', '380013': 'Ahmedabad', '380014': 'Ahmedabad', '380015': 'Ahmedabad',
  '380016': 'Ahmedabad', '380017': 'Ahmedabad', '380018': 'Ahmedabad', '380019': 'Ahmedabad', '380020': 'Ahmedabad',
  '380021': 'Ahmedabad', '380022': 'Ahmedabad', '380023': 'Ahmedabad', '380024': 'Ahmedabad', '380025': 'Ahmedabad',
  '380026': 'Ahmedabad', '380027': 'Ahmedabad', '380028': 'Ahmedabad', '380029': 'Ahmedabad', '380030': 'Ahmedabad',
  '302001': 'Jaipur', '302002': 'Jaipur', '302003': 'Jaipur', '302004': 'Jaipur', '302005': 'Jaipur',
  '302006': 'Jaipur', '302007': 'Jaipur', '302008': 'Jaipur', '302009': 'Jaipur', '302010': 'Jaipur',
  '302011': 'Jaipur', '302012': 'Jaipur', '302013': 'Jaipur', '302014': 'Jaipur', '302015': 'Jaipur',
  '302016': 'Jaipur', '302017': 'Jaipur', '302018': 'Jaipur', '302019': 'Jaipur', '302020': 'Jaipur',
  '302021': 'Jaipur', '302022': 'Jaipur', '302023': 'Jaipur', '302024': 'Jaipur', '302025': 'Jaipur',
  '302026': 'Jaipur', '302027': 'Jaipur', '302028': 'Jaipur', '302029': 'Jaipur', '302030': 'Jaipur', '302033': 'Jaipur',
  '226001': 'Lucknow', '226002': 'Lucknow', '226003': 'Lucknow', '226004': 'Lucknow', '226005': 'Lucknow',
  '226006': 'Lucknow', '226007': 'Lucknow', '226008': 'Lucknow', '226009': 'Lucknow', '226010': 'Lucknow',
  '226011': 'Lucknow', '226012': 'Lucknow', '226013': 'Lucknow', '226014': 'Lucknow', '226015': 'Lucknow',
  '226016': 'Lucknow', '226017': 'Lucknow', '226018': 'Lucknow', '226019': 'Lucknow', '226020': 'Lucknow',
  '226021': 'Lucknow', '226022': 'Lucknow', '226023': 'Lucknow', '226024': 'Lucknow', '226025': 'Lucknow',
};

export function checkPincode(pincode) {
  const trimmed = pincode.trim();
  if (!/^\d{6}$/.test(trimmed)) {
    return { serviceable: false, city: null, message: 'Please enter a valid 6-digit pincode.' };
  }

  const city = SERVICEABLE_AREAS[trimmed];
  if (city) {
    return { serviceable: true, city, message: `Yes! We service ${city} (${trimmed}). Book a technician now!` };
  }

  // Check if it's in a nearby range of a serviceable city
  const prefix3 = trimmed.substring(0, 3);
  const nearbyCity = Object.entries(SERVICEABLE_AREAS).find(([code]) => code.startsWith(prefix3));
  if (nearbyCity) {
    return { serviceable: false, city: nearbyCity[1], message: `We don't cover pincode ${trimmed} yet, but we're active in nearby ${nearbyCity[1]}. Leave your number and we'll notify you when we expand!` };
  }

  return { serviceable: false, city: null, message: `We haven't reached pincode ${trimmed} yet. We're expanding fast — leave your number to get notified!` };
}
