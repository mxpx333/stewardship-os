/* Arkansas permit test question bank.
   Written from the Arkansas Driver License Study Guide, Volume 1, Edition 10
   (revision of Nov 12, 2026). "p" is the handbook page the fact comes from.

   Q(id, topic, question, [CORRECT, wrong, wrong], why, page, sign)
   T(id, topic, statement, isTrue, why, page, sign)
   The correct choice is always written first; the app shuffles choices.
   Never reuse or renumber an id: saved progress is keyed by it. */

window.TOPICS = [
  { id: "signs",  name: "Signs & Signals",          icon: "🛑" },
  { id: "lanes",  name: "Lanes, Turns & Passing",   icon: "↪️" },
  { id: "row",    name: "Right-of-Way",             icon: "🤝" },
  { id: "park",   name: "Parking",                  icon: "🅿️" },
  { id: "speed",  name: "Speed, Space & Weather",   icon: "🌧️" },
  { id: "see",    name: "Lights, Horn & Phones",    icon: "💡" },
  { id: "law",    name: "Arkansas Laws",            icon: "⚖️" },
  { id: "share",  name: "Trucks, Bikes & Motorcycles", icon: "🚚" },
  { id: "fit",    name: "Alcohol & Driver Fitness", icon: "🚫" },
  { id: "emer",   name: "Emergencies & Crashes",    icon: "🚨" },
  { id: "permit", name: "Permit & Driving Test",    icon: "🪪" }
];

