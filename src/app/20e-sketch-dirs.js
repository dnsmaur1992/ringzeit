  /* ============ Teil 97 (Betreiber 09.12.2026): direction arrows for the still stretches and holds ============
     A sketch without movement (no b pose) showed only the end position. The brass arrow now says where to go:
     the direction of the stretch, or the one thing to push for while holding (hips up, lower back down, long body).
     `arrows` is a list of straight arrows, `arc` one curved arrow (19-sketches.js). */
  const SK_DIRS = {
    "str.plank": { arrows: [[[163, 110], [181, 105]], [[34, 140], [16, 145]]] }, // long body: crown forward, heels back
    "Faust-Stütz": { arrows: [[[104, 92], [104, 74]]] }, // push the floor away
    "str.hollow_hold": { arrows: [[[100, 104], [100, 119]]] }, // lower back into the floor
    "str.dead_hang": { arrows: [[[142, 56], [142, 74]]] }, // shoulders down, away from the ears
    "str.side_plank": { arrows: [[[96, 112], [96, 94]]] }, // hips up
    "str.copenhagen_plank": { arrows: [[[115, 98], [115, 80]]] }, // hips up
    "mob.deep_squat_hold": { arrows: [[[90, 106], [90, 84]]] }, // chest up, back long
    "cool.adductors_and_splits": { arrows: [[[182, 138], [202, 138]], [[58, 138], [38, 138]]] }, // feet slide apart
    "cool.hamstrings": { arc: [[94, 138], 50, -72, -38] }, // chest towards the feet
    "cool.shoulder_and_chest": { arrows: [[[138, 72], [158, 72]]] }, // chest turns away from the wall
    "cool.calves": { arrows: [[[76, 126], [76, 143]]] }, // back heel to the floor
    "cool.glutes_figure4": { arrows: [[[74, 74], [98, 84]]] }, // pull the legs towards the chest
    "cool.childs_pose": { arrows: [[[168, 140], [188, 140]], [[76, 112], [60, 116]]] }, // hands forward, hips back
    "cool.quad_stretch": { arrows: [[[134, 100], [152, 100]]] }, // hips forward
    "cool.forearm_stretch": { arc: [[160, 62], 16, 10, -80] }, // fingers pulled back
  };
  Object.entries(SK_DIRS).forEach(([k, v]) => SKETCH[k] && !SKETCH[k].b && Object.assign(SKETCH[k], v));
