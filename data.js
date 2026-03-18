/* --- Central Application State & Data --- */

// Simulated Database: JSON_QuestionBank
const JSON_QuestionBank = [
    {
        id: "q1",
        tense: "present_simple",
        level: "A2",
        context_sentence: "The striker ___ the ball into the top corner of the net.",
        correct_answer: "shoots",
        distractors: ["shoot", "is shooting", "shot"]
    },
    {
        id: "q2",
        tense: "present_simple",
        level: "A2",
        context_sentence: "Every morning, the team ___ for two hours to build stamina.",
        correct_answer: "trains",
        distractors: ["train", "is training", "trained"]
    },
    {
        id: "q3",
        tense: "present_simple",
        level: "A2",
        context_sentence: "The referee ___ the whistle to start the match.",
        correct_answer: "blows",
        distractors: ["blow", "is blowing", "blew"]
    },
    {
        id: "q4",
        tense: "present_simple",
        level: "A2",
        context_sentence: "The coach always ___ the tactics before the game.",
        correct_answer: "explains",
        distractors: ["explain", "explained", "is explaining"]
    },
    {
        id: "q5",
        tense: "present_simple",
        level: "A2",
        context_sentence: "They ___ home games at the national stadium.",
        correct_answer: "play",
        distractors: ["plays", "are playing", "played"]
    },
    {
        id: "q6",
        tense: "present_simple",
        level: "A2",
        context_sentence: "The goalkeeper usually ___ the ball to the defenders.",
        correct_answer: "passes",
        distractors: ["pass", "is passing", "passed"]
    },
    {
        id: "q7",
        tense: "present_simple",
        level: "A2",
        context_sentence: "Our star player never ___ a penalty shot.",
        correct_answer: "misses",
        distractors: ["miss", "is missing", "missed"]
    },
    {
        id: "q8",
        tense: "present_simple",
        level: "A2",
        type: "fill_in_the_gap",
        context_sentence: "Basketball players ___ (bounce) the ball on the court.",
        correct_answer: "bounce"
    },
    {
        id: "q9",
        tense: "present_simple",
        level: "A2",
        type: "fill_in_the_gap",
        context_sentence: "The fans always ___ (cheer) loudly when we score a goal.",
        correct_answer: "cheer"
    },
    {
        id: "q10",
        tense: "present_simple",
        level: "A2",
        type: "fill_in_the_gap",
        context_sentence: "Every Saturday, the coach ___ (review) the team strategy.",
        correct_answer: "reviews"
    },
    // --- Present Continuous ---
    {
        id: "q11",
        tense: "present_continuous",
        level: "A2",
        context_sentence: "Look! The striker ___ towards the goal right now.",
        correct_answer: "is running",
        distractors: ["runs", "run", "ran"]
    },
    {
        id: "q12",
        tense: "present_continuous",
        level: "A2",
        context_sentence: "They ___ a new formation in today's match.",
        correct_answer: "are playing",
        distractors: ["play", "plays", "played"]
    },
    {
        id: "q13",
        tense: "present_continuous",
        level: "A2",
        context_sentence: "The referee ___ at his watch because time is almost up.",
        correct_answer: "is looking",
        distractors: ["looks", "look", "looked"]
    },
    {
        id: "q14",
        tense: "present_continuous",
        level: "A2",
        context_sentence: "I can't talk right now, I ___ at the gym.",
        correct_answer: "am training",
        distractors: ["train", "trains", "trained"]
    },
    {
        id: "q15",
        tense: "present_continuous",
        level: "A2",
        context_sentence: "The fans ___ wildly in the stands right now.",
        correct_answer: "are cheering",
        distractors: ["cheer", "cheers", "cheered"]
    },
    {
        id: "q16",
        tense: "present_continuous",
        level: "A2",
        context_sentence: "Why ___ you ___ those old running shoes?",
        correct_answer: "are ... wearing",
        distractors: ["do ... wear", "does ... wear", "did ... wear"]
    },
    {
        id: "q17",
        tense: "present_continuous",
        level: "A2",
        context_sentence: "Our main defender is injured, so he ___ today.",
        correct_answer: "isn't playing",
        distractors: ["doesn't play", "aren't playing", "didn't play"]
    },
    {
        id: "q18",
        tense: "present_continuous",
        level: "A2",
        type: "fill_in_the_gap",
        context_sentence: "The coach ___ (talk) to the players in the locker room right now.",
        correct_answer: "is talking"
    },
    {
        id: "q19",
        tense: "present_continuous",
        level: "A2",
        type: "fill_in_the_gap",
        context_sentence: "Listen! The crowd ___ (sing) our team's song.",
        correct_answer: "is singing"
    },
    {
        id: "q20",
        tense: "present_continuous",
        level: "A2",
        type: "fill_in_the_gap",
        context_sentence: "The goalkeeper ___ (work) hard to recover from his injury this week.",
        correct_answer: "is working"
    },
    // --- Past Simple ---
    {
        id: "q21",
        tense: "past_simple",
        level: "A2",
        context_sentence: "Yesterday, our team ___ the championship game 3-1.",
        correct_answer: "won",
        distractors: ["wins", "win", "is winning"]
    },
    {
        id: "q22",
        tense: "past_simple",
        level: "A2",
        context_sentence: "The referee ___ a penalty in the final minute.",
        correct_answer: "awarded",
        distractors: ["awards", "is awarding", "award"]
    },
    {
        id: "q23",
        tense: "past_simple",
        level: "A2",
        context_sentence: "She ___ three goals in her last basketball match.",
        correct_answer: "scored",
        distractors: ["scores", "score", "is scoring"]
    },
    {
        id: "q24",
        tense: "past_simple",
        level: "A2",
        context_sentence: "They ___ hard all last week to prepare for the marathon.",
        correct_answer: "trained",
        distractors: ["train", "trains", "are training"]
    },
    {
        id: "q25",
        tense: "past_simple",
        level: "A2",
        context_sentence: "Did he ___ the ball clearly during the final play?",
        correct_answer: "catch",
        distractors: ["caught", "catches", "catching"]
    },
    {
        id: "q26",
        tense: "past_simple",
        level: "A2",
        context_sentence: "He ___ faster than anyone else in the 100m sprint.",
        correct_answer: "ran",
        distractors: ["run", "runs", "is running"]
    },
    {
        id: "q27",
        tense: "past_simple",
        level: "A2",
        context_sentence: "We ___ to the stadium two hours early.",
        correct_answer: "went",
        distractors: ["go", "goes", "are going"]
    },
    {
        id: "q28",
        tense: "past_simple",
        level: "A2",
        type: "fill_in_the_gap",
        context_sentence: "The star tennis player ___ (twist) her ankle during the second set.",
        correct_answer: "twisted"
    },
    {
        id: "q29",
        tense: "past_simple",
        level: "A2",
        type: "fill_in_the_gap",
        context_sentence: "I ___ (play) golf when I was a teenager, but I stopped.",
        correct_answer: "played"
    },
    {
        id: "q30",
        tense: "past_simple",
        level: "A2",
        type: "fill_in_the_gap",
        context_sentence: "The coach ___ (be) very angry after that terrible defense.",
        correct_answer: "was"
    },
    // --- Past Continuous ---
    {
        id: "q31",
        tense: "past_continuous",
        level: "B1",
        context_sentence: "While they ___ for the match to start, it began to rain.",
        correct_answer: "were waiting",
        distractors: ["was waiting", "waited", "wait"]
    },
    {
        id: "q32",
        tense: "past_continuous",
        level: "B1",
        context_sentence: "The defender ___ attention when the striker slipped past him.",
        correct_answer: "wasn't paying",
        distractors: ["weren't paying", "didn't pay", "isn't paying"]
    },
    {
        id: "q33",
        tense: "past_continuous",
        level: "B1",
        context_sentence: "What ___ you ___ when the referee blew the final whistle?",
        correct_answer: "were ... doing",
        distractors: ["was ... doing", "did ... do", "are ... doing"]
    },
    {
        id: "q34",
        tense: "past_continuous",
        level: "B1",
        context_sentence: "I ___ to catch the ball when I suddenly twisted my ankle.",
        correct_answer: "was jumping",
        distractors: ["were jumping", "jump", "jumped"]
    },
    {
        id: "q35",
        tense: "past_continuous",
        level: "B1",
        context_sentence: "The fans ___ loudly while the opposing team took the free kick.",
        correct_answer: "were booing",
        distractors: ["was booing", "booed", "boo"]
    },
    {
        id: "q36",
        tense: "past_continuous",
        level: "B1",
        context_sentence: "___ the coach ___ at the players during half-time?",
        correct_answer: "Was ... yelling",
        distractors: ["Were ... yelling", "Did ... yell", "Is ... yelling"]
    },
    {
        id: "q37",
        tense: "past_continuous",
        level: "B1",
        context_sentence: "We couldn't play tennis because the wind ___ too hard.",
        correct_answer: "was blowing",
        distractors: ["were blowing", "blew", "blows"]
    },
    {
        id: "q38",
        tense: "past_continuous",
        level: "B1",
        context_sentence: "They ___ a new strategy when the power went out in the locker room.",
        correct_answer: "were discussing",
        distractors: ["was discussing", "discussed", "discuss"]
    },
    {
        id: "q39",
        tense: "past_continuous",
        level: "B1",
        context_sentence: "At 3 PM yesterday, I ___ in the gym.",
        correct_answer: "was working out",
        distractors: ["were working out", "worked out", "work out"]
    },
    {
        id: "q40",
        tense: "past_continuous",
        level: "B1",
        context_sentence: "While the gold medalist ___, the crowd stood up and cheered.",
        correct_answer: "was running",
        distractors: ["were running", "ran", "runs"]
    },
    // --- Present Perfect ---
    {
        id: "q41",
        tense: "present_perfect",
        level: "B1",
        context_sentence: "She ___ three gold medals in her entire career so far.",
        correct_answer: "has won",
        distractors: ["wins", "have won", "won"]
    },
    {
        id: "q42",
        tense: "present_perfect",
        level: "B1",
        context_sentence: "They ___ training for the big game yet.",
        correct_answer: "haven't finished",
        distractors: ["hasn't finished", "didn't finish", "aren't finishing"]
    },
    {
        id: "q43",
        tense: "present_perfect",
        level: "B1",
        context_sentence: "The famous golfer ___ a hole-in-one during this tournament.",
        correct_answer: "has scored",
        distractors: ["have scored", "scored", "is scoring"]
    },
    {
        id: "q44",
        tense: "present_perfect",
        level: "B1",
        context_sentence: "The team ___ all their matches this season.",
        correct_answer: "has lost",
        distractors: ["have lost", "lost", "loses"]
    },
    {
        id: "q45",
        tense: "present_perfect",
        level: "B1",
        context_sentence: "I ___ a marathon, but I want to try one day.",
        correct_answer: "have never run",
        distractors: ["has never run", "never ran", "didn't run"]
    },
    {
        id: "q46",
        tense: "present_perfect",
        level: "B1",
        context_sentence: "The referee ___ the match because of the heavy rain.",
        correct_answer: "has stopped",
        distractors: ["have stopped", "stops", "stopped"]
    },
    {
        id: "q47",
        tense: "present_perfect",
        level: "B1",
        context_sentence: "The incredible sprinter ___ the world record again.",
        correct_answer: "has broken",
        distractors: ["have broken", "broke", "breaks"]
    },
    {
        id: "q48",
        tense: "present_perfect",
        level: "B1",
        context_sentence: "We ___ hard all season for this final match.",
        correct_answer: "have trained",
        distractors: ["has trained", "trained", "train"]
    },
    {
        id: "q49",
        tense: "present_perfect",
        level: "B1",
        context_sentence: "Oh no! The star player ___ his leg on the field.",
        correct_answer: "has broken",
        distractors: ["have broken", "breaks", "broke"]
    },
    {
        id: "q50",
        tense: "present_perfect",
        level: "B1",
        context_sentence: "My coach ___ me to improve my backhand lately.",
        correct_answer: "has helped",
        distractors: ["have helped", "helped", "helps"]
    },
    // --- Present Perfect Continuous ---
    {
        id: "q51",
        tense: "present_perfect_continuous",
        level: "B2",
        context_sentence: "The runner ___ for two hours and looks extremely tired.",
        correct_answer: "has been running",
        distractors: ["have been running", "has run", "is running"]
    },
    {
        id: "q52",
        tense: "present_perfect_continuous",
        level: "B2",
        context_sentence: "They ___ soccer since 9 AM this morning.",
        correct_answer: "have been playing",
        distractors: ["has been playing", "have played", "are playing"]
    },
    {
        id: "q53",
        tense: "present_perfect_continuous",
        level: "B2",
        context_sentence: "How long ___ you ___ for this championship?",
        correct_answer: "have ... been training",
        distractors: ["has ... been training", "have ... trained", "are ... training"]
    },
    {
        id: "q54",
        tense: "present_perfect_continuous",
        level: "B2",
        context_sentence: "She ___ well lately, which is why the coach benched her.",
        correct_answer: "hasn't been performing",
        distractors: ["haven't been performing", "hasn't performed", "isn't performing"]
    },
    {
        id: "q55",
        tense: "present_perfect_continuous",
        level: "B2",
        context_sentence: "The fans ___ for the referee to start the game for half an hour.",
        correct_answer: "have been waiting",
        distractors: ["has been waiting", "have waited", "are waiting"]
    },
    {
        id: "q56",
        tense: "present_perfect_continuous",
        level: "B2",
        context_sentence: "It ___ all day, so the pitch is very muddy.",
        correct_answer: "has been raining",
        distractors: ["have been raining", "has rained", "is raining"]
    },
    {
        id: "q57",
        tense: "present_perfect_continuous",
        level: "B2",
        context_sentence: "We ___ to find a new sponsor since last season.",
        correct_answer: "have been trying",
        distractors: ["has been trying", "have tried", "tried"]
    },
    {
        id: "q58",
        tense: "present_perfect_continuous",
        level: "B2",
        context_sentence: "The injured player ___ with the physiotherapist all week.",
        correct_answer: "has been working",
        distractors: ["have been working", "has worked", "worked"]
    },
    {
        id: "q59",
        tense: "present_perfect_continuous",
        level: "B2",
        context_sentence: "The team ___ hard enough to win the title this season.",
        correct_answer: "has been pushing",
        distractors: ["have been pushing", "has pushed", "is pushing"]
    },
    {
        id: "q60",
        tense: "present_perfect_continuous",
        level: "B2",
        context_sentence: "I ___ my serve every day, and it's finally getting better.",
        correct_answer: "have been practicing",
        distractors: ["has been practicing", "have practiced", "practice"]
    },
    // --- Past Perfect ---
    {
        id: "q61",
        tense: "past_perfect",
        level: "B2",
        context_sentence: "By the time we arrived at the stadium, the match ___.",
        correct_answer: "had started",
        distractors: ["has started", "started", "was starting"]
    },
    {
        id: "q62",
        tense: "past_perfect",
        level: "B2",
        context_sentence: "The striker ___ two goals before the first half ended.",
        correct_answer: "had scored",
        distractors: ["has scored", "scored", "is scoring"]
    },
    {
        id: "q63",
        tense: "past_perfect",
        level: "B2",
        context_sentence: "She ___ never ___ baseball before she moved to the US.",
        correct_answer: "had ... played",
        distractors: ["has ... played", "did ... play", "was ... playing"]
    },
    {
        id: "q64",
        tense: "past_perfect",
        level: "B2",
        context_sentence: "The coach was furious because the players ___ the team rules.",
        correct_answer: "had broken",
        distractors: ["has broken", "broke", "break"]
    },
    {
        id: "q65",
        tense: "past_perfect",
        level: "B2",
        context_sentence: "___ they ___ training before the rain began?",
        correct_answer: "Had ... finished",
        distractors: ["Have ... finished", "Did ... finish", "Were ... finishing"]
    },
    {
        id: "q66",
        tense: "past_perfect",
        level: "B2",
        context_sentence: "He realized he ___ his running shoes at home.",
        correct_answer: "had left",
        distractors: ["has left", "left", "leaves"]
    },
    {
        id: "q67",
        tense: "past_perfect",
        level: "B2",
        context_sentence: "The fans were disappointed because their team ___ the championship.",
        correct_answer: "had lost",
        distractors: ["has lost", "lost", "loses"]
    },
    {
        id: "q68",
        tense: "past_perfect",
        level: "B2",
        context_sentence: "I couldn't run the marathon because I ___ my ankle the day before.",
        correct_answer: "had twisted",
        distractors: ["have twisted", "twisted", "twist"]
    },
    {
        id: "q69",
        tense: "past_perfect",
        level: "B2",
        context_sentence: "We ___ exactly that play in practice, so we knew what to do.",
        correct_answer: "had practiced",
        distractors: ["have practiced", "practiced", "practice"]
    },
    {
        id: "q70",
        tense: "past_perfect",
        level: "B2",
        context_sentence: "By the time the referee blew the whistle, the crowd ___ silent.",
        correct_answer: "had gone",
        distractors: ["has gone", "went", "goes"]
    },
    // --- Past Perfect Continuous ---
    {
        id: "q71",
        tense: "past_perfect_continuous",
        level: "B2",
        context_sentence: "The runner was exhausted because he ___ for three hours.",
        correct_answer: "had been running",
        distractors: ["has been running", "was running", "ran"]
    },
    {
        id: "q72",
        tense: "past_perfect_continuous",
        level: "B2",
        context_sentence: "They ___ soccer all morning, so their uniforms were covered in mud.",
        correct_answer: "had been playing",
        distractors: ["have been playing", "were playing", "had played"]
    },
    {
        id: "q73",
        tense: "past_perfect_continuous",
        level: "B2",
        context_sentence: "How long ___ she ___ before she finally won her first major tournament?",
        correct_answer: "had ... been training",
        distractors: ["has ... been training", "was ... training", "had ... trained"]
    },
    {
        id: "q74",
        tense: "past_perfect_continuous",
        level: "B2",
        context_sentence: "The team ___ well all season before their star player got injured.",
        correct_answer: "had been performing",
        distractors: ["has been performing", "were performing", "had performed"]
    },
    {
        id: "q75",
        tense: "past_perfect_continuous",
        level: "B2",
        context_sentence: "We ___ for the coach to arrive for twenty minutes when he finally walked in.",
        correct_answer: "had been waiting",
        distractors: ["have been waiting", "were waiting", "had waited"]
    },
    {
        id: "q76",
        tense: "past_perfect_continuous",
        level: "B2",
        context_sentence: "The pitch was soaked because it ___ heavily since yesterday.",
        correct_answer: "had been raining",
        distractors: ["has been raining", "was raining", "had rained"]
    },
    {
        id: "q77",
        tense: "past_perfect_continuous",
        level: "B2",
        context_sentence: "He ___ to break the record for years before he finally succeeded.",
        correct_answer: "had been trying",
        distractors: ["has been trying", "was trying", "had tried"]
    },
    {
        id: "q78",
        tense: "past_perfect_continuous",
        level: "B2",
        context_sentence: "The physiotherapist asked how long his knee ___ him.",
        correct_answer: "had been bothering",
        distractors: ["has been bothering", "was bothering", "had bothered"]
    },
    {
        id: "q79",
        tense: "past_perfect_continuous",
        level: "B2",
        context_sentence: "___ they ___ hard enough before the championship game?",
        correct_answer: "Had ... been practicing",
        distractors: ["Have ... been practicing", "Were ... practicing", "Had ... practiced"]
    },
    {
        id: "q80",
        tense: "past_perfect_continuous",
        level: "B2",
        context_sentence: "I ___ boxing for very long before I entered my first real fight.",
        correct_answer: "hadn't been learning",
        distractors: ["hasn't been learning", "wasn't learning", "hadn't learned"]
    },
    // --- Future Simple ---
    {
        id: "q81",
        tense: "future_simple",
        level: "B1",
        context_sentence: "I believe our team ___ the championship next year.",
        correct_answer: "will win",
        distractors: ["wins", "won", "is winning"]
    },
    {
        id: "q82",
        tense: "future_simple",
        level: "B1",
        context_sentence: "Don't worry, the coach ___ the new strategy tomorrow.",
        correct_answer: "will explain",
        distractors: ["explains", "explained", "is explaining"]
    },
    {
        id: "q83",
        tense: "future_simple",
        level: "B1",
        context_sentence: "She promises she ___ harder for the next tournament.",
        correct_answer: "will train",
        distractors: ["trains", "trained", "has trained"]
    },
    {
        id: "q84",
        tense: "future_simple",
        level: "B1",
        context_sentence: "If we play like this, we ___ the final match.",
        correct_answer: "won't lose",
        distractors: ["don't lose", "didn't lose", "aren't losing"]
    },
    {
        id: "q85",
        tense: "future_simple",
        level: "B1",
        context_sentence: "I'll get the ball! I ___ it to you.",
        correct_answer: "will pass",
        distractors: ["pass", "am passing", "passed"]
    },
    {
        id: "q86",
        tense: "future_simple",
        level: "B1",
        context_sentence: "I am sure the new stadium ___ ready for the Olympics.",
        correct_answer: "will be",
        distractors: ["is being", "will been", "has been"]
    },
    {
        id: "q87",
        tense: "future_simple",
        level: "B1",
        context_sentence: "They ___ a press conference to announce the new captain later today.",
        correct_answer: "will hold",
        distractors: ["hold", "held", "are holding"]
    },
    {
        id: "q88",
        tense: "future_simple",
        level: "B1",
        context_sentence: "Maybe the referee ___ a penalty if he sees the replay.",
        correct_answer: "will award",
        distractors: ["awards", "awarded", "is awarding"]
    },
    {
        id: "q89",
        tense: "future_simple",
        level: "B1",
        context_sentence: "Next season, I ___ to break my personal record.",
        correct_answer: "will try",
        distractors: ["try", "tried", "have tried"]
    },
    {
        id: "q90",
        tense: "future_simple",
        level: "B1",
        context_sentence: "Do you think it ___ during the tennis match?",
        correct_answer: "will rain",
        distractors: ["rains", "rained", "is raining"]
    },
    // --- Future Continuous ---
    {
        id: "q91",
        tense: "future_continuous",
        level: "B2",
        context_sentence: "This time tomorrow, I ___ in the championship final.",
        correct_answer: "will be playing",
        distractors: ["will play", "am playing", "play"]
    },
    {
        id: "q92",
        tense: "future_continuous",
        level: "B2",
        context_sentence: "The team ___ to New York soon for their away game.",
        correct_answer: "will be traveling",
        distractors: ["will travel", "travels", "traveled"]
    },
    {
        id: "q93",
        tense: "future_continuous",
        level: "B2",
        context_sentence: "When you arrive at the stadium, we ___ the warm-up exercises.",
        correct_answer: "will be doing",
        distractors: ["will do", "are doing", "do"]
    },
    {
        id: "q94",
        tense: "future_continuous",
        level: "B2",
        context_sentence: "I can't meet you at 8 PM because I ___ the basketball match on TV.",
        correct_answer: "will be watching",
        distractors: ["will watch", "watch", "watched"]
    },
    {
        id: "q95",
        tense: "future_continuous",
        level: "B2",
        context_sentence: "The coach ___ new players during the training camp next week.",
        correct_answer: "will be testing",
        distractors: ["will test", "tests", "is testing"]
    },
    {
        id: "q96",
        tense: "future_continuous",
        level: "B2",
        context_sentence: "They ___ the new playbook throughout the entire season.",
        correct_answer: "will be using",
        distractors: ["will use", "use", "used"]
    },
    {
        id: "q97",
        tense: "future_continuous",
        level: "B2",
        context_sentence: "Please don't call me at 6 AM; I ___ in the pool.",
        correct_answer: "will be swimming",
        distractors: ["will swim", "swim", "swam"]
    },
    {
        id: "q98",
        tense: "future_continuous",
        level: "B2",
        context_sentence: "The physiotherapist ___ the injured players all afternoon tomorrow.",
        correct_answer: "will be treating",
        distractors: ["will treat", "treats", "is treating"]
    },
    {
        id: "q99",
        tense: "future_continuous",
        level: "B2",
        context_sentence: "At this time next month, we ___ for the gold medal.",
        correct_answer: "will be competing",
        distractors: ["will compete", "compete", "competed"]
    },
    {
        id: "q100",
        tense: "future_continuous",
        level: "B2",
        context_sentence: "The fans ___ loudly when the home team walks onto the field.",
        correct_answer: "will be cheering",
        distractors: ["will cheer", "cheer", "cheered"]
    },
    // --- Future Perfect ---
    {
        id: "q101",
        tense: "future_perfect",
        level: "C1",
        context_sentence: "By the end of the season, our striker ___ 30 goals.",
        correct_answer: "will have scored",
        distractors: ["will score", "has scored", "will be scoring"]
    },
    {
        id: "q102",
        tense: "future_perfect",
        level: "C1",
        context_sentence: "Do you think the team ___ their training by 5 PM?",
        correct_answer: "will have finished",
        distractors: ["will finish", "has finished", "will be finishing"]
    },
    {
        id: "q103",
        tense: "future_perfect",
        level: "C1",
        context_sentence: "By kickoff time, the stadium ___ completely full.",
        correct_answer: "will have become",
        distractors: ["will become", "has become", "will be becoming"]
    },
    {
        id: "q104",
        tense: "future_perfect",
        level: "C1",
        context_sentence: "Tomorrow at noon, they ___ for exactly 48 hours to prepare for the marathon.",
        correct_answer: "will have rested",
        distractors: ["will rest", "have rested", "will be resting"]
    },
    {
        id: "q105",
        tense: "future_perfect",
        level: "C1",
        context_sentence: "The runner hopes he ___ his personal best before the Olympics start.",
        correct_answer: "will have broken",
        distractors: ["will break", "has broken", "broke"]
    },
    {
        id: "q106",
        tense: "future_perfect",
        level: "C1",
        context_sentence: "Next year, the coach ___ the team for an entire decade.",
        correct_answer: "will have managed",
        distractors: ["will manage", "has managed", "manages"]
    },
    {
        id: "q107",
        tense: "future_perfect",
        level: "C1",
        context_sentence: "If we win tomorrow, we ___ all our home games this year.",
        correct_answer: "will have won",
        distractors: ["will win", "have won", "won"]
    },
    {
        id: "q108",
        tense: "future_perfect",
        level: "C1",
        context_sentence: "By the time the injured player returns, the season ___.",
        correct_answer: "will have ended",
        distractors: ["will end", "has ended", "ends"]
    },
    {
        id: "q109",
        tense: "future_perfect",
        level: "C1",
        context_sentence: "They ___ the locker room renovations before the first pre-season match.",
        correct_answer: "will have completed",
        distractors: ["will complete", "completed", "have completed"]
    },
    {
        id: "q110",
        tense: "future_perfect",
        level: "C1",
        context_sentence: "How many laps ___ you ___ by the time the coach blows his whistle?",
        correct_answer: "will ... have run",
        distractors: ["will ... run", "do ... run", "are ... running"]
    },
    // --- Future Perfect Continuous ---
    {
        id: "q111",
        tense: "future_perfect_continuous",
        level: "C1",
        context_sentence: "By next month, she ___ for this marathon for over a year.",
        correct_answer: "will have been training",
        distractors: ["will be training", "has been training", "will train"]
    },
    {
        id: "q112",
        tense: "future_perfect_continuous",
        level: "C1",
        context_sentence: "When the referee blows the final whistle, they ___ for 90 minutes.",
        correct_answer: "will have been playing",
        distractors: ["will have played", "will play", "are playing"]
    },
    {
        id: "q113",
        tense: "future_perfect_continuous",
        level: "C1",
        context_sentence: "By the time the manager retires, he ___ the team for 25 consecutive seasons.",
        correct_answer: "will have been coaching",
        distractors: ["will have coached", "has coached", "will coach"]
    },
    {
        id: "q114",
        tense: "future_perfect_continuous",
        level: "C1",
        context_sentence: "How long ___ the goalkeeper ___ when the substitute finally comes on?",
        correct_answer: "will ... have been playing",
        distractors: ["will ... play", "has ... played", "will ... have played"]
    },
    {
        id: "q115",
        tense: "future_perfect_continuous",
        level: "C1",
        context_sentence: "By Christmas, I ___ with this new tennis racket for six months.",
        correct_answer: "will have been practicing",
        distractors: ["will be practicing", "have practiced", "practice"]
    },
    {
        id: "q116",
        tense: "future_perfect_continuous",
        level: "C1",
        context_sentence: "They ___ the stadium for five hours straight by the time the gates open.",
        correct_answer: "will have been cleaning",
        distractors: ["will have cleaned", "will clean", "have cleaned"]
    },
    {
        id: "q117",
        tense: "future_perfect_continuous",
        level: "C1",
        context_sentence: "If he wins this round, he ___ professional boxing for a decade unbeaten.",
        correct_answer: "will have been fighting",
        distractors: ["will have fought", "is fighting", "will fight"]
    },
    {
        id: "q118",
        tense: "future_perfect_continuous",
        level: "C1",
        context_sentence: "At precisely 8 PM, the cyclists ___ for twelve hours.",
        correct_answer: "will have been riding",
        distractors: ["will have ridden", "will be riding", "ride"]
    },
    {
        id: "q119",
        tense: "future_perfect_continuous",
        level: "C1",
        context_sentence: "By tomorrow's game, the team ___ exclusively on defense for the past week.",
        correct_answer: "will have been focusing",
        distractors: ["will focus", "has focused", "are focusing"]
    },
    {
        id: "q120",
        tense: "future_perfect_continuous",
        level: "C1",
        context_sentence: "By the end of this heat wave, we ___ our matches in 40-degree weather for a week.",
        correct_answer: "will have been playing",
        distractors: ["will have played", "will play", "are playing"]
    }
];

