  /* ============ Teil 140: the fighter in more depth – tips for each combo, his training exercises, sources ============ */
  /* (Betreiber 22.12.2026, Auftrag „Optimierung und fachliche Vertiefung der Fighter-Integration“, Konzept freigegeben
     12:54 „ok in dev und prod umsetzen“; Entscheidungen 12:53: López raus, Kombis wiederholen, aber nicht zu intensiv,
     Fighter-Übungen nur, wenn sie dem Gesamtziel dienen, Möglichkeiten jeweils mit Ausweichübung). In our own words after
     the concept document „Fighter-Vertiefung“; the sources of each fighter are listed in his profile („belegt“ = the
     source says it, „prüfen“ = a summary, a teaching video not seen or a blog). */
  // fighter → { combo index: [de, en] } – the tip of a combo round in his style (the round tip, fdRoundTip)
  const FD_CT = {"Bill Wallace": {"0": ["Der Jab lockt – der Sidekick kommt aus derselben Ausholposition.", "The jab draws him – the side kick comes out of the same chamber."], "1": ["Bein oben lassen – zwischen den Kicks nicht absetzen.", "Keep the leg up – don't set it down between the kicks."], "2": ["Der Sidekick stoppt ihn – dann sofort raus.", "The side kick stops him – then out at once."]}, "Benny Urquidez": {"1": ["Erst der Winkel, dann die Hände.", "The angle first, then the hands."]}, "Raymond Daniels": {"0": ["Zurück – der Rückwärtstritt trifft ihn, wenn er nachsetzt.", "Back – the back kick lands as he follows you."]}, "Giorgio Petrosyan": {"1": ["Knapp raus aus der Reichweite – er läuft in den Haken.", "Just out of range – he walks into the hook."]}, "Ernesto Hoost": {"1": ["Hand, Fuß, Hand – jede Technik bereitet die nächste vor.", "Hand, foot, hand – every technique sets up the next."]}, "Peter Aerts": {"0": ["Die Gerade misst und nimmt ihm die Sicht – der Kick folgt sofort.", "The straight measures and blocks his view – the kick follows at once."], "1": ["Der Haken treibt ihn zur Seite – genau dorthin der Kick.", "The hook drives him to the side – the kick goes right there."]}, "Remy Bonjasky": {"0": ["Absprung vom hinteren Bein, Hände oben – landen und weg.", "Take off from the rear leg, hands up – land and away."]}, "Semmy Schilt": {"0": ["Steigt er nach dem Frontkick herein, bekommt er den Jab.", "If he steps in after the front kick, he gets the jab."]}, "Mirko Cro Cop": {"2": ["Kein Ausholen – der Kick kommt aus der Stellung.", "No wind-up – the kick comes out of your stance."]}, "Andy Hug": {"0": ["Bein gestreckt hoch, Hüfte nach vorn.", "Leg up straight, hip forward."]}, "Rico Verhoeven": {"0": ["Jab stehen lassen – messen – dann kicken.", "Leave the jab out – measure – then kick."]}, "Badr Hari": {"0": ["Die Gerade ist kürzer als sein Haken.", "The straight is shorter than his hook."]}, "Ramon Dekkers": {"1": ["Die Hände stellen die Distanz ein – dann der Low Kick.", "The hands set the distance – then the low kick."]}, "Buakaw Banchamek": {"0": ["Deckung oben, auch beim Wechsel.", "Guard up, also while switching."]}, "Yodsanklai Fairtex": {"1": ["Erst der Fuß außen, dann der Kick.", "Foot outside first, then the kick."]}, "Sitthichai Sitsongpeenong": {"0": ["Zweimal gleich – beim dritten Mal anders.", "Twice the same – the third time different."]}, "Superbon": {"1": ["Auf den Ballen – der Kick startet ohne Ausholen.", "On the balls of your feet – the kick starts without a wind-up."], "2": ["Wenn er schlägt, ist sein Kopf offen.", "When he punches, his head is open."]}, "Andy Souwer": {"1": ["Kombis, keine Einzelschläge – der Low Kick am Ende.", "Combinations, not single shots – the low kick at the end."]}, "Masato": {"0": ["Finte mit dem Bein – rein mit den Händen.", "Feint with the leg – in with the hands."]}, "Nieky Holzken": {"0": ["Unten mit der Hand, unten mit dem Bein – er weiß nicht, was er decken soll.", "Low with the hand, low with the leg – he doesn't know what to cover."]}, "Marat Grigorian": {"3": ["Druck machen – aber mit Deckung.", "Pressure – but behind your guard."]}, "Muhammad Ali": {"1": ["Stell dich in seine Reichweite – das Gewicht bleibt hinten.", "Stand within his reach – your weight stays back."]}, "Oleksandr Usyk": {"0": ["Die Finte fragt – seine Reaktion antwortet.", "The feint asks – his reaction answers."]}, "Wladimir Klitschko": {"0": ["Nach dem Jab ein halber Schritt zurück.", "Half a step back after the jab."]}, "Lennox Lewis": {"0": ["Den Jab am Ende eindrehen – der Daumen zeigt nach unten.", "Turn the jab over at the end – the thumb points down."]}, "Tyson Fury": {"3": ["Die Kraft kommt aus den Beinen.", "The power comes from the legs."]}, "Dmitry Bivol": {"2": ["Auch beim Rausgehen treffen.", "Land on the way out too."], "3": ["Auf den Ballen, kleine Schritte – nie die Füße kreuzen.", "On the balls of your feet, small steps – never cross your feet."]}, "Floyd Mayweather Jr.": {"1": ["Nur so weit zurück, dass er knapp verfehlt.", "Only lean back as far as he just misses."]}, "Bernard Hopkins": {"0": ["Treffen, bevor er trifft.", "Hit before he hits."]}, "Terence Crawford": {"0": ["Wechseln zwischen den Schlägen, nicht im Stand.", "Switch between the punches, not standing still."]}, "Pernell Whitaker": {"1": ["Ausweichen ist erst fertig, wenn du schlagen kannst.", "A slip is only done when you can punch."]}, "Vasyl Lomachenko": {"0": ["Erst der Fuß, dann die Faust.", "The foot first, then the fist."]}, "Shakur Stevenson": {"0": ["Die ersten Runden: nur messen.", "The first rounds: just measure."], "1": ["Jab antäuschen, dann zum Körper.", "Fake the jab, then to the body."]}, "Roy Jones Jr.": {"3": ["Hände tief nur, wenn die Füße dich schützen – im Training bleiben sie oben.", "Hands low only when your feet protect you – in training they stay up."]}, "Mike Tyson": {"3": ["Kopf aus der Mitte – unter dem Schlag durch.", "Head off the centre line – under the punch."]}, "Joe Frazier": {"1": ["Unter dem Schlag durch, mit dem Kopf außerhalb seiner Mitte.", "Under the punch, with your head outside his centre."]}, "Julio César Chávez": {"0": ["Erst unten treffen – dann fällt die Deckung.", "Land low first – then the guard drops."]}, "Ricky Hatton": {"0": ["Unter dem Jab durch, Haken zur Leber.", "Under the jab, hook to the liver."]}, "Marvin Hagler": {"2": ["Wechseln, ohne die Deckung zu öffnen.", "Switch without opening your guard."]}, "Gennady Golovkin": {"2": ["Kein Hinterherlaufen – schneide den Weg ab.", "No chasing – cut off his way."]}, "Errol Spence Jr.": {"1": ["Mit den Knien runter, nicht mit der Faust – die Schulter schützt das Kinn.", "Down with the knees, not with the fist – the shoulder protects your chin."]}, "Canelo Álvarez": {"2": ["Stehen bleiben, nur der Oberkörper weicht.", "Stay where you are, only the upper body moves."]}, "Manny Pacquiao": {"3": ["Vorderfuß außen an seinen – dann ist die Linie frei.", "Lead foot outside his – then the line is open."]}, "Naoya Inoue": {"0": ["Der Jab zum Körper ist die Frage – die Gerade die Antwort.", "The body jab is the question – the straight the answer."]}, "Aaron Cook": {"0": ["Der Kopf dreht zuerst – erst dann der Tritt.", "The head turns first – only then the kick."]}, "Zhao Shuai": {"0": ["Der Push-Kick hält ihn draußen – das Vorderbein punktet.", "The push kick keeps him out – the lead leg scores."]}, "Jade Jones": {"3": ["Wer die Mitte hat, hat die Zeit.", "Whoever holds the centre has the time."]}, "Bianca Walkden": {"2": ["Druck mit Tritten – nie mit dem Körper schieben.", "Pressure with kicks – never push with your body."]}, "Servet Tazegül": {"0": ["Kurz dran – die Drehung geht über den vorderen Fuß.", "Stay close – the turn goes over the lead foot."]}, "Jaouad Achab": {"0": ["Erst den Rhythmus finden – dann den Moment.", "Find the rhythm first – then the moment."]}};
  // fighter → [[his exercise, the fallback]] – one of them may take the place of an exercise of the same kind (fdSwapEx)
  const FD_EX = {"Bill Wallace": [["mob.chair_side_kick", "mob.chamber_holds"], ["mob.chamber_holds", "mob.kick_holds"]], "Benny Urquidez": [["warm.footwork_drill", "cond.stepping_and_light_footwork"]], "Raymond Daniels": [["mob.kick_holds", "mob.active_leg_raises"], ["plyo.quarter_turn", "mob.slow_motion_kicks"]], "Giorgio Petrosyan": [["warm.footwork_drill", "cond.stepping_and_light_footwork"]], "Ernesto Hoost": [["str.single_leg_calf_raises", "str.bulgarian_split_squats"]], "Peter Aerts": [["mob.controlled_leg_swings", "mob.active_leg_raises"], ["mob.kick_holds", "mob.chamber_holds"]], "Remy Bonjasky": [["plyo.hop_stick", "str.split_squats"]], "Semmy Schilt": [["str.romanian_deadlift", "str.glute_bridges"], ["str.goblet_squats", "str.bw_squats"]], "Mirko Cro Cop": [["cond.kick_intervals", "cond.shadow_sprints"], ["mob.active_leg_raises", "mob.controlled_leg_swings"]], "Andy Hug": [["mob.controlled_leg_swings", "mob.active_leg_raises"], ["cool.hamstrings", "mob.active_leg_raises"]], "Rico Verhoeven": [["cond.sprints", "cond.shadow_sprints"]], "Ramon Dekkers": [["cond.bag_sprints", "cond.shadow_sprints"]], "Buakaw Banchamek": [["plyo.switch_jumps", "cond.stepping_and_light_footwork"]], "Yodsanklai Fairtex": [["str.single_leg_calf_raises", "str.tibialis_raises"], ["mob.knee_to_wall_ankle", "mob.deep_squat_hold"]], "Sitthichai Sitsongpeenong": [["str.cable_woodchop", "str.russian_twists"], ["str.pallof_press", "str.side_plank"]], "Superbon": [["plyo.stance_bounce", "plyo.pogo_jumps"], ["mob.kick_holds", "mob.chamber_holds"]], "Andy Souwer": [["cond.sprints", "cond.shadow_sprints"]], "Masato": [["cond.speed_rounds", "cond.shadow_sprints"]], "Nieky Holzken": [["cond.bike_sprints", "cond.sprints"], ["cond.sprints", "cond.shadow_sprints"]], "Marat Grigorian": [["cond.bag_sprints", "cond.shadow_sprints"]], "Muhammad Ali": [["warm.footwork_drill", "cond.stepping_and_light_footwork"], ["plyo.boxer_skip", "cond.stepping_and_light_footwork"]], "Oleksandr Usyk": [["str.copenhagen_plank", "str.side_plank"], ["mob.cossack_squats", "mob.90_90_hip_switches"], ["str.bulgarian_split_squats", "str.split_squats"], ["plyo.react", "warm.footwork_drill"]], "Lennox Lewis": [["pow.explosive_push_ups", "str.push_ups"], ["cond.band_punches", "cond.shadow_sprints"]], "Tyson Fury": [["warm.footwork_drill", "cond.stepping_and_light_footwork"]], "Dmitry Bivol": [["plyo.stance_bounce", "plyo.boxer_skip"], ["warm.footwork_drill", "cond.stepping_and_light_footwork"]], "Floyd Mayweather Jr.": [["str.neck_iso_hold", "mob.neck_mobility"]], "Terence Crawford": [["str.split_squats", "str.lunges"], ["str.bulgarian_split_squats", "str.split_squats"]], "Vasyl Lomachenko": [["plyo.four_square", "plyo.line_jumps"], ["plyo.shuffle", "warm.footwork_drill"]], "Mike Tyson": [["plyo.bounce_slip", "cond.stepping_and_light_footwork"], ["str.neck_iso_hold", "mob.neck_mobility"]], "Joe Frazier": [["plyo.bounce_roll", "plyo.bounce_slip"], ["str.goblet_squats", "str.bw_squats"]], "Ricky Hatton": [["str.russian_twists", "str.pallof_press"]], "Canelo Álvarez": [["str.neck_iso_hold", "mob.neck_mobility"], ["plyo.line_jumps", "plyo.pogo_jumps"]], "Manny Pacquiao": [["cond.speed_rounds", "cond.shadow_sprints"], ["plyo.shuffle", "warm.footwork_drill"]], "Errol Spence Jr.": [["warm.footwork_drill", "cond.stepping_and_light_footwork"]], "Aaron Cook": [["plyo.quarter_turn", "mob.slow_motion_kicks"], ["mob.slow_motion_kicks", "mob.kick_holds"]], "Lee Dae-hoon": [["str.single_leg_kick_hold", "mob.kick_holds"], ["pow.split_jumps", "pow.jump_squats"]]};
  // fighter → [[de, en, fallback]] – possibilities for your own training, shown in the profile only; the fallback is an
  // exercise of the catalogue or a text [de, en]
  const FD_OPT = {"Ramon Dekkers": [["Runde ohne festen Gong: der Partner beendet die Runde unangekündigt zwischen 2:30 und 3:30.", "Round without a fixed bell: the partner ends the round unannounced between 2:30 and 3:30.", ["eine normale Sandsackrunde mit festem Gong", "a normal bag round with a fixed bell"]]], "Ricky Hatton": [["Körperschutz-Runde: der Partner trägt Körperschutz und Pratzen, du schlägst Körperhaken im Fluss.", "Body belt round: the partner wears a body protector and mitts, you throw body hooks in a flow.", ["eine Runde Körperhaken am Sandsack", "a round of body hooks on the bag"]]], "Muhammad Ali": [["Rückwärtslaufen: ruhig und auf ebenem Weg, für die Rückwärtsbewegung im Ring.", "Running backwards: easy and on level ground, for moving backwards in the ring.", "cond.stepping_and_light_footwork"]], "Vasyl Lomachenko": [["Jonglieren mit zwei oder drei Bällen für Auge und Koordination.", "Juggling two or three balls for the eyes and coordination.", "plyo.react"]], "Mike Tyson": [["Pendelball (D'Amato): ein hängender Ball auf Kopfhöhe, dem du pendelnd ausweichst. D'Amato zählte die Schläge anders (1 = linker Haken Kopf) – in Ringzeit bleiben die gewohnten Zahlen.", "Slip bag (D'Amato): a hanging ball at head height that you slip. D'Amato numbered the punches differently (1 = left hook to the head) – Ringzeit keeps its usual numbers.", "plyo.bounce_slip"]]};
  // fighter → [[title, url, mark]] – b: belegt, p: prüfen
  const FD_Q = {"Bill Wallace": [["Interview 1978, backkicks.com", "https://www.backkicks.com/?p=1562", "b"], ["Black Belt: Self-Defense Superfoot Style", "https://www.blackbeltmag.com/post/self-defense-superfoot-style", "b"]], "Benny Urquidez": [["Joe Rogan MMA Show #173, Zusammenfassung", "https://podpulse.ai/podcast/the-joe-rogan-experience-82/the-joe-rogan-experience-82-jre-mma-show-173-with-benny-the-jet-urquidez-amp-william-blinky-rodriguez", "p"]], "Raymond Daniels": [["Dynamic Striking: Side Kick Drill", "https://dynamicstriking.com/blogs/news/side-kick-drill-with-raymond-daniels", "b"], ["BJJ Fanatics: The Art of the Spin Kick Vol. 1", "https://bjjfanatics.com/products/the-art-of-the-spin-kick-volume-1-by-raymond-daniels", "b"]], "Giorgio Petrosyan": [["ONE: Smarter Training Made the Great Giorgio Petrosyan Even Greater", "https://onefc.com/features/smarter-training-made-the-great-giorgio-petrosyan-even-greater", "b"]], "Ernesto Hoost": [["Dynamic Striking: Hoost – Variety in Setups and Defense", "https://dynamicstriking.com/blogs/news/how-ernesto-hoost-drills-to-improve-the-variety-in-setups-and-defense", "b"], ["Dynamic Striking: Connecting and Mixing Up Combinations", "https://dynamicstriking.com/blogs/news/connecting-and-mixing-up-kickboxing-combinations-from-ernesto-hoost", "b"], ["Warrior Collective: Hoost", "https://warriorcollective.co.uk/collections/ernesto-hoost", "b"], ["Slowinski’s Perfect Training", "https://themeparkatitsdarkest.com/2010/09/08/slowinskis-perfect-training/", "b"]], "Peter Aerts": [["Bloody Elbow: Dutch Muay Thai Moves to Remember", "https://bloodyelbow.com/2018/05/10/dutch-muay-thai-moves-to-remember-part-1-ernesto-hoost-k1-peter-aerts-ramon-dekkers-rob-kaman-glory", "b"], ["Lumberjack Manual, Inhaltsverzeichnis", "https://bjjfanatics.com/products/the-lumberjack-manual-by-peter-aerts", "b"], ["Interview Thom Harinck", "https://bloodyelbow.com/2020/04/17/video-interview-kickboxing-coach-thom-harinck-peter-aerts-k1-alistair-overeem-glory-kickboxing-news", "b"]], "Remy Bonjasky": [["TNT Magazine: The Flying Gentleman", "https://www.tntmagazine.com/archive/cultured-combat-glory-5s-heavyweight-kickboxing-superstar-remy-bonjasky-is-the-flying-gentleman", "b"]], "Semmy Schilt": [["Interview Jarrod Boyle 2018, KW Union", "https://www.kwunion.com/?p=19819", "b"], ["Inside a Dutch ‚A Class‘ Session (Golden Glory)", "https://themeparkatitsdarkest.com/2010/08/26/inside-a-dutch-a-class-training-session/", "b"], ["Vice: The Giant’s Last Stand", "https://www.vice.com/en/article/semmy-schilt-the-giants-last-stand", "b"]], "Mirko Cro Cop": [["Sport-Express: Unbekannter Cro Cop", "https://www.sport-express.ru/martial/reviews/mirko-filipovich-krokop-fakty-iz-zhizni-legendy-edinoborstv-v-debyute-pobedil-nokautom-za-9-sekund-chetyre-goda-rabotal-deputatom-2355455/", "b"], ["Wikipedia", "https://en.wikipedia.org/wiki/Mirko_Cro_Cop", "b"]], "Andy Hug": [["Modern Martial Artist: Axe Kick Breakdown", "https://modernmartialartist.com/andy-hug-axe-kick-technique-breakdown/", "b"], ["Diesel Gym: Andy Hug", "https://dieselgym.co.uk/?p=4135", "b"], ["Wikipedia", "https://en.wikipedia.org/wiki/Andy_Hug", "b"]], "Rico Verhoeven": [["Joe.co.uk", "https://next.joe.co.uk/sport/kickboxings-answer-to-anthony-joshua-is-fighting-in-birmingham-this-weekend-180345", "b"], ["RSNG", "https://rsng.com/categories/movement-fuel/articles/how-did-rico-verhoeven-become-the-undisputed-champion-of-glory-the-world-s-biggest-kickboxing-competition", "b"], ["Boxing Scene", "https://www.boxingscene.com/articles/a-strong-punch-to-the-face-means-nothing-to-rico-verhoeven", "b"]], "Badr Hari": [["MMA Sucka", "https://mmasucka.com/news/said-el-badaoui-badr-hari-glory-80/", "b"]], "Ramon Dekkers": [["Theme Park at its Darkest: Ramon Dekkers – The Legend and the Legacy", "https://themeparkatitsdarkest.com/2013/06/29/ramon-dekkers-the-legend-and-the-legacy/", "b"], ["Catching Cannonballs (Golden Glory)", "https://themeparkatitsdarkest.com/2010/08/25/catching-cannonballs-aussie-jumps-into-dutch-training-cauldron/", "b"], ["Inside a Dutch ‚A Class‘ Session", "https://themeparkatitsdarkest.com/2010/08/26/inside-a-dutch-a-class-training-session/", "b"]], "Buakaw Banchamek": [["Evolve: 9 Facts About Buakaw", "https://evolve-mma.com/blog/9-facts-muay-thai-superstar-buakaw-banchamek-will-blow-mind/", "b"], ["Evolve: How to Fight Like Buakaw", "https://evolve-mma.com/blog/how-to-fight-like-buakaw-banchamek/", "p"]], "Yodsanklai Fairtex": [["ONE: Yodsanklai Reflects On His Early Days", "https://www.onefc.com/features/yodsanklai-reflects-on-his-early-days-in-muay-thai/", "b"], ["ONE Feature: Learn To Kick Like Yodsanklai", "https://onefc.com/videos/one-feature-learn-to-kick-like-yodsanklai", "p"], ["Vice: The Most Feared Kicker Alive", "https://www.vice.com/en/article/yodsanklai-fairtex-the-most-feared-kicker-alive/", "b"]], "Sitthichai Sitsongpeenong": [["Nation Thailand", "https://www.nationthailand.com/life/30269248", "b"], ["Bloody Elbow: Left Leg of Doom", "https://bloodyelbow.com/2015/06/11/striking-breakdown-sitthichai-sitsongpeenongs-left-leg-of-doom", "b"], ["Sportskeeda", "https://www.sportskeeda.com/mma/news-watch-thai-legend-sitthichai-notches-training-intensity-11-ridiculous-abs-workout", "b"]], "Superbon": [["Sportskeeda/SCMP", "https://www.sportskeeda.com/mma/news-superbon-shares-secret-landing-signature-head-kicks", "b"], ["Sportskeeda: Kopfkick-K.-o. als fester Teil des Trainings mit Trainer Gae", "https://www.sportskeeda.com/mma/superbon-reveals-head-kick-ko-regular-part-training-camp", "b"], ["Sportskeeda: Counters on counters", "https://sportskeeda.com/mma/news-watch-superbon-singha-mawynn-drills-counters-counters-gym", "b"], ["Sportskeeda: drei Schritte des Rundkicks", "https://sportskeeda.com/mma/watch-superbon-shows-three-fundamental-steps-behind-soul-snatching-roundhouse-kicks", "b"]], "Andy Souwer": [["Siam Fight Mag, Interview 2009", "https://www.siamfightmag.com/?p=1922", "b"], ["Warrior Collective: The Dutch Kickboxing System", "https://warriorcollective.co.uk/collections/andy-souwer", "p"]], "Masato": [["Nikkan Sports Interview 2009 (Übersetzung)", "https://osssu.blogspot.com/2009/12/k-1-nikkan-sports-masato-interview-part_18.html", "b"], ["Xportsnews", "https://www.xportsnews.com/article/99509", "b"]], "Nieky Holzken": [["Sportskeeda: Reddit-AMA, Lieblingskombi", "https://www.sportskeeda.com/mma/news-nieky-holzken-shares-favorite-two-hit-combo-kickboxing", "b"], ["Sportskeeda: Reddit-AMA, Kondition", "https://sportskeeda.com/mma/news-nieky-holzken-reveals-secret-insane-cardio", "b"], ["GLORY-Profil", "https://www.glorykickboxing.com/fighters/nieky-holzken", "b"]], "Marat Grigorian": [["Sportskeeda: Grigorian lebt praktisch im Gym", "https://www.sportskeeda.com/mma/news-it-s-relaxing-me-marat-grigorian-says-practically-lives-gym-barely-takes-days", "b"], ["Sportskeeda: Hemmers Gym", "https://www.sportskeeda.com/mma/news-marat-grigorian-credits-hemmers-gym-reigniting-passion-fighting", "b"]], "Muhammad Ali": [["Maclean’s", "https://macleans.ca/society/muhammad-ali-the-balletic-boxer/", "b"], ["Fighters Only", "https://fightersonly.com/article/ext/37850/Issue+145/1", "b"], ["EssentiallySports", "https://www.essentiallysports.com/bodybuilding-news-boxing-news-decades-after-boxing-legend-muhammad-ali-treated-sugar-ray-leonards-hurting-knees-his-revolutionary-training-method-is-still-changing-lives", "p"]], "Oleksandr Usyk": [["DAZN: Science-driven training methods", "https://www.dazn.com/en-GB/news/boxing/the-science-driven-training-methods-behind-oleksandr-usyks-training/101duvsi4git11d9smzsta1tnf", "b"]], "Wladimir Klitschko": [["Boxing News: Train like Wladimir Klitschko", "https://www.boxingnewsonline.net/train-like-wladimir-klitschko/", "b"], ["Pressreader/Telegraph", "https://www.pressreader.com/uk/the-sunday-telegraph-sport/20170416/281513636023663", "b"], ["Boxing Scene", "https://www.boxingscene.com/articles/emanuel-steward-reveals-david-hayes-big-flaw-gifts", "b"]], "Lennox Lewis": [["Boxing News: Preparing Lennox Lewis", "https://boxingnewsonline.net/features/preparing-lennox-lewis/", "b"], ["The Ring", "https://ringmagazine.com/en/news/lennox-lewis-reflections-of-a-heavyweight-legend", "b"], ["ESPN 2002", "https://www.espn.com/boxing/news/2002/0605/1391346.html", "b"]], "Tyson Fury": [["GB News", "https://gbnews.com/sport/boxing/tyson-fury-hands-on-fire-oleksandr-usyk-fight", "b"], ["Boxing News", "https://boxingnewsonline.net/tyson-fury-initiation-to-the-kronk/", "b"], ["Gareth A Davies", "https://www.garethadavies.com/?p=4030", "b"]], "Dmitry Bivol": [["BOXRAW: Soviet Style", "https://boxraw.com/blogs/blog/how-to-master-dmitry-bivols-soviet-style", "b"], ["Video Ben Amanna: „Bivol Takes Me On The Heavy Bag“, Zusammenfassung", "https://recapio.com/digest/bivol-takes-me-on-the-heavy-bag-giving-me-tips-on-footwork-distance-and-power-by-ben-amanna", "p"], ["FightBoxing-Analyse, Zusammenfassung", "https://recapio.com/digest/bivol-s-soviet-style-breakdown-by-fightboxing", "p"]], "Floyd Mayweather Jr.": [["Boxing News: Mayweather training day", "https://boxingnewsonline.net/features/from-the-archive-a-floyd-mayweather-training-day/", "b"], ["Evolve", "https://evolve-mma.com/blog/watch-an-inside-look-at-undefeated-boxing-world-champion-floyd-mayweather-jr-s-training-routine-videos/", "b"]], "Bernard Hopkins": [["Boxing News: Train like Bernard Hopkins", "https://boxingnewsonline.net/train-like-bernard-hopkins/", "b"], ["Bleacher Report", "https://bleacherreport.com/articles/2256491-boxings-ageless-wonder-bernard-hopkins-adds-to-unmatched-legacy-as-he-nears-50", "b"], ["Philadelphia Inquirer", "https://www.inquirer.com/philly/sports/20141107_Hopkins_gets_out_of_his_body_what_he_puts_in.html", "b"]], "Terence Crawford": [["DAZN: McIntyre zum Plan gegen Canelo", "https://www.dazn.com/en-CA/news/boxing/terence-crawfords-trainer-brian-mcintyre-real-easy-gameplan-for-canelo-victory/lhjf4zr480sa134dijs3aw5g6", "b"], ["Boxing News: Inside Crawford’s camp", "https://boxingnewsonline.net/inside-terence-crawfords-training-camp/", "b"], ["DAZN: Krafttraining", "https://www.dazn.com/en-US/news/boxing/strength-training-terence-crawford-workouts-improve-boxing-performance/m88swuu8ri8y171eo5k12v1fm", "b"]], "Pernell Whitaker": [["Boxing247: Ronnie Shields über Whitaker", "https://www.boxing247.com/weblog/archives/133802", "b"], ["Boxing News", "https://boxingnewsonline.net/news/theres-only-one-sweet-pea/", "p"]], "Vasyl Lomachenko": [["ESPN: A father’s touch", "https://africa.espn.com/boxing/story/_/id/21681715/training-just-piece-puzzle-vasiliy-lomachenko-lomachenko-vs-rigondeaux-espn", "b"], ["Sky Sports", "https://www.skysports.com/boxing/news/11526433/the-vasyl-lomachenko-experiment", "b"], ["Sky Sports: Methoden", "https://www.skysports.com/boxing/news/12183/11795364/lomachenko-vs-campbell-eccentric-vasiliy-lomachenkos-unique-training-methods-revealed", "b"]], "Shakur Stevenson": [["DAZN-Interview", "https://dazn.com/en-CA/news/boxing/shakur-stevenson-says-he-doesnt-have-to-walk-fine-line-between-sweet-science-and-delivering-more-action-against-jamel-herring/1l63l9uxsyav6177dy1byhjf69", "b"], ["EssentiallySports", "https://www.essentiallysports.com/boxing-news-boxing-trainer-lauds-shakur-stevenson-for-this-move-that-worked-in-amateurs-for-his-fighter", "b"], ["Defector", "https://defector.com/look-on-the-bright-side", "b"]], "Roy Jones Jr.": [["The Ring", "https://www.ringtv.com/?p=599435", "p"]], "Mike Tyson": [["Title Boxing: Cus D’Amato", "https://www.titleboxing.com/blogs/news/cus-damato", "b"], ["Mixedmartialarts.com", "https://mixedmartialarts.com/boxing/learn-mike-tysons-cus-damato-number-system/", "b"], ["Zahlensystem-Übersicht", "https://orchid-nonagon-9x9b.squarespace.com/blog/the-2-numbering-systems", "b"]], "Joe Frazier": [["Boxing News: Champ of Courage", "https://boxingnewsonline.net/features/joe-frazier-champ-of-courage/", "b"], ["Prabook", "https://prabook.com/web/person-view.html?profileId=1343913", "b"]], "Julio César Chávez": [["BOXRAW", "https://eu.boxraw.com/blogs/blog/how-julio-cesar-chavez-became-a-mexican-legend", "b"], ["Round by Round Boxing", "https://roundbyroundboxing.com/?p=32845", "p"]], "Ricky Hatton": [["Boxing Scene: 15-Runden-Körpergürtel", "https://www.boxingscene.com/articles/15-round-body-belt-session", "b"], ["Boxing News: Fight School Körpertreffer", "https://boxingnewsonline.net/fight-school-body-punching-with-ricky-hatton-part-i/", "b"], ["Boxing Scene: Graham", "https://www.boxingscene.com/community/posts/481173", "b"]], "Marvin Hagler": [["Sports Illustrated 1982", "https://vault.si.com/vault/1982/10/18/whats-in-a-name", "b"], ["EBSCO", "https://www.ebsco.com/research-starters/sports-and-leisure/marvin-hagler", "b"], ["BOXRAW", "https://uk.boxraw.com/blogs/blog/boxings-greatest-switch-hitters", "b"]], "Gennady Golovkin": [["Evolve", "https://evolve-mma.com/blog/how-to-train-like-boxing-world-champion-gennadiy-ggg-golovkin/", "b"], ["The Ring: Gym Notes", "https://www.ringtv.com/?p=174431", "b"], ["Boxing Scene", "https://www.boxingscene.com/articles/golovkin-sanchez-very-important-my-mexican-style", "b"]], "Errol Spence Jr.": [["PBC: The Fundamentals with Derrick James", "https://cdn.premierboxingchampions.com/node/31239", "b"], ["Andscape", "https://andscape.com/features/for-errol-spence-jr-training-is-a-family-affair/", "b"]], "Canelo Álvarez": [["PBC: Fundamentals with Eddy Reynoso", "https://cdn.premierboxingchampions.com/node/32591", "b"], ["Sportskeeda: Nackentraining", "https://www.sportskeeda.com/pro-boxing/news-boxing-news-canelo-alvarez-s-brutal-neck-workout", "b"], ["Sweet Science of Fighting", "https://sweetscienceoffighting.com/?p=5483", "b"]], "Manny Pacquiao": [["ESPN: Pacquiao über seinen Tag", "https://www.espn.com/blog/boxing/post/_/id/4496/pacquiao-freddie-has-been-a-father-to-me", "b"], ["Philstar", "https://philstar.com/sports/2014/11/23/1394908/working-mitts-roach", "b"], ["Philstar 2019", "https://www.philstar.com/sports/2019/06/23/1928769/freddie-roach-says-footwork-key", "b"]], "Naoya Inoue": [["nippon.com", "https://www.nippon.com/en/japan-topics/g00734/the-monster-shaking-up-the-world-of-boxing.html", "b"], ["The Ring", "https://www.ringmagazine.com/news/6ba7mYjmlefxlmz5OQ8dmF", "b"]], "Aaron Cook": [["Sports Illustrated/AP 2012", "https://www.si.com/more-sports/2012/04/05/british-taekwondo-athlete", "b"], ["Fox News/AP", "https://www.foxnews.com/sports/taekwondo-fighters-use-videos-to-scout-olympic-rivals", "b"], ["SportsEdTV: Spinning Kick Technique", "https://sportsedtv.com/sport/Taekwondo-instructional-videos/sportsedtv-talks-to-aaron-cook-spinning-kick-technique", "p"]], "Zhao Shuai": [["Studie zur WM 2019 (ejournal.upi.edu)", "https://ejournal.upi.edu/index.php/ajsdp/article/download/44479/pdf", "b"], ["World Taekwondo: The Great Wall of China", "https://www.worldtaekwondo.org/wtnews/view.html?nid=132770", "b"]], "Lee Dae-hoon": [["Korea JoongAng Daily, Interview 2020", "https://www.koreajoongangdaily.com/korea/curveball-interview-lee-daehoon-the-28yearold-with-27-gold-medals/10745898", "b"], ["Olympics.com: Olympians’ Tips – Tritte durch die Deckung", "https://embed.olympics.com/en/video/table-tennis-how-to-forehand-drive-and-backhand-chop", "p"], ["World Taekwondo: Quick-eyed Turtle", "https://www.worldtaekwondo.org/wtnews/view.html?nid=11606", "b"]], "Kim Tae-hun": [], "Jade Jones": [["Olympics.com", "https://olympics.com/en/news/yog-star-jade-jones-aiming-to-become-taekwondo-s-first-triple-olympic-champion", "b"], ["Sky Sports", "https://www.skysports.com/olympics/news/29876/11912470/jade-jones-two-time-olympic-champion-relishing-pressure-in-search-of-history-in-tokyo", "b"], ["World Taekwondo: The Chosen One?", "https://m.worldtaekwondo.org/wtnews/view.html?nid=24776", "b"]], "Bianca Walkden": [["Olympics.com, Athletenprofil Tokio 2020", "https://stacy.olympics.com/tokyo-2020/olympic-games/en/results/taekwondo/athlete-profile-n1440119-walkden-bianca.htm", "b"], ["Telegraph 2017", "https://www.pressreader.com/uk/the-sunday-telegraph-sport/20171217/281805694283326", "b"], ["Team GB", "https://www.teamgb.com/news/walkden-ready-for-fight-of-her-life", "b"]], "Servet Tazegül": [["World Taekwondo, WM 2015", "https://m.worldtaekwondo.org/wtnews/view.html?nid=1632", "b"], ["Sports Mole", "https://amp.sportsmole.co.uk/taekwondo/turkey/baku-2015-european-games/news/servet-tazegul-i-do-not-feel-pressure_227649.html", "b"]], "Jaouad Achab": [["World Taekwondo 2015", "https://m.worldtaekwondo.org/wtnews/view.html?nid=1880", "b"], ["La Libre, Tokio 2021", "https://www.lalibre.be/archives-journal/2021/07/25/breve-RJLE2IIJZVAOZNZDXUU4YL2VEY/", "b"], ["World Taekwondo: Trainer Karim Dighou", "https://www.worldtaekwondo.org/wtnews/view.html?nid=9946", "b"]], "ITF": [], "Sugar Ray Leonard": [["NPR / Hawaii Public Radio 2011: Sparringspartner passend zum nächsten Gegner", "https://www.hawaiipublicradio.org/2011-06-06/sugar-ray-leonards-fight-in-and-out-of-the-ring", "b"], ["The Ring: Q&A – Mind over „Marvelous“", "https://www.ringtv.com/?p=178141", "b"]]};
  /* ---- (Teil 140) the plan ---- */
  // what the unit being built gets marked with: fdq = could carry a fighter combo, fdp = could carry a fighter drill
  let fdBuild = null;
  // no fighter content in a deload week, before a tournament, in recovery or while Form halten runs
  const fdCalm = (ds) => !!(weekLoad(ds).deload || ["taper", "recover", "grade"].includes(phaseInfo(ds).phase) || keepOn(ds));
  // how many units of this sport since the start of the focus (before this date) carry the mark – the turn
  function fdSeq(ds, key) {
    const f = S.profile.sfoc,
      sp = sportNow();
    if (!f || !f.start) return 0;
    return Object.keys(S.sessions || {}).filter((d) => d >= f.start && d < ds && S.sessions[d] && S.sessions[d][key] && (S.sessions[d].sport || mainSport()) === sp).length;
  }
  /* „dient dem Gesamtziel“ (Betreiber 22.12.2026): an exercise serves the aim when the plan itself uses it for the fight –
     the strength for the techniques (FOCUS_STR), the sport focus of strength, conditioning, power and mobility
     (SPORT_FOCUS), the kicker mobility; plus the dry drill of the side kick */
  let fdGoalSet = null;
  function fdGoal(key) {
    if (!fdGoalSet) {
      fdGoalSet = new Set(["mob.chair_side_kick", ...Object.values(FOCUS_STR).flat(), ...KICK_MOB.flatMap((x) => x[1]), ...KICK_MOB_WARM, ...KICK_COOL]);
      for (const sp of Object.values(SPORT_FOCUS)) for (const l of Object.values(sp)) l.forEach((k) => fdGoalSet.add(k));
    }
    return fdGoalSet.has(key);
  }
  /* one exercise of the unit may become one of his: the same kind (strength, conditioning, power, jumps, mobility,
     warm-up), and only his exercise – or its fallback – that serves the aim (fdGoal) and fits place, equipment, limits and
     age (okEx). What the unit is built around stays: the strength of its technique focus, the basic lifts (comparable
     logs), the fixed order of the kicker mobility, the preparation and the interval forms. At most one per unit, never
     when it is calm (fdCalm). */
  const FD_KEEP = new Set(["str.barbell_back_squat", "str.goblet_squats", "str.leg_press", "str.lunges", "str.bench_press", "str.dumbbell_press", "str.push_ups", "str.seated_cable_row", "str.band_rows", "str.pull_ups", "str.negative_pull_ups", "str.plank", "str.dead_bugs", "str.chest_press_machine", "str.lat_pulldown", "str.barbell_romanian_deadlift"]);
  function fdSwapEx(s, loc, eq, ds) {
    const f = fighterNow(ds);
    if (!f || !FD_EX[f] || !s || !Array.isArray(s.blocks) || fdCalm(ds)) return;
    const keep = new Set([...FD_KEEP, ...((s.theme && FOCUS_STR[s.theme]) || [])]),
      items = s.blocks.flatMap((b) => (b.key === "prep" || b.lbl === "lowstr" || KICK_MOB_LBL.has(b.lbl) ? [] : b.items || [])),
      have = new Set(s.blocks.flatMap((b) => b.items || []).filter((it) => it && it.kind === "ex").map((it) => it.id));
    const hits = [];
    for (const pair of FD_EX[f])
      for (const key of pair) {
        const e = EX[key];
        if (!e || have.has(key) || !fdGoal(key) || !okEx(e, loc, eq)) continue;
        const it = items.find((x) => x && x.kind === "ex" && !x.fx && EX[x.id] && EX[x.id].cat === e.cat && !keep.has(EX[x.id].key) && !IV_ONLY(EX[x.id]));
        // the first of a pair that fits wins: his exercise, else its fallback
        if (it) {
          hits.push([it, key]);
          break;
        }
      }
    if (!hits.length) return;
    // (Betreiber: „nicht allzu intensiv“) every second unit that could take one does, his exercises in turn
    const k = fdSeq(ds, "fdx");
    s.fdx = 1;
    if (k % 2) return;
    const [it, key] = hits[(k / 2) % hits.length];
    it.id = key;
    it.fx = f;
  }
  // the focus preparation names one of his focus points – from day to day another one
  function fdPrep(s, ds) {
    const f = fighterNow(ds);
    if (!f || !FD[f] || !FD[f].w || !s || fdCalm(ds)) return;
    const it = s.blocks.flatMap((b) => b.items || []).find((x) => x && x.id === "pre.focus_prep");
    if (!it) return;
    const day = Math.round(new Date(ds + "T12:00:00").getTime() / 864e5);
    it.fw = FD[f].w[day % FD[f].w.length];
    it.fwf = f;
  }
  /* ---- (Teil 140) the profile: exercises and sources ---- */
  function fdExHtml(n) {
    const T = fdT(),
      lg = fdLi(),
      nm = (k) => (EX[k] ? exText(k).name : ""),
      ex = (FD_EX[n] || []).filter(([a, b]) => EX[a] && EX[b]),
      op = FD_OPT[n] || [];
    // (Teil 141) his athletic profile first
    let h = fdApHtml(n);
    h += ex.length
      ? `<ul class="fdl">${ex.map(([a, b]) => `<li><b>${esc(nm(a))}</b><small>${esc(T.alt)}: ${esc(nm(b))}</small></li>`).join("")}</ul><p class="sub">${esc(T.exHow)}</p>`
      : `<p class="sub">${esc(T.exNone)}</p>`;
    if (op.length)
      h += `<ul class="fdl">${op.map((o) => `<li><i>${esc(T.opt)}:</i> ${esc(o[lg])}<small>${esc(T.alt)}: ${esc(Array.isArray(o[2]) ? o[2][lg] : nm(o[2]))}</small></li>`).join("")}</ul><p class="sub">${esc(T.optHow)}</p>`;
    return h;
  }
  function fdSrcHtml(n) {
    const T = fdT(),
      q = (FD_Q[n] || []).filter((x) => /^https:\/\//.test(x[1]));
    if (!q.length) return `<p class="sub">${esc(T.qNone)}</p>`;
    return `<ul class="fdl fdq">${q.map(([ti, u, m]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(ti)}</a> <small>${esc(T.qMark[m] || T.qMark.b)}</small></li>`).join("")}</ul><p class="sub">${esc(T.qHow)}</p>`;
  }
  /* ---- (Teil 140) today: who is running, and his profile in one tap ---- */
  function fdRun() {
    const n = S.profile.sfF,
      st = sfState();
    return fdKnown(n) && st && st.s === "run" ? { n, st } : null;
  }
  function fdChipHtml() {
    const r = fdRun();
    if (!r) return "";
    const left = Math.max(1, SF_DAYS - r.st.days);
    return `<div class="fdchipw"><button type="button" class="tg tgbtn fdchip" data-fdp="open">${esc(fdT().chip(fdNm(r.n), r.st.wk, left))} ›</button></div>`;
  }
  function fdSheetHtml(n) {
    const T = fdT();
    return `${fdSecs(n, fdSport(n), ui.sheet || {})}<div class="acts2"><button type="button" class="btn sec" data-sf="open">${esc(T.change)}</button><button type="button" class="btn sec" data-fdp="end">${esc(T.end)}</button></div>`;
  }
  function fdOpen() {
    const r = fdRun();
    if (!r) return;
    openSheet({ kind: "show", title: fdT().styleOf(fdNm(r.n)), html: fdSheetHtml(r.n) });
  }
  function fdAction(a) {
    const r = fdRun(),
      T = fdT();
    if (!r) return closeSheet();
    if (a === "open") return fdOpen();
    if (a === "end")
      return openSheet({ kind: "show", title: T.end, html: `<p>${esc(T.endQ(fdNm(r.n)))}</p><div class="acts2"><button type="button" class="btn" data-sf="auto">${esc(T.endYes)}</button><button type="button" class="btn sec" data-fdp="open">${esc(T.back)}</button></div>` });
  }
  // one line under the tags of a unit: where the fighter comes in today
  function fdTodayHtml(sess) {
    if (!sess || !Array.isArray(sess.blocks)) return "";
    const T = fdT(),
      parts = [];
    let f = null;
    sess.blocks.forEach((b) => {
      if (!b.rounds) return;
      let n = 0;
      (b.items || []).forEach((it) => {
        if (!it || it.kind !== "round") return;
        n++;
        if (it.fc) parts.push(T.rdCb(n)), (f = f || it.fc);
        if (it.id === "fdrill" && it.fd) parts.push(T.rdDr(n)), (f = f || it.fd);
      });
    });
    sess.blocks.forEach((b) => (b.items || []).forEach((it) => it && it.fx && EX[it.id] && (parts.push(T.exIn(exText(it.id).name)), (f = f || it.fx))));
    if (!parts.length || !fdKnown(f)) return "";
    return `<p class="sub fdtoday">${esc(T.today)} (${esc(fdNm(f))}): ${esc(parts.join(", "))}</p>`;
  }
  /* ---- (Teil 140) the side kick over a chair: drawing, coaching, dose ---- */
  Object.assign(SKETCH, {
    // the chair stands side-on in front; the knee comes up over the seat, the side kick goes just over it
    "mob.chair_side_kick": {
      a: { ...CHAMBER, f: [140, 104], ka: [1, -1] },
      b: { ...CHAMBER, h: [100, 44], s: [106, 64], f: [184, 100], ka: [1, 0] },
      props: [...X120_CHAIR(150, 118), ["rect", [194, 84], [4, 34]]],
      arrow: [
        [150, 80],
        [186, 80],
      ],
      slow: true,
    },
  });
  Object.assign(EXTIPS, {
    "mob.chair_side_kick": [
      ["Aus der neutralen Stellung starten – erst das Knie hoch", "Ferse führt, knapp über den Stuhl", "Auf demselben Weg zurück, dann absetzen"],
      ["Start from a neutral stance – the knee comes up first", "Heel leads, just over the chair", "Back the same way, then set the foot down"],
      "Vorher das Gewicht aufs Standbein werfen oder den Stuhl streifen",
      "Throwing the weight onto the standing leg first or brushing the chair",
    ],
  });
  /* ---- (Teil 141, Betreiber 22.12.2026: „je nach Fighter … eine Priorisierung, was für Art von Trainingseinheiten am
     ehesten zur Verbesserung geeignet sind … Infight mehr Krafttraining, Beinarbeit mehr Ausdauer, Beweglichkeit mehr
     Mobility“) the athletic profile of a fighter, taken from his traits in the finder (abgeleitet, no source of its own):
     kicks to the head or spinning techniques → high kicks & flexibility (mo); close range, or pressure that stays in front
     with the hands → strength & core (kr); everybody else → footwork & endurance (fw). The unit of its kind gets up to two
     exercises of its kind (fdTilt: strength units for kr, conditioning for fw, flexibility for mo) and his profile names
     the 6-week block that fits afterwards (the real shift, e.g. heavier sets in „Explosiver Antritt“). Technique units
     stay as they are – their end is the strength of their own technique focus. Nothing changes in calm weeks; the number
     and kinds of units stay. ---- */
  const FD_AP_HK = new Set(["highk", "spin", "axe", "head", "back"]);
  function fdAp(n) {
    const f = Object.values(STY_F)
      .flat()
      .find((x) => x.n === n);
    if (!f) return "fw";
    if (f.w === "k" && (FD_AP_HK.has(f.x) || f.b === "h")) return "mo";
    if (f.d === "n" || (f.r === "p" && f.o === "s" && f.w !== "k")) return "kr";
    return "fw";
  }
  // which unit gets one exercise, of which kind, from which list; and the 6-week block that fits afterwards
  const FD_AP = {
    kr: { types: ["S"], blk: "pow", l: ["str.farmers_carry", "str.pallof_press", "str.cable_woodchop", "str.plank_shoulder_taps", "str.russian_twists", "str.side_plank", "str.band_rows", "str.close_push_ups"] },
    fw: { types: ["C", "K"], blk: "end", l: ["cond.shadow_sprints", "plyo.stance_bounce", "cond.stepping_and_light_footwork", "plyo.boxer_skip", "cond.skip_punches", "plyo.shuffle", "cond.speed_rounds", "plyo.line_jumps"] },
    mo: { types: ["M", "S"], blk: "mob", l: ["mob.kick_holds", "str.single_leg_kick_hold", "mob.active_leg_raises", "str.copenhagen_plank", "mob.slow_motion_kicks", "mob.cossack_squats"] },
  };
  function fdTilt(s, loc, eq, ds) {
    const f = fighterNow(ds);
    if (!f || !s || !Array.isArray(s.blocks) || fdCalm(ds)) return;
    const P = FD_AP[fdAp(f)];
    if (!P.types.includes(s.type)) return;
    const keep = new Set([...FD_KEEP, ...((s.theme && FOCUS_STR[s.theme]) || [])]),
      // not the warm-up (its activation stays light), not the preparation, not the fixed kicker mobility
      items = s.blocks.flatMap((b) => (b.key === "warm" || b.key === "prep" || b.lbl === "lowstr" || KICK_MOB_LBL.has(b.lbl) ? [] : b.items || [])),
      have = new Set(s.blocks.flatMap((b) => b.items || []).filter((it) => it && it.id).map((it) => it.id)),
      day = Math.round(new Date(ds + "T12:00:00").getTime() / 864e5);
    // from day to day another one first; up to two, the first that fit win
    let n = 0;
    for (let j = 0; j < P.l.length && n < 2; j++) {
      const key = P.l[(day + j) % P.l.length],
        e = EX[key];
      if (!e || have.has(key) || !okEx(e, loc, eq)) continue;
      const it = items.find((x) => x && (x.kind === "ex" || (x.kind === "round" && x.k === "ex")) && !x.fx && EX[x.id] && EX[x.id].cat === e.cat && !keep.has(EX[x.id].key) && !IV_ONLY(EX[x.id]));
      if (!it) continue;
      it.id = key;
      it.fx = f;
      have.add(key);
      n++;
    }
  }
  // the line in his profile, and the 6-week block that fits when the focus is over
  function fdApHtml(n) {
    const T = fdT(),
      k = fdAp(n),
      b = SF_BY[FD_AP[k].blk];
    return `<p><b>${esc(T.apLbl)}: ${esc(T.ap[k][0])}</b><br><span class="sub">${esc(T.ap[k][1])} ${esc(T.apBlk(b ? b.nm[sfL()] : ""))}</span></p>`;
  }
  function fdApNextHtml() {
    const n = S.profile.sfF;
    if (!fdKnown(n) || S.profile.block) return "";
    const T = fdT(),
      k = FD_AP[fdAp(n)].blk,
      b = SF_BY[k];
    return b ? `<p class="sub">${esc(T.apNext(b.nm[sfL()]))}</p><div class="acts2"><button type="button" class="btn sec" data-sf="blk:${k}">${esc(T.apGo)}</button></div>` : "";
  }