window.QUESTIONS = [];
(function () {
  var seen = {};
  function add(o) {
    if (seen[o.id]) throw new Error("Duplicate question id " + o.id);
    seen[o.id] = 1;
    window.QUESTIONS.push(o);
  }
  function Q(id, topic, q, choices, why, p, sign) {
    add({ id: id, topic: topic, q: q, choices: choices, why: why, p: p, sign: sign || null, tf: false });
  }
  function T(id, topic, q, isTrue, why, p, sign) {
    add({ id: id, topic: topic, q: q, choices: isTrue ? ["True", "False"] : ["False", "True"], why: why, p: p, sign: sign || null, tf: true });
  }

  /* ---------- Signs & Signals ---------- */
  Q("s1", "signs", "What shape is a stop sign?", ["Octagon (8 sides)", "Triangle", "Diamond"], "The stop sign is the only 8-sided sign: red with white letters.", 25, "stop");
  Q("s2", "signs", "What colors is a stop sign?", ["Red with white letters", "Yellow with black letters", "White with red letters"], "A stop sign is red with white letters.", 25, "stop");
  Q("s3", "signs", "At a stop sign you must:", ["Come to a complete stop and wait until crossing vehicles and pedestrians have cleared", "Slow down and go if nothing is coming", "Stop only if another car is already there"], "A stop sign always means a complete stop.", 25);
  T("s4", "signs", "A “rolling stop” is allowed at a stop sign when there is no other traffic.", false, "You must always come to a complete stop.", 25);
  Q("s5", "signs", "There is a stop line painted at a stop sign. Where do you stop?", ["Before your vehicle reaches the stop line", "In the crosswalk", "Past the line, where you can see better"], "Make a complete stop before the vehicle reaches the line.", 34);
  Q("s6", "signs", "You are at a stop sign and something blocks your view. You should:", ["Make a complete stop, then pull forward to see", "Roll forward slowly without stopping", "Honk and go"], "Stop completely first, then ease forward until you can see.", 25);
  Q("s7", "signs", "What shape is a yield sign?", ["Triangle", "Octagon", "Circle"], "A yield sign is triangular.", 26, "yield");
  Q("s8", "signs", "A yield sign means:", ["Slow down and give the right of way to traffic in the intersection, stopping if necessary", "Always come to a complete stop", "You have the right of way"], "Yield to other vehicles and stop when necessary.", 26, "yield");
  Q("s9", "signs", "A driver who fails to yield can be fined up to $1,000 and have their license suspended for:", ["180 days", "30 days", "90 days"], "Up to $1,000 and a 180-day suspension.", 26);
  Q("s10", "signs", "This sign means:", ["Do not enter", "No parking", "Stop sign ahead"], "A Do Not Enter sign means something is not allowed: you may not enter.", 26, "dne");
  Q("s11", "signs", "A reflective orange triangle with a red border on the back of a vehicle means:", ["The vehicle travels slower than normal traffic", "The vehicle carries hazardous materials", "It is an emergency vehicle"], "That is the slow-moving vehicle sign.", 26, "smv");
  Q("s12", "signs", "Farm tractors and other slow-moving vehicles usually travel:", ["25 mph or less", "40 mph or less", "10 mph or less"], "Farm tractors, animal-drawn vehicles and road maintenance vehicles usually travel 25 mph or less.", 57, "smv");
  Q("s13", "signs", "Warning signs are usually:", ["Yellow with black letters or symbols, and diamond-shaped", "White rectangles with black letters", "Red circles with white letters"], "Warning signs are yellow and black; most are diamonds.", 27);
  Q("s14", "signs", "Regulation signs are usually:", ["White squares or rectangles with black and/or red letters or symbols", "Yellow diamonds with black symbols", "Orange triangles"], "Regulation signs give rules: direction, lane use, turning, parking.", 27);
  Q("s15", "signs", "A sign with a red circle and a red slash over a symbol means:", ["That maneuver is not allowed", "That maneuver is recommended", "Use caution when making that maneuver"], "Red circle + slash = prohibited.", 27);
  Q("s16", "signs", "This sign means:", ["No left turn", "No U-turn", "Left turn only"], "Red circle and slash over a left-turn arrow: no left turn.", 27, "noLeft");
  Q("s17", "signs", "This sign means:", ["No U-turn", "No left turn", "Winding road"], "Red circle and slash over a U-turn arrow: no U-turn.", 27, "noU");
  Q("s18", "signs", "This sign means:", ["Traffic signal ahead", "4-way stop ahead", "Railroad crossing"], "A warning that a traffic light is ahead.", 27, "signalAhead");
  Q("s19", "signs", "This sign means:", ["Slippery when wet", "Curve ahead", "Winding road"], "The car with skid lines warns the road is slippery when wet.", 27, "slippery");
  Q("s20", "signs", "This sign means:", ["Lane ends", "Two-way street", "One-way street"], "A traffic lane is ending ahead.", 27, "laneEnds");
  Q("s21", "signs", "This sign means:", ["Two-way traffic", "Divided highway", "No passing zone"], "Arrows pointing opposite ways: two-way traffic.", 27, "twoWay");
  Q("s22", "signs", "This sign means:", ["Intersection ahead", "4-way stop", "Hospital zone"], "The cross warns of an intersection ahead.", 27, "crossroad");
  Q("s23", "signs", "This sign means:", ["Divided highway", "Lane ends", "Shifting lanes"], "Two arrows passing either side of an island: divided highway.", 27, "divided");
  Q("s24", "signs", "This sign means:", ["Pedestrian crossing", "School crossing", "Playground"], "A single walker on a yellow diamond: pedestrian crossing.", 27, "ped");
  Q("s25", "signs", "This five-sided sign means:", ["School zone or school crossing", "Pedestrian crossing", "Hospital ahead"], "The five-sided (pentagon) sign with two walkers marks a school zone or crossing.", 27, "school");
  Q("s26", "signs", "This sign means:", ["Merging traffic", "Lane ends", "Divided highway"], "Traffic is merging from the side.", 27, "merge");
  Q("s27", "signs", "This orange sign means:", ["Road work (construction) ahead", "Detour required", "Regulations ahead"], "Orange signs warn that people are working on or near the highway.", 18, "workAhead");
  Q("s28", "signs", "This orange sign means:", ["A flagger is ahead", "A stop sign is ahead", "School crossing"], "A person holding a flag: a flagger is controlling traffic ahead.", 18, "flagger");
  Q("s29", "signs", "Work zone signs are most often what color?", ["Orange", "Blue", "Green"], "Work zone signs are diamond or rectangular; the background may be orange, white or black.", 18);
  Q("s30", "signs", "Flashing green lights on a roadway construction or maintenance vehicle mean:", ["An active work zone: use caution and slow down", "You may pass on either side", "The vehicle is about to turn"], "Arkansas allows flashing green lights on work vehicles; they mean an active work zone.", 18);
  Q("s31", "signs", "A round yellow sign with a black X and “RR” means:", ["Railroad crossing ahead: slow down, look and listen, be ready to stop", "No passing zone", "Road closed"], "This is the railroad advance warning sign.", 28, "rrAdvance");
  Q("s32", "signs", "A white X-shaped sign with black letters (the crossbuck):", ["Marks the railroad crossing and requires you to yield to trains", "Means the crossing is closed", "Means railroad workers are ahead"], "The crossbuck marks the grade crossing; yield the right of way to the train.", 28, "crossbuck");
  Q("s33", "signs", "A number on a sign beneath the crossbuck tells you:", ["How many tracks are at the crossing", "The speed limit for trains", "How far away the crossing is"], "More than one track can mean more than one train.", 30);
  Q("s34", "signs", "An EXEMPT sign at a railroad crossing means:", ["The crossing has been abandoned or is no longer used", "Cars do not have to yield to trains", "Only trucks must stop"], "EXEMPT means the crossing has been abandoned or its use discontinued.", 29);
  Q("s35", "signs", "The Emergency Notification System (ENS) sign at a railroad crossing gives:", ["Emergency contact information to reach the railroad and identify the crossing", "The train schedule", "The speed limit at the crossing"], "It lets the public call the railroad responsible for that exact crossing in an emergency.", 29);
  Q("s36", "signs", "The red lights at a railroad crossing are flashing but you don't see a train. You should:", ["Not cross", "Cross quickly", "Look both ways, then cross"], "Even if no train appears, do not cross while the red lights flash.", 29);
  Q("s37", "signs", "The crossing gates start to come down while you are already crossing the tracks. You should:", ["Keep going, even if it means breaking the gate", "Stop on the tracks", "Back up"], "Keep going, even if you break the gate.", 29);
  T("s38", "signs", "You may drive around lowered railroad gates if you can't see a train.", false, "Never go around crossing gates. It is unsafe and illegal.", 29);
  Q("s39", "signs", "Which of these must stop at all railroad crossings?", ["School bus", "Ambulance", "Fire truck"], "School buses are required to stop at all railroad crossings.", 28);
  Q("s40", "signs", "If you drive a manual transmission, when crossing railroad tracks you should:", ["Not shift gears while crossing", "Shift into neutral", "Shift into the highest gear"], "Shifting on the tracks could stall the engine.", 28);
  Q("s41", "signs", "A train has just passed at a crossing with more than one track. You should cross:", ["Only when the train is well down the tracks", "As soon as the last car passes", "When the car ahead of you goes"], "Another train may be coming on the other track.", 30);
  Q("s42", "signs", "You approach a railroad crossing with no gates or safety barrier. You should:", ["Cross after checking both directions", "Cross without slowing", "Honk and cross"], "Look up and down the track and always expect a train.", 29);
  Q("s43", "signs", "A steady yellow traffic light means:", ["The signal is changing from green to red: stop if it is safe to do so", "Speed up to clear the intersection", "The same as a green light"], "Yellow means caution; the light is about to turn red.", 23);
  Q("s44", "signs", "Your light turns green but vehicles are still in the intersection. You must:", ["Let them clear before you go", "Go, because you have the right of way", "Honk until they move"], "Allow traffic already in the intersection to clear.", 23);
  Q("s45", "signs", "A flashing red light means:", ["The same as a stop sign: stop completely, then go when safe", "Slow down and proceed with caution", "Wait until it turns green"], "Treat a flashing red light like a stop sign.", 24, "flashRed");
  Q("s46", "signs", "A flashing yellow light means:", ["Slow down and proceed with caution", "Stop immediately", "Speed up through the intersection"], "Flashing yellow: slow down, proceed with caution.", 24, "flashYellow");
  Q("s47", "signs", "A steady red arrow means:", ["You may not turn in the direction of the arrow", "Yield to oncoming traffic, then turn", "Turn after slowing down"], "A red arrow means stop; no turn in that direction.", 24, "redArrow");
  Q("s48", "signs", "A flashing yellow arrow means:", ["Left turns are permitted, but yield to oncoming traffic and pedestrians", "Your left turn is protected", "Stop and wait for a green arrow"], "You may turn left after yielding, with caution.", 24, "flashYellowArrow");
  Q("s49", "signs", "A green arrow means:", ["You may turn in the direction of the arrow; opposing traffic must stop", "Yield to oncoming traffic before turning", "Go straight only"], "A green arrow is a protected turn.", 24, "greenArrow");
  Q("s50", "signs", "A steady yellow arrow means:", ["The signal is about to turn red: stop if it is safe", "Turn quickly", "Your turn is protected"], "It is getting ready to turn red.", 24, "yellowArrow");
  Q("s51", "signs", "When may you turn right on a red light?", ["After a complete stop and checking for traffic and pedestrians, unless a sign prohibits it", "Never", "Without stopping, if the way is clear"], "Stop first, check, and obey any “no right on red” sign.", 25);
  T("s52", "signs", "A flagger's instructions overrule other traffic signals and devices.", true, "Always obey the flagger.", 22);
  T("s53", "signs", "The maximum speed limit is for ideal conditions and should be reduced for slippery roads or poor visibility.", true, "Posted limits assume ideal conditions.", 25);
  T("s54", "signs", "You must obey a school crossing guard who is directing traffic.", true, "Law enforcement, highway personnel and school crossing guards are all traffic controls you must obey.", 23);

  /* ---------- Lanes, Turns & Passing ---------- */
  Q("l1", "lanes", "The solid white line along the side of the road (the fog line) shows:", ["The outer edge of the roadway", "The center of the road", "A bicycle lane"], "The fog line marks the outer edge.", 31, "fogLine");
  Q("l2", "lanes", "A dashed white line between lanes means:", ["You may cross it to change lanes when safe", "You may not change lanes", "Traffic on the other side is coming toward you"], "Dashed white lines separate lanes going the same direction.", 31, "dashWhite");
  Q("l3", "lanes", "White lane lines separate traffic that is:", ["Moving in the same direction", "Moving in opposite directions", "Parked"], "White = same direction. Yellow = opposite directions.", 31);
  Q("l4", "lanes", "A solid double yellow line in the center of the road means:", ["Passing is prohibited in both directions", "Passing is allowed in both directions", "It is a one-way road"], "No passing for vehicles traveling in either direction.", 31, "dblYellow");
  T("l5", "lanes", "You may cross a solid yellow line to turn into a driveway if no traffic is coming.", true, "Crossing to turn into a driveway is allowed when there is no opposing traffic.", 31);
  Q("l6", "lanes", "A broken yellow line between opposing lanes means:", ["You may cross to pass if there is no oncoming traffic", "Passing is never allowed", "Both lanes go the same direction"], "Broken yellow: passing allowed when clear.", 31, "brokenYellow");
  Q("l7", "lanes", "Yellow center lines separate traffic that is:", ["Moving in opposite directions", "Moving in the same direction", "Turning right"], "Yellow separates opposing traffic.", 31);
  Q("l8", "lanes", "A shared center lane is for:", ["Left turns, by vehicles traveling in either direction", "Passing slower vehicles", "Speeding up to merge"], "Shared center lanes are reserved for left turns.", 32);
  T("l9", "lanes", "You may use the center left-turn lane as an acceleration lane.", false, "It may be used as part of a left turn, but not as an acceleration lane.", 32);
  Q("l10", "lanes", "You missed your turn or exit. You should:", ["Keep going to a safe turnaround area", "Back up along the shoulder", "Stop and wait for a gap"], "Never back up in a travel lane.", 32);
  T("l11", "lanes", "It is legal to back up in a travel lane if you miss your turn.", false, "Backing in any travel lane is illegal and unsafe.", 32);
  Q("l12", "lanes", "On a road with three or more lanes going your direction, you should:", ["Stay in the right lane except to pass", "Stay in the left lane", "Change lanes often to keep traffic flowing"], "Right lane, except to pass.", 32);
  Q("l13", "lanes", "On a three-lane road with a lot of merging traffic, use:", ["The center travel lane", "The left lane", "The shoulder"], "Use the center lane when there is a lot of merging traffic.", 32);
  T("l14", "lanes", "You should never drive on the shoulder unless directed by a police officer.", true, "Never drive on the shoulder of any street or road unless an officer directs you.", 32);
  Q("l15", "lanes", "On a multi-lane road, which lane is meant for passing slower vehicles?", ["The leftmost lane", "The rightmost lane", "Any lane that is clear"], "The far-left lane is for passing.", 32);
  T("l16", "lanes", "You may pass on the shoulder if it is paved.", false, "Never pass on the shoulder, paved or not.", 32);
  Q("l17", "lanes", "When no signs or markings control a turn, you should turn into:", ["The lane closest to your direction of travel", "The lane farthest away", "Either lane"], "Turn into the closest lane going your direction.", 33);
  Q("l18", "lanes", "Why avoid swinging wide on a right turn?", ["The driver behind may think you are changing lanes and try to pass on your right", "It wears out your tires", "It is only a problem for trucks"], "A wide turn can invite someone to pass you on the right.", 33);
  Q("l19", "lanes", "When turning left, you should avoid:", ["Cutting the corner", "Signaling", "Slowing down"], "Cutting the corner could put you into a vehicle approaching from the left.", 33);
  Q("l20", "lanes", "On a multi-lane highway you are driving right beside another vehicle. You should:", ["Move ahead of it or drop behind it", "Stay beside it", "Honk so the driver knows you're there"], "Don't ride alongside other vehicles.", 34);
  Q("l21", "lanes", "Arkansas law says the left lane of a multilane highway is mainly for:", ["Passing another vehicle", "The fastest drivers", "Large trucks"], "The left lane is for overtaking and passing (plus a few exceptions, like a left exit).", 63);
  Q("l22", "lanes", "At night, after passing, it is safe to move back into your lane when:", ["You can see both headlights of the vehicle you passed in your rear-view mirror", "You can see one headlight in your side mirror", "You have counted to three"], "Both headlights in the rear-view mirror means there is enough room.", 63);
  Q("l23", "lanes", "At 55 mph, about how long does it take to pass another vehicle?", ["10 seconds", "4 seconds", "30 seconds"], "You need about a ten-second gap in oncoming traffic.", 62);
  Q("l24", "lanes", "To pass safely at 55 mph you need about how much clear road?", ["Over 1,600 feet (about 1/3 of a mile)", "About 500 feet", "About 1 mile"], "You and the oncoming car each travel over 800 feet in ten seconds.", 62);
  T("l25", "lanes", "You should not pass within 1/3 of a mile of a hill or curve.", true, "Always assume an oncoming vehicle is hidden by the hill or curve.", 62);
  Q("l26", "lanes", "As a rule, how many vehicles should you pass at a time?", ["One", "Two", "As many as you can"], "Only pass one vehicle at a time.", 61);
  Q("l27", "lanes", "It is especially dangerous to pass:", ["At intersections, railroad crossings and shopping center entrances", "On a straight, open highway", "When a broken yellow line is on your side"], "Vehicles may enter or cross the road there.", 62);
  Q("l28", "lanes", "You should signal at least how far before you turn or change lanes?", ["100 feet", "50 feet", "25 feet"], "Signal at least 100 feet before a turn, lane change, merge or parking.", 53);
  Q("l29", "lanes", "You plan to turn just past an intersection. When should you signal?", ["Just after you pass through the intersection", "Well before the intersection", "You don't need to signal"], "Signaling earlier could make others think you are turning at the intersection.", 53);
  Q("l30", "lanes", "After you finish a turn or lane change you should:", ["Turn your signal off", "Leave your signal on", "Turn on your flashers"], "A false turn signal is unsafe.", 53);
  Q("l31", "lanes", "Before changing lanes you should:", ["Check your mirrors and look over your shoulder", "Check only your side mirrors", "Check only your rear-view mirror"], "Mirrors don't show your blind spots.", 49);
  Q("l32", "lanes", "A blind spot is:", ["An area around your vehicle you can't see in your mirrors", "The area directly in front of your car", "A dirty patch on the windshield"], "Blind spots are at the rear corners of your vehicle.", 50);
  Q("l33", "lanes", "You notice you are in another driver's blind spot. You should:", ["Get out of it quickly by speeding up or dropping back", "Stay there", "Honk"], "Don't linger in someone's blind spot.", 50);
  Q("l34", "lanes", "When backing up, you should:", ["Turn your body and look through the rear and side windows", "Use only your mirrors", "Back quickly to get out of the way"], "You can't see directly behind you in the mirrors. Back slowly.", 50);
  Q("l35", "lanes", "Before you get in your car to back out, you should:", ["Check behind the vehicle", "Test the horn", "Turn on the headlights"], "Children and small objects can't be seen from the driver's seat.", 50);
  Q("l36", "lanes", "For a sharp turn, such as at a corner, use which steering technique?", ["Hand-over-hand", "Palm of one hand", "One finger"], "Use hand-over-hand; don't turn the wheel with your palm.", 44);
  Q("l37", "lanes", "How should your hands be placed on the steering wheel?", ["On opposite sides of the wheel", "Together at the top", "Together at the bottom"], "Hands on opposite sides let you turn without letting go.", 44);
  Q("l38", "lanes", "When leaving a highway that has an exit ramp, you should:", ["Not slow down until you are on the exit ramp", "Slow down early in the travel lane", "Stop before the ramp"], "Keep up with traffic until you are on the ramp.", 56);
  Q("l39", "lanes", "When entering a highway from an entrance ramp, you should:", ["Use the ramp to reach the speed of traffic", "Stop at the end of the ramp", "Enter slowly, then speed up"], "Don't drive to the end of the ramp and stop.", 56);
  Q("l40", "lanes", "When merging or changing lanes, you need a gap of about:", ["4 seconds", "1 second", "10 seconds"], "A four-second gap leaves two seconds in front and two behind.", 61);
  Q("l41", "lanes", "To cross several lanes of traffic, you should:", ["Take one lane at a time", "Cross them all at once", "Speed up and cut across"], "One lane at a time.", 61);
  T("l42", "lanes", "You should never stop in a travel lane to drop off a passenger.", true, "Never stop in travel lanes for any reason; keep moving until you can safely pull off.", 32);

  /* ---------- Right-of-Way ---------- */
  Q("r1", "row", "At an intersection with no stop sign or traffic signal, you must yield to:", ["Vehicles approaching from the right", "Vehicles approaching from the left", "The larger vehicle"], "With no signs or signals, yield to the right.", 39);
  Q("r2", "row", "At a 4-WAY or ALL-WAY stop, who goes first?", ["The driver who reached the intersection first, after a complete stop", "The driver on the left", "The larger vehicle"], "First to arrive goes first.", 40);
  Q("r3", "row", "When turning left, you must yield to:", ["Oncoming cars going straight", "Cars behind you", "No one"], "Left-turning drivers yield to oncoming traffic.", 35);
  Q("r4", "row", "When entering a roundabout or traffic circle, you must:", ["Yield to drivers already in the circle", "Expect drivers in the circle to yield to you", "Stop and wait until it is empty"], "Traffic already in the circle has the right of way.", 35);
  Q("r5", "row", "A pedestrian with a white cane or a guide dog must be given:", ["Absolute right of way", "Right of way only in a crosswalk", "A tap of the horn"], "Blind pedestrians have absolute right of way.", 34);
  T("r6", "row", "You should honk to let a blind pedestrian know you are there.", false, "The horn could confuse or frighten a blind pedestrian.", 35);
  Q("r7", "row", "You must yield to pedestrians who are:", ["In, or about to enter, a crosswalk", "Only in marked crosswalks", "Only when they have a walk signal"], "Yield to pedestrians in or about to enter a crosswalk.", 34);
  T("r8", "row", "All crosswalks are marked with painted lines.", false, "Not all crosswalks are marked. Watch for pedestrians at every intersection.", 34);
  Q("r9", "row", "When entering a road from a driveway or alley, you must yield to:", ["Vehicles already on the road and pedestrians on the sidewalk", "Only large trucks", "No one, if you signal"], "Yield to traffic on the main road and to pedestrians as you cross the sidewalk.", 40);
  T("r10", "row", "It is illegal to drive on a sidewalk except to cross it.", true, "You may only cross a sidewalk, such as to enter a driveway.", 35);
  Q("r11", "row", "You should enter an intersection only when:", ["You can get all the way through without stopping", "Your light is green, no matter what", "The car ahead of you goes"], "Don't block the intersection.", 40);
  Q("r12", "row", "When one vehicle passes another going the same direction, who must yield?", ["The passing driver yields to the vehicle being passed", "The vehicle being passed", "Neither"], "The vehicle ahead may be slowing to turn or for a hazard you can't see.", 40);
  Q("r13", "row", "Right-of-way laws:", ["Say who must yield, but give no one an absolute right of way", "Give the right of way to the faster vehicle", "Only apply on highways"], "You must do everything possible to avoid a crash, regardless of who has the right of way.", 35);
  Q("r14", "row", "An emergency vehicle is coming with its siren and flashing lights on. You should:", ["Pull over to the right edge of the road", "Speed up to get out of the way", "Stop right where you are"], "Pull to the right edge, or as near to the right as possible.", 11);
  Q("r15", "row", "You are in an intersection when an emergency vehicle approaches. You should:", ["Drive through the intersection, then pull over", "Stop in the intersection", "Back out of the intersection"], "Clear the intersection first, then pull over.", 11);
  Q("r16", "row", "Your light is green but traffic is backed up across the intersection. You should:", ["Wait until you can get all the way across", "Pull in behind the last car", "Change lanes inside the intersection"], "You could get caught when the light changes, and drivers can be ticketed for blocking an intersection.", 61);
  Q("r17", "row", "An approaching car has its turn signal on and you want to pull out. You should:", ["Wait until the car actually starts to turn", "Pull out right away", "Flash your lights and go"], "The driver may be turning farther on, or forgot the signal.", 61);
  Q("r18", "row", "Before entering an intersection, you should look:", ["Left and right, then again toward oncoming traffic", "Straight ahead only", "Only to the right"], "Look left and right, and look a second time before crossing.", 48);

  /* ---------- Parking ---------- */
  Q("p1", "park", "You may not park within how many feet of a fire hydrant?", ["15 feet", "10 feet", "30 feet"], "Fire hydrant: 15 feet.", 42);
  Q("p2", "park", "You may not park within how many feet of a crosswalk at an intersection?", ["20 feet", "10 feet", "30 feet"], "Crosswalk at an intersection: 20 feet.", 42);
  Q("p3", "park", "You may not park within how many feet of a traffic signal, stop sign or yield sign?", ["30 feet", "15 feet", "50 feet"], "Signal, stop sign or yield sign: 30 feet.", 42);
  Q("p4", "park", "You may not park within how many feet of a railroad crossing?", ["50 feet", "15 feet", "20 feet"], "Railroad crossing: 50 feet.", 42);
  Q("p5", "park", "When parallel parked, your vehicle should be how far from the curb?", ["18 inches or less", "24 inches or less", "36 inches or less"], "Never more than 18 inches from the curb.", 41);
  T("p6", "park", "You should always park more than 18 inches from the curb.", false, "It is the opposite: 18 inches or less.", 41);
  Q("p7", "park", "You may not park within how many feet of a fire station driveway (same side of the street)?", ["20 feet", "10 feet", "50 feet"], "Fire station driveway: 20 feet.", 42);
  Q("p8", "park", "You may not park within how many feet of a pedestrian safety zone?", ["30 feet", "10 feet", "15 feet"], "Pedestrian safety zone: 30 feet.", 42);
  Q("p9", "park", "A curb painted red means:", ["Fire zone", "Loading zone", "Free parking"], "Red curb = fire zone.", 42);
  Q("p10", "park", "A curb painted yellow means:", ["Loading zone or other restriction", "Fire zone", "Handicapped parking"], "Yellow curb = loading zone or other restriction.", 42);
  Q("p11", "park", "When parking on a hill, you should:", ["Set the parking brake and turn the wheels sharply away from traffic", "Leave the wheels straight", "Leave the car in neutral"], "Turned wheels keep the car from rolling into traffic.", 41);
  Q("p12", "park", "When you leave your parked car, you should:", ["Set the parking brake and leave it in Park (or in gear for a manual)", "Leave it in neutral", "Leave the engine running"], "Always set the parking brake.", 41);
  Q("p13", "park", "After parking on a street, it is best to get out:", ["On the curb side", "On the street side", "Through the back"], "Exit on the curb side if possible; if not, check traffic first.", 41);
  T("p14", "park", "Double parking (parking beside another parked car) is allowed for a short stop.", false, "Double parking is on the Do Not Park list.", 42);
  T("p15", "park", "You may park on a bridge or in a tunnel if you turn on your flashers.", false, "Never park on a bridge, overpass, tunnel or underpass.", 42);
  Q("p16", "park", "You may NOT park:", ["Blocking a driveway", "In a marked parking space", "Along the curb, within 18 inches of it"], "Don't block a driveway, alley, private road or curb ramp.", 42);
  Q("p17", "park", "You want to parallel park but traffic is behind you. You should:", ["Signal, pull up next to the space, and let the vehicles pass first", "Back in quickly", "Find another space"], "Signal and let traffic go by before you park.", 60);
  Q("p18", "park", "A good parking spot is one that is:", ["Far enough from the road not to interfere with traffic, and visible from both directions", "As close to the travel lane as possible", "Just past the top of a hill"], "Park where you are out of traffic and can be seen.", 41);

  /* ---------- Speed, Space & Weather ---------- */
  Q("sp1", "speed", "To check that you are not following too closely, use the:", ["Two-second rule", "One-second rule", "Five-car rule"], "Follow no closer than two seconds.", 59);
  Q("sp2", "speed", "An average car going 55 mph needs about how far to stop?", ["225 feet", "100 feet", "525 feet"], "About 225 feet at 55 mph.", 54);
  Q("sp3", "speed", "At 40 mph, total stopping distance is about:", ["124 feet", "60 feet", "225 feet"], "About 124 feet at 40 mph.", 58);
  Q("sp4", "speed", "How far ahead should you be looking as you drive?", ["At least 15 seconds", "About 5 seconds", "About 60 seconds"], "Look at least fifteen seconds ahead.", 48);
  Q("sp5", "speed", "In the city, look down the road at least:", ["One city block", "One car length", "One mile"], "One block in the city; a quarter mile on highways and interstates.", 48);
  Q("sp6", "speed", "On highways and interstates, look down the road at least:", ["One-quarter mile", "100 feet", "Two miles"], "A quarter mile on highways; one block in the city.", 48);
  Q("sp7", "speed", "If a county judge has not set a speed limit on a county road, the limit is:", ["40 mph", "30 mph", "55 mph"], "County road default: 40 mph.", 26);
  Q("sp8", "speed", "Speeding more than 15 mph over the limit on a county road is a:", ["Class C misdemeanor", "Warning only", "Felony"], "More than 15 mph over is a Class C misdemeanor.", 26);
  Q("sp9", "speed", "The safest speed to drive in traffic is:", ["The same speed as other traffic", "Faster than other traffic", "Slower than other traffic"], "Vehicles moving at the same speed are less likely to collide.", 56);
  T("sp10", "speed", "Driving much slower than other traffic can be just as bad as speeding.", true, "It backs traffic up behind you.", 56);
  Q("sp11", "speed", "You are driving slowly and vehicles are stacking up behind you. You should:", ["Pull over and let them pass", "Speed up above the limit", "Ignore them"], "Pull over and allow them to pass.", 56);
  Q("sp12", "speed", "When should you slow down for a curve?", ["Before you enter the curve", "In the middle of the curve", "After the curve"], "Braking in a curve can cause a skid.", 54);
  Q("sp13", "speed", "On packed snow you should:", ["Cut your speed in half", "Slow down by 5 mph", "Drive the speed limit"], "Packed snow: half speed.", 55);
  Q("sp14", "speed", "On ice you should:", ["Slow down to a coast", "Cut your speed in half", "Keep to the speed limit"], "On ice, slow to a coast. If possible, don't drive at all.", 55);
  Q("sp15", "speed", "The road becomes very slippery with glare ice. You should:", ["Stop driving as soon as you can safely do so", "Speed up to get home faster", "Use cruise control"], "Stop driving as soon as it is safe.", 55);
  Q("sp16", "speed", "Which freeze first in cold weather?", ["Bridges and overpasses", "Flat open highway", "Tunnels"], "Bridges, overpasses and shady spots freeze first.", 55);
  Q("sp17", "speed", "When rain starts on a hot day, the pavement is most slippery:", ["For the first few minutes", "After it has rained for hours", "Once the rain stops"], "Heat brings oil to the surface until the rain washes it away.", 55);
  Q("sp18", "speed", "In rain, most tires have good traction up to about:", ["35 mph", "50 mph", "65 mph"], "Good traction up to 35 mph.", 55);
  Q("sp19", "speed", "In heavy rain, your tires can lose all traction at about:", ["50 mph", "35 mph", "70 mph"], "At 50 mph tires can lose all contact with the road.", 55);
  Q("sp20", "speed", "When tires ride up on water like water skis, it is called:", ["Hydroplaning", "Fishtailing", "Coasting"], "Hydroplaning. The best prevention is keeping your speed down.", 55);
  Q("sp21", "speed", "Your car starts to hydroplane. You should:", ["Ease off the gas and keep the wheel straight", "Brake hard", "Turn sharply toward the shoulder"], "Don't brake or turn until the tires grip again.", 55);
  Q("sp22", "speed", "Worn tires can cause your car to:", ["Hydroplane", "Overcorrect", "Idle too fast"], "Worn tires hydroplane more easily.", 55);
  Q("sp23", "speed", "Your headlights let you see about how far ahead?", ["400 feet", "100 feet", "1,000 feet"], "About 400 feet, so drive at a speed you can stop within: around 50 mph.", 58);
  Q("sp24", "speed", "If rain or fog keeps you from seeing more than 200 feet ahead, drive no faster than:", ["30 mph", "45 mph", "55 mph"], "No faster than 30 mph.", 58);
  Q("sp25", "speed", "The rule for checking whether you are driving too fast for conditions is the:", ["Four-second sight distance rule", "Ten-second rule", "Two-car rule"], "If you reach an object before counting four seconds, slow down.", 58);
  T("sp26", "speed", "You can get a ticket for driving too fast for conditions even at the speed limit.", true, "Speed limits are for ideal conditions.", 58);
  Q("sp27", "speed", "Someone is tailgating you on a multi-lane road. You should:", ["Move into the right lane when it is clear", "Brake suddenly to warn them", "Speed up"], "Never slow down quickly to discourage a tailgater.", 60);
  Q("sp28", "speed", "When stopped behind another vehicle on a hill, you should:", ["Leave extra space", "Pull up close", "Shift to neutral"], "The vehicle ahead could roll back.", 59);
  Q("sp29", "speed", "Towing a trailer:", ["Increases your stopping distance", "Decreases your stopping distance", "Has no effect on stopping"], "Extra weight means a longer stop.", 59);
  Q("sp30", "speed", "The “split the difference” rule means:", ["Steering a middle course between two hazards", "Splitting a lane with another car", "Driving halfway between two speed limits"], "For example, steer between oncoming cars and parked cars.", 60);
  Q("sp31", "speed", "You are about to pass a bicycle and an oncoming car is approaching. You should:", ["Slow down, let the car pass, then pass the bicycle", "Squeeze between them", "Speed up and pass quickly"], "Take hazards one at a time.", 60);
  Q("sp32", "speed", "You can reduce the time it takes to stop by:", ["Adjusting your speed to road and traffic conditions", "Driving over the speed limit", "Following closely"], "Adjust speed, be aware of your surroundings, obey limits.", 54);
  Q("sp33", "speed", "A work zone has no reduced speed limit posted. You should:", ["Obey the normally posted speed limit", "Drive 10 mph over", "Drive any speed"], "If no reduced limit is posted, the normal limit applies.", 17);
  Q("sp34", "speed", "Speed limits are posted for:", ["Ideal conditions", "Bad weather", "Heavy traffic"], "You must adjust for ice, rain and traffic.", 58);
  Q("sp35", "speed", "You should increase your following distance when:", ["Roads are slippery or visibility is poor", "Traffic is light", "The sun is behind you"], "Slippery roads and poor visibility both call for extra space.", 59);

  /* ---------- Lights, Horn & Phones ---------- */
  Q("v1", "see", "Headlights must be on:", ["From a half hour after sunset to a half hour before sunrise", "Only when it is completely dark", "Only on highways"], "Half hour after sunset until half hour before sunrise.", 51);
  Q("v2", "see", "Turn on your headlights any time you can't clearly see a person or object within:", ["500 feet", "200 feet", "1,000 feet"], "The distance is 500 feet.", 51);
  T("v3", "see", "Arkansas law requires headlights whenever windshield wipers are needed.", true, "Wipers on, headlights on.", 51);
  Q("v4", "see", "Dim your high beams when you come within how far of an oncoming vehicle?", ["500 feet", "200 feet", "100 feet"], "Oncoming vehicle: 500 feet.", 51);
  Q("v5", "see", "Use low beams when following another vehicle closer than:", ["200 feet", "500 feet", "50 feet"], "Following: 200 feet.", 51);
  Q("v6", "see", "In fog, snow or heavy rain you should use:", ["Low beams", "High beams", "Parking lights only"], "High beams reflect and cause glare.", 51);
  Q("v7", "see", "High beams let you see:", ["Twice as far as low beams", "The same as low beams", "Ten times as far"], "Use them when there are no oncoming vehicles.", 51);
  Q("v8", "see", "Parking lights may be used:", ["Only when parked", "At dawn and dusk", "In snow, rain or fog"], "It is illegal in Arkansas to drive using only parking lights.", 51);
  Q("v9", "see", "Which is a proper use of your horn?", ["A sharp blast when a child is about to run into the street", "Greeting a friend", "Telling a slow driver to speed up"], "Use the horn to warn of danger.", 52);
  Q("v10", "see", "You should NOT use your horn:", ["To tell another driver they made a mistake", "When another car is about to hit you", "When a pedestrian is stepping into your lane"], "Don't honk to scold, to hurry others, to greet friends, or near blind pedestrians.", 52);
  Q("v11", "see", "Emergency flashers (hazard lights) are used to:", ["Warn others of an emergency or a broken-down or parked vehicle on the roadside", "Thank another driver", "Drive in heavy traffic"], "They warn other drivers of an emergency.", 52);
  Q("v12", "see", "Reading or sending a text takes your eyes off the road for about:", ["4.6 seconds", "1 second", "10 seconds"], "At 55 mph that is the length of a football field with your eyes closed.", 45);
  Q("v13", "see", "The three types of distraction are visual, manual and:", ["Cognitive", "Physical", "Natural"], "Visual (eyes), manual (hands), cognitive (mind).", 46);
  Q("v14", "see", "A cognitive distraction takes:", ["Your mind off driving", "Your hands off the wheel", "Your eyes off the road"], "Cognitive = mind. Manual = hands. Visual = eyes.", 46);
  Q("v15", "see", "The leading cause of car crashes is:", ["Inattention", "Bad weather", "Mechanical failure"], "Being a safe driver depends on staying alert.", 48);
  Q("v16", "see", "A driver under 18 may use a cell phone while driving:", ["Only in an emergency. Even hands-free is not allowed", "Any time, with a hands-free device", "Any time, at red lights"], "Under 18: no cell phone use at all, hands-free included, except for an emergency.", 46);
  Q("v17", "see", "A driver who is 18 to 20 may use:", ["A hands-free device only", "A hand-held phone", "No phone of any kind"], "18 to 20: hands-free only; hand-held only for emergencies.", 4);
  T("v18", "see", "Texting while driving is legal once you turn 21.", false, "Text messages are not allowed regardless of age.", 4);
  Q("v19", "see", "Being a safe driver depends on you:", ["Being alert to your surroundings", "Driving fast", "Knowing shortcuts"], "Stay alert.", 43);

  /* ---------- Arkansas Laws ---------- */
  Q("a1", "law", "Arkansas law requires a seat belt for:", ["The driver and front-seat passengers", "The driver only", "Back-seat passengers only"], "It is illegal to drive, or be a front-seat passenger, without a seat belt.", 9);
  T("a2", "law", "An officer can stop you just for not wearing a seat belt.", true, "Since June 30, 2009 it is a primary violation.", 9);
  Q("a3", "law", "The fine for not wearing a seat belt is up to:", ["$25", "$100", "$250"], "Not to exceed $25, plus court costs.", 9);
  Q("a4", "law", "A child must ride in a child safety seat until:", ["6 years old and 60 pounds", "5 years old and 50 pounds", "4 years old and 40 pounds"], "Under 6 years and under 60 pounds: child safety seat.", 9);
  Q("a5", "law", "All children under what age must wear safety restraints?", ["15", "12", "10"], "All children under 15 must be restrained.", 9);
  Q("a6", "law", "It is illegal to smoke in a vehicle carrying a child younger than:", ["14", "5", "18"], "No smoking with a child under 14 in the vehicle.", 9);
  Q("a7", "law", "A first offense for littering can bring:", ["A fine up to $1,000 and up to 8 hours of community service", "A fine up to $250 and a warning", "A fine up to $500 and 2 hours of community service"], "First offense: up to $1,000 and not more than eight hours.", 10);
  Q("a8", "law", "Later littering convictions can bring:", ["A fine up to $2,000 and 24 hours of community service", "A fine up to $1,000 and 8 hours", "License suspension only"], "Subsequent: up to $2,000 and twenty-four hours.", 10);
  Q("a9", "law", "Inside a parked car, the temperature rises 15 degrees every:", ["9 minutes", "30 minutes", "60 minutes"], "Fifteen degrees every nine minutes.", 10);
  T("a10", "law", "It is fine to leave a pet in the car for a short time if the air conditioning was on first.", false, "Never leave children or pets unattended in a vehicle.", 10);
  Q("a11", "law", "On a multilane highway you approach a stopped police car with its lights on. You must:", ["Move over to the farthest lane from it, when possible", "Move to the lane closest to it", "Stop behind it"], "Arkansas's Move Over law.", 11);
  Q("a12", "law", "Besides police, Arkansas's Move Over law also covers stopped:", ["ARDOT, utility, construction vehicles and tow trucks", "Taxis", "Mail trucks only"], "Any of these stopped with flashing lights.", 21);
  Q("a13", "law", "If it is unsafe or impossible to move over for a stopped emergency vehicle, you should:", ["Slow down", "Keep the same speed", "Stop in your lane"], "Move over if able; otherwise slow down.", 21);
  Q("a14", "law", "A conviction under the Move Over law can suspend your license for up to:", ["6 months", "30 days", "2 years"], "Up to six months, plus fines and possible jail.", 11);
  Q("a15", "law", "A school bus is stopped with its red lights flashing. You must:", ["Stop and wait until the lights are turned off", "Slow down and pass carefully", "Stop only if you are behind the bus"], "Same lane, opposing lane, or at an intersection: you must make a complete stop.", 12);
  Q("a16", "law", "You don't have to stop for a school bus on the opposite side of a road divided by a median at least:", ["20 feet wide", "5 feet wide", "10 feet wide"], "The median must be 20 feet or more.", 12);
  T("a17", "law", "If the median is less than 20 feet wide, all lanes must stop for a school bus.", true, "Under 20 feet, everyone stops.", 13);
  Q("a18", "law", "Passing a stopped school bus with red lights flashing is a:", ["Misdemeanor: $250 to $1,000 fine and up to 90 days in jail", "Warning for a first offense", "$25 ticket"], "Minimum $250, up to $1,000, up to ninety days in jail, or both.", 13);
  T("a19", "law", "Under Isaac's Law, a driver who negligently causes a death while passing a school bus can be charged with a Class C felony.", true, "Negligent homicide, a Class C felony.", 13);
  Q("a20", "law", "After a school bus stop, you may go when:", ["The bus starts moving and its red lights are no longer flashing", "The last child is on the sidewalk", "The bus driver looks at you"], "Never pass until it moves without its red lights flashing.", 12);
  Q("a21", "law", "Fines for moving violations in a work zone with workers present are:", ["Doubled", "Tripled", "The same as anywhere"], "Fines double.", 19);
  Q("a22", "law", "Doubled fines in a work zone can be as high as:", ["$5,000", "$500", "$1,000"], "Up to $5,000 depending on the violation.", 19);
  T("a23", "law", "Fines also double in a Mobile Work Zone.", true, "Mobile and standard work zones are treated the same.", 19);
  Q("a24", "law", "When a flagger stops you, stop at the designated spot or at least:", ["A car length from the flagger", "Three feet from the flagger", "Right next to the flagger"], "At least a car length away.", 22);
  Q("a25", "law", "You see a lane closed ahead in a work zone. You should merge:", ["As soon as it is safe, ideally a mile or more before the closure", "At the last moment", "By using the shoulder"], "Merge early.", 20);
  T("a26", "law", "Speed enforcement cameras are used in Interstate work zones in Arkansas.", true, "An officer at the end of the zone uses the camera to see violations.", 19);
  T("a27", "law", "Holding your phone in a work zone counts as a moving traffic violation.", true, "If you can't go hands-free, don't use your phone.", 19);
  Q("a28", "law", "To park in an accessible (handicapped) space you must have:", ["The special license plate or the hang tag (“Special Certificate”)", "Your flashers on", "A passenger over 65"], "Plate with the international symbol, or the Special Certificate.", 14);
  T("a29", "law", "You may use another person's handicapped hang tag when they are not in the vehicle.", false, "The person it was issued to must be present. Misuse is fraud.", 14);
  T("a30", "law", "The photo ID card that goes with a handicapped plate or hang tag must be carried when using an accessible space.", true, "It must be on the person at all times when using the space.", 14);
  Q("a31", "law", "The shoulder belt should be worn:", ["Across the upper chest", "Behind your back", "Under your arm"], "Never behind the back or under the arm.", 43);
  Q("a32", "law", "The lap belt should fit:", ["Snug across the upper thighs, low on the hips", "Loosely across the stomach", "Across the ribs"], "Across the upper thighs, not the abdomen.", 43);
  T("a33", "law", "You should fasten your seat belt before starting the engine.", true, "“Buckle up before you start up.”", 43);

  /* ---------- Trucks, Bikes & Motorcycles ---------- */
  Q("t1", "share", "A loaded tractor-trailer going 55 mph may need more than how far to stop?", ["335 feet", "225 feet", "100 feet"], "More than 335 feet, the length of a football field. A car needs about 225.", 64);
  Q("t2", "share", "Before turning right, a tractor-trailer often:", ["Swings out to the left first", "Speeds up", "Stops in the right lane"], "Its rear wheels follow a shorter path, so don't pass it on the right.", 64);
  Q("t3", "share", "A truck's rear blind spot can reach:", ["Up to 200 feet behind", "About 20 feet behind", "About 50 feet behind"], "Up to 20 feet in front, along both sides, and up to 200 feet behind.", 65);
  Q("t4", "share", "A good rule around big trucks: if you can't see the truck driver in the truck's side mirror,", ["The driver can't see you", "You are at a safe distance", "The truck is turning"], "That is the “No-Zone”.", 66);
  Q("t5", "share", "When passing a tractor-trailer, you should:", ["Pass completely, on the left, without lingering", "Pass on the right", "Stay beside it until your exit"], "Always pass a tractor-trailer completely and on the left side.", 66);
  T("t6", "share", "It is safe to cut in close in front of a big truck because trucks stop quickly.", false, "Trucks take longer to stop; cutting in removes the driver's safety cushion.", 66);
  Q("t7", "share", "A truck's blind spot in front of the cab can reach:", ["Up to 20 feet", "Up to 200 feet", "About 2 feet"], "A car can disappear up to 20 feet in front of the cab.", 65);
  Q("t8", "share", "On the road, bicycles have:", ["The same rights and responsibilities as other vehicles", "No right to use traffic lanes", "The right of way at all times"], "Bicycles share lanes of traffic with the same rights and duties.", 67);
  Q("t9", "share", "Bicycles must ride:", ["On the right-hand side, with traffic", "On the left-hand side, facing traffic", "Only on sidewalks"], "With traffic, on the right.", 67);
  T("t10", "share", "Bicyclists are supposed to ride facing oncoming traffic.", false, "They ride with traffic on the right.", 67);
  Q("t11", "share", "A red or orange pennant flag on a bicycle means the rider:", ["Has impaired hearing", "Is a beginner", "Is in a race"], "Slow down: the rider has impaired hearing.", 68);
  Q("t12", "share", "The most common cause of car–bicycle collisions is a driver:", ["Turning left in front of an oncoming bicycle, or right across its path", "Following too closely", "Honking at the rider"], "Look for bicycles before every turn.", 67);
  Q("t13", "share", "You are about to pass a bicycle on a narrow road and the rider may not know you're there. You should:", ["Tap your horn gently and briefly", "Blast your horn", "Pass as close as you can"], "A gentle tap. Don't startle the rider.", 67);
  Q("t14", "share", "A lane marked for bicycle use only may be used by drivers:", ["Never: not for turning, passing or parking", "For passing", "For parking"], "Never use a bike lane as a turning lane, passing lane or for parking.", 68);
  Q("t15", "share", "A cyclist moves toward the middle of the lane while passing parked cars. You should:", ["Give the cyclist the entire lane if possible", "Honk until they move back", "Squeeze past"], "They are avoiding opening car doors.", 67);
  Q("t16", "share", "A motorcycle is entitled to:", ["A full lane width", "Half a lane", "The shoulder only"], "Do not share a lane with a motorcycle.", 70);
  Q("t17", "share", "The most common crash between a car and a motorcycle happens when the car is:", ["Turning left in front of the motorcycle at an intersection", "Backing up", "Parked"], "Look twice for motorcycles before turning left.", 69);
  Q("t18", "share", "A motorcycle has its turn signal on. You should:", ["Wait to see if it actually turns", "Assume it will turn", "Pull out in front of it"], "Motorcycle signals don't cancel automatically.", 70);
  Q("t19", "share", "When following a motorcycle, allow at least:", ["4 to 6 seconds", "2 seconds", "1 second"], "Four to six seconds.", 70);
  Q("t20", "share", "At night a bicycle must have:", ["A front light and a rear reflector", "A flag", "Nothing extra"], "Bicyclists are required to have a front light and rear reflector.", 68);
  T("t21", "share", "In dry conditions a motorcycle can stop more quickly than a car.", true, "Another reason to leave extra following distance.", 70);
  Q("t22", "share", "If a lane is too narrow for a car and a bicycle side by side, you should:", ["Let the bicycle have the full lane", "Pass anyway", "Drive on the shoulder"], "It is safest to let the bicycle take the full lane.", 68);

  /* ---------- Alcohol & Driver Fitness ---------- */
  Q("f1", "fit", "You can be arrested for DWI with an alcohol concentration of:", ["0.08% or more", "0.10% or more", "0.15% or more"], "The DWI level is 0.08%.", 74);
  Q("f2", "fit", "A driver under 21 can be arrested for Underage DUI at:", ["0.02%", "0.08%", "0.05%"], "Under 21: 0.02%.", 75);
  Q("f3", "fit", "After a crash or serious traffic offense, you can be charged with DWI with a level between:", ["0.04% and 0.08%", "0.01% and 0.02%", "0.10% and 0.15%"], "Between 0.04% and 0.08% if a crash or serious offense is involved.", 74);
  Q("f4", "fit", "The body gets rid of alcohol at a rate of about:", ["One drink per hour", "Two drinks per hour", "Three drinks per hour"], "One drink per hour.", 74);
  Q("f5", "fit", "The only thing that will sober you up is:", ["Time", "Coffee", "A cold shower"], "Coffee, fresh air, exercise and cold showers do not help.", 74);
  Q("f6", "fit", "The first driving ability affected by alcohol is:", ["Judgment", "Hearing", "Strength"], "Judgment goes first.", 73);
  Q("f7", "fit", "How many alcoholic drinks does it take to affect your driving?", ["One", "Two", "Three"], "Even one drink affects driving.", 74);
  Q("f8", "fit", "Alcohol reaches the brain in about:", ["15 to 40 minutes", "2 to 3 hours", "A full day"], "Fifteen to forty minutes.", 73);
  Q("f9", "fit", "Which of these counts as one drink?", ["A 12-ounce beer, a 6-ounce glass of wine, or 1.5 ounces of 80-proof liquor", "Only liquor", "A 40-ounce beer"], "All three have about the same alcohol.", 74);
  Q("f10", "fit", "For a first alcohol conviction, the fine is:", ["$150 to $1,000, plus court costs", "$1,000 to $5,000", "$25 to $100"], "You could also get up to one year in jail.", 74);
  T("f11", "fit", "A first alcohol conviction carries a fine of $1,000 to $5,000.", false, "It is $150 to $1,000, plus court costs.", 74);
  Q("f12", "fit", "For a first alcohol conviction, your license could be suspended for:", ["120 days", "30 days", "2 years"], "120 days.", 74);
  Q("f13", "fit", "If you refuse an alcohol test when an officer asks, you:", ["Can lose your driver's license", "Get a warning", "Have no penalty"], "You are compelled by law to take the test.", 74);
  Q("f14", "fit", "Who chooses which alcohol test (breath, urine or saliva) you take?", ["The law enforcement officer", "You", "Your parent"], "The officer chooses.", 74);
  Q("f15", "fit", "A driver under 21 found guilty of DUI could lose their license until age 21 and be fined:", ["$2,000", "$150", "$500"], "Revoked until 21 and a fine of $2,000.", 75);
  Q("f16", "fit", "In Arkansas you cannot buy or consume alcohol under age:", ["21", "18", "19"], "The legal age is twenty-one.", 75);
  Q("f17", "fit", "Eating food while drinking:", ["Slows how fast alcohol enters the blood, but won't keep you from getting intoxicated", "Keeps you sober", "Speeds up sobering"], "Food only slows absorption.", 74);
  Q("f18", "fit", "About what share of fatal traffic crashes involve alcohol?", ["38 percent", "5 percent", "75 percent"], "Approximately thirty-eight percent.", 73);
  Q("f19", "fit", "To drive, you must have at least what vision in at least one eye, with or without glasses?", ["20/70", "20/200", "20/100"], "At least 20/70 in one eye.", 71);
  Q("f20", "fit", "A “B” restriction on your license means you must:", ["Wear your glasses or contacts when driving", "Drive only in daylight", "Drive with an adult"], "You can be ticketed for not wearing them.", 71);
  Q("f21", "fit", "At night you should avoid wearing:", ["Dark or tinted glasses", "Your prescription glasses", "A seat belt"], "Tinted lenses cut down the light you need.", 71);
  Q("f22", "fit", "Drivers should have their eyes checked:", ["Every year", "Every 10 years", "Only when renewing a license"], "Every year by an eye specialist.", 71);
  Q("f23", "fit", "A person with epilepsy may drive in Arkansas if under a doctor's care and seizure-free for:", ["One year", "One month", "Five years"], "Seizure-free for one year.", 72);
  Q("f24", "fit", "You are getting sleepy while driving. You should:", ["Stop and sleep for a few hours", "Open the window and keep going", "Drive faster to get there sooner"], "Never drive if you are sleepy.", 72);
  Q("f25", "fit", "If you are angry or excited, you should:", ["Give yourself time to calm down before driving", "Drive to cool off", "Turn the music up"], "Stay off the road until you've calmed down.", 72);
  Q("f26", "fit", "Before driving while taking a medicine, you should:", ["Check the label or ask your doctor or pharmacist about side effects", "Take a double dose", "Assume it is fine"], "Many prescription and over-the-counter drugs cause drowsiness.", 75);
  T("f27", "fit", "Coffee or a cold shower will sober you up.", false, "Only time works.", 74);
  Q("f28", "fit", "Peripheral vision is what you see:", ["Out of the corners of your eyes", "In your mirrors", "Straight ahead"], "It lets you spot trouble on either side while looking ahead.", 71);
  Q("f29", "fit", "Before a long trip, it helps to eat:", ["Light meals", "A large, heavy meal", "Nothing for a day"], "Large meals tend to cause drowsiness.", 72);
  T("f30", "fit", "You should never drink alcohol while taking medications or other drugs.", true, "Drugs can multiply the effects of alcohol.", 75);

  /* ---------- Emergencies & Crashes ---------- */
  Q("e1", "emer", "Your brakes stop working. What should you do first?", ["Pump the brake pedal several times", "Turn off the engine", "Jump out"], "Pumping often builds enough pressure to stop.", 77);
  Q("e2", "emer", "Pumping the brakes didn't work. Next you should:", ["Use the parking brake, slowly", "Shift into reverse", "Steer into oncoming traffic"], "Apply it slowly so the rear wheels don't lock; then shift to lower gears.", 77);
  Q("e3", "emer", "You have a tire blowout. You should:", ["Hold the wheel tightly, keep going straight, and slow down gradually", "Brake hard right away", "Turn sharply off the road"], "Foot off the gas, brake lightly, then pull off in a safe place.", 77);
  Q("e4", "emer", "Your engine quits while you are driving. You should:", ["Keep a strong grip on the wheel and pull off the roadway", "Brake hard and stop in your lane", "Set the parking brake at once"], "Steering will be harder, but it still works.", 77);
  Q("e5", "emer", "Your headlights suddenly go out. First:", ["Try the headlight switch a few times", "Stop in your lane", "Speed up"], "Then use flashers, turn signals or fog lights and pull off the road.", 77);
  Q("e6", "emer", "Your gas pedal sticks and the engine keeps racing. You should:", ["Shift to neutral, pull off the road, then turn off the engine", "Pump the brakes", "Pull the parking brake hard"], "Keep your eyes on the road and shift to neutral quickly.", 77);
  Q("e7", "emer", "With ABS (antilock brakes), to stop quickly you should:", ["Press the brake pedal hard and keep pressing", "Pump the brakes", "Tap the brake lightly"], "ABS only works with the pedal held down.", 78);
  Q("e8", "emer", "With ABS, you feel the brake pedal pushing back. You should:", ["Keep pressing; the ABS is working", "Let up on the pedal", "Shift to neutral"], "Don't let up.", 78);
  Q("e9", "emer", "Without ABS, if your brakes lock and you start to skid, you should:", ["Quickly let up on the brake, then press again once the skid stops", "Press harder", "Turn off the engine"], "Repeat until the vehicle has stopped.", 78);
  Q("e10", "emer", "The three ways to avoid a collision are:", ["Stop, turn, or speed up", "Honk, flash, or wave", "Brake, park, or reverse"], "Stop, turn, speed up.", 78);
  Q("e11", "emer", "Your car begins to skid. You should:", ["Stay off the brake and steer in the direction you want the car to go", "Brake hard", "Steer the opposite way"], "Then straighten the wheel as the car straightens.", 79);
  Q("e12", "emer", "Most skids are caused by:", ["Driving too fast for conditions", "Driving too slowly", "Bad brakes"], "Too fast for conditions.", 79);
  Q("e13", "emer", "If you must choose, it is generally better to:", ["Run off the road than crash head-on", "Crash head-on than leave the road", "Stop in your lane"], "Running off the road is usually better than a head-on crash.", 78);
  Q("e14", "emer", "For quick steering, the best hand position is:", ["10 o'clock and 2 o'clock", "12 o'clock only", "6 o'clock"], "Both hands, at 10 and 2.", 78);
  Q("e15", "emer", "If you are involved in a crash, you must:", ["Stop, and move your vehicle off the roadway if possible", "Keep driving if no one is hurt", "Wait in the travel lane"], "Stop at or near the scene without blocking traffic.", 80);
  Q("e16", "emer", "You must notify police immediately if a crash causes injury, death, or property damage over:", ["$1,000", "$100", "$10,000"], "Injury, death, or damage exceeding $1,000.", 80);
  Q("e17", "emer", "A crash report to the Office of Driver Services must be filed within:", ["30 days", "24 hours", "1 year"], "Within thirty days, if there is injury, death, or more than $3,000 damage to one person's property.", 81);
  Q("e18", "emer", "You hit a parked, empty vehicle. You must:", ["Try to locate the owner", "Leave quickly", "Call only your parents"], "You must try to locate the owner.", 80);
  Q("e19", "emer", "At a crash, you should move an injured person:", ["Only if they are in immediate danger, such as a burning vehicle", "Right away, to the roadside", "To sit them upright"], "Otherwise do not move the injured.", 81);
  Q("e20", "emer", "To stop bleeding, you should:", ["Apply direct pressure to the wound", "Pour water on it", "Leave it alone"], "Direct pressure stops or slows almost all bleeding.", 81);
  T("e21", "emer", "You should give an injured person water while waiting for help.", false, "Give nothing to drink until medical personnel arrive.", 81);
  Q("e22", "emer", "To help keep an injured person from going into shock:", ["Cover them with a blanket or coat", "Have them walk around", "Give them food"], "Keep them warm.", 81);
  Q("e23", "emer", "You come upon a crash where emergency help has already arrived. You should:", ["Keep moving and watch for people on the road", "Stop to look", "Park at the scene"], "Don't stop unless you are involved or help hasn't arrived.", 80);
  Q("e24", "emer", "Another vehicle is about to hit you from behind. It may be best to:", ["Speed up, if there is room ahead", "Brake hard", "Turn off the engine"], "Sometimes accelerating avoids the collision.", 78);
  Q("e25", "emer", "At a crash scene with wrecked vehicles, you should not:", ["Smoke near them", "Turn off their ignitions", "Warn other traffic"], "Fuel may have spilled.", 80);

  /* ---------- Permit & Driving Test ---------- */
  Q("m1", "permit", "With an instruction permit, you may drive only with a licensed driver who is:", ["21 or older, sitting in the seat beside you", "18 or older, anywhere in the car", "16 or older"], "21 or older AND in the seat beside the driver.", 3);
  Q("m2", "permit", "To apply for an instruction permit you must be at least:", ["14", "15", "16"], "At least 14 years old.", 3);
  Q("m3", "permit", "To get an instruction permit you must pass:", ["The knowledge exam and a vision test", "Only a driving test", "Only a vision test"], "Knowledge exam plus vision test.", 3);
  Q("m4", "permit", "An instruction permit is good for:", ["Two years, and cannot be renewed", "Six months", "Five years"], "Two years from the date you pass the knowledge exam.", 3);
  Q("m5", "permit", "When a permit holder is driving, who must wear seat belts?", ["All passengers", "Only the driver", "Only front-seat passengers"], "All passengers must wear seat belts.", 3);
  Q("m6", "permit", "A Learner's License is restricted until:", ["Your 16th birthday AND six months of restricted driving are complete", "Your 18th birthday", "You have driven 100 miles"], "Both conditions must be met.", 3);
  Q("m7", "permit", "A Learner's License is issued to people between the ages of:", ["14 and 16", "16 and 18", "18 and 21"], "Learner's: 14 to 16. Intermediate: 16 to 18.", 3);
  Q("m8", "permit", "An Intermediate License is issued to people between the ages of:", ["16 and 18", "14 and 16", "18 and 21"], "Intermediate: 16 to 18.", 3);
  Q("m9", "permit", "With an Intermediate License, you may not carry more than how many unrelated minor passengers (without a licensed adult 21+ in front)?", ["One", "Three", "None"], "No more than one unrelated minor passenger.", 4);
  Q("m10", "permit", "With an Intermediate License, you may not drive alone between:", ["11 p.m. and 4 a.m.", "9 p.m. and 6 a.m.", "Midnight and 5 a.m."], "Exceptions: with a licensed driver 21+, or to and from school, church, a job, or an emergency.", 4);
  Q("m11", "permit", "A regular, non-restricted Class D license is for people who are:", ["18 or older", "16 or older", "21 or older"], "Class D: 18 or older.", 4);
  Q("m12", "permit", "For the driving (skills) test you must bring:", ["Your permit, a licensed driver 21 or older, insurance and registration", "Only your permit", "Only insurance and registration"], "All four.", 85);
  T("m13", "permit", "You may drive yourself to the testing center alone for your driving test.", false, "A licensed driver 21 or older must ride in the front passenger seat.", 86);
  Q("m14", "permit", "On the driving test, how many vehicle controls can you fail to find before you fail?", ["Three misses fails the exam", "One miss fails the exam", "There is no limit"], "Three infractions result in a failed exam.", 85);
  T("m15", "permit", "The car you bring to the driving test can be dirty or have mechanical problems.", false, "Vehicles must be clean and in good mechanical condition.", 86);
  T("m16", "permit", "A violation of any law may result in a failing grade on the driving test.", true, "Any violation may fail you.", 85);
  Q("m17", "permit", "Tires should be replaced when the tread is worn down to:", ["1/16 of an inch", "1/2 of an inch", "1 inch"], "Penny test: if you can see the top of Lincoln's head, you need new tires.", 84);
  Q("m18", "permit", "For airbag safety, sit how far from the steering wheel?", ["10 inches", "2 inches", "30 inches"], "Ten inches from the center of the wheel to your breastbone.", 82);
  Q("m19", "permit", "When should you adjust your mirrors?", ["Before you start driving", "While merging", "At the first red light"], "Adjust rear-view and side mirrors before you start.", 82);
  T("m20", "permit", "You must know where your vehicle's controls are for the driving test.", true, "You will be asked to find the signals, brake lights, horn, mirrors, flashers, headlights and wipers.", 85);
})();