// Content Data for the Tense Grid (Dashboard)
const TensesData = [
    { id: "present_simple", name: "Present Simple", level: "A2", unlocked: true, maxScore: 10 },
    { id: "present_continuous", name: "Present Continuous", level: "A2", unlocked: true, maxScore: 10 },
    { id: "past_simple", name: "Past Simple", level: "A2", unlocked: true, maxScore: 10 },
    { id: "past_continuous", name: "Past Continuous", level: "B1", unlocked: true, maxScore: 20 },
    { id: "present_perfect", name: "Present Perfect", level: "B1", unlocked: true, maxScore: 20 },
    { id: "present_perfect_continuous", name: "Pres. Perf. Cont.", level: "B2", unlocked: true, maxScore: 30 },
    { id: "past_perfect", name: "Past Perfect", level: "B2", unlocked: true, maxScore: 30 },
    { id: "past_perfect_continuous", name: "Past Perf. Cont.", level: "B2", unlocked: true, maxScore: 30 },
    { id: "future_simple", name: "Future Simple", level: "B1", unlocked: true, maxScore: 20 },
    { id: "future_continuous", name: "Future Continuous", level: "B2", unlocked: true, maxScore: 30 },
    { id: "future_perfect", name: "Future Perfect", level: "C1", unlocked: true, maxScore: 40 },
    { id: "future_perfect_continuous", name: "Future Perf. Cont.", level: "C1", unlocked: true, maxScore: 40 }
];

