// Question pool. Each person gets 5 random questions from their trade.
// There is no answer key here on purpose: the AI grades from its own expertise,
// so nothing in this repo or in the browser reveals the answers.
const TRADES = {
  "electrician": {
    "en": "Electrician",
    "pool": [
      {
        "id": "el1",
        "text": "You have to replace a faulty socket in a customer's house. What steps do you take to make the work safe before you touch the wires?"
      },
      {
        "id": "el2",
        "text": "Why is earthing important in house wiring, and what can happen if it is missing or bad?"
      },
      {
        "id": "el3",
        "text": "A customer says the MCB trips every time the AC is switched on. How will you find the problem?"
      },
      {
        "id": "el4",
        "text": "Which wire colours do you use for live, neutral and earth in normal single-phase house wiring, and why does colour coding matter?"
      },
      {
        "id": "el5",
        "text": "How do you choose the right wire size for a 1.5 ton AC point?"
      },
      {
        "id": "el6",
        "text": "A ceiling fan runs slow and makes a humming sound. What do you check, in what order?"
      },
      {
        "id": "el7",
        "text": "What is the difference between an MCB and a fuse, and when would you also fit an ELCB or RCCB?"
      },
      {
        "id": "el8",
        "text": "How do you check that a wire is live without getting a shock? Which tools do you use and how?"
      }
    ]
  },
  "plumber": {
    "en": "Plumber",
    "pool": [
      {
        "id": "pl1",
        "text": "A tap is dripping water from the base of the handle. How will you repair it?"
      },
      {
        "id": "pl2",
        "text": "The toilet flush tank keeps running and the water never stops. What could be wrong and how do you fix it?"
      },
      {
        "id": "pl3",
        "text": "A PVC pipe joint is leaking. Explain the steps to fix it properly."
      },
      {
        "id": "pl4",
        "text": "Water pressure is low in only one bathroom, but fine in the rest of the house. What do you check?"
      },
      {
        "id": "pl5",
        "text": "What safety steps do you take before cutting into an existing water line?"
      },
      {
        "id": "pl6",
        "text": "The overhead water tank overflows every morning. What is the reason and how do you fix it?"
      },
      {
        "id": "pl7",
        "text": "A kitchen sink drain is completely blocked. How do you clear it without damaging the pipe?"
      },
      {
        "id": "pl8",
        "text": "The bathroom shower gives only cold water even though the geyser is on. What do you check?"
      }
    ]
  },
  "mechanic": {
    "en": "Mechanic",
    "pool": [
      {
        "id": "me1",
        "text": "A vehicle's engine will not start in the morning. What are the first things you check?"
      },
      {
        "id": "me2",
        "text": "The brakes feel soft or spongy when pressed. What are the likely causes and how do you fix them?"
      },
      {
        "id": "me3",
        "text": "How often should engine oil be changed and why does it matter?"
      },
      {
        "id": "me4",
        "text": "A car pulls to one side while driving straight. What could be the reasons?"
      },
      {
        "id": "me5",
        "text": "The engine is overheating. What do you check, and what should you never do?"
      },
      {
        "id": "me6",
        "text": "A two-wheeler's mileage has suddenly dropped. What do you check and why?"
      },
      {
        "id": "me7",
        "text": "The clutch is slipping: the engine revs but the vehicle does not pick up speed. What are the causes and the fix?"
      },
      {
        "id": "me8",
        "text": "You hear a steady knocking sound from the engine. How do you find out the cause?"
      }
    ]
  },
  "mobile_repair": {
    "en": "Mobile repair",
    "pool": [
      {
        "id": "mr1",
        "text": "A customer's phone does not charge. What do you check, in what order, before opening the phone?"
      },
      {
        "id": "mr2",
        "text": "A phone screen is cracked but the touch still works. What steps do you follow to replace the display safely, and what can go wrong?"
      },
      {
        "id": "mr3",
        "text": "A phone fell in water and will not switch on. What should the customer do right away, and what will you do in the shop?"
      },
      {
        "id": "mr4",
        "text": "You open a phone and find the battery is swollen. What do you do and what do you tell the customer?"
      },
      {
        "id": "mr5",
        "text": "A phone gets very hot and the battery drains in a few hours. How do you find the cause?"
      },
      {
        "id": "mr6",
        "text": "A customer hands you a phone to repair. How do you protect their data and privacy?"
      },
      {
        "id": "mr7",
        "text": "A phone shows 'no service' or the network keeps dropping. What do you check?"
      }
    ]
  },
  "laptop_repair": {
    "en": "Laptop repair",
    "pool": [
      {
        "id": "lr1",
        "text": "A laptop does not power on at all. What do you check, step by step?"
      },
      {
        "id": "lr2",
        "text": "The laptop turns on but nothing shows on the screen. How do you find out whether the problem is the screen, the RAM or something else?"
      },
      {
        "id": "lr3",
        "text": "A laptop is very slow, the fan is loud and it gets hot. What do you do?"
      },
      {
        "id": "lr4",
        "text": "The laptop battery shows 'plugged in, not charging'. How do you diagnose it?"
      },
      {
        "id": "lr5",
        "text": "What safety steps do you take before opening a laptop and handling its parts (static, battery, power)?"
      },
      {
        "id": "lr6",
        "text": "Some keyboard keys stopped working after a liquid spill. How do you repair it?"
      },
      {
        "id": "lr7",
        "text": "The laptop shows 'no bootable device' or keeps restarting. What do you check, and how do you protect the customer's data?"
      }
    ]
  },
  "ac_technician": {
    "en": "AC technician",
    "pool": [
      {
        "id": "ac1",
        "text": "A split AC is running but not cooling the room. What do you check?"
      },
      {
        "id": "ac2",
        "text": "Water is dripping from the indoor unit of a split AC. What are the causes and how do you fix it?"
      },
      {
        "id": "ac3",
        "text": "How do you check whether the AC gas (refrigerant) is low, and what do you do about it?"
      },
      {
        "id": "ac4",
        "text": "The outdoor unit makes a loud noise or the compressor does not start. What do you check?"
      },
      {
        "id": "ac5",
        "text": "What do you check and clean during a routine AC service before summer?"
      },
      {
        "id": "ac6",
        "text": "What safety steps do you take while working on an AC (electrical, height, gas)?"
      },
      {
        "id": "ac7",
        "text": "The AC trips the MCB or shows an error code. How do you diagnose it?"
      }
    ]
  },
  "carpenter": {
    "en": "Carpenter",
    "pool": [
      {
        "id": "ca1",
        "text": "A wooden door has become stuck and does not close properly. What are the reasons and how do you fix it?"
      },
      {
        "id": "ca2",
        "text": "How do you choose between solid wood, plywood and MDF for a kitchen cabinet, and why?"
      },
      {
        "id": "ca3",
        "text": "How do you make sure a joint, such as the corner of a wooden frame, is strong and square?"
      },
      {
        "id": "ca4",
        "text": "A wardrobe door is sagging because of the hinge. How do you repair it?"
      },
      {
        "id": "ca5",
        "text": "What safety steps do you take when using a circular saw or a router?"
      },
      {
        "id": "ca6",
        "text": "How do you measure and mark before cutting so that you waste less material and avoid mistakes?"
      },
      {
        "id": "ca7",
        "text": "A wooden table has termite damage. What do you do?"
      }
    ]
  },
  "welder": {
    "en": "Welder",
    "pool": [
      {
        "id": "we1",
        "text": "Before you start welding, what safety gear and checks do you use?"
      },
      {
        "id": "we2",
        "text": "How do you prepare the metal before welding so that the weld is strong?"
      },
      {
        "id": "we3",
        "text": "The weld has small holes (porosity) and a lot of spatter. What are the causes and the fix?"
      },
      {
        "id": "we4",
        "text": "How do you choose the electrode and the current for arc welding a 6 mm mild steel plate?"
      },
      {
        "id": "we5",
        "text": "A welded joint cracks after it cools. Why does this happen and how do you prevent it?"
      },
      {
        "id": "we6",
        "text": "What are the fire and gas safety steps in a workshop when you weld or do gas cutting?"
      },
      {
        "id": "we7",
        "text": "How do you check the quality of a weld without special machines?"
      }
    ]
  }
};

function publicTrades() {
  return Object.entries(TRADES).map(([key, t]) => ({ key, en: t.en, count: t.pool.length }));
}

module.exports = { TRADES, publicTrades };
