/* Stable exercise ids (step 3-D). The position in this list is the OLD numeric id (legacy index): data saved before
   3-D stores that number and is converted when it is loaded. NEVER reorder, remove or rename an entry; new exercises are
   appended at the end. Display names (de/en, later Korean romanisation) live in exercises.js and may change freely –
   doses, sketches, tips and selection rules refer to these ids only. */
export const EX_KEYS = [
  "warm.easy_jump_rope", // 0
  "warm.easy_jog", // 1
  "warm.joint_mobility", // 2
  "warm.footwork_drill", // 3
  "warm.dynamic_stretching", // 4
  "warm.easy_shadowboxing", // 5
  "warm.band_activation", // 6
  "cond.rope_intervals", // 7
  "cond.burpees", // 8
  "cond.mountain_climbers", // 9
  "cond.sprints", // 10
  "cond.hill_sprints", // 11
  "cond.shadow_sprints", // 12
  "cond.bag_sprints", // 13
  "cond.band_punches", // 14
  "cond.kettlebell_swings", // 15
  "cond.kick_intervals", // 16
  "cond.strides", // 17
  "cond.skater_jumps", // 18
  "cond.bear_crawl", // 19
  "cond.stair_or_bench_runs", // 20
  "cond.stepping_and_light_footwork", // 21
  "str.push_ups", // 22
  "str.plank", // 23
  "str.pull_ups", // 24
  "str.negative_pull_ups", // 25
  "str.hanging_knee_raises", // 26
  "str.dead_hang", // 27
  "str.barbell_back_squat", // 28
  "str.barbell_romanian_deadlift", // 29
  "str.bench_press", // 30
  "str.lat_pulldown", // 31
  "str.seated_cable_row", // 32
  "str.leg_press", // 33
  "str.cable_woodchop", // 34
  "str.seated_dumbbell_shoulder_press", // 35
  "str.cable_face_pulls", // 36
  "str.barbell_hip_thrust", // 37
  "cond.rowing_machine_intervals", // 38
  "cond.treadmill_intervals", // 39
  "cond.bike_sprints", // 40
  "str.dead_bugs", // 41
  "str.russian_twists", // 42
  "str.lunges", // 43
  "str.goblet_squats", // 44
  "str.band_rows", // 45
  "str.dumbbell_press", // 46
  "str.glute_bridges", // 47
  "str.single_leg_kick_hold", // 48
  "str.pallof_press", // 49
  "str.hollow_hold", // 50
  "str.step_ups", // 51
  "str.neck_iso_hold", // 52
  "str.romanian_deadlift", // 53
  "str.bulgarian_split_squats", // 54
  "str.copenhagen_plank", // 55
  "str.single_leg_calf_raises", // 56
  "str.band_face_pulls", // 57
  "str.plank_shoulder_taps", // 58
  "mob.quadruped_hip_circles", // 59
  "mob.90_90_hip_switches", // 60
  "mob.cossack_squats", // 61
  "mob.worlds_greatest_stretch", // 62
  "mob.open_book_rotation", // 63
  "mob.knee_to_wall_ankle", // 64
  "mob.band_dislocates", // 65
  "mob.frog_stretch", // 66
  "mob.pigeon_stretch", // 67
  "mob.cat_cow", // 68
  "mob.slow_motion_kicks", // 69
  "mob.deep_squat_hold", // 70
  "mob.neck_mobility", // 71
  "cool.hip_flexor_stretch", // 72
  "cool.adductors_and_splits", // 73
  "cool.hamstrings", // 74
  "cool.shoulder_and_chest", // 75
  "cool.breathing", // 76
  "cool.easy_cool_down_jog", // 77
  "pow.jump_squats", // 78
  "pow.broad_jumps", // 79
  "pow.lateral_bounds", // 80
  "pow.clap_push_ups", // 81
  "pow.explosive_push_ups", // 82
  "cond.speed_rounds", // 83
  "mob.controlled_leg_swings", // 84
  "mob.kick_holds", // 85
  "mob.active_leg_raises", // 86
  "pre.short_pre_stretch", // 87
  /* Federn & Antritt (Betreiber 17.11.2026): stance, footwork, movement patterns, spring of feet and ankles */
  "plyo.pogo_jumps", // 88
  "plyo.stance_bounce", // 89
  "plyo.line_jumps", // 90
  "plyo.boxer_skip", // 91
  "plyo.four_square", // 92
  "plyo.quarter_turn", // 93
  "plyo.switch_jumps", // 94
  "plyo.shuffle", // 95
  "plyo.burst", // 96
  "plyo.hop_stick", // 97
  "plyo.hop_check", // 98
  "plyo.hop_chamber", // 99
  "plyo.single_pogo", // 100
  "plyo.single_line_jumps", // 101
  "plyo.hop_kick", // 102
  "plyo.takeoff", // 103
  "plyo.react", // 104
  "plyo.bounce_slip", // 105
  "plyo.bounce_roll", // 106
  /* Vorbereitung auf den Schwerpunkt am Ende des Warm-ups (Betreiber 17.11.2026, E1/E21–E26) */
  "pre.focus_prep", // 107
  // fitness gym standard machines (18.11.2026, E62/E63)
  "str.chest_press_machine", // 108
  "str.leg_curl_machine", // 109
  "str.leg_extension_machine", // 110
  "str.machine_shoulder_press", // 111
  "cond.cross_trainer_intervals", // 112
  "warm.cardio_machine", // 113
  // interval kinds of the conditioning unit (29.11.2026): modality only – the protocol comes from the unit
  "cond.iv_run", // 114
  "cond.iv_rope", // 115
  "cond.iv_shadow", // 116
  "cond.iv_bag", // 117
  "cond.iv_machine", // 118
  "cond.iv_sprint", // 119
  "cond.iv_bike", // 120
  "cond.iv_shadow_max", // 121
  "cond.iv_bag_max", // 122
  // Kicker-Beweglichkeit (Teil 77, 04.12.2026): only in the fixed mobility sequence of light and full contact
  "mob.chamber_holds", // 123
  "mob.wall_side_leg_raise", // 124
  "mob.one_chamber_kicks", // 125
  // Teil 90 (08.12.2026): more exercises – trunk, posterior chain, shoulder and shin care, direction changes, cool-down
  "str.side_plank", // 126
  "str.bird_dog", // 127
  "str.nordic_curls", // 128
  "str.single_leg_rdl", // 129
  "str.band_external_rotation", // 130
  "str.farmers_carry", // 131
  "str.pike_push_ups", // 132
  "str.tibialis_raises", // 133
  "str.superman", // 134
  "cond.shuttle_runs", // 135
  "cond.high_knees", // 136
  "warm.jumping_jacks", // 137
  "warm.inchworms", // 138
  "mob.wrist_mobility", // 139
  "mob.adductor_rockbacks", // 140
  "cool.calves", // 141
  "cool.glutes_figure4", // 142
  "cool.childs_pose", // 143
  "cool.quad_stretch", // 144
  "cool.forearm_stretch", // 145
  // Teil 91 (08.12.2026): ITF fundamental exercises and the stance drill (only in ITF units)
  "warm.saju_jirugi", // 146
  "warm.saju_makgi", // 147
  "warm.itf_stances", // 148
  // Teil 99 (14.12.2026): long range and the lead leg – Light and Full Contact
  "warm.skip_step_footwork", // 149
  "str.band_side_kick", // 150
  "cond.iv_shadow_range", // 151
  // Teil 120 (16.12.2026): at home with a stable chair / the couch and small weights (water bottles)
  "str.chair_step_ups", // 152
  "str.feet_elevated_push_ups", // 153
  "str.couch_hip_thrust", // 154
  "str.light_external_rotation", // 155
  "str.light_ytw_raises", // 156
  "str.light_wrist_curls", // 157
  // Teil 120: chair dips and the bodyweight step ladders with their plyometric forms
  "str.chair_dips", // 158
  "str.wall_push_ups", // 159
  "str.knee_push_ups", // 160
  "str.close_push_ups", // 161
  "str.archer_push_ups", // 162
  "str.bw_squats", // 163
  "str.split_squats", // 164
  "str.half_pistol_squats", // 165
  "str.chin_ups", // 166
  "str.close_pull_ups", // 167
  "str.close_chin_ups", // 168
  "str.single_leg_glute_bridge", // 169
  "str.tabletop_bridge", // 170
  "str.full_bridge", // 171
  "str.lying_leg_raises", // 172
  "str.hanging_leg_raises", // 173
  "pow.chest_clap_push_ups", // 174
  "pow.back_clap_push_ups", // 175
  "pow.split_jumps", // 176
  "pow.jump_squat_180", // 177
  // Teil 125 (17.12.2026): skippings with punches – the direction is called every 20–30 s
  "cond.skip_punches", // 178
  // Teil 140 (22.12.2026): the side kick over a chair – lifting the leg from a neutral stance (Wallace)
  "mob.chair_side_kick", // 179
];
const LEGACY = new Map(EX_KEYS.map((k, i) => [k, i]));
/** old numeric id → stable id (anything else is returned unchanged) */
export const keyOfLegacy = (n) => (typeof n === "number" && EX_KEYS[n] ? EX_KEYS[n] : n);
/** stable id → old numeric id (only for tests and for reading old data) */
export const legacyIndex = (key) => (LEGACY.has(key) ? LEGACY.get(key) : -1);