// LocalState_ProgressTracker Manager
const ProgressManager = {
    _storageKey: 'efl_sports_progress',

    // Structure: { sessionId: "...", username: "...", tenses: { "present_simple": { highscore: 10, completed: false, level: "A2" } }, leaderboard: [] }

    init() {
        if (!localStorage.getItem(this._storageKey)) {
            // Prompt for username using standard alert/prompt, 
            // fallback if null or empty
            let chosenName = prompt("Welcome to the Locker Room! Enter your player name:", "Player 1");
            if (!chosenName || chosenName.trim() === '') {
                chosenName = "Player 1";
            }

            const initialState = {
                sessionId: 'session_' + Math.random().toString(36).substr(2, 9),
                username: chosenName.trim(),
                tenses: {},
                leaderboard: this._generateMockLeaderboard()
            };

            // Initialize empty state for all tenses
            TensesData.forEach(t => {
                initialState.tenses[t.id] = {
                    highscore: 0,
                    completed: false,
                    level: t.level
                };
            });

            this.saveState(initialState);
        } else {
            // In case username doesn't exist on an old save
            const state = this.getState();
            if (!state.username) {
                let chosenName = prompt("Welcome back! What is your player name?", "Player 1");
                state.username = (chosenName && chosenName.trim() !== '') ? chosenName.trim() : "Player 1";
                if (!state.leaderboard) state.leaderboard = this._generateMockLeaderboard();
                this.saveState(state);
            }
        }
    },

    getState() {
        return JSON.parse(localStorage.getItem(this._storageKey));
    },

    saveState(state) {
        localStorage.setItem(this._storageKey, JSON.stringify(state));
    },

    updateScore(tenseId, score, completed = false) {
        const state = this.getState();
        if (state.tenses[tenseId]) {
            // Only update highscore if the new score is higher
            if (score > state.tenses[tenseId].highscore) {
                state.tenses[tenseId].highscore = score;
            }
            if (completed) {
                state.tenses[tenseId].completed = true;
                // Simple unlock logic: unlock next tense if completed
                this.unlockNextTense(tenseId, state);
            }
            this.saveState(state);
        }
    },

    unlockNextTense(currentTenseId, state) {
        const currentIndex = TensesData.findIndex(t => t.id === currentTenseId);
        if (currentIndex !== -1 && currentIndex + 1 < TensesData.length) {
            const nextTenseId = TensesData[currentIndex + 1].id;
            // The UI will look at TensesData, so we'll need to update that logic in app.js
            // that merges TensesData with saved progress.
        }
    },

    getTotalScore() {
        const state = this.getState();
        let total = 0;
        for (const tense in state.tenses) {
            total += state.tenses[tense].highscore;
        }
        return total;
    },

    getUsername() {
        const state = this.getState();
        return state.username || "Player 1";
    },

    getCurrentLevel() {
        const state = this.getState();

        // Define required modules per level
        const levelRequirements = {
            "A2": ["present_simple", "present_continuous", "past_simple"],
            "B1": ["past_continuous", "present_perfect", "future_simple"],
            "B2": ["present_perfect_continuous", "past_perfect", "past_perfect_continuous", "future_continuous"],
            "C1": ["future_perfect", "future_perfect_continuous"]
        };

        // Determine Highest Reached Level
        if (levelRequirements["C1"].every(id => state.tenses[id] && state.tenses[id].completed)) return "C2"; // Max level
        if (levelRequirements["B2"].every(id => state.tenses[id] && state.tenses[id].completed)) return "C1";
        if (levelRequirements["B1"].every(id => state.tenses[id] && state.tenses[id].completed)) return "B2";
        if (levelRequirements["A2"].every(id => state.tenses[id] && state.tenses[id].completed)) return "B1";

        return "A2"; // Default
    },

    _generateMockLeaderboard() {
        // Generates some random realistic-looking scores for competitors
        const names = ["Striker99", "GrammarPro", "CoachEFL", "Benchwarmer", "RookieZ"];
        return names.map(name => ({
            name: name,
            score: Math.floor(Math.random() * 100) + 10 // random starting scores between 10 and 110
        }));
    },

    getLeaderboard() {
        const state = this.getState();
        const currentScore = this.getTotalScore();

        let board = [...(state.leaderboard || [])];

        // Ensure user is in the leaderboard
        board.push({
            name: this.getUsername(),
            score: currentScore,
            isUser: true
        });

        // Sort descending by score
        board.sort((a, b) => b.score - a.score);
        return board;
    }
};

// Initialize progress on script load
ProgressManager.init();
