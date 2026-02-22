import { Question, Difficulty, GrammarCategory } from './types';

// Helper to create advanced questions
const createAdvancedQuestion = (
  id: string, 
  sentence: string, 
  options: string[], 
  correctAnswer: string, 
  rule: string, 
  example: string, 
  commonMistake: string, 
  category: GrammarCategory,
  rewrites?: Record<string, string>
): Question => ({
  id,
  sentence,
  options,
  correctAnswer,
  explanation: { rule, example, commonMistake, rewrites },
  difficulty: Difficulty.Advanced,
  category
});

export const QUESTION_BANK: Question[] = [
  createAdvancedQuestion("1", "____ tired, she still finished the report.", ["Although", "Because", "Despite", "Unless"], "Although", "Although 引导让步状语从句，表示'尽管'。后面接完整的句子（此处省略了 she was）。", "Although it was raining, they went out.", "尽管...但是... 在英语中不能同时使用 although 和 but。", GrammarCategory.AdverbialClause, {
    "Because": "Because she was tired, she went to bed early.",
    "Despite": "Despite being tired, she still finished the report.",
    "Unless": "Unless she is tired, she will finish the report."
  }),
  createAdvancedQuestion("2", "The man ____ is talking to our teacher is my uncle.", ["who", "which", "whom", "whose"], "who", "who 引导定语从句，修饰人并在从句中作主语。", "The girl who lives next door is a nurse.", "使用 which 修饰人。", GrammarCategory.RelativeClause, {
    "which": "The book which is on the desk is mine.",
    "whom": "The man whom you met yesterday is my uncle.",
    "whose": "The man whose car was stolen is my uncle."
  }),
  createAdvancedQuestion("3", "____ the homework, he went out to play football.", ["Finished", "Having finished", "To finish", "Finish"], "Having finished", "现在分词的完成式（Having done）表示该动作发生在主句动作之前。", "Having seen the film, I don't want to see it again.", "使用 Finished 会变成被动含义。", GrammarCategory.NonFiniteVerbs, {
    "Finished": "The homework finished, he went out to play football.",
    "To finish": "To finish the homework, he stayed up late.",
    "Finish": "Finish the homework first, and then you can play football."
  }),
  createAdvancedQuestion("4", "This is the house ____ I lived ten years ago.", ["where", "which", "that", "when"], "where", "where 引导定语从句，在从句中作地点状语，相当于 in which。", "The school where I study is very large.", "在需要状语的地方使用了关系代词 which。", GrammarCategory.RelativeClause, {
    "which": "This is the house which I bought ten years ago.",
    "that": "This is the house that I bought ten years ago.",
    "when": "That was the time when I lived in this house."
  }),
  createAdvancedQuestion("5", "Weather ____, we will go for a picnic tomorrow.", ["permits", "permitting", "permitted", "to permit"], "permitting", "独立主格结构。Weather 与 permit 是主动关系，故用现在分词。", "Time permitting, we'll visit the Great Wall.", "误用谓语动词 permits，导致句子出现两个谓语。", GrammarCategory.AbsoluteConstruction, {
    "permits": "If weather permits, we will go for a picnic tomorrow.",
    "permitted": "The weather permitted, we went for a picnic.",
    "to permit": "We are waiting for the weather to permit us to go out."
  }),
  createAdvancedQuestion("6", "I don't know ____ he will come or not.", ["if", "whether", "that", "what"], "whether", "whether...or not 是固定搭配，表示'是否'。if 通常不与 or not 直接连用。", "I wonder whether it will rain.", "在 or not 存在时误用 if。", GrammarCategory.NounClause, {
    "if": "I don't know if he will come.",
    "that": "I know that he will come.",
    "what": "I don't know what he will do."
  }),
  createAdvancedQuestion("7", "The book ____ on the desk is mine.", ["lying", "laying", "lain", "laid"], "lying", "lie (躺) 的现在分词是 lying。lay (放置) 的现在分词是 laying。", "He is lying on the grass.", "混淆 lie 和 lay 的形式。", GrammarCategory.NonFiniteVerbs, {
    "laying": "He is laying the book on the desk.",
    "lain": "The book has lain on the desk for days.",
    "laid": "He laid the book on the desk."
  }),
  createAdvancedQuestion("8", "Hardly ____ the station when the train left.", ["I had reached", "had I reached", "did I reach", "I reached"], "had I reached", "Hardly...when... 结构中，hardly 位于句首时主句要部分倒装，且常用过去完成时。", "Hardly had he arrived when it began to rain.", "忘记使用倒装语序。", GrammarCategory.AdverbialClause, {
    "I had reached": "I had reached the station before the train left.",
    "did I reach": "Hardly did I reach the station when the train left. (Less common than had reached)",
    "I reached": "I reached the station just as the train left."
  }),
  createAdvancedQuestion("9", "It is important that he ____ the meeting on time.", ["attend", "attends", "attended", "will attend"], "attend", "It is important that... 引导的主语从句中，谓语动词用 (should) + 动词原形。", "It is necessary that we be there early.", "根据主语 he 使用了单三形式 attends。", GrammarCategory.NounClause, {
    "attends": "He usually attends the meeting on time.",
    "attended": "He attended the meeting on time yesterday.",
    "will attend": "I think he will attend the meeting on time."
  }),
  createAdvancedQuestion("10", "The more you practice, ____ you will become.", ["the more skillful", "more skillful", "the most skillful", "skillful"], "the more skillful", "the + 比较级, the + 比较级 表示'越...就越...'。", "The more, the better.", "第二个句子漏掉 the。", GrammarCategory.Comparison, {
    "more skillful": "You will become more skillful if you practice.",
    "the most skillful": "He is the most skillful player in the team.",
    "skillful": "He is a very skillful player."
  }),
  createAdvancedQuestion("11", "I'll never forget the day ____ I first met you.", ["when", "which", "that", "where"], "when", "when 引导定语从句，在从句中作时间状语。", "I remember the time when we were young.", "误用 which，which 在从句中作主语或宾语。", GrammarCategory.RelativeClause, {
    "which": "I'll never forget the day which we spent together.",
    "that": "I'll never forget the day that we spent together.",
    "where": "I'll never forget the place where I first met you."
  }),
  createAdvancedQuestion("12", "____ by the noise, the baby started to cry.", ["Frightening", "Frightened", "To frighten", "Frighten"], "Frightened", "过去分词作状语，表示被动或状态。婴儿是被噪音吓到的。", "Deeply moved, he couldn't say a word.", "误用现在分词 frightening (令人恐惧的)。", GrammarCategory.NonFiniteVerbs, {
    "Frightening": "The noise was frightening, so the baby started to cry.",
    "To frighten": "To frighten the baby, he made a loud noise.",
    "Frighten": "Don't frighten the baby with that noise."
  }),
  createAdvancedQuestion("13", "He spoke so fast ____ I couldn't follow him.", ["that", "as", "which", "than"], "that", "so...that... 引导结果状语从句，表示'如此...以至于...'。", "He was so tired that he fell asleep immediately.", "混淆 so...that 和 so...as to。", GrammarCategory.AdverbialClause, {
    "as": "He spoke as fast as he could.",
    "which": "He spoke fast, which made it hard to follow him.",
    "than": "He spoke faster than I expected."
  }),
  createAdvancedQuestion("14", "____ you study hard, you will pass the exam.", ["As long as", "As far as", "As well as", "As soon as"], "As long as", "as long as 引导条件状语从句，表示'只要'。", "You can go out as long as you finish your work.", "混淆 as long as 和 as soon as (一...就)。", GrammarCategory.AdverbialClause, {
    "As far as": "As far as I know, he will pass the exam.",
    "As well as": "He studies hard as well as plays football.",
    "As soon as": "As soon as you finish the exam, you can go home."
  }),
  createAdvancedQuestion("15", "The news ____ our team won the game spread quickly.", ["that", "which", "what", "whether"], "that", "that 引导同位语从句，解释 news 的具体内容，that 在从句中不作成分。", "The fact that he failed surprised us.", "误用 which，which 在定语从句中作主语或宾语。", GrammarCategory.NounClause, {
    "which": "The news which he told me spread quickly.",
    "what": "I don't know what the news is.",
    "whether": "The news whether he will come is still unknown."
  }),
  createAdvancedQuestion("16", "With the light ____, he fell asleep.", ["on", "off", "burned", "burning"], "burning", "with + 宾语 + 宾补结构。灯正在燃烧（亮着），用现在分词表示主动进行。", "With the water boiling, he added the tea.", "误用 on (虽然意思通，但语法点考查分词形式时 burning 更典型)。", GrammarCategory.NonFiniteVerbs, {
    "on": "With the light on, he fell asleep.",
    "off": "With the light off, he fell asleep.",
    "burned": "The light was burned out."
  }),
  createAdvancedQuestion("17", "____ no bus, we had to walk home.", ["There being", "It being", "There was", "Because there was"], "There being", "There be 句型的独立主格形式为 There being。", "There being no further business, the meeting was closed.", "误用 There was，导致句子有两个谓语且无连词。", GrammarCategory.AbsoluteConstruction, {
    "It being": "It being Sunday, the shops were closed.",
    "There was": "There was no bus, so we had to walk home.",
    "Because there was": "Because there was no bus, we had to walk home."
  }),
  createAdvancedQuestion("18", "I would rather you ____ tomorrow instead of today.", ["come", "came", "will come", "should come"], "came", "would rather 后接从句时，从句谓语用虚拟语气。表示现在或将来用过去式。", "I'd rather you didn't tell him.", "根据 tomorrow 误用 will come。", GrammarCategory.Tense, {
    "come": "I would rather stay at home than come.",
    "will come": "I hope you will come tomorrow.",
    "should come": "It is suggested that you should come tomorrow."
  }),
  createAdvancedQuestion("19", "Not only ____ the car, but he also repaired it.", ["he washed", "did he wash", "was he washing", "he did wash"], "did he wash", "Not only 位于句首时，前一个分句要部分倒装。", "Not only can he speak English, but he also knows French.", "忘记倒装。", GrammarCategory.AdverbialClause, {
    "he washed": "He not only washed the car but also repaired it.",
    "was he washing": "Not only was he washing the car, but he was also singing.",
    "he did wash": "He did wash the car yesterday."
  }),
  createAdvancedQuestion("20", "The reason ____ he was late was that he missed the bus.", ["why", "because", "that", "which"], "why", "reason 后接定语从句，在从句中作原因状语用 why。", "That is the reason why I'm here.", "受汉语影响误用 because。", GrammarCategory.RelativeClause, {
    "because": "He was late because he missed the bus.",
    "that": "The reason for his being late was that he missed the bus.",
    "which": "The reason which he gave for being late was that he missed the bus."
  }),
  createAdvancedQuestion("21", "I'll give the prize to ____ finishes first.", ["who", "whoever", "whomever", "anyone"], "whoever", "whoever 引导名词性从句，作介词 to 的宾语，同时在从句中作主语。", "Whoever breaks the law should be punished.", "误用 who，who 通常引导疑问句或定语从句。", GrammarCategory.NounClause, {
    "who": "I know who finishes first.",
    "whomever": "I'll give the prize to whomever you choose.",
    "anyone": "I'll give the prize to anyone who finishes first."
  }),
  createAdvancedQuestion("22", "____ from space, the earth looks like a blue ball.", ["Seen", "Seeing", "To see", "See"], "Seen", "过去分词作状语，地球是被看到的。", "Seen from the top of the hill, the city is beautiful.", "误用现在分词 seeing。", GrammarCategory.NonFiniteVerbs, {
    "Seeing": "Seeing the earth from space, the astronaut was amazed.",
    "To see": "To see the earth from space is a dream for many.",
    "See": "See the earth from space and you will realize its beauty."
  }),
  createAdvancedQuestion("23", "It's high time that we ____ action.", ["take", "took", "will take", "should take"], "took", "It's high time that... 结构中，从句谓语用过去式或 should + 动词原形（should不可省略）。", "It's time we went home.", "误用一般现在时 take。", GrammarCategory.Tense, {
    "take": "We must take action now.",
    "will take": "I hope we will take action soon.",
    "should take": "It's high time that we should take action."
  }),
  createAdvancedQuestion("24", "The teacher suggested that the students ____ the project by Friday.", ["finish", "finishes", "finished", "will finish"], "finish", "suggest 后的宾语从句用虚拟语气 (should) + 动词原形。", "I suggest that you be more careful.", "误用过去式 finished。", GrammarCategory.NounClause, {
    "finishes": "The student finishes the project every Friday.",
    "finished": "The student finished the project last Friday.",
    "will finish": "The student will finish the project by Friday."
  }),
  createAdvancedQuestion("25", "No sooner ____ the house than it started to rain.", ["had he entered", "he had entered", "did he enter", "he entered"], "had he entered", "No sooner...than... 位于句首时，主句要倒装且常用过去完成时。", "No sooner had he sat down than the phone rang.", "忘记倒装语序。", GrammarCategory.AdverbialClause, {
    "he had entered": "He had no sooner entered the house than it started to rain.",
    "did he enter": "No sooner did he enter the house than it started to rain. (Less common)",
    "he entered": "He entered the house just as it started to rain."
  }),
  createAdvancedQuestion("26", "I'm looking forward to ____ you soon.", ["see", "seeing", "seen", "to see"], "seeing", "look forward to 中的 to 是介词，后接动名词。", "I look forward to hearing from you.", "误以为 to 是不定式符号而接动词原形。", GrammarCategory.NonFiniteVerbs, {
    "see": "I hope to see you soon.",
    "seen": "I have seen you before.",
    "to see": "It is a pleasure to see you soon."
  }),
  createAdvancedQuestion("27", "____, he knows a lot about the world.", ["Child as he is", "As he is a child", "Child although he is", "A child as he is"], "Child as he is", "as 引导让步状语从句时，名词/形容词/副词要提前，且名词前不加冠词。", "Young as he is, he is very brave.", "忘记倒装或在名词前加了 a。", GrammarCategory.AdverbialClause, {
    "As he is a child": "As he is a child, he knows little about the world.",
    "Child although he is": "Although he is a child, he knows a lot.",
    "A child as he is": "A child as he is, he needs protection."
  }),
  createAdvancedQuestion("28", "The teacher suggested that we ____ more books.", ["read", "reads", "reading", "to read"], "read", "suggest 表示'建议'时，宾语从句用虚拟语气 (should) + 动词原形。", "I suggest that you be more careful.", "误用单三 reads 或不定式 to read。", GrammarCategory.NounClause, {
    "reads": "He reads more books every day.",
    "reading": "I suggest reading more books.",
    "to read": "He was told to read more books."
  }),
  createAdvancedQuestion("29", "He has two sons, both of ____ are doctors.", ["who", "whom", "them", "which"], "whom", "非限制性定语从句中，介词后接关系代词 whom 修饰人。", "He has many books, some of which are very old.", "误用 them，them 不能引导从句。", GrammarCategory.RelativeClause, {
    "who": "He is the person who is a doctor.",
    "them": "He has two sons. Both of them are doctors.",
    "which": "He has two cars, both of which are new."
  }),
  createAdvancedQuestion("30", "Unless ____ to, he won't say a word.", ["speaking", "spoken", "to speak", "speak"], "spoken", "状语从句的省略。Unless (he is) spoken to... 这里的 he 与 speak 是被动关系。", "Unless invited, I won't go to the party.", "误用现在分词 speaking。", GrammarCategory.AdverbialClause, {
    "speaking": "He is speaking to the teacher.",
    "to speak": "He was the first to speak.",
    "speak": "Please speak louder."
  }),
  createAdvancedQuestion("31", "The manager insisted that the work ____ before Friday.", ["be finished", "is finished", "will be finished", "finished"], "be finished", "insist 表示'坚决要求'时，从句用虚拟语气 (should) + 动词原形。", "He insisted that we stay for dinner.", "误用一般现在时 is finished。", GrammarCategory.NounClause, {
    "is finished": "The work is finished now.",
    "will be finished": "The work will be finished soon.",
    "finished": "He finished the work yesterday."
  }),
  createAdvancedQuestion("32", "____ the project, they started a new one.", ["Completed", "Having completed", "To complete", "Complete"], "Having completed", "现在分词完成式表示动作发生在主句之前且为主动关系。", "Having finished his work, he went home.", "误用过去分词 Completed。", GrammarCategory.NonFiniteVerbs, {
    "Completed": "The project completed, they started a new one.",
    "To complete": "To complete the project, they worked overtime.",
    "Complete": "Complete the project before you leave."
  }),
  createAdvancedQuestion("33", "This is the very book ____ I have been looking for.", ["that", "which", "who", "what"], "that", "先行词被 the very 修饰时，关系代词用 that。", "This is the very house where I was born.", "误用 which。", GrammarCategory.RelativeClause, {
    "which": "This is the book which I bought yesterday.",
    "who": "He is the person who wrote this book.",
    "what": "I don't know what book you are looking for."
  }),
  createAdvancedQuestion("34", "He walked as if he ____ drunk.", ["is", "was", "were", "has been"], "were", "as if 引导的从句常用虚拟语气，表示与事实相反。", "He looks as if he were ill.", "误用 was 或 is。", GrammarCategory.AdverbialClause, {
    "is": "He is drunk.",
    "was": "He was drunk last night.",
    "has been": "He has been drunk for hours."
  }),
  createAdvancedQuestion("35", "I'll never forget the days ____ we spent together.", ["when", "which", "where", "what"], "which", "定语从句中，关系代词在从句中作 spent 的宾语。", "This is the day which I will never forget.", "误用 when，when 作状语。", GrammarCategory.RelativeClause, {
    "when": "I'll never forget the day when we first met.",
    "where": "This is the place where we spent our holidays.",
    "what": "I don't know what days you are talking about."
  }),
  createAdvancedQuestion("36", "____ no one to help him, he had to do it alone.", ["There being", "It being", "There was", "Because there was"], "There being", "独立主格结构，There be 句型变分词形式。", "There being nothing else to do, we went home.", "误用 There was。", GrammarCategory.AbsoluteConstruction, {
    "It being": "It being Sunday, the shops were closed.",
    "There was": "There was no one to help him, so he did it alone.",
    "Because there was": "Because there was no one to help him, he did it alone."
  }),
  createAdvancedQuestion("37", "It is high time that the government ____ measures to stop pollution.", ["takes", "took", "will take", "should take"], "took", "It is high time that... 结构中谓语动词用过去式。", "It's time you went to bed.", "误用 takes。", GrammarCategory.Tense, {
    "takes": "The government takes measures every year.",
    "will take": "I hope the government will take measures.",
    "should take": "It is high time that the government should take measures."
  }),
  createAdvancedQuestion("38", "The question ____ we should go there has not been decided.", ["whether", "if", "that", "which"], "whether", "引导同位语从句表示'是否'时常用 whether。", "The question whether he will come is unknown.", "误用 if。", GrammarCategory.NounClause, {
    "if": "I don't know if we should go there.",
    "that": "The fact that we should go there is clear.",
    "which": "The question which he asked was difficult."
  }),
  createAdvancedQuestion("39", "____ for the help of the teacher, I would have failed.", ["But", "Except", "Besides", "But for"], "But for", "But for 表示'要不是'，常用于虚拟语气。", "But for your help, I couldn't have finished it.", "误用 But。", GrammarCategory.Conjunctions, {
    "But": "I tried, but I failed.",
    "Except": "Everyone was there except for the teacher.",
    "Besides": "Besides the teacher, I also asked my friends."
  }),
  createAdvancedQuestion("40", "The city ____ I visited last year is very beautiful.", ["where", "which", "when", "what"], "which", "定语从句中，关系代词在从句中作 visited 的宾语。", "The city which I like most is Beijing.", "误用 where。", GrammarCategory.RelativeClause, {
    "where": "The city where I lived last year is beautiful.",
    "when": "That was the year when I visited the city.",
    "what": "I don't know what city you visited."
  }),
  createAdvancedQuestion("41", "____ his age, he is very active.", ["Considering", "Considered", "To consider", "Consider"], "Considering", "Considering 作介词用，表示'考虑到'。", "Considering his health, he shouldn't work so hard.", "误用 Considered。", GrammarCategory.NonFiniteVerbs, {
    "Considered": "He is considered to be very active.",
    "To consider": "To consider his age, you must be patient.",
    "Consider": "Consider his age before you judge him."
  }),
  createAdvancedQuestion("42", "I don't think it is a good idea, ____?", ["do I", "don't I", "is it", "isn't it"], "is it", "否定转移。主句是 I don't think 时，反意疑问句看宾语从句，且用肯定形式。", "I don't think he is right, is he?", "误用 do I。", GrammarCategory.Tense, {
    "do I": "I don't think so, do I?",
    "don't I": "I think it's a good idea, don't I?",
    "isn't it": "It is a good idea, isn't it?"
  }),
  createAdvancedQuestion("43", "No sooner ____ the house than it began to rain.", ["he had entered", "had he entered", "did he enter", "he entered"], "had he entered", "No sooner...than... 位于句首时主句要倒装。", "No sooner had he arrived than he fell ill.", "忘记倒装。", GrammarCategory.AdverbialClause, {
    "he had entered": "He had no sooner entered the house than it began to rain.",
    "did he enter": "No sooner did he enter the house than it began to rain.",
    "he entered": "He entered the house and it began to rain."
  }),
  createAdvancedQuestion("44", "The reason ____ he was absent was that he was ill.", ["why", "because", "that", "which"], "why", "reason 后接定语从句作状语用 why。", "This is the reason why I'm late.", "误用 because。", GrammarCategory.RelativeClause, {
    "because": "He was absent because he was ill.",
    "that": "The reason that he gave was that he was ill.",
    "which": "The reason which he gave was that he was ill."
  }),
  createAdvancedQuestion("45", "____ you are here, you might as well stay.", ["Now that", "So that", "In order that", "Even if"], "Now that", "Now that 引导原因状语从句，表示'既然'。", "Now that you have finished your work, you can go.", "误用 So that。", GrammarCategory.AdverbialClause, {
    "So that": "Stay here so that you can help me.",
    "In order that": "In order that you may stay, I will prepare a bed.",
    "Even if": "Even if you are here, you can't stay."
  }),
  createAdvancedQuestion("46", "The teacher, ____ with the students, is going to the museum.", ["along", "as well", "together", "as well as"], "together", "together with 引导的短语不影响主语的数。", "The teacher, together with his students, is coming.", "误用 as well as (虽然意思近，但此处 together 更符合习惯)。", GrammarCategory.Conjunctions, {
    "along": "The teacher came along with the students.",
    "as well": "The teacher is going, and the students as well.",
    "as well as": "The teacher as well as the students is going."
  }),
  createAdvancedQuestion("47", "I wish I ____ to the party last night.", ["went", "had gone", "would go", "have gone"], "had gone", "wish 后接从句表示与过去事实相反的愿望，用过去完成时。", "I wish I had seen the film.", "误用 went。", GrammarCategory.Tense, {
    "went": "I went to the party last night.",
    "would go": "I wish I would go to the party tomorrow.",
    "have gone": "I have gone to the party many times."
  }),
  createAdvancedQuestion("48", "The boy ____ leg was broken was taken to the hospital.", ["who", "whom", "whose", "which"], "whose", "whose 引导定语从句，表示'谁的'。", "The girl whose mother is a doctor is my friend.", "误用 who。", GrammarCategory.RelativeClause, {
    "who": "The boy who broke his leg was taken to the hospital.",
    "whom": "The boy whom you saw was taken to the hospital.",
    "which": "The leg which was broken was taken to the hospital."
  }),
  createAdvancedQuestion("49", "____ by the teacher, the student felt very happy.", ["Praising", "Praised", "To praise", "Praise"], "Praised", "过去分词作状语，表示被动。", "Praised by his parents, the boy worked harder.", "误用 Praising。", GrammarCategory.NonFiniteVerbs, {
    "Praising": "Praising the student, the teacher felt happy.",
    "To praise": "To praise the student, the teacher gave him a gift.",
    "Praise": "Praise the student and he will work harder."
  }),
  createAdvancedQuestion("50", "It is the first time that I ____ this film.", ["see", "saw", "have seen", "had seen"], "have seen", "It is the first time that... 结构中谓语动词用现在完成时。", "It is the second time that he has been late.", "误用 saw。", GrammarCategory.Tense, {
    "see": "I see this film every year.",
    "saw": "I saw this film last night.",
    "had seen": "I had seen this film before you told me."
  }),
  createAdvancedQuestion("51", "He is such a good student ____ we all like him.", ["that", "as", "which", "who"], "that", "such...that... 引导结果状语从句。", "He is such a clever boy that he can solve the problem.", "误用 as。", GrammarCategory.AdverbialClause, {
    "as": "He is such a good student as we all like. (as is a relative pronoun here)",
    "which": "He is a good student, which we all like.",
    "who": "He is a student who we all like."
  }),
  createAdvancedQuestion("52", "____ the weather, we will go out.", ["Whatever", "However", "Whichever", "Whenever"], "Whatever", "Whatever 引导让步状语从句，表示'无论什么样的'。", "Whatever happens, keep calm.", "误用 However (However 后常接形容词或副词)。", GrammarCategory.AdverbialClause, {
    "However": "However the weather is, we will go out.",
    "Whichever": "Whichever weather you prefer, we will go out.",
    "Whenever": "Whenever the weather is good, we will go out."
  }),
  createAdvancedQuestion("53", "The news ____ he will come is true.", ["that", "which", "what", "whether"], "that", "that 引导同位语从句。", "The fact that he is honest is well known.", "误用 which。", GrammarCategory.NounClause, {
    "which": "The news which he told me is true.",
    "what": "I don't know what the news is.",
    "whether": "The news whether he will come is still unknown."
  }),
  createAdvancedQuestion("54", "I would rather ____ at home than go out.", ["stay", "stayed", "to stay", "staying"], "stay", "would rather do...than do... 结构。", "I would rather die than surrender.", "误用 to stay。", GrammarCategory.Tense, {
    "stayed": "I stayed at home yesterday.",
    "to stay": "I want to stay at home.",
    "staying": "I enjoy staying at home."
  }),
  createAdvancedQuestion("55", "The man ____ you are looking for is my brother.", ["who", "whom", "which", "whose"], "whom", "whom 引导定语从句，在从句中作宾语。", "The person whom I met yesterday is a teacher.", "误用 who (虽然口语可用 who，但标准语法中宾语用 whom)。", GrammarCategory.RelativeClause, {
    "who": "The man who is looking for you is my brother.",
    "which": "The book which you are looking for is mine.",
    "whose": "The man whose brother you are looking for is here."
  }),
  createAdvancedQuestion("56", "____ the sun, the earth would be a cold planet.", ["But for", "Except for", "Besides", "Instead of"], "But for", "But for 表示'要不是'，常用于虚拟语气。", "But for your help, I would have failed.", "误用 Except for。", GrammarCategory.Conjunctions, {
    "Except for": "The earth is perfect except for the cold poles.",
    "Besides": "Besides the sun, there are other stars.",
    "Instead of": "Instead of the sun, we have artificial light."
  }),
  createAdvancedQuestion("57", "The house ____ roof was damaged in the storm has been repaired.", ["which", "whose", "that", "where"], "whose", "whose 引导定语从句，修饰物时表示'其...'。", "The tree whose leaves are red is a maple.", "误用 which。", GrammarCategory.RelativeClause, {
    "which": "The house which has a damaged roof has been repaired.",
    "that": "The house that has a damaged roof has been repaired.",
    "where": "The house where the roof was damaged is here."
  }),
  createAdvancedQuestion("58", "____ his work, he went to bed.", ["Finished", "Having finished", "To finish", "Finish"], "Having finished", "现在分词完成式表示主动且发生在主句之前。", "Having done his homework, he went out.", "误用 Finished。", GrammarCategory.NonFiniteVerbs, {
    "Finished": "The work finished, he went to bed.",
    "To finish": "To finish his work, he stayed up late.",
    "Finish": "Finish your work before you go to bed."
  }),
  createAdvancedQuestion("59", "It is necessary that he ____ the truth.", ["know", "knows", "knew", "will know"], "know", "It is necessary that... 结构中用虚拟语气 (should) + 动词原形。", "It is important that we be on time.", "误用 knows。", GrammarCategory.NounClause, {
    "knows": "He knows the truth.",
    "knew": "He knew the truth yesterday.",
    "will know": "He will know the truth soon."
  }),
  createAdvancedQuestion("60", "The more he eats, ____ he gets.", ["the fatter", "fatter", "the fattest", "fat"], "the fatter", "the + 比较级, the + 比较级。", "The more you read, the more you know.", "误用 fatter。", GrammarCategory.Comparison, {
    "fatter": "He is fatter than before.",
    "the fattest": "He is the fattest boy in the class.",
    "fat": "He is very fat."
  }),
  createAdvancedQuestion("61", "I don't know ____ he will come or not.", ["if", "whether", "that", "what"], "whether", "whether...or not 固定搭配。", "I wonder whether it is true.", "误用 if。", GrammarCategory.NounClause, {
    "if": "I don't know if he will come.",
    "that": "I know that he will come.",
    "what": "I don't know what he will do."
  }),
  createAdvancedQuestion("62", "____ by the noise, she couldn't sleep.", ["Disturbing", "Disturbed", "To disturb", "Disturb"], "Disturbed", "过去分词作状语表示被动。", "Disturbed by the dog, the cat ran away.", "误用 Disturbing。", GrammarCategory.NonFiniteVerbs, {
    "Disturbing": "The noise was disturbing, so she couldn't sleep.",
    "To disturb": "To disturb her, he made a loud noise.",
    "Disturb": "Don't disturb her while she is sleeping."
  }),
  createAdvancedQuestion("63", "He spoke so loudly ____ everyone could hear him.", ["that", "as", "which", "than"], "that", "so...that... 引导结果状语从句。", "He was so angry that he couldn't speak.", "误用 as。", GrammarCategory.AdverbialClause, {
    "as": "He spoke as loudly as he could.",
    "which": "He spoke loudly, which everyone could hear.",
    "than": "He spoke louder than I expected."
  }),
  createAdvancedQuestion("64", "____ you study hard, you will succeed.", ["As long as", "As far as", "As well as", "As soon as"], "As long as", "as long as 引导条件状语从句。", "As long as you are happy, I am happy.", "误用 As soon as。", GrammarCategory.AdverbialClause, {
    "As far as": "As far as I know, you will succeed.",
    "As well as": "He studies hard as well as plays sports.",
    "As soon as": "As soon as you study hard, you will succeed."
  }),
  createAdvancedQuestion("65", "The fact ____ he failed the exam surprised us all.", ["that", "which", "what", "whether"], "that", "that 引导同位语从句。", "The news that he died is false.", "误用 which。", GrammarCategory.NounClause, {
    "which": "The fact which he mentioned surprised us all.",
    "what": "I don't know what the fact is.",
    "whether": "The fact whether he failed is still unknown."
  }),
  createAdvancedQuestion("66", "With the homework ____, he went out to play.", ["done", "doing", "to do", "did"], "done", "with + 宾语 + 宾补，作业是被完成的。", "With the work finished, they went home.", "误用 doing。", GrammarCategory.NonFiniteVerbs, {
    "doing": "With him doing the homework, I can relax.",
    "to do": "With homework to do, he can't go out.",
    "did": "He did his homework before he went out."
  }),
  createAdvancedQuestion("67", "____ no further questions, the meeting was closed.", ["There being", "It being", "There was", "Because there was"], "There being", "独立主格结构。", "There being no more time, we had to stop.", "误用 There was。", GrammarCategory.AbsoluteConstruction, {
    "It being": "It being late, the meeting was closed.",
    "There was": "There was no further questions, so the meeting was closed.",
    "Because there was": "Because there was no further questions, the meeting was closed."
  }),
  createAdvancedQuestion("68", "I would rather you ____ me the truth.", ["tell", "told", "will tell", "should tell"], "told", "would rather 后接从句用虚拟语气。", "I'd rather you didn't go.", "误用 tell。", GrammarCategory.Tense, {
    "tell": "Please tell me the truth.",
    "will tell": "I hope you will tell me the truth.",
    "should tell": "It is suggested that you should tell me the truth."
  }),
  createAdvancedQuestion("69", "Not only ____ he speak English, but he also knows French.", ["can", "does", "is", "will"], "can", "Not only 位于句首倒装。", "Not only did he come, but he also brought a gift.", "误用 does (根据句意 can 更合适)。", GrammarCategory.AdverbialClause, {
    "does": "Does he speak English?",
    "is": "Is he speaking English?",
    "will": "Will he speak English?"
  }),
  createAdvancedQuestion("70", "The reason ____ he was late was that he missed the bus.", ["why", "because", "that", "which"], "why", "reason 后接定语从句用 why。", "That is the reason why I'm here.", "误用 because。", GrammarCategory.RelativeClause, {
    "because": "He was late because he missed the bus.",
    "that": "The reason that he gave was that he missed the bus.",
    "which": "The reason which he gave was that he missed the bus."
  }),
  createAdvancedQuestion("71", "I'll give the book to ____ needs it.", ["who", "whoever", "whomever", "anyone"], "whoever", "whoever 引导名词性从句作主语。", "Whoever comes is welcome.", "误用 who。", GrammarCategory.NounClause, {
    "who": "I know who needs the book.",
    "whomever": "I'll give the book to whomever you like.",
    "anyone": "I'll give the book to anyone who needs it."
  }),
  createAdvancedQuestion("72", "____ from the hill, the city looks beautiful.", ["Seen", "Seeing", "To see", "See"], "Seen", "过去分词作状语表示被动。", "Seen from space, the earth is blue.", "误用 Seeing。", GrammarCategory.NonFiniteVerbs, {
    "Seeing": "Seeing the city from the hill, he was amazed.",
    "To see": "To see the city from the hill is a great experience.",
    "See": "See the city from the hill and you will like it."
  }),
  createAdvancedQuestion("73", "It's high time that we ____ action.", ["take", "took", "will take", "should take"], "took", "It's high time that... 结构用过去式。", "It's time we left.", "误用 take。", GrammarCategory.Tense, {
    "take": "We must take action.",
    "will take": "I hope we will take action.",
    "should take": "It's high time that we should take action."
  }),
  createAdvancedQuestion("74", "He is the only person ____ can help you.", ["who", "that", "which", "whom"], "that", "先行词被 the only 修饰用 that。", "He is the only one that knows the secret.", "误用 who。", GrammarCategory.RelativeClause, {
    "who": "He is the person who can help you.",
    "which": "This is the thing which can help you.",
    "whom": "He is the person whom you can ask for help."
  }),
  createAdvancedQuestion("75", "____ he said is true.", ["What", "That", "Which", "Whether"], "What", "What 引导主语从句作宾语。", "What I want is a book.", "误用 that。", GrammarCategory.NounClause, {
    "That": "That he said it is true.",
    "Which": "Which one he said is true.",
    "Whether": "Whether what he said is true is unknown."
  }),
  createAdvancedQuestion("76", "I'm looking forward to ____ you again.", ["see", "seeing", "seen", "to see"], "seeing", "look forward to 后接动名词。", "I look forward to meeting you.", "误用 see。", GrammarCategory.NonFiniteVerbs, {
    "see": "I hope to see you again.",
    "seen": "I have seen you again.",
    "to see": "It is nice to see you again."
  }),
  createAdvancedQuestion("77", "____, he is very brave.", ["Child as he is", "As he is a child", "Child although he is", "A child as he is"], "Child as he is", "as 引导让步状语从句倒装。", "Young as he is, he is very wise.", "误用 A child as he is。", GrammarCategory.AdverbialClause, {
    "As he is a child": "As he is a child, he is very brave.",
    "Child although he is": "Although he is a child, he is very brave.",
    "A child as he is": "A child as he is, he needs protection."
  }),
  createAdvancedQuestion("78", "The doctor suggested that he ____ a rest.", ["take", "takes", "took", "will take"], "take", "suggest 表示建议用虚拟语气。", "I suggest that you be careful.", "误用 takes。", GrammarCategory.NounClause, {
    "takes": "He takes a rest every afternoon.",
    "took": "He took a rest yesterday.",
    "will take": "He will take a rest soon."
  }),
  createAdvancedQuestion("79", "He has two sisters, both of ____ are teachers.", ["who", "whom", "them", "which"], "whom", "非限制性定语从句介词后用 whom。", "He has many friends, some of whom are doctors.", "误用 them。", GrammarCategory.RelativeClause, {
    "who": "He has a sister who is a teacher.",
    "them": "He has two sisters. Both of them are teachers.",
    "which": "He has two cars, both of which are new."
  }),
  createAdvancedQuestion("80", "Unless ____ to, he won't come.", ["invited", "inviting", "to invite", "invite"], "invited", "状语从句省略表示被动。", "Unless told, he won't know.", "误用 inviting。", GrammarCategory.AdverbialClause, {
    "inviting": "Inviting him to the party, she felt happy.",
    "to invite": "To invite him, she wrote a letter.",
    "invite": "Please invite him to the party."
  }),
  createAdvancedQuestion("81", "The manager insisted that the meeting ____ at once.", ["be held", "is held", "will be held", "held"], "be held", "insist 表示要求用虚拟语气。", "He insisted that we go at once.", "误用 is held。", GrammarCategory.NounClause, {
    "is held": "The meeting is held every Monday.",
    "will be held": "The meeting will be held tomorrow.",
    "held": "The meeting was held yesterday."
  }),
  createAdvancedQuestion("82", "____ the work, he went home.", ["Finished", "Having finished", "To finish", "Finish"], "Having finished", "现在分词完成式表示主动且发生在前。", "Having seen the film, I don't want to see it again.", "误用 Finished。", GrammarCategory.NonFiniteVerbs, {
    "Finished": "The work finished, he went home.",
    "To finish": "To finish the work, he stayed late.",
    "Finish": "Finish the work before you go home."
  }),
  createAdvancedQuestion("83", "This is the very place ____ I met her.", ["that", "where", "which", "when"], "where", "先行词是地点且在从句中作状语用 where。", "This is the place where I was born.", "误用 that (虽然 the very 常用 that，但此处作状语用 where 更准确)。", GrammarCategory.RelativeClause, {
    "that": "This is the very place that I like most.",
    "which": "This is the place which I visited last year.",
    "when": "That was the time when I met her."
  }),
  createAdvancedQuestion("84", "He looks as if he ____ ill.", ["is", "was", "were", "has been"], "were", "as if 引导虚拟语气。", "He talks as if he knew everything.", "误用 is。", GrammarCategory.AdverbialClause, {
    "is": "He is ill.",
    "was": "He was ill last week.",
    "has been": "He has been ill for days."
  }),
  createAdvancedQuestion("85", "I'll never forget the time ____ we spent together.", ["when", "which", "where", "what"], "which", "定语从句中作 spent 的宾语用 which。", "This is the time which I will always remember.", "误用 when。", GrammarCategory.RelativeClause, {
    "when": "I'll never forget the time when we were together.",
    "where": "This is the place where we spent our time.",
    "what": "I don't know what time you are talking about."
  }),
  createAdvancedQuestion("86", "____ no one at home, he left a message.", ["There being", "It being", "There was", "Because there was"], "There being", "独立主格结构。", "There being no more work, we went home.", "误用 There was。", GrammarCategory.AbsoluteConstruction, {
    "It being": "It being late, he left a message.",
    "There was": "There was no one at home, so he left a message.",
    "Because there was": "Because there was no one at home, he left a message."
  }),
  createAdvancedQuestion("87", "It is high time that the children ____ to bed.", ["go", "went", "will go", "should go"], "went", "It is high time that... 结构用过去式。", "It's time you started working.", "误用 go。", GrammarCategory.Tense, {
    "go": "Children usually go to bed early.",
    "will go": "I think the children will go to bed soon.",
    "should go": "It is high time that the children should go to bed."
  }),
  createAdvancedQuestion("88", "The question ____ he will come is unknown.", ["whether", "if", "that", "which"], "whether", "引导同位语从句用 whether。", "The question whether it will rain is important.", "误用 if。", GrammarCategory.NounClause, {
    "if": "I don't know if he will come.",
    "that": "The fact that he will come is unknown.",
    "which": "The question which he asked is unknown."
  }),
  createAdvancedQuestion("89", "____ for your help, I would have failed.", ["But", "Except", "Besides", "But for"], "But for", "But for 引导虚拟语气。", "But for the rain, we would have had a picnic.", "误用 But。", GrammarCategory.Conjunctions, {
    "But": "I tried, but I failed.",
    "Except": "Everyone helped except for you.",
    "Besides": "Besides your help, I also need his help."
  }),
  createAdvancedQuestion("90", "The city ____ I visited last year is very beautiful.", ["where", "which", "when", "what"], "which", "定语从句中作宾语用 which。", "The city which I like most is Paris.", "误用 where。", GrammarCategory.RelativeClause, {
    "where": "The city where I lived last year is beautiful.",
    "when": "That was the year when I visited the city.",
    "what": "I don't know what city you visited."
  }),
  createAdvancedQuestion("91", "____ his health, he shouldn't work so hard.", ["Considering", "Considered", "To consider", "Consider"], "Considering", "Considering 作介词表示考虑到。", "Considering his age, he is very strong.", "误用 Considered。", GrammarCategory.NonFiniteVerbs, {
    "Considered": "He is considered to be healthy.",
    "To consider": "To consider his health, you must be careful.",
    "Consider": "Consider his health before you ask him to work."
  }),
  createAdvancedQuestion("92", "I don't think he is right, ____?", ["do I", "don't I", "is he", "isn't he"], "is he", "否定转移的反意疑问句。", "I don't think it will rain, will it?", "误用 do I。", GrammarCategory.Tense, {
    "do I": "I don't think so, do I?",
    "don't I": "I think he is right, don't I?",
    "isn't he": "He is right, isn't he?"
  }),
  createAdvancedQuestion("93", "No sooner ____ he arrived than it began to rain.", ["had", "did", "was", "has"], "had", "No sooner...than... 倒装结构。", "No sooner had he left than the phone rang.", "误用 did。", GrammarCategory.AdverbialClause, {
    "did": "No sooner did he arrive than it began to rain.",
    "was": "He was arriving when it began to rain.",
    "has": "He has just arrived."
  }),
  createAdvancedQuestion("94", "The reason ____ he was late was that he missed the bus.", ["why", "because", "that", "which"], "why", "reason 后接定语从句用 why。", "That is the reason why I'm here.", "误用 because。", GrammarCategory.RelativeClause, {
    "because": "He was late because he missed the bus.",
    "that": "The reason that he gave was that he missed the bus.",
    "which": "The reason which he gave was that he missed the bus."
  }),
  createAdvancedQuestion("95", "____ you are here, you might as well stay.", ["Now that", "So that", "In order that", "Even if"], "Now that", "Now that 引导原因状语从句。", "Now that you are ready, let's go.", "误用 So that。", GrammarCategory.AdverbialClause, {
    "So that": "Stay here so that you can help us.",
    "In order that": "In order that you may stay, I will prepare a room.",
    "Even if": "Even if you are here, you can't stay."
  }),
  createAdvancedQuestion("96", "The teacher, together with his students, ____ going to the museum.", ["is", "are", "was", "were"], "is", "together with 不影响主语的数。", "The teacher, with his students, is coming.", "误用 are。", GrammarCategory.Tense, {
    "are": "The teacher and his students are going to the museum.",
    "was": "The teacher was going to the museum.",
    "were": "The students were going to the museum."
  }),
  createAdvancedQuestion("97", "I wish I ____ the film last night.", ["saw", "had seen", "would see", "have gone"], "had seen", "wish 后接过去虚拟用过去完成时。", "I wish I had been there.", "误用 saw。", GrammarCategory.Tense, {
    "saw": "I saw the film last night.",
    "would see": "I wish I would see the film tomorrow.",
    "have gone": "I have gone to the cinema."
  }),
  createAdvancedQuestion("98", "The girl ____ mother is a doctor is my friend.", ["who", "whom", "whose", "which"], "whose", "whose 引导定语从句表示所属。", "The boy whose bike was stolen is crying.", "误用 who。", GrammarCategory.RelativeClause, {
    "who": "The girl who is a doctor is my friend.",
    "whom": "The girl whom you met is my friend.",
    "which": "The hospital which is nearby is good."
  }),
  createAdvancedQuestion("99", "____ by his parents, the boy worked harder.", ["Praising", "Praised", "To praise", "Praise"], "Praised", "过去分词作状语表示被动。", "Praised by the teacher, she felt happy.", "误用 Praising。", GrammarCategory.NonFiniteVerbs, {
    "Praising": "Praising the boy, the parents felt proud.",
    "To praise": "To praise the boy, the parents gave him a gift.",
    "Praise": "Praise the boy and he will work harder."
  }),
  createAdvancedQuestion("100", "It is the first time that I ____ here.", ["am", "was", "have been", "had been"], "have been", "It is the first time that... 结构用现在完成时。", "It is the second time that he has been late.", "误用 am。", GrammarCategory.Tense, {
    "am": "I am here now.",
    "was": "I was here yesterday.",
    "had been": "I had been here before you came."
  }),
  createAdvancedQuestion("101", "____ you go, I will follow you.", ["Wherever", "However", "Whichever", "Whatever"], "Wherever", "Wherever 引导地点状语从句。", "Wherever you are, I'll find you.", "误用 However。", GrammarCategory.AdverbialClause, {
    "However": "However you go, I will follow you.",
    "Whichever": "Whichever way you go, I will follow you.",
    "Whatever": "Whatever you do, I will follow you."
  }),
  createAdvancedQuestion("102", "I'd rather you ____ anything about it.", ["don't say", "didn't say", "not say", "won't say"], "didn't say", "would rather 后接从句用虚拟语气。", "I'd rather you didn't tell him.", "误用 don't say。", GrammarCategory.Tense, {
    "don't say": "Please don't say anything.",
    "not say": "I suggest you not say anything.",
    "won't say": "I hope you won't say anything."
  }),
  createAdvancedQuestion("103", "The news ____ our team won the game is true.", ["that", "which", "what", "whether"], "that", "that 引导同位语从句。", "The fact that he is honest is clear.", "误用 which。", GrammarCategory.NounClause, {
    "which": "The news which he told me is true.",
    "what": "I don't know what the news is.",
    "whether": "The news whether we won is still unknown."
  }),
  createAdvancedQuestion("104", "____ the project, they had a celebration.", ["Completed", "Having completed", "To complete", "Complete"], "Having completed", "现在分词完成式表示主动且发生在前。", "Having finished the work, they left.", "误用 Completed。", GrammarCategory.NonFiniteVerbs, {
    "Completed": "The project completed, they had a celebration.",
    "To complete": "To complete the project, they worked hard.",
    "Complete": "Complete the project and then celebrate."
  }),
  createAdvancedQuestion("105", "It is important that he ____ the meeting.", ["attends", "attend", "attended", "will attend"], "attend", "It is important that... 虚拟语气用原形。", "It is vital that he be there.", "误用 attends。", GrammarCategory.NounClause, {
    "attends": "He attends the meeting every week.",
    "attended": "He attended the meeting yesterday.",
    "will attend": "He will attend the meeting tomorrow."
  }),
  createAdvancedQuestion("106", "The more you practice, ____ you will be.", ["the better", "better", "the best", "good"], "the better", "the + 比较级, the + 比较级。", "The more you read, the more you know.", "误用 better。", GrammarCategory.Comparison, {
    "better": "You will be better than before.",
    "the best": "You will be the best student.",
    "good": "You are a good student."
  }),
  createAdvancedQuestion("107", "I don't know ____ he is coming or not.", ["if", "whether", "that", "what"], "whether", "whether...or not 固定搭配。", "I wonder whether it is true.", "误用 if。", GrammarCategory.NounClause, {
    "if": "I don't know if he is coming.",
    "that": "I know that he is coming.",
    "what": "I don't know what he is doing."
  }),
  createAdvancedQuestion("108", "____ by the dog, the cat ran away.", ["Frightening", "Frightened", "To frighten", "Frighten"], "Frightened", "过去分词作状语表示被动。", "Frightened by the noise, the bird flew away.", "误用 Frightening。", GrammarCategory.NonFiniteVerbs, {
    "Frightening": "The dog was frightening, so the cat ran away.",
    "To frighten": "To frighten the cat, the dog barked.",
    "Frighten": "Don't frighten the cat."
  }),
  createAdvancedQuestion("109", "He ran so fast ____ he won the race.", ["that", "as", "which", "than"], "that", "so...that... 引导结果状语从句。", "He was so tired that he fell asleep.", "误用 as。", GrammarCategory.AdverbialClause, {
    "as": "He ran as fast as he could.",
    "which": "He ran fast, which helped him win.",
    "than": "He ran faster than I expected."
  }),
  createAdvancedQuestion("110", "____ you are tired, you should take a rest.", ["Since", "Though", "Unless", "Until"], "Since", "Since 引导原因状语从句，表示'既然'。", "Since you are here, let's start.", "误用 Though。", GrammarCategory.AdverbialClause, {
    "Though": "Though you are tired, you must finish it.",
    "Unless": "Unless you are tired, don't stop.",
    "Until": "Until you are tired, keep working."
  }),
  createAdvancedQuestion("111", "The reason ____ he failed was that he didn't study.", ["why", "because", "that", "which"], "why", "reason 后接定语从句用 why。", "That is the reason why I'm late.", "误用 because。", GrammarCategory.RelativeClause, {
    "because": "He failed because he didn't study.",
    "that": "The reason that he gave was false.",
    "which": "The reason which he gave was false."
  }),
  createAdvancedQuestion("112", "I'll give the prize to ____ wins the race.", ["who", "whoever", "whomever", "anyone"], "whoever", "whoever 引导名词性从句作主语。", "Whoever comes first wins.", "误用 who。", GrammarCategory.NounClause, {
    "who": "I know who wins the race.",
    "whomever": "I'll give the prize to whomever you choose.",
    "anyone": "I'll give the prize to anyone who wins."
  }),
  createAdvancedQuestion("113", "____ from the top of the tower, the people look like ants.", ["Seen", "Seeing", "To see", "See"], "Seen", "过去分词作状语表示被动。", "Seen from the air, the city is beautiful.", "误用 Seeing。", GrammarCategory.NonFiniteVerbs, {
    "Seeing": "Seeing the people from the tower, he was amazed.",
    "To see": "To see the people from the tower is interesting.",
    "See": "See the people from the tower and you will be amazed."
  }),
  createAdvancedQuestion("114", "It's high time that we ____ something about it.", ["do", "did", "will do", "should do"], "did", "It's high time that... 结构用过去式。", "It's time we started.", "误用 do。", GrammarCategory.Tense, {
    "do": "We must do something.",
    "will do": "I hope we will do something.",
    "should do": "It's high time that we should do something."
  }),
  createAdvancedQuestion("115", "He is the only man ____ I can trust.", ["who", "that", "which", "whom"], "that", "先行词被 the only 修饰用 that。", "He is the only one that knows.", "误用 who。", GrammarCategory.RelativeClause, {
    "who": "He is the man who I can trust.",
    "which": "This is the thing which I can trust.",
    "whom": "He is the man whom I can trust."
  }),
  createAdvancedQuestion("116", "____ he said is not true.", ["What", "That", "Which", "Whether"], "What", "What 引导主语从句作宾语。", "What I need is help.", "误用 that。", GrammarCategory.NounClause, {
    "That": "That he said it is not true.",
    "Which": "Which one he said is not true.",
    "Whether": "Whether what he said is true is unknown."
  }),
  createAdvancedQuestion("117", "I'm looking forward to ____ from you.", ["hear", "hearing", "heard", "to hear"], "hearing", "look forward to 后接动名词。", "I look forward to seeing you.", "误用 hear。", GrammarCategory.NonFiniteVerbs, {
    "hear": "I hope to hear from you.",
    "heard": "I have heard from you.",
    "to hear": "It is nice to hear from you."
  }),
  createAdvancedQuestion("118", "____, he is very wise.", ["Child as he is", "As he is a child", "Child although he is", "A child as he is"], "Child as he is", "as 引导让步状语从句倒装。", "Young as he is, he is wise.", "误用 A child as he is。", GrammarCategory.AdverbialClause, {
    "As he is a child": "As he is a child, he is very wise.",
    "Child although he is": "Although he is a child, he is very wise.",
    "A child as he is": "A child as he is, he needs guidance."
  }),
  createAdvancedQuestion("119", "The teacher suggested that we ____ more practice.", ["have", "has", "had", "will have"], "have", "suggest 表示建议用虚拟语气。", "I suggest that you be careful.", "误用 has。", GrammarCategory.NounClause, {
    "has": "He has more practice every day.",
    "had": "He had more practice yesterday.",
    "will have": "He will have more practice soon."
  }),
  createAdvancedQuestion("120", "He has two brothers, both of ____ are students.", ["who", "whom", "them", "which"], "whom", "非限制性定语从句介词后用 whom。", "He has many friends, some of whom are teachers.", "误用 them。", GrammarCategory.RelativeClause, {
    "who": "He has a brother who is a student.",
    "them": "He has two brothers. Both of them are students.",
    "which": "He has two cars, both of which are new."
  }),
  createAdvancedQuestion("121", "Unless ____, he won't go.", ["invited", "inviting", "to invite", "invite"], "invited", "状语从句省略表示被动。", "Unless told, he won't know.", "误用 inviting。", GrammarCategory.AdverbialClause, {
    "inviting": "Inviting him, she felt happy.",
    "to invite": "To invite him, she wrote a letter.",
    "invite": "Please invite him."
  }),
  createAdvancedQuestion("122", "The manager insisted that the work ____ at once.", ["be done", "is done", "will be done", "done"], "be done", "insist 表示要求用虚拟语气。", "He insisted that we go.", "误用 is done。", GrammarCategory.NounClause, {
    "is done": "The work is done every day.",
    "will be done": "The work will be done tomorrow.",
    "done": "The work was done yesterday."
  }),
  createAdvancedQuestion("123", "____ the film, he went to bed.", ["Seen", "Having seen", "To see", "See"], "Having seen", "现在分词完成式表示主动且发生在前。", "Having finished the book, I returned it.", "误用 Seen。", GrammarCategory.NonFiniteVerbs, {
    "Seen": "The film seen, he went to bed.",
    "To see": "To see the film, he went to the cinema.",
    "See": "See the film and you will like it."
  }),
  createAdvancedQuestion("124", "This is the very house ____ I lived.", ["that", "where", "which", "when"], "where", "先行词是地点且在从句中作状语用 where。", "This is the house where I was born.", "误用 that。", GrammarCategory.RelativeClause, {
    "that": "This is the very house that I bought.",
    "which": "This is the house which I lived in.",
    "when": "That was the time when I lived there."
  }),
  createAdvancedQuestion("125", "He looks as if he ____ tired.", ["is", "was", "were", "has been"], "were", "as if 引导虚拟语气。", "He talks as if he knew.", "误用 is。", GrammarCategory.AdverbialClause, {
    "is": "He is tired.",
    "was": "He was tired yesterday.",
    "has been": "He has been tired for hours."
  }),
  createAdvancedQuestion("126", "I'll never forget the day ____ we first met.", ["when", "which", "where", "what"], "when", "定语从句中作状语用 when。", "This is the day when I was born.", "误用 which。", GrammarCategory.RelativeClause, {
    "which": "I'll never forget the day which we spent together.",
    "where": "This is the place where we first met.",
    "what": "I don't know what day it is."
  }),
  createAdvancedQuestion("127", "____ no one there, he had to wait.", ["There being", "It being", "There was", "Because there was"], "There being", "独立主格结构。", "There being nothing to do, we left.", "误用 There was。", GrammarCategory.AbsoluteConstruction, {
    "It being": "It being late, he had to wait.",
    "There was": "There was no one there, so he had to wait.",
    "Because there was": "Because there was no one there, he had to wait."
  }),
  createAdvancedQuestion("128", "It is high time that you ____ your homework.", ["do", "did", "will do", "should do"], "did", "It is high time that... 结构用过去式。", "It's time you went home.", "误用 do。", GrammarCategory.Tense, {
    "do": "You must do your homework.",
    "will do": "I hope you will do your homework.",
    "should do": "It is high time that you should do your homework."
  }),
  createAdvancedQuestion("129", "The question ____ he is honest is important.", ["whether", "if", "that", "which"], "whether", "引导同位语从句用 whether。", "The question whether it is true is key.", "误用 if。", GrammarCategory.NounClause, {
    "if": "I don't know if he is honest.",
    "that": "The fact that he is honest is important.",
    "which": "The question which he asked is important."
  }),
  createAdvancedQuestion("130", "____ for your advice, I would have made a mistake.", ["But", "Except", "Besides", "But for"], "But for", "But for 引导虚拟语气。", "But for the map, we would have been lost.", "误用 But。", GrammarCategory.Conjunctions, {
    "But": "I tried, but I failed.",
    "Except": "Everyone agreed except for you.",
    "Besides": "Besides your advice, I also need his help."
  }),
  createAdvancedQuestion("131", "The place ____ I visited last year is very beautiful.", ["where", "which", "when", "what"], "which", "定语从句中作宾语用 which。", "The place which I like most is here.", "误用 where。", GrammarCategory.RelativeClause, {
    "where": "The place where I lived last year is beautiful.",
    "when": "That was the time when I visited the place.",
    "what": "I don't know what place you visited."
  }),
  createAdvancedQuestion("132", "____ the circumstances, he did a good job.", ["Considering", "Considered", "To consider", "Consider"], "Considering", "Considering 作介词表示考虑到。", "Considering the price, it is good.", "误用 Considered。", GrammarCategory.NonFiniteVerbs, {
    "Considered": "He is considered to have done a good job.",
    "To consider": "To consider the circumstances, you must be fair.",
    "Consider": "Consider the circumstances before you judge."
  }),
  createAdvancedQuestion("133", "I don't think he will come, ____?", ["do I", "don't I", "will he", "won't he"], "will he", "否定转移的反意疑问句。", "I don't think he is right, is he?", "误用 do I。", GrammarCategory.Tense, {
    "do I": "I don't think so, do I?",
    "don't I": "I think he will come, don't I?",
    "won't he": "He will come, won't he?"
  }),
  createAdvancedQuestion("134", "No sooner ____ the game started than it began to rain.", ["had", "did", "was", "has"], "had", "No sooner...than... 倒装结构。", "No sooner had he left than it rained.", "误用 did。", GrammarCategory.AdverbialClause, {
    "did": "No sooner did the game start than it began to rain.",
    "was": "The game was starting when it began to rain.",
    "has": "The game has just started."
  }),
  createAdvancedQuestion("135", "The reason ____ he was absent was that he was ill.", ["why", "because", "that", "which"], "why", "reason 后接定语从句用 why。", "That is the reason why I'm here.", "误用 because。", GrammarCategory.RelativeClause, {
    "because": "He was absent because he was ill.",
    "that": "The reason that he gave was that he was ill.",
    "which": "The reason which he gave was that he was ill."
  }),
  createAdvancedQuestion("136", "____ you are here, you might as well stay.", ["Now that", "So that", "In order that", "Even if"], "Now that", "Now that 引导原因状语从句。", "Now that you are ready, let's go.", "误用 So that。", GrammarCategory.AdverbialClause, {
    "So that": "Stay here so that you can help.",
    "In order that": "In order that you may stay, I will help.",
    "Even if": "Even if you are here, you can't stay."
  }),
  createAdvancedQuestion("137", "The teacher, together with his students, ____ going to the park.", ["is", "are", "was", "were"], "is", "together with 不影响主语的数。", "The teacher, with his students, is coming.", "误用 are。", GrammarCategory.Tense, {
    "are": "The teacher and his students are going to the park.",
    "was": "The teacher was going to the park.",
    "were": "The students were going to the park."
  }),
  createAdvancedQuestion("138", "I wish I ____ the book yesterday.", ["read", "had read", "would read", "have read"], "had read", "wish 后接过去虚拟用过去完成时。", "I wish I had seen it.", "误用 read。", GrammarCategory.Tense, {
    "read": "I read the book yesterday.",
    "would read": "I wish I would read the book tomorrow.",
    "have read": "I have read the book many times."
  }),
  createAdvancedQuestion("139", "The man ____ car was stolen is my friend.", ["who", "whom", "whose", "which"], "whose", "whose 引导定语从句表示所属。", "The boy whose bike was stolen is here.", "误用 who。", GrammarCategory.RelativeClause, {
    "who": "The man who stole the car is my friend.",
    "whom": "The man whom you saw is my friend.",
    "which": "The car which was stolen is mine."
  }),
  createAdvancedQuestion("140", "____ by the teacher, the student worked harder.", ["Praising", "Praised", "To praise", "Praise"], "Praised", "过去分词作状语表示被动。", "Praised by his parents, he felt happy.", "误用 Praising。", GrammarCategory.NonFiniteVerbs, {
    "Praising": "Praising the student, the teacher felt happy.",
    "To praise": "To praise the student, the teacher gave a gift.",
    "Praise": "Praise the student and he will work harder."
  }),
  createAdvancedQuestion("141", "It is the first time that I ____ this book.", ["read", "readed", "have read", "had read"], "have read", "It is the first time that... 结构用现在完成时。", "It is the second time that he has been late.", "误用 read。", GrammarCategory.Tense, {
    "read": "I read this book every year.",
    "readed": "I read this book yesterday. (Incorrect form)",
    "had read": "I had read this book before you told me."
  }),
  createAdvancedQuestion("142", "____ you go, I will follow you.", ["Wherever", "However", "Whichever", "Whatever"], "Wherever", "Wherever 引导地点状语从句。", "Wherever you are, I'll find you.", "误用 However。", GrammarCategory.AdverbialClause, {
    "However": "However you go, I will follow you.",
    "Whichever": "Whichever way you go, I will follow you.",
    "Whatever": "Whatever you do, I will follow you."
  }),
  createAdvancedQuestion("143", "I'd rather you ____ anything about it.", ["don't say", "didn't say", "not say", "won't say"], "didn't say", "would rather 后接从句用虚拟语气。", "I'd rather you didn't tell him.", "误用 don't say。", GrammarCategory.Tense, {
    "don't say": "Please don't say anything.",
    "not say": "I suggest you not say anything.",
    "won't say": "I hope you won't say anything."
  }),
  createAdvancedQuestion("144", "The news ____ our team won the game is true.", ["that", "which", "what", "whether"], "that", "that 引导同位语从句。", "The fact that he is honest is clear.", "误用 which。", GrammarCategory.NounClause, {
    "which": "The news which he told me is true.",
    "what": "I don't know what the news is.",
    "whether": "The news whether we won is still unknown."
  }),
  createAdvancedQuestion("145", "____ the project, they had a celebration.", ["Completed", "Having completed", "To complete", "Complete"], "Having completed", "现在分词完成式表示主动且发生在前。", "Having finished the work, they left.", "误用 Completed。", GrammarCategory.NonFiniteVerbs, {
    "Completed": "The project completed, they had a celebration.",
    "To complete": "To complete the project, they worked hard.",
    "Complete": "Complete the project and then celebrate."
  }),
  createAdvancedQuestion("146", "It is important that he ____ the meeting.", ["attends", "attend", "attended", "will attend"], "attend", "It is important that... 虚拟语气用原形。", "It is vital that he be there.", "误用 attends。", GrammarCategory.NounClause, {
    "attends": "He attends the meeting every week.",
    "attended": "He attended the meeting yesterday.",
    "will attend": "He will attend the meeting tomorrow."
  }),
  createAdvancedQuestion("147", "The more you practice, ____ you will be.", ["the better", "better", "the best", "good"], "the better", "the + 比较级, the + 比较级。", "The more you read, the more you know.", "误用 better。", GrammarCategory.Comparison, {
    "better": "You will be better than before.",
    "the best": "You will be the best student.",
    "good": "You are a good student."
  }),
  createAdvancedQuestion("148", "I don't know ____ he is coming or not.", ["if", "whether", "that", "what"], "whether", "whether...or not 固定搭配。", "I wonder whether it is true.", "误用 if。", GrammarCategory.NounClause, {
    "if": "I don't know if he is coming.",
    "that": "I know that he is coming.",
    "what": "I don't know what he is doing."
  }),
  createAdvancedQuestion("149", "____ by the dog, the cat ran away.", ["Frightening", "Frightened", "To frighten", "Frighten"], "Frightened", "过去分词作状语表示被动。", "Frightened by the noise, the bird flew away.", "误用 Frightening。", GrammarCategory.NonFiniteVerbs, {
    "Frightening": "The dog was frightening, so the cat ran away.",
    "To frighten": "To frighten the cat, the dog barked.",
    "Frighten": "Don't frighten the cat."
  }),
  createAdvancedQuestion("150", "He ran so fast ____ he won the race.", ["that", "as", "which", "than"], "that", "so...that... 引导结果状语从句。", "He was so tired that he fell asleep.", "误用 as。", GrammarCategory.AdverbialClause, {
    "as": "He ran as fast as he could.",
    "which": "He ran fast, which helped him win.",
    "than": "He ran faster than I expected."
  }),
  createAdvancedQuestion("151", "____ you are tired, you should take a rest.", ["Since", "Though", "Unless", "Until"], "Since", "Since 引导原因状语从句，表示'既然'。", "Since you are here, let's start.", "误用 Though。", GrammarCategory.AdverbialClause, {
    "Though": "Though you are tired, you must finish it.",
    "Unless": "Unless you are tired, don't stop.",
    "Until": "Until you are tired, keep working."
  }),
  createAdvancedQuestion("152", "The reason ____ he failed was that he didn't study.", ["why", "because", "that", "which"], "why", "reason 后接定语从句用 why。", "That is the reason why I'm late.", "误用 because。", GrammarCategory.RelativeClause, {
    "because": "He failed because he didn't study.",
    "that": "The reason that he gave was false.",
    "which": "The reason which he gave was false."
  }),
  createAdvancedQuestion("153", "I'll give the prize to ____ wins the race.", ["who", "whoever", "whomever", "anyone"], "whoever", "whoever 引导名词性从句作主语。", "Whoever comes first wins.", "误用 who。", GrammarCategory.NounClause, {
    "who": "I know who wins the race.",
    "whomever": "I'll give the prize to whomever you choose.",
    "anyone": "I'll give the prize to anyone who wins."
  }),
  createAdvancedQuestion("154", "____ from the top of the tower, the people look like ants.", ["Seen", "Seeing", "To see", "See"], "Seen", "过去分词作状语表示被动。", "Seen from the air, the city is beautiful.", "误用 Seeing。", GrammarCategory.NonFiniteVerbs, {
    "Seeing": "Seeing the people from the tower, he was amazed.",
    "To see": "To see the people from the tower is interesting.",
    "See": "See the people from the tower and you will be amazed."
  }),
  createAdvancedQuestion("155", "It's high time that we ____ something about it.", ["do", "did", "will do", "should do"], "did", "It's high time that... 结构用过去式。", "It's time we started.", "误用 do。", GrammarCategory.Tense, {
    "do": "We must do something.",
    "will do": "I hope we will do something.",
    "should do": "It's high time that we should do something."
  }),
  createAdvancedQuestion("156", "He is the only man ____ I can trust.", ["who", "that", "which", "whom"], "that", "先行词被 the only 修饰用 that。", "He is the only one that knows.", "误用 who。", GrammarCategory.RelativeClause, {
    "who": "He is the man who I can trust.",
    "which": "This is the thing which I can trust.",
    "whom": "He is the man whom I can trust."
  }),
  createAdvancedQuestion("157", "____ he said is not true.", ["What", "That", "Which", "Whether"], "What", "What 引导主语从句作宾语。", "What I need is help.", "误用 that。", GrammarCategory.NounClause, {
    "That": "That he said it is not true.",
    "Which": "Which one he said is not true.",
    "Whether": "Whether what he said is true is unknown."
  }),
  createAdvancedQuestion("158", "I'm looking forward to ____ from you.", ["hear", "hearing", "heard", "to hear"], "hearing", "look forward to 后接动名词。", "I look forward to seeing you.", "误用 hear。", GrammarCategory.NonFiniteVerbs, {
    "hear": "I hope to hear from you.",
    "heard": "I have heard from you.",
    "to hear": "It is nice to hear from you."
  }),
  createAdvancedQuestion("159", "____, he is very wise.", ["Child as he is", "As he is a child", "Child although he is", "A child as he is"], "Child as he is", "as 引导让步状语从句倒装。", "Young as he is, he is wise.", "误用 A child as he is。", GrammarCategory.AdverbialClause, {
    "As he is a child": "As he is a child, he is very wise.",
    "Child although he is": "Although he is a child, he is very wise.",
    "A child as he is": "A child as he is, he needs guidance."
  }),
  createAdvancedQuestion("160", "The teacher suggested that we ____ more practice.", ["have", "has", "had", "will have"], "have", "suggest 表示建议用虚拟语气。", "I suggest that you be careful.", "误用 has。", GrammarCategory.NounClause, {
    "has": "He has more practice every day.",
    "had": "He had more practice yesterday.",
    "will have": "He will have more practice soon."
  }),
  createAdvancedQuestion("161", "He has two brothers, both of ____ are students.", ["who", "whom", "them", "which"], "whom", "非限制性定语从句介词后用 whom。", "He has many friends, some of whom are teachers.", "误用 them。", GrammarCategory.RelativeClause, {
    "who": "He has a brother who is a student.",
    "them": "He has two brothers. Both of them are students.",
    "which": "He has two cars, both of which are new."
  }),
  createAdvancedQuestion("162", "Unless ____, he won't go.", ["invited", "inviting", "to invite", "invite"], "invited", "状语从句省略表示被动。", "Unless told, he won't know.", "误用 inviting。", GrammarCategory.AdverbialClause, {
    "inviting": "Inviting him, she felt happy.",
    "to invite": "To invite him, she wrote a letter.",
    "invite": "Please invite him."
  }),
  createAdvancedQuestion("163", "The manager insisted that the work ____ at once.", ["be done", "is done", "will be done", "done"], "be done", "insist 表示要求用虚拟语气。", "He insisted that we go.", "误用 is done。", GrammarCategory.NounClause, {
    "is done": "The work is done every day.",
    "will be done": "The work will be done tomorrow.",
    "done": "The work was done yesterday."
  }),
  createAdvancedQuestion("164", "____ the film, he went to bed.", ["Seen", "Having seen", "To see", "See"], "Having seen", "现在分词完成式表示主动且发生在前。", "Having finished the book, I returned it.", "误用 Seen。", GrammarCategory.NonFiniteVerbs, {
    "Seen": "The film seen, he went to bed.",
    "To see": "To see the film, he went to the cinema.",
    "See": "See the film and you will like it."
  }),
  createAdvancedQuestion("165", "This is the very house ____ I lived.", ["that", "where", "which", "when"], "where", "先行词是地点且在从句中作状语用 where。", "This is the house where I was born.", "误用 that。", GrammarCategory.RelativeClause, {
    "that": "This is the very house that I bought.",
    "which": "This is the house which I lived in.",
    "when": "That was the time when I lived there."
  }),
  createAdvancedQuestion("166", "He looks as if he ____ tired.", ["is", "was", "were", "has been"], "were", "as if 引导虚拟语气。", "He talks as if he knew.", "误用 is。", GrammarCategory.AdverbialClause, {
    "is": "He is tired.",
    "was": "He was tired yesterday.",
    "has been": "He has been tired for hours."
  }),
  createAdvancedQuestion("167", "I'll never forget the day ____ we first met.", ["when", "which", "where", "what"], "when", "定语从句中作状语用 when。", "This is the day when I was born.", "误用 which。", GrammarCategory.RelativeClause, {
    "which": "I'll never forget the day which we spent together.",
    "where": "This is the place where we first met.",
    "what": "I don't know what day it is."
  }),
  createAdvancedQuestion("168", "____ no one there, he had to wait.", ["There being", "It being", "There was", "Because there was"], "There being", "独立主格结构。", "There being nothing to do, we left.", "误用 There was。", GrammarCategory.AbsoluteConstruction, {
    "It being": "It being late, he had to wait.",
    "There was": "There was no one there, so he had to wait.",
    "Because there was": "Because there was no one there, he had to wait."
  }),
  createAdvancedQuestion("169", "It is high time that you ____ your homework.", ["do", "did", "will do", "should do"], "did", "It is high time that... 结构用过去式。", "It's time you went home.", "误用 do。", GrammarCategory.Tense, {
    "do": "You must do your homework.",
    "will do": "I hope you will do your homework.",
    "should do": "It is high time that you should do your homework."
  }),
  createAdvancedQuestion("170", "The question ____ he is honest is important.", ["whether", "if", "that", "which"], "whether", "引导同位语从句用 whether。", "The question whether it is true is key.", "误用 if。", GrammarCategory.NounClause, {
    "if": "I don't know if he is honest.",
    "that": "The fact that he is honest is important.",
    "which": "The question which he asked is important."
  }),
  createAdvancedQuestion("171", "____ for your advice, I would have made a mistake.", ["But", "Except", "Besides", "But for"], "But for", "But for 引导虚拟语气。", "But for the map, we would have been lost.", "误用 But。", GrammarCategory.Conjunctions, {
    "But": "I tried, but I failed.",
    "Except": "Everyone agreed except for you.",
    "Besides": "Besides your advice, I also need his help."
  }),
  createAdvancedQuestion("172", "The place ____ I visited last year is very beautiful.", ["where", "which", "when", "what"], "which", "定语从句中作宾语用 which。", "The place which I like most is here.", "误用 where。", GrammarCategory.RelativeClause, {
    "where": "The place where I lived last year is beautiful.",
    "when": "That was the time when I visited the place.",
    "what": "I don't know what place you visited."
  }),
  createAdvancedQuestion("173", "____ the circumstances, he did a good job.", ["Considering", "Considered", "To consider", "Consider"], "Considering", "Considering 作介词表示考虑到。", "Considering the price, it is good.", "误用 Considered。", GrammarCategory.NonFiniteVerbs, {
    "Considered": "He is considered to have done a good job.",
    "To consider": "To consider the circumstances, you must be fair.",
    "Consider": "Consider the circumstances before you judge."
  }),
  createAdvancedQuestion("174", "I don't think he will come, ____?", ["do I", "don't I", "will he", "won't he"], "will he", "否定转移的反意疑问句。", "I don't think he is right, is he?", "误用 do I。", GrammarCategory.Tense, {
    "do I": "I don't think so, do I?",
    "don't I": "I think he will come, don't I?",
    "won't he": "He will come, won't he?"
  }),
  createAdvancedQuestion("175", "No sooner ____ the game started than it began to rain.", ["had", "did", "was", "has"], "had", "No sooner...than... 倒装结构。", "No sooner had he left than it rained.", "误用 did。", GrammarCategory.AdverbialClause, {
    "did": "No sooner did the game start than it began to rain.",
    "was": "The game was starting when it began to rain.",
    "has": "The game has just started."
  }),
  createAdvancedQuestion("176", "The reason ____ he was absent was that he was ill.", ["why", "because", "that", "which"], "why", "reason 后接定语从句用 why。", "That is the reason why I'm here.", "误用 because。", GrammarCategory.RelativeClause, {
    "because": "He was absent because he was ill.",
    "that": "The reason that he gave was that he was ill.",
    "which": "The reason which he gave was that he was ill."
  }),
  createAdvancedQuestion("177", "____ you are here, you might as well stay.", ["Now that", "So that", "In order that", "Even if"], "Now that", "Now that 引导原因状语从句。", "Now that you are ready, let's go.", "误用 So that。", GrammarCategory.AdverbialClause, {
    "So that": "Stay here so that you can help.",
    "In order that": "In order that you may stay, I will help.",
    "Even if": "Even if you are here, you can't stay."
  }),
  createAdvancedQuestion("178", "The teacher, together with his students, ____ going to the park.", ["is", "are", "was", "were"], "is", "together with 不影响主语的数。", "The teacher, with his students, is coming.", "误用 are。", GrammarCategory.Tense, {
    "are": "The teacher and his students are going to the park.",
    "was": "The teacher was going to the park.",
    "were": "The students were going to the park."
  }),
  createAdvancedQuestion("179", "I wish I ____ the book yesterday.", ["read", "had read", "would read", "have read"], "had read", "wish 后接过去虚拟用过去完成时。", "I wish I had seen it.", "误用 read。", GrammarCategory.Tense, {
    "read": "I read the book yesterday.",
    "would read": "I wish I would read the book tomorrow.",
    "have read": "I have read the book many times."
  }),
  createAdvancedQuestion("180", "The man ____ car was stolen is my friend.", ["who", "whom", "whose", "which"], "whose", "whose 引导定语从句表示所属。", "The boy whose bike was stolen is here.", "误用 who。", GrammarCategory.RelativeClause, {
    "who": "The man who stole the car is my friend.",
    "whom": "The man whom you saw is my friend.",
    "which": "The car which was stolen is mine."
  }),
  createAdvancedQuestion("181", "____ by the teacher, the student worked harder.", ["Praising", "Praised", "To praise", "Praise"], "Praised", "过去分词作状语表示被动。", "Praised by his parents, he felt happy.", "误用 Praising。", GrammarCategory.NonFiniteVerbs, {
    "Praising": "Praising the student, the teacher felt happy.",
    "To praise": "To praise the student, the teacher gave a gift.",
    "Praise": "Praise the student and he will work harder."
  }),
  createAdvancedQuestion("182", "It is the first time that I ____ this book.", ["read", "readed", "have read", "had read"], "have read", "It is the first time that... 结构用现在完成时。", "It is the second time that he has been late.", "误用 read。", GrammarCategory.Tense, {
    "read": "I read this book every year.",
    "readed": "I read this book yesterday. (Incorrect form)",
    "had read": "I had read this book before you told me."
  }),
  createAdvancedQuestion("183", "____ you go, I will follow you.", ["Wherever", "However", "Whichever", "Whatever"], "Wherever", "Wherever 引导地点状语从句。", "Wherever you are, I'll find you.", "误用 However。", GrammarCategory.AdverbialClause, {
    "However": "However you go, I will follow you.",
    "Whichever": "Whichever way you go, I will follow you.",
    "Whatever": "Whatever you do, I will follow you."
  }),
  createAdvancedQuestion("184", "I'd rather you ____ anything about it.", ["don't say", "didn't say", "not say", "won't say"], "didn't say", "would rather 后接从句用虚拟语气。", "I'd rather you didn't tell him.", "误用 don't say。", GrammarCategory.Tense, {
    "don't say": "Please don't say anything.",
    "not say": "I suggest you not say anything.",
    "won't say": "I hope you won't say anything."
  }),
  createAdvancedQuestion("185", "The news ____ our team won the game is true.", ["that", "which", "what", "whether"], "that", "that 引导同位语从句。", "The fact that he is honest is clear.", "误用 which。", GrammarCategory.NounClause, {
    "which": "The news which he told me is true.",
    "what": "I don't know what the news is.",
    "whether": "The news whether we won is still unknown."
  }),
  createAdvancedQuestion("186", "____ the project, they had a celebration.", ["Completed", "Having completed", "To complete", "Complete"], "Having completed", "现在分词完成式表示主动且发生在前。", "Having finished the work, they left.", "误用 Completed。", GrammarCategory.NonFiniteVerbs, {
    "Completed": "The project completed, they had a celebration.",
    "To complete": "To complete the project, they worked hard.",
    "Complete": "Complete the project and then celebrate."
  }),
  createAdvancedQuestion("187", "It is important that he ____ the meeting.", ["attends", "attend", "attended", "will attend"], "attend", "It is important that... 虚拟语气用原形。", "It is vital that he be there.", "误用 attends。", GrammarCategory.NounClause, {
    "attends": "He attends the meeting every week.",
    "attended": "He attended the meeting yesterday.",
    "will attend": "He will attend the meeting tomorrow."
  }),
  createAdvancedQuestion("188", "The more you practice, ____ you will be.", ["the better", "better", "the best", "good"], "the better", "the + 比较级, the + 比较级。", "The more you read, the more you know.", "误用 better。", GrammarCategory.Comparison, {
    "better": "You will be better than before.",
    "the best": "You will be the best student.",
    "good": "You are a good student."
  }),
  createAdvancedQuestion("189", "I don't know ____ he is coming or not.", ["if", "whether", "that", "what"], "whether", "whether...or not 固定搭配。", "I wonder whether it is true.", "误用 if。", GrammarCategory.NounClause, {
    "if": "I don't know if he is coming.",
    "that": "I know that he is coming.",
    "what": "I don't know what he is doing."
  }),
  createAdvancedQuestion("190", "____ by the dog, the cat ran away.", ["Frightening", "Frightened", "To frighten", "Frighten"], "Frightened", "过去分词作状语表示被动。", "Frightened by the noise, the bird flew away.", "误用 Frightening。", GrammarCategory.NonFiniteVerbs, {
    "Frightening": "The dog was frightening, so the cat ran away.",
    "To frighten": "To frighten the cat, the dog barked.",
    "Frighten": "Don't frighten the cat."
  }),
  createAdvancedQuestion("191", "He ran so fast ____ he won the race.", ["that", "as", "which", "than"], "that", "so...that... 引导结果状语从句。", "He was so tired that he fell asleep.", "误用 as。", GrammarCategory.AdverbialClause, {
    "as": "He ran as fast as he could.",
    "which": "He ran fast, which helped him win.",
    "than": "He ran faster than I expected."
  }),
  createAdvancedQuestion("192", "____ you are tired, you should take a rest.", ["Since", "Though", "Unless", "Until"], "Since", "Since 引导原因状语从句，表示'既然'。", "Since you are here, let's start.", "误用 Though。", GrammarCategory.AdverbialClause, {
    "Though": "Though you are tired, you must finish it.",
    "Unless": "Unless you are tired, don't stop.",
    "Until": "Until you are tired, keep working."
  }),
  createAdvancedQuestion("193", "The reason ____ he failed was that he didn't study.", ["why", "because", "that", "which"], "why", "reason 后接定语从句用 why。", "That is the reason why I'm late.", "误用 because。", GrammarCategory.RelativeClause, {
    "because": "He failed because he didn't study.",
    "that": "The reason that he gave was false.",
    "which": "The reason which he gave was false."
  }),
  createAdvancedQuestion("194", "I'll give the prize to ____ wins the race.", ["who", "whoever", "whomever", "anyone"], "whoever", "whoever 引导名词性从句作主语。", "Whoever comes first wins.", "误用 who。", GrammarCategory.NounClause, {
    "who": "I know who wins the race.",
    "whomever": "I'll give the prize to whomever you choose.",
    "anyone": "I'll give the prize to anyone who wins."
  }),
  createAdvancedQuestion("195", "____ from the top of the tower, the people look like ants.", ["Seen", "Seeing", "To see", "See"], "Seen", "过去分词作状语表示被动。", "Seen from the air, the city is beautiful.", "误用 Seeing。", GrammarCategory.NonFiniteVerbs, {
    "Seeing": "Seeing the people from the tower, he was amazed.",
    "To see": "To see the people from the tower is interesting.",
    "See": "See the people from the tower and you will be amazed."
  }),
  createAdvancedQuestion("196", "It's high time that we ____ something about it.", ["do", "did", "will do", "should do"], "did", "It's high time that... 结构用过去式。", "It's time we started.", "误用 do。", GrammarCategory.Tense, {
    "do": "We must do something.",
    "will do": "I hope we will do something.",
    "should do": "It's high time that we should do something."
  }),
  createAdvancedQuestion("197", "He is the only man ____ I can trust.", ["who", "that", "which", "whom"], "that", "先行词被 the only 修饰用 that。", "He is the only one that knows.", "误用 who。", GrammarCategory.RelativeClause, {
    "who": "He is the man who I can trust.",
    "which": "This is the thing which I can trust.",
    "whom": "He is the man whom I can trust."
  }),
  createAdvancedQuestion("198", "____ he said is not true.", ["What", "That", "Which", "Whether"], "What", "What 引导主语从句作宾语。", "What I need is help.", "误用 that。", GrammarCategory.NounClause, {
    "That": "That he said it is not true.",
    "Which": "Which one he said is not true.",
    "Whether": "Whether what he said is true is unknown."
  }),
  createAdvancedQuestion("199", "I'm looking forward to ____ from you.", ["hear", "hearing", "heard", "to hear"], "hearing", "look forward to 后接动名词。", "I look forward to seeing you.", "误用 hear。", GrammarCategory.NonFiniteVerbs, {
    "hear": "I hope to hear from you.",
    "heard": "I have heard from you.",
    "to hear": "It is nice to hear from you."
  }),
  createAdvancedQuestion("200", "____, he is very wise.", ["Child as he is", "As he is a child", "Child although he is", "A child as he is"], "Child as he is", "as 引导让步状语从句倒装。", "Young as he is, he is wise.", "误用 A child as he is。", GrammarCategory.AdverbialClause, {
    "As he is a child": "As he is a child, he is very wise.",
    "Child although he is": "Although he is a child, he is very wise.",
    "A child as he is": "A child as he is, he needs guidance."
  }),
  createAdvancedQuestion("201", "____ he will come is still a question.", ["Whether", "If", "That", "Which"], "Whether", "Whether 引导主语从句。", "Whether he is right is unknown.", "误用 If (If 引导主语从句不能位于句首)。", GrammarCategory.NounClause, {
    "If": "I don't know if he will come.",
    "That": "That he will come is certain.",
    "Which": "Which one he will choose is a question."
  }),
  createAdvancedQuestion("202", "I'd rather you ____ here tomorrow.", ["stay", "stayed", "will stay", "should stay"], "stayed", "would rather 后接从句用虚拟语气表示将来。", "I'd rather you came tomorrow.", "误用 stay。", GrammarCategory.Tense, {
    "stay": "Please stay here tomorrow.",
    "will stay": "I hope you will stay here tomorrow.",
    "should stay": "It is suggested that you should stay here tomorrow."
  }),
  createAdvancedQuestion("203", "The idea ____ we should go for a picnic is great.", ["that", "which", "what", "whether"], "that", "that 引导同位语从句。", "The fact that he is late is true.", "误用 which。", GrammarCategory.NounClause, {
    "which": "The idea which he suggested is great.",
    "what": "I don't know what the idea is.",
    "whether": "The idea whether we should go is being discussed."
  }),
  createAdvancedQuestion("204", "____ the homework, he went to play football.", ["Finished", "Having finished", "To finish", "Finish"], "Having finished", "现在分词完成式表示动作发生在前。", "Having done the work, he left.", "误用 Finished。", GrammarCategory.NonFiniteVerbs, {
    "Finished": "The homework finished, he went to play football.",
    "To finish": "To finish the homework, he stayed at home.",
    "Finish": "Finish the homework and then play football."
  }),
  createAdvancedQuestion("205", "It is vital that the rules ____ followed.", ["are", "be", "were", "will be"], "be", "It is vital that... 虚拟语气用 be 原形。", "It is essential that he be informed.", "误用 are。", GrammarCategory.NounClause, {
    "are": "The rules are followed by everyone.",
    "were": "The rules were followed in the past.",
    "will be": "The rules will be followed in the future."
  }),
  createAdvancedQuestion("206", "The faster you walk, ____ you will get there.", ["the sooner", "sooner", "the soonest", "soon"], "the sooner", "the + 比较级, the + 比较级。", "The more you read, the more you learn.", "误用 sooner。", GrammarCategory.Comparison, {
    "sooner": "You will get there sooner than expected.",
    "the soonest": "He arrived the soonest of all.",
    "soon": "You will get there soon."
  }),
  createAdvancedQuestion("207", "I wonder ____ he has finished the work.", ["if", "whether", "that", "what"], "whether", "wonder 后接 whether/if 引导宾语从句。", "I wonder whether it is true.", "误用 that。", GrammarCategory.NounClause, {
    "if": "I wonder if he has finished the work.",
    "that": "I know that he has finished the work.",
    "what": "I wonder what he has finished."
  }),
  createAdvancedQuestion("208", "____ by the news, she burst into tears.", ["Shocking", "Shocked", "To shock", "Shock"], "Shocked", "过去分词作状语表示被动。", "Shocked by the accident, he was speechless.", "误用 Shocking。", GrammarCategory.NonFiniteVerbs, {
    "Shocking": "The news was shocking, so she cried.",
    "To shock": "To shock her, he told the bad news.",
    "Shock": "Don't shock her with the news."
  }),
  createAdvancedQuestion("209", "He was so tired ____ he couldn't walk any further.", ["that", "as", "which", "than"], "that", "so...that... 引导结果状语从句。", "He was so hungry that he ate everything.", "误用 as。", GrammarCategory.AdverbialClause, {
    "as": "He was as tired as a dog.",
    "which": "He was tired, which was obvious.",
    "than": "He was more tired than I thought."
  }),
  createAdvancedQuestion("210", "____ you are here, you might as well help me.", ["Since", "Though", "Unless", "Until"], "Since", "Since 引导原因状语从句，表示'既然'。", "Since you are late, you must apologize.", "误用 Though。", GrammarCategory.AdverbialClause, {
    "Though": "Though you are here, you can't help me.",
    "Unless": "Unless you are here, I can't finish it.",
    "Until": "Until you are here, I will wait."
  }),
  createAdvancedQuestion("211", "The reason ____ he was late was that he missed the bus.", ["why", "because", "that", "which"], "why", "reason 后接定语从句用 why。", "This is the reason why I'm late.", "误用 because。", GrammarCategory.RelativeClause, {
    "because": "He was late because he missed the bus.",
    "that": "The reason that he gave was true.",
    "which": "The reason which he gave was true."
  }),
  createAdvancedQuestion("212", "I'll give the book to ____ wants it.", ["who", "whoever", "whomever", "anyone"], "whoever", "whoever 引导名词性从句作主语。", "Whoever wants it can have it.", "误用 who。", GrammarCategory.NounClause, {
    "who": "I know who wants the book.",
    "whomever": "I'll give the book to whomever you like.",
    "anyone": "I'll give the book to anyone who wants it."
  }),
  createAdvancedQuestion("213", "____ from the hill, the city looks like a garden.", ["Seen", "Seeing", "To see", "See"], "Seen", "过去分词作状语表示被动。", "Seen from space, the earth is blue.", "误用 Seeing。", GrammarCategory.NonFiniteVerbs, {
    "Seeing": "Seeing the city from the hill, he was happy.",
    "To see": "To see the city from the hill, you must climb up.",
    "See": "See the city from the hill and you will like it."
  }),
  createAdvancedQuestion("214", "It's high time that we ____ something to stop pollution.", ["do", "did", "will do", "should do"], "did", "It's high time that... 结构用过去式。", "It's time we left.", "误用 do。", GrammarCategory.Tense, {
    "do": "We must do something to stop pollution.",
    "will do": "I hope we will do something soon.",
    "should do": "It's high time that we should do something."
  }),
  createAdvancedQuestion("215", "He is the only person ____ can solve the problem.", ["who", "that", "which", "whom"], "that", "先行词被 the only 修饰用 that。", "He is the only one that knows.", "误用 who。", GrammarCategory.RelativeClause, {
    "who": "He is the person who can solve it.",
    "which": "This is the thing which can solve it.",
    "whom": "He is the person whom you can ask."
  }),
  createAdvancedQuestion("216", "____ he said is very important.", ["What", "That", "Which", "Whether"], "What", "What 引导主语从句作宾语。", "What I want is this.", "误用 that。", GrammarCategory.NounClause, {
    "That": "That he said it is important.",
    "Which": "Which one he said is important.",
    "Whether": "Whether what he said is true is important."
  }),
  createAdvancedQuestion("217", "I'm looking forward to ____ from you soon.", ["hear", "hearing", "heard", "to hear"], "hearing", "look forward to 后接动名词。", "I look forward to seeing you.", "误用 hear。", GrammarCategory.NonFiniteVerbs, {
    "hear": "I hope to hear from you.",
    "heard": "I have heard from you.",
    "to hear": "It is nice to hear from you."
  }),
  createAdvancedQuestion("218", "____, he is very active.", ["Old as he is", "As he is old", "Old although he is", "An old as he is"], "Old as he is", "as 引导让步状语从句倒装。", "Young as he is, he is wise.", "误用 As he is old。", GrammarCategory.AdverbialClause, {
    "As he is old": "As he is old, he is very active.",
    "Old although he is": "Although he is old, he is active.",
    "An old as he is": "An old man as he is, he is active."
  }),
  createAdvancedQuestion("219", "The doctor suggested that he ____ a rest.", ["take", "takes", "took", "will take"], "take", "suggest 表示建议用虚拟语气。", "I suggest that you be careful.", "误用 takes。", GrammarCategory.NounClause, {
    "takes": "He takes a rest every day.",
    "took": "He took a rest yesterday.",
    "will take": "He will take a rest soon."
  }),
  createAdvancedQuestion("220", "He has two sons, both of ____ are doctors.", ["who", "whom", "them", "which"], "whom", "非限制性定语从句介词后用 whom。", "He has many friends, some of whom are teachers.", "误用 them。", GrammarCategory.RelativeClause, {
    "who": "He has a son who is a doctor.",
    "them": "He has two sons. Both of them are doctors.",
    "which": "He has two cars, both of which are new."
  }),
  createAdvancedQuestion("221", "Unless ____ to, he won't say a word.", ["spoken", "speaking", "to speak", "speak"], "spoken", "状语从句省略表示被动。", "Unless told, he won't know.", "误用 speaking。", GrammarCategory.AdverbialClause, {
    "speaking": "Speaking to him, she felt happy.",
    "to speak": "To speak to him, she went there.",
    "speak": "Please speak to him."
  }),
  createAdvancedQuestion("222", "The manager insisted that the work ____ finished before Friday.", ["be", "is", "was", "will be"], "be", "insist 表示要求用虚拟语气。", "He insisted that we go.", "误用 is。", GrammarCategory.NounClause, {
    "is": "The work is finished now.",
    "was": "The work was finished yesterday.",
    "will be": "The work will be finished soon."
  }),
  createAdvancedQuestion("223", "____ the project, they had a celebration.", ["Completed", "Having completed", "To complete", "Complete"], "Having completed", "现在分词完成式表示动作发生在前。", "Having finished the work, they left.", "误用 Completed。", GrammarCategory.NonFiniteVerbs, {
    "Completed": "The project completed, they had a celebration.",
    "To complete": "To complete the project, they worked hard.",
    "Complete": "Complete the project and then celebrate."
  }),
  createAdvancedQuestion("224", "This is the very book ____ I have been looking for.", ["that", "which", "who", "what"], "that", "先行词被 the very 修饰用 that。", "This is the very house that I bought.", "误用 which。", GrammarCategory.RelativeClause, {
    "which": "This is the book which I bought.",
    "who": "He is the person who wrote the book.",
    "what": "I don't know what book you want."
  }),
  createAdvancedQuestion("225", "He walked as if he ____ drunk.", ["is", "was", "were", "has been"], "were", "as if 引导虚拟语气。", "He talks as if he knew.", "误用 is。", GrammarCategory.AdverbialClause, {
    "is": "He is drunk.",
    "was": "He was drunk yesterday.",
    "has been": "He has been drunk for hours."
  }),
  createAdvancedQuestion("226", "I'll never forget the days ____ we spent together.", ["when", "which", "where", "what"], "which", "定语从句中作宾语用 which。", "This is the day which I will remember.", "误用 when。", GrammarCategory.RelativeClause, {
    "when": "I'll never forget the days when we were together.",
    "where": "This is the place where we spent our days.",
    "what": "I don't know what days you mean."
  }),
  createAdvancedQuestion("227", "____ no one to help him, he had to do it alone.", ["There being", "It being", "There was", "Because there was"], "There being", "独立主格结构。", "There being nothing to do, we left.", "误用 There was。", GrammarCategory.AbsoluteConstruction, {
    "It being": "It being late, he had to do it alone.",
    "There was": "There was no one to help him, so he did it alone.",
    "Because there was": "Because there was no one to help him, he did it alone."
  }),
  createAdvancedQuestion("228", "It is high time that the government ____ measures to stop pollution.", ["takes", "took", "will take", "should take"], "took", "It is high time that... 结构用过去式。", "It's time you went home.", "误用 takes。", GrammarCategory.Tense, {
    "takes": "The government takes measures every year.",
    "will take": "I hope the government will take measures.",
    "should take": "It is high time that the government should take measures."
  }),
  createAdvancedQuestion("229", "The question ____ we should go there has not been decided.", ["whether", "if", "that", "which"], "whether", "引导同位语从句用 whether。", "The question whether he will come is key.", "误用 if。", GrammarCategory.NounClause, {
    "if": "I don't know if we should go there.",
    "that": "The fact that we should go there is clear.",
    "which": "The question which he asked is important."
  }),
  createAdvancedQuestion("230", "____ for the help of the teacher, I would have failed.", ["But", "Except", "Besides", "But for"], "But for", "But for 引导虚拟语气。", "But for the map, we would have been lost.", "误用 But。", GrammarCategory.Conjunctions, {
    "But": "I tried, but I failed.",
    "Except": "Everyone helped except for the teacher.",
    "Besides": "Besides the teacher's help, I also need yours."
  }),
  createAdvancedQuestion("231", "The city ____ I visited last year is very beautiful.", ["where", "which", "when", "what"], "which", "定语从句中作宾语用 which。", "The city which I like most is here.", "误用 where。", GrammarCategory.RelativeClause, {
    "where": "The city where I lived last year is beautiful.",
    "when": "That was the time when I visited the city.",
    "what": "I don't know what city you visited."
  }),
  createAdvancedQuestion("232", "____ his age, he is very active.", ["Considering", "Considered", "To consider", "Consider"], "Considering", "Considering 作介词表示考虑到。", "Considering the price, it is good.", "误用 Considered。", GrammarCategory.NonFiniteVerbs, {
    "Considered": "He is considered to be active.",
    "To consider": "To consider his age, you must be patient.",
    "Consider": "Consider his age before you judge."
  }),
  createAdvancedQuestion("233", "I don't think it is a good idea, ____?", ["do I", "don't I", "is it", "isn't it"], "is it", "否定转移的反意疑问句。", "I don't think he is right, is he?", "误用 do I。", GrammarCategory.Tense, {
    "do I": "I don't think so, do I?",
    "don't I": "I think it is a good idea, don't I?",
    "isn't it": "It is a good idea, isn't it?"
  }),
  createAdvancedQuestion("234", "No sooner ____ the house than it began to rain.", ["he had entered", "had he entered", "did he enter", "he entered"], "had he entered", "No sooner...than... 倒装结构。", "No sooner had he left than it rained.", "误用 did he enter。", GrammarCategory.AdverbialClause, {
    "he had entered": "He had no sooner entered the house than it began to rain.",
    "did he enter": "No sooner did he enter the house than it began to rain.",
    "he entered": "He entered the house and it began to rain."
  }),
  createAdvancedQuestion("235", "The reason ____ he was absent was that he was ill.", ["why", "because", "that", "which"], "why", "reason 后接定语从句用 why。", "That is the reason why I'm here.", "误用 because。", GrammarCategory.RelativeClause, {
    "because": "He was absent because he was ill.",
    "that": "The reason that he gave was that he was ill.",
    "which": "The reason which he gave was that he was ill."
  }),
  createAdvancedQuestion("236", "____ you are here, you might as well stay.", ["Now that", "So that", "In order that", "Even if"], "Now that", "Now that 引导原因状语从句。", "Now that you are ready, let's go.", "误用 So that。", GrammarCategory.AdverbialClause, {
    "So that": "Stay here so that you can help.",
    "In order that": "In order that you may stay, I will help.",
    "Even if": "Even if you are here, you can't stay."
  }),
  createAdvancedQuestion("237", "The teacher, ____ with the students, is going to the museum.", ["along", "as well", "together", "as well as"], "together", "together with 不影响主语的数。", "The teacher, with his students, is coming.", "误用 are。", GrammarCategory.Tense, {
    "along": "The teacher came along with the students.",
    "as well": "The teacher is going, and the students as well.",
    "as well as": "The teacher as well as the students is going."
  }),
  createAdvancedQuestion("238", "I wish I ____ to the party last night.", ["went", "had gone", "would go", "have gone"], "had gone", "wish 后接过去虚拟用过去完成时。", "I wish I had seen it.", "误用 went。", GrammarCategory.Tense, {
    "went": "I went to the party last night.",
    "would go": "I wish I would go to the party tomorrow.",
    "have gone": "I have gone to the party many times."
  }),
  createAdvancedQuestion("239", "The boy ____ leg was broken was taken to the hospital.", ["who", "whom", "whose", "which"], "whose", "whose 引导定语从句表示所属。", "The boy whose bike was stolen is here.", "误用 who。", GrammarCategory.RelativeClause, {
    "who": "The boy who broke his leg was taken to the hospital.",
    "whom": "The boy whom you saw was taken to the hospital.",
    "which": "The leg which was broken was taken to the hospital."
  }),
  createAdvancedQuestion("240", "____ by the teacher, the student felt very happy.", ["Praising", "Praised", "To praise", "Praise"], "Praised", "过去分词作状语表示被动。", "Praised by his parents, he felt happy.", "误用 Praising。", GrammarCategory.NonFiniteVerbs, {
    "Praising": "Praising the student, the teacher felt happy.",
    "To praise": "To praise the student, the teacher gave a gift.",
    "Praise": "Praise the student and he will work harder."
  }),
  createAdvancedQuestion("241", "It is the first time that I ____ this film.", ["see", "saw", "have seen", "had seen"], "have seen", "It is the first time that... 结构用现在完成时。", "It is the second time that he has been late.", "误用 saw。", GrammarCategory.Tense, {
    "see": "I see this film every year.",
    "saw": "I saw this film yesterday.",
    "had seen": "I had seen this film before you told me."
  }),
  createAdvancedQuestion("242", "____ you go, I will follow you.", ["Wherever", "However", "Whichever", "Whatever"], "Wherever", "Wherever 引导地点状语从句。", "Wherever you are, I'll find you.", "误用 However。", GrammarCategory.AdverbialClause, {
    "However": "However you go, I will follow you.",
    "Whichever": "Whichever way you go, I will follow you.",
    "Whatever": "Whatever you do, I will follow you."
  }),
  createAdvancedQuestion("243", "I'd rather you ____ anything about it.", ["don't say", "didn't say", "not say", "won't say"], "didn't say", "would rather 后接从句用虚拟语气。", "I'd rather you didn't tell him.", "误用 don't say。", GrammarCategory.Tense, {
    "don't say": "Please don't say anything.",
    "not say": "I suggest you not say anything.",
    "won't say": "I hope you won't say anything."
  }),
  createAdvancedQuestion("244", "The news ____ our team won the game is true.", ["that", "which", "what", "whether"], "that", "that 引导同位语从句。", "The fact that he is honest is clear.", "误用 which。", GrammarCategory.NounClause, {
    "which": "The news which he told me is true.",
    "what": "I don't know what the news is.",
    "whether": "The news whether we won is still unknown."
  }),
  createAdvancedQuestion("245", "____ the project, they had a celebration.", ["Completed", "Having completed", "To complete", "Complete"], "Having completed", "现在分词完成式表示主动且发生在前。", "Having finished the work, they left.", "误用 Completed。", GrammarCategory.NonFiniteVerbs, {
    "Completed": "The project completed, they had a celebration.",
    "To complete": "To complete the project, they worked hard.",
    "Complete": "Complete the project and then celebrate."
  }),
  createAdvancedQuestion("246", "It is important that he ____ the meeting.", ["attends", "attend", "attended", "will attend"], "attend", "It is important that... 虚拟语气用原形。", "It is vital that he be there.", "误用 attends。", GrammarCategory.NounClause, {
    "attends": "He attends the meeting every week.",
    "attended": "He attended the meeting yesterday.",
    "will attend": "He will attend the meeting tomorrow."
  }),
  createAdvancedQuestion("247", "The more you practice, ____ you will be.", ["the better", "better", "the best", "good"], "the better", "the + 比较级, the + 比较级。", "The more you read, the more you know.", "误用 better。", GrammarCategory.Comparison, {
    "better": "You will be better than before.",
    "the best": "You will be the best student.",
    "good": "You are a good student."
  }),
  createAdvancedQuestion("248", "I don't know ____ he is coming or not.", ["if", "whether", "that", "what"], "whether", "whether...or not 固定搭配。", "I wonder whether it is true.", "误用 if。", GrammarCategory.NounClause, {
    "if": "I don't know if he is coming.",
    "that": "I know that he is coming.",
    "what": "I don't know what he is doing."
  }),
  createAdvancedQuestion("249", "____ by the dog, the cat ran away.", ["Frightening", "Frightened", "To frighten", "Frighten"], "Frightened", "过去分词作状语表示被动。", "Frightened by the noise, the bird flew away.", "误用 Frightening。", GrammarCategory.NonFiniteVerbs, {
    "Frightening": "The dog was frightening, so the cat ran away.",
    "To frighten": "To frighten the cat, the dog barked.",
    "Frighten": "Don't frighten the cat."
  }),
  createAdvancedQuestion("250", "He ran so fast ____ he won the race.", ["that", "as", "which", "than"], "that", "so...that... 引导结果状语从句。", "He was so tired that he fell asleep.", "误用 as。", GrammarCategory.AdverbialClause, {
    "as": "He ran as fast as he could.",
    "which": "He ran fast, which helped him win.",
    "than": "He ran faster than I expected."
  }),
  createAdvancedQuestion("251", "____ you are tired, you should take a rest.", ["Since", "Though", "Unless", "Until"], "Since", "Since 引导原因状语从句，表示'既然'。", "Since you are here, let's start.", "误用 Though。", GrammarCategory.AdverbialClause, {
    "Though": "Though you are tired, you must finish it.",
    "Unless": "Unless you are tired, don't stop.",
    "Until": "Until you are tired, keep working."
  }),
  createAdvancedQuestion("252", "The reason ____ he failed was that he didn't study.", ["why", "because", "that", "which"], "why", "reason 后接定语从句用 why。", "That is the reason why I'm late.", "误用 because。", GrammarCategory.RelativeClause, {
    "because": "He failed because he didn't study.",
    "that": "The reason that he gave was false.",
    "which": "The reason which he gave was false."
  }),
  createAdvancedQuestion("253", "I'll give the prize to ____ wins the race.", ["who", "whoever", "whomever", "anyone"], "whoever", "whoever 引导名词性从句作主语。", "Whoever comes first wins.", "误用 who。", GrammarCategory.NounClause, {
    "who": "I know who wins the race.",
    "whomever": "I'll give the prize to whomever you choose.",
    "anyone": "I'll give the prize to anyone who wins."
  }),
  createAdvancedQuestion("254", "____ from the top of the tower, the people look like ants.", ["Seen", "Seeing", "To see", "See"], "Seen", "过去分词作状语表示被动。", "Seen from the air, the city is beautiful.", "误用 Seeing。", GrammarCategory.NonFiniteVerbs, {
    "Seeing": "Seeing the people from the tower, he was amazed.",
    "To see": "To see the people from the tower is interesting.",
    "See": "See the people from the tower and you will be amazed."
  }),
  createAdvancedQuestion("255", "It's high time that we ____ something about it.", ["do", "did", "will do", "should do"], "did", "It's high time that... 结构用过去式。", "It's time we started.", "误用 do。", GrammarCategory.Tense, {
    "do": "We must do something.",
    "will do": "I hope we will do something.",
    "should do": "It's high time that we should do something."
  }),
  createAdvancedQuestion("256", "He is the only man ____ I can trust.", ["who", "that", "which", "whom"], "that", "先行词被 the only 修饰用 that。", "He is the only one that knows.", "误用 who。", GrammarCategory.RelativeClause, {
    "who": "He is the man who I can trust.",
    "which": "This is the thing which I can trust.",
    "whom": "He is the man whom I can trust."
  }),
  createAdvancedQuestion("257", "____ he said is not true.", ["What", "That", "Which", "Whether"], "What", "What 引导主语从句作宾语。", "What I need is help.", "误用 that。", GrammarCategory.NounClause, {
    "That": "That he said it is not true.",
    "Which": "Which one he said is not true.",
    "Whether": "Whether what he said is true is unknown."
  }),
  createAdvancedQuestion("258", "I'm looking forward to ____ from you.", ["hear", "hearing", "heard", "to hear"], "hearing", "look forward to 后接动名词。", "I look forward to seeing you.", "误用 hear。", GrammarCategory.NonFiniteVerbs, {
    "hear": "I hope to hear from you.",
    "heard": "I have heard from you.",
    "to hear": "It is nice to hear from you."
  }),
  createAdvancedQuestion("259", "____, he is very wise.", ["Child as he is", "As he is a child", "Child although he is", "A child as he is"], "Child as he is", "as 引导让步状语从句倒装。", "Young as he is, he is wise.", "误用 A child as he is。", GrammarCategory.AdverbialClause, {
    "As he is a child": "As he is a child, he is very wise.",
    "Child although he is": "Although he is a child, he is very wise.",
    "A child as he is": "A child as he is, he needs guidance."
  }),
  createAdvancedQuestion("260", "The teacher suggested that we ____ more practice.", ["have", "has", "had", "will have"], "have", "suggest 表示建议用虚拟语气。", "I suggest that you be careful.", "误用 has。", GrammarCategory.NounClause, {
    "has": "He has more practice every day.",
    "had": "He had more practice yesterday.",
    "will have": "He will have more practice soon."
  }),
  createAdvancedQuestion("261", "He has two brothers, both of ____ are students.", ["who", "whom", "them", "which"], "whom", "非限制性定语从句介词后用 whom。", "He has many friends, some of whom are teachers.", "误用 them。", GrammarCategory.RelativeClause, {
    "who": "He has a brother who is a student.",
    "them": "He has two brothers. Both of them are students.",
    "which": "He has two cars, both of which are new."
  }),
  createAdvancedQuestion("262", "Unless ____, he won't go.", ["invited", "inviting", "to invite", "invite"], "invited", "状语从句省略表示被动。", "Unless told, he won't know.", "误用 inviting。", GrammarCategory.AdverbialClause, {
    "inviting": "Inviting him, she felt happy.",
    "to invite": "To invite him, she wrote a letter.",
    "invite": "Please invite him."
  }),
  createAdvancedQuestion("263", "The manager insisted that the work ____ at once.", ["be done", "is done", "will be done", "done"], "be done", "insist 表示要求用虚拟语气。", "He insisted that we go.", "误用 is done。", GrammarCategory.NounClause, {
    "is done": "The work is done every day.",
    "will be done": "The work will be done tomorrow.",
    "done": "The work was done yesterday."
  }),
  createAdvancedQuestion("264", "____ the film, he went to bed.", ["Seen", "Having seen", "To see", "See"], "Having seen", "现在分词完成式表示主动且发生在前。", "Having finished the book, I returned it.", "误用 Seen。", GrammarCategory.NonFiniteVerbs, {
    "Seen": "The film seen, he went to bed.",
    "To see": "To see the film, he went to the cinema.",
    "See": "See the film and you will like it."
  }),
  createAdvancedQuestion("265", "This is the very house ____ I lived.", ["that", "where", "which", "when"], "where", "先行词是地点且在从句中作状语用 where。", "This is the house where I was born.", "误用 that。", GrammarCategory.RelativeClause, {
    "that": "This is the very house that I bought.",
    "which": "This is the house which I lived in.",
    "when": "That was the time when I lived there."
  }),
  createAdvancedQuestion("266", "He looks as if he ____ tired.", ["is", "was", "were", "has been"], "were", "as if 引导虚拟语气。", "He talks as if he knew.", "误用 is。", GrammarCategory.AdverbialClause, {
    "is": "He is tired.",
    "was": "He was tired yesterday.",
    "has been": "He has been tired for hours."
  }),
  createAdvancedQuestion("267", "I'll never forget the day ____ we first met.", ["when", "which", "where", "what"], "when", "定语从句中作状语用 when。", "This is the day when I was born.", "误用 which。", GrammarCategory.RelativeClause, {
    "which": "I'll never forget the day which we spent together.",
    "where": "This is the place where we first met.",
    "what": "I don't know what day it is."
  }),
  createAdvancedQuestion("268", "____ no one there, he had to wait.", ["There being", "It being", "There was", "Because there was"], "There being", "独立主格结构。", "There being nothing to do, we left.", "误用 There was。", GrammarCategory.AbsoluteConstruction, {
    "It being": "It being late, he had to wait.",
    "There was": "There was no one there, so he had to wait.",
    "Because there was": "Because there was no one there, he had to wait."
  }),
  createAdvancedQuestion("269", "It is high time that you ____ your homework.", ["do", "did", "will do", "should do"], "did", "It is high time that... 结构用过去式。", "It's time you went home.", "误用 do。", GrammarCategory.Tense, {
    "do": "You must do your homework.",
    "will do": "I hope you will do your homework.",
    "should do": "It is high time that you should do your homework."
  }),
  createAdvancedQuestion("270", "The question ____ he is honest is important.", ["whether", "if", "that", "which"], "whether", "引导同位语从句用 whether。", "The question whether it is true is key.", "误用 if。", GrammarCategory.NounClause, {
    "if": "I don't know if he is honest.",
    "that": "The fact that he is honest is important.",
    "which": "The question which he asked is important."
  }),
  createAdvancedQuestion("271", "____ for your advice, I would have made a mistake.", ["But", "Except", "Besides", "But for"], "But for", "But for 引导虚拟语气。", "But for the map, we would have been lost.", "误用 But。", GrammarCategory.Conjunctions, {
    "But": "I tried, but I failed.",
    "Except": "Everyone agreed except for you.",
    "Besides": "Besides your advice, I also need his help."
  }),
  createAdvancedQuestion("272", "The place ____ I visited last year is very beautiful.", ["where", "which", "when", "what"], "which", "定语从句中作宾语用 which。", "The place which I like most is here.", "误用 where。", GrammarCategory.RelativeClause, {
    "where": "The place where I lived last year is beautiful.",
    "when": "That was the time when I visited the place.",
    "what": "I don't know what place you visited."
  }),
  createAdvancedQuestion("273", "____ the circumstances, he did a good job.", ["Considering", "Considered", "To consider", "Consider"], "Considering", "Considering 作介词表示考虑到。", "Considering the price, it is good.", "误用 Considered。", GrammarCategory.NonFiniteVerbs, {
    "Considered": "He is considered to have done a good job.",
    "To consider": "To consider the circumstances, you must be fair.",
    "Consider": "Consider the circumstances before you judge."
  }),
  createAdvancedQuestion("274", "I don't think he will come, ____?", ["do I", "don't I", "will he", "won't he"], "will he", "否定转移的反意疑问句。", "I don't think he is right, is he?", "误用 do I。", GrammarCategory.Tense, {
    "do I": "I don't think so, do I?",
    "don't I": "I think he will come, don't I?",
    "won't he": "He will come, won't he?"
  }),
  createAdvancedQuestion("275", "No sooner ____ the game started than it began to rain.", ["had", "did", "was", "has"], "had", "No sooner...than... 倒装结构。", "No sooner had he left than it rained.", "误用 did。", GrammarCategory.AdverbialClause, {
    "did": "No sooner did the game start than it began to rain.",
    "was": "The game was starting when it began to rain.",
    "has": "The game has just started."
  }),
  createAdvancedQuestion("276", "The reason ____ he was absent was that he was ill.", ["why", "because", "that", "which"], "why", "reason 后接定语从句用 why。", "That is the reason why I'm here.", "误用 because。", GrammarCategory.RelativeClause, {
    "because": "He was absent because he was ill.",
    "that": "The reason that he gave was that he was ill.",
    "which": "The reason which he gave was that he was ill."
  }),
  createAdvancedQuestion("277", "____ you are here, you might as well stay.", ["Now that", "So that", "In order that", "Even if"], "Now that", "Now that 引导原因状语从句。", "Now that you are ready, let's go.", "误用 So that。", GrammarCategory.AdverbialClause, {
    "So that": "Stay here so that you can help.",
    "In order that": "In order that you may stay, I will help.",
    "Even if": "Even if you are here, you can't stay."
  }),
  createAdvancedQuestion("278", "The teacher, together with his students, ____ going to the park.", ["is", "are", "was", "were"], "is", "together with 不影响主语的数。", "The teacher, with his students, is coming.", "误用 are。", GrammarCategory.Tense, {
    "are": "The teacher and his students are going to the park.",
    "was": "The teacher was going to the park.",
    "were": "The students were going to the park."
  }),
  createAdvancedQuestion("279", "I wish I ____ the book yesterday.", ["read", "had read", "would read", "have read"], "had read", "wish 后接过去虚拟用过去完成时。", "I wish I had seen it.", "误用 read。", GrammarCategory.Tense, {
    "read": "I read the book yesterday.",
    "would read": "I wish I would read the book tomorrow.",
    "have read": "I have read the book many times."
  }),
  createAdvancedQuestion("280", "The man ____ car was stolen is my friend.", ["who", "whom", "whose", "which"], "whose", "whose 引导定语从句表示所属。", "The boy whose bike was stolen is here.", "误用 who。", GrammarCategory.RelativeClause, {
    "who": "The man who stole the car is my friend.",
    "whom": "The man whom you saw is my friend.",
    "which": "The car which was stolen is mine."
  }),
  createAdvancedQuestion("281", "____ by the teacher, the student worked harder.", ["Praising", "Praised", "To praise", "Praise"], "Praised", "过去分词作状语表示被动。", "Praised by his parents, he felt happy.", "误用 Praising。", GrammarCategory.NonFiniteVerbs, {
    "Praising": "Praising the student, the teacher felt happy.",
    "To praise": "To praise the student, the teacher gave a gift.",
    "Praise": "Praise the student and he will work harder."
  }),
  createAdvancedQuestion("282", "It is the first time that I ____ this book.", ["read", "readed", "have read", "had read"], "have read", "It is the first time that... 结构用现在完成时。", "It is the second time that he has been late.", "误用 read。", GrammarCategory.Tense, {
    "read": "I read this book every year.",
    "readed": "I read this book yesterday. (Incorrect form)",
    "had read": "I had read this book before you told me."
  }),
  createAdvancedQuestion("283", "____ you go, I will follow you.", ["Wherever", "However", "Whichever", "Whatever"], "Wherever", "Wherever 引导地点状语从句。", "Wherever you are, I'll find you.", "误用 However。", GrammarCategory.AdverbialClause, {
    "However": "However you go, I will follow you.",
    "Whichever": "Whichever way you go, I will follow you.",
    "Whatever": "Whatever you do, I will follow you."
  }),
  createAdvancedQuestion("284", "I'd rather you ____ anything about it.", ["don't say", "didn't say", "not say", "won't say"], "didn't say", "would rather 后接从句用虚拟语气。", "I'd rather you didn't tell him.", "误用 don't say。", GrammarCategory.Tense, {
    "don't say": "Please don't say anything.",
    "not say": "I suggest you not say anything.",
    "won't say": "I hope you won't say anything."
  }),
  createAdvancedQuestion("285", "The news ____ our team won the game is true.", ["that", "which", "what", "whether"], "that", "that 引导同位语从句。", "The fact that he is honest is clear.", "误用 which。", GrammarCategory.NounClause, {
    "which": "The news which he told me is true.",
    "what": "I don't know what the news is.",
    "whether": "The news whether we won is still unknown."
  }),
  createAdvancedQuestion("286", "____ the project, they had a celebration.", ["Completed", "Having completed", "To complete", "Complete"], "Having completed", "现在分词完成式表示主动且发生在前。", "Having finished the work, they left.", "误用 Completed。", GrammarCategory.NonFiniteVerbs, {
    "Completed": "The project completed, they had a celebration.",
    "To complete": "To complete the project, they worked hard.",
    "Complete": "Complete the project and then celebrate."
  }),
  createAdvancedQuestion("287", "It is important that he ____ the meeting.", ["attends", "attend", "attended", "will attend"], "attend", "It is important that... 虚拟语气用原形。", "It is vital that he be there.", "误用 attends。", GrammarCategory.NounClause, {
    "attends": "He attends the meeting every week.",
    "attended": "He attended the meeting yesterday.",
    "will attend": "He will attend the meeting tomorrow."
  }),
  createAdvancedQuestion("288", "The more you practice, ____ you will be.", ["the better", "better", "the best", "good"], "the better", "the + 比较级, the + 比较级。", "The more you read, the more you know.", "误用 better。", GrammarCategory.Comparison, {
    "better": "You will be better than before.",
    "the best": "You will be the best student.",
    "good": "You are a good student."
  }),
  createAdvancedQuestion("289", "I don't know ____ he is coming or not.", ["if", "whether", "that", "what"], "whether", "whether...or not 固定搭配。", "I wonder whether it is true.", "误用 if。", GrammarCategory.NounClause, {
    "if": "I don't know if he is coming.",
    "that": "I know that he is coming.",
    "what": "I don't know what he is doing."
  }),
  createAdvancedQuestion("290", "____ by the dog, the cat ran away.", ["Frightening", "Frightened", "To frighten", "Frighten"], "Frightened", "过去分词作状语表示被动。", "Frightened by the noise, the bird flew away.", "误用 Frightening。", GrammarCategory.NonFiniteVerbs, {
    "Frightening": "The dog was frightening, so the cat ran away.",
    "To frighten": "To frighten the cat, the dog barked.",
    "Frighten": "Don't frighten the cat."
  }),
  createAdvancedQuestion("291", "He ran so fast ____ he won the race.", ["that", "as", "which", "than"], "that", "so...that... 引导结果状语从句。", "He was so tired that he fell asleep.", "误用 as。", GrammarCategory.AdverbialClause, {
    "as": "He ran as fast as he could.",
    "which": "He ran fast, which helped him win.",
    "than": "He ran faster than I expected."
  }),
  createAdvancedQuestion("292", "____ you are tired, you should take a rest.", ["Since", "Though", "Unless", "Until"], "Since", "Since 引导原因状语从句，表示'既然'。", "Since you are here, let's start.", "误用 Though。", GrammarCategory.AdverbialClause, {
    "Though": "Though you are tired, you must finish it.",
    "Unless": "Unless you are tired, don't stop.",
    "Until": "Until you are tired, keep working."
  }),
  createAdvancedQuestion("293", "The reason ____ he failed was that he didn't study.", ["why", "because", "that", "which"], "why", "reason 后接定语从句用 why。", "That is the reason why I'm late.", "误用 because。", GrammarCategory.RelativeClause, {
    "because": "He failed because he didn't study.",
    "that": "The reason that he gave was false.",
    "which": "The reason which he gave was false."
  }),
  createAdvancedQuestion("294", "I'll give the prize to ____ wins the race.", ["who", "whoever", "whomever", "anyone"], "whoever", "whoever 引导名词性从句作主语。", "Whoever comes first wins.", "误用 who。", GrammarCategory.NounClause, {
    "who": "I know who wins the race.",
    "whomever": "I'll give the prize to whomever you choose.",
    "anyone": "I'll give the prize to anyone who wins."
  }),
  createAdvancedQuestion("295", "____ from the top of the tower, the people look like ants.", ["Seen", "Seeing", "To see", "See"], "Seen", "过去分词作状语表示被动。", "Seen from the air, the city is beautiful.", "误用 Seeing。", GrammarCategory.NonFiniteVerbs, {
    "Seeing": "Seeing the people from the tower, he was amazed.",
    "To see": "To see the people from the tower is interesting.",
    "See": "See the people from the tower and you will be amazed."
  }),
  createAdvancedQuestion("296", "It's high time that we ____ something about it.", ["do", "did", "will do", "should do"], "did", "It's high time that... 结构用过去式。", "It's time we started.", "误用 do。", GrammarCategory.Tense, {
    "do": "We must do something.",
    "will do": "I hope we will do something.",
    "should do": "It's high time that we should do something."
  }),
  createAdvancedQuestion("297", "He is the only man ____ I can trust.", ["who", "that", "which", "whom"], "that", "先行词被 the only 修饰用 that。", "He is the only one that knows.", "误用 who。", GrammarCategory.RelativeClause, {
    "who": "He is the man who I can trust.",
    "which": "This is the thing which I can trust.",
    "whom": "He is the man whom I can trust."
  }),
  createAdvancedQuestion("298", "____ he said is not true.", ["What", "That", "Which", "Whether"], "What", "What 引导主语从句作宾语。", "What I need is help.", "误用 that。", GrammarCategory.NounClause, {
    "That": "That he said it is not true.",
    "Which": "Which one he said is not true.",
    "Whether": "Whether what he said is true is unknown."
  }),
  createAdvancedQuestion("299", "I'm looking forward to ____ from you.", ["hear", "hearing", "heard", "to hear"], "hearing", "look forward to 后接动名词。", "I look forward to seeing you.", "误用 hear。", GrammarCategory.NonFiniteVerbs, {
    "hear": "I hope to hear from you.",
    "heard": "I have heard from you.",
    "to hear": "It is nice to hear from you."
  }),
  createAdvancedQuestion("300", "____, he is very wise.", ["Child as he is", "As he is a child", "Child although he is", "A child as he is"], "Child as he is", "as 引导让步状语从句倒装。", "Young as he is, he is wise.", "误用 A child as he is。", GrammarCategory.AdverbialClause, {
    "As he is a child": "As he is a child, he is very wise.",
    "Child although he is": "Although he is a child, he is very wise.",
    "A child as he is": "A child as he is, he needs guidance."
  }),
  createAdvancedQuestion("301", "____ he will come is still a question.", ["Whether", "If", "That", "Which"], "Whether", "Whether 引导主语从句。", "Whether he is right is unknown.", "误用 If (If 引导主语从句不能位于句首)。", GrammarCategory.NounClause, {
    "If": "I don't know if he will come.",
    "That": "That he will come is certain.",
    "Which": "Which one he will choose is a question."
  }),
  createAdvancedQuestion("302", "I'd rather you ____ here tomorrow.", ["stay", "stayed", "will stay", "should stay"], "stayed", "would rather 后接从句用虚拟语气表示将来。", "I'd rather you came tomorrow.", "误用 stay。", GrammarCategory.Tense, {
    "stay": "Please stay here tomorrow.",
    "will stay": "I hope you will stay here tomorrow.",
    "should stay": "It is suggested that you should stay here tomorrow."
  }),
  createAdvancedQuestion("303", "The idea ____ we should go for a picnic is great.", ["that", "which", "what", "whether"], "that", "that 引导同位语从句。", "The fact that he is late is true.", "误用 which。", GrammarCategory.NounClause, {
    "which": "The idea which he suggested is great.",
    "what": "I don't know what the idea is.",
    "whether": "The idea whether we should go is being discussed."
  }),
  createAdvancedQuestion("304", "____ the homework, he went to play football.", ["Finished", "Having finished", "To finish", "Finish"], "Having finished", "现在分词完成式表示动作发生在前。", "Having done the work, he left.", "误用 Finished。", GrammarCategory.NonFiniteVerbs, {
    "Finished": "The homework finished, he went to play football.",
    "To finish": "To finish the homework, he stayed at home.",
    "Finish": "Finish the homework and then play football."
  }),
  createAdvancedQuestion("305", "It is vital that the rules ____ followed.", ["are", "be", "were", "will be"], "be", "It is vital that... 虚拟语气用 be 原形。", "It is essential that he be informed.", "误用 are。", GrammarCategory.NounClause, {
    "are": "The rules are followed by everyone.",
    "were": "The rules were followed in the past.",
    "will be": "The rules will be followed in the future."
  }),
  createAdvancedQuestion("306", "The faster you walk, ____ you will get there.", ["the sooner", "sooner", "the soonest", "soon"], "the sooner", "the + 比较级, the + 比较级。", "The more you read, the more you learn.", "误用 sooner。", GrammarCategory.Comparison, {
    "sooner": "You will get there sooner than expected.",
    "the soonest": "He arrived the soonest of all.",
    "soon": "You will get there soon."
  }),
  createAdvancedQuestion("307", "I wonder ____ he has finished the work.", ["if", "whether", "that", "what"], "whether", "wonder 后接 whether/if 引导宾语从句。", "I wonder whether it is true.", "误用 that。", GrammarCategory.NounClause, {
    "if": "I wonder if he has finished the work.",
    "that": "I know that he has finished the work.",
    "what": "I wonder what he has finished."
  }),
  createAdvancedQuestion("308", "____ by the news, she burst into tears.", ["Shocking", "Shocked", "To shock", "Shock"], "Shocked", "过去分词作状语表示被动。", "Shocked by the accident, he was speechless.", "误用 Shocking。", GrammarCategory.NonFiniteVerbs, {
    "Shocking": "The news was shocking, so she cried.",
    "To shock": "To shock her, he told the bad news.",
    "Shock": "Don't shock her with the news."
  }),
  createAdvancedQuestion("309", "He was so tired ____ he couldn't walk any further.", ["that", "as", "which", "than"], "that", "so...that... 引导结果状语从句。", "He was so hungry that he ate everything.", "误用 as。", GrammarCategory.AdverbialClause, {
    "as": "He was as tired as a dog.",
    "which": "He was tired, which was obvious.",
    "than": "He was more tired than I thought."
  }),
  createAdvancedQuestion("310", "____ you are here, you might as well help me.", ["Since", "Though", "Unless", "Until"], "Since", "Since 引导原因状语从句，表示'既然'。", "Since you are late, you must apologize.", "误用 Though。", GrammarCategory.AdverbialClause, {
    "Though": "Though you are here, you can't help me.",
    "Unless": "Unless you are here, I can't finish it.",
    "Until": "Until you are here, I will wait."
  }),
  createAdvancedQuestion("311", "The reason ____ he was late was that he missed the bus.", ["why", "because", "that", "which"], "why", "reason 后接定语从句用 why。", "This is the reason why I'm late.", "误用 because。", GrammarCategory.RelativeClause, {
    "because": "He was late because he missed the bus.",
    "that": "The reason that he gave was true.",
    "which": "The reason which he gave was true."
  }),
  createAdvancedQuestion("312", "I'll give the book to ____ wants it.", ["who", "whoever", "whomever", "anyone"], "whoever", "whoever 引导名词性从句作主语。", "Whoever wants it can have it.", "误用 who。", GrammarCategory.NounClause, {
    "who": "I know who wants the book.",
    "whomever": "I'll give the book to whomever you like.",
    "anyone": "I'll give the book to anyone who wants it."
  }),
  createAdvancedQuestion("313", "____ from the hill, the city looks like a garden.", ["Seen", "Seeing", "To see", "See"], "Seen", "过去分词作状语表示被动。", "Seen from space, the earth is blue.", "误用 Seeing。", GrammarCategory.NonFiniteVerbs, {
    "Seeing": "Seeing the city from the hill, he was happy.",
    "To see": "To see the city from the hill, you must climb up.",
    "See": "See the city from the hill and you will like it."
  }),
  createAdvancedQuestion("314", "It's high time that we ____ something to stop pollution.", ["do", "did", "will do", "should do"], "did", "It's high time that... 结构用过去式。", "It's time we left.", "误用 do。", GrammarCategory.Tense, {
    "do": "We must do something to stop pollution.",
    "will do": "I hope we will do something soon.",
    "should do": "It's high time that we should do something."
  }),
  createAdvancedQuestion("315", "He is the only person ____ can solve the problem.", ["who", "that", "which", "whom"], "that", "先行词被 the only 修饰用 that。", "He is the only one that knows.", "误用 who。", GrammarCategory.RelativeClause, {
    "who": "He is the person who can solve it.",
    "which": "This is the thing which can solve it.",
    "whom": "He is the person whom you can ask."
  }),
  createAdvancedQuestion("316", "____ he said is very important.", ["What", "That", "Which", "Whether"], "What", "What 引导主语从句作宾语。", "What I want is this.", "误用 that。", GrammarCategory.NounClause, {
    "That": "That he said it is important.",
    "Which": "Which one he said is important.",
    "Whether": "Whether what he said is true is important."
  }),
  createAdvancedQuestion("317", "I'm looking forward to ____ from you soon.", ["hear", "hearing", "heard", "to hear"], "hearing", "look forward to 后接动名词。", "I look forward to seeing you.", "误用 hear。", GrammarCategory.NonFiniteVerbs, {
    "hear": "I hope to hear from you.",
    "heard": "I have heard from you.",
    "to hear": "It is nice to hear from you."
  }),
  createAdvancedQuestion("318", "____, he is very active.", ["Old as he is", "As he is old", "Old although he is", "An old as he is"], "Old as he is", "as 引导让步状语从句倒装。", "Young as he is, he is wise.", "误用 As he is old。", GrammarCategory.AdverbialClause, {
    "As he is old": "As he is old, he is very active.",
    "Old although he is": "Although he is old, he is active.",
    "An old as he is": "An old man as he is, he is active."
  }),
  createAdvancedQuestion("319", "The doctor suggested that he ____ a rest.", ["take", "takes", "took", "will take"], "take", "suggest 表示建议用虚拟语气。", "I suggest that you be careful.", "误用 takes。", GrammarCategory.NounClause, {
    "takes": "He takes a rest every day.",
    "took": "He took a rest yesterday.",
    "will take": "He will take a rest soon."
  }),
  createAdvancedQuestion("320", "He has two sons, both of ____ are doctors.", ["who", "whom", "them", "which"], "whom", "非限制性定语从句介词后用 whom。", "He has many friends, some of whom are teachers.", "误用 them。", GrammarCategory.RelativeClause, {
    "who": "He has a son who is a doctor.",
    "them": "He has two sons. Both of them are doctors.",
    "which": "He has two cars, both of which are new."
  }),
  createAdvancedQuestion("321", "Unless ____ to, he won't say a word.", ["spoken", "speaking", "to speak", "speak"], "spoken", "状语从句省略表示被动。", "Unless told, he won't know.", "误用 speaking。", GrammarCategory.AdverbialClause, {
    "speaking": "Speaking to him, she felt happy.",
    "to speak": "To speak to him, she went there.",
    "speak": "Please speak to him."
  }),
  createAdvancedQuestion("322", "The manager insisted that the work ____ finished before Friday.", ["be", "is", "was", "will be"], "be", "insist 表示要求用虚拟语气。", "He insisted that we go.", "误用 is。", GrammarCategory.NounClause, {
    "is": "The work is finished now.",
    "was": "The work was finished yesterday.",
    "will be": "The work will be finished soon."
  }),
  createAdvancedQuestion("323", "____ the project, they had a celebration.", ["Completed", "Having completed", "To complete", "Complete"], "Having completed", "现在分词完成式表示动作发生在前。", "Having finished the work, they left.", "误用 Completed。", GrammarCategory.NonFiniteVerbs, {
    "Completed": "The project completed, they had a celebration.",
    "To complete": "To complete the project, they worked hard.",
    "Complete": "Complete the project and then celebrate."
  }),
  createAdvancedQuestion("324", "This is the very book ____ I have been looking for.", ["that", "which", "who", "what"], "that", "先行词被 the very 修饰用 that。", "This is the very house that I bought.", "误用 which。", GrammarCategory.RelativeClause, {
    "which": "This is the book which I bought.",
    "who": "He is the person who wrote the book.",
    "what": "I don't know what book you want."
  }),
  createAdvancedQuestion("325", "He walked as if he ____ drunk.", ["is", "was", "were", "has been"], "were", "as if 引导虚拟语气。", "He talks as if he knew.", "误用 is。", GrammarCategory.AdverbialClause, {
    "is": "He is drunk.",
    "was": "He was drunk yesterday.",
    "has been": "He has been drunk for hours."
  }),
  createAdvancedQuestion("326", "I'll never forget the days ____ we spent together.", ["when", "which", "where", "what"], "which", "定语从句中作宾语用 which。", "This is the day which I will remember.", "误用 when。", GrammarCategory.RelativeClause, {
    "when": "I'll never forget the days when we were together.",
    "where": "This is the place where we spent our days.",
    "what": "I don't know what days you mean."
  }),
  createAdvancedQuestion("327", "____ no one to help him, he had to do it alone.", ["There being", "It being", "There was", "Because there was"], "There being", "独立主格结构。", "There being nothing to do, we left.", "误用 There was。", GrammarCategory.AbsoluteConstruction, {
    "It being": "It being late, he had to do it alone.",
    "There was": "There was no one to help him, so he did it alone.",
    "Because there was": "Because there was no one to help him, he did it alone."
  }),
  createAdvancedQuestion("328", "It is high time that the government ____ measures to stop pollution.", ["takes", "took", "will take", "should take"], "took", "It is high time that... 结构用过去式。", "It's time you went home.", "误用 takes。", GrammarCategory.Tense, {
    "takes": "The government takes measures every year.",
    "will take": "I hope the government will take measures.",
    "should take": "It is high time that the government should take measures."
  }),
  createAdvancedQuestion("329", "The question ____ we should go there has not been decided.", ["whether", "if", "that", "which"], "whether", "引导同位语从句用 whether。", "The question whether he will come is key.", "误用 if。", GrammarCategory.NounClause, {
    "if": "I don't know if we should go there.",
    "that": "The fact that we should go there is clear.",
    "which": "The question which he asked is important."
  }),
  createAdvancedQuestion("330", "____ for the help of the teacher, I would have failed.", ["But", "Except", "Besides", "But for"], "But for", "But for 引导虚拟语气。", "But for the map, we would have been lost.", "误用 But。", GrammarCategory.Conjunctions, {
    "But": "I tried, but I failed.",
    "Except": "Everyone helped except for the teacher.",
    "Besides": "Besides the teacher's help, I also need yours."
  }),
  createAdvancedQuestion("331", "The city ____ I visited last year is very beautiful.", ["where", "which", "when", "what"], "which", "定语从句中作宾语用 which。", "The city which I like most is here.", "误用 where。", GrammarCategory.RelativeClause, {
    "where": "The city where I lived last year is beautiful.",
    "when": "That was the time when I visited the city.",
    "what": "I don't know what city you visited."
  }),
  createAdvancedQuestion("332", "____ his age, he is very active.", ["Considering", "Considered", "To consider", "Consider"], "Considering", "Considering 作介词表示考虑到。", "Considering the price, it is good.", "误用 Considered。", GrammarCategory.NonFiniteVerbs, {
    "Considered": "He is considered to be active.",
    "To consider": "To consider his age, you must be patient.",
    "Consider": "Consider his age before you judge."
  }),
  createAdvancedQuestion("333", "I don't think it is a good idea, ____?", ["do I", "don't I", "is it", "isn't it"], "is it", "否定转移的反意疑问句。", "I don't think he is right, is he?", "误用 do I。", GrammarCategory.Tense, {
    "do I": "I don't think so, do I?",
    "don't I": "I think it is a good idea, don't I?",
    "isn't it": "It is a good idea, isn't it?"
  }),
  createAdvancedQuestion("334", "No sooner ____ the house than it began to rain.", ["he had entered", "had he entered", "did he enter", "he entered"], "had he entered", "No sooner...than... 倒装结构。", "No sooner had he left than it rained.", "误用 did he enter。", GrammarCategory.AdverbialClause, {
    "he had entered": "He had no sooner entered the house than it began to rain.",
    "did he enter": "No sooner did he enter the house than it began to rain.",
    "he entered": "He entered the house and it began to rain."
  }),
  createAdvancedQuestion("335", "The reason ____ he was absent was that he was ill.", ["why", "because", "that", "which"], "why", "reason 后接定语从句用 why。", "That is the reason why I'm late.", "误用 because。", GrammarCategory.RelativeClause, {
    "because": "He was absent because he was ill.",
    "that": "The reason that he gave was that he was ill.",
    "which": "The reason which he gave was that he was ill."
  }),
  createAdvancedQuestion("336", "____ you are here, you might as well stay.", ["Now that", "So that", "In order that", "Even if"], "Now that", "Now that 引导原因状语从句。", "Now that you are ready, let's go.", "误用 So that。", GrammarCategory.AdverbialClause, {
    "So that": "Stay here so that you can help.",
    "In order that": "In order that you may stay, I will help.",
    "Even if": "Even if you are here, you can't stay."
  }),
  createAdvancedQuestion("337", "The teacher, ____ with the students, is going to the museum.", ["along", "as well", "together", "as well as"], "together", "together with 不影响主语的数。", "The teacher, with his students, is coming.", "误用 are。", GrammarCategory.Tense, {
    "along": "The teacher came along with the students.",
    "as well": "The teacher is going, and the students as well.",
    "as well as": "The teacher as well as the students is going."
  }),
  createAdvancedQuestion("338", "I wish I ____ to the party last night.", ["went", "had gone", "would go", "have gone"], "had gone", "wish 后接过去虚拟用过去完成时。", "I wish I had seen it.", "误用 went。", GrammarCategory.Tense, {
    "went": "I went to the party last night.",
    "would go": "I wish I would go to the party tomorrow.",
    "have gone": "I have gone to the party many times."
  }),
  createAdvancedQuestion("339", "The boy ____ leg was broken was taken to the hospital.", ["who", "whom", "whose", "which"], "whose", "whose 引导定语从句表示所属。", "The boy whose bike was stolen is here.", "误用 who。", GrammarCategory.RelativeClause, {
    "who": "The boy who broke his leg was taken to the hospital.",
    "whom": "The boy whom you saw was taken to the hospital.",
    "which": "The leg which was broken was taken to the hospital."
  }),
  createAdvancedQuestion("340", "____ by the teacher, the student felt very happy.", ["Praising", "Praised", "To praise", "Praise"], "Praised", "过去分词作状语表示被动。", "Praised by his parents, he felt happy.", "误用 Praising。", GrammarCategory.NonFiniteVerbs, {
    "Praising": "Praising the student, the teacher felt happy.",
    "To praise": "To praise the student, the teacher gave a gift.",
    "Praise": "Praise the student and he will work harder."
  }),
  createAdvancedQuestion("341", "It is the first time that I ____ this film.", ["see", "saw", "have seen", "had seen"], "have seen", "It is the first time that... 结构用现在完成时。", "It is the second time that he has been late.", "误用 saw。", GrammarCategory.Tense, {
    "see": "I see this film every year.",
    "saw": "I saw this film yesterday.",
    "had seen": "I had seen this film before you told me."
  }),
  createAdvancedQuestion("342", "____ you go, I will follow you.", ["Wherever", "However", "Whichever", "Whatever"], "Wherever", "Wherever 引导地点状语从句。", "Wherever you are, I'll find you.", "误用 However。", GrammarCategory.AdverbialClause, {
    "However": "However you go, I will follow you.",
    "Whichever": "Whichever way you go, I will follow you.",
    "Whatever": "Whatever you do, I will follow you."
  }),
  createAdvancedQuestion("343", "I'd rather you ____ anything about it.", ["don't say", "didn't say", "not say", "won't say"], "didn't say", "would rather 后接从句用虚拟语气。", "I'd rather you didn't tell him.", "误用 don't say。", GrammarCategory.Tense, {
    "don't say": "Please don't say anything.",
    "not say": "I suggest you not say anything.",
    "won't say": "I hope you won't say anything."
  }),
  createAdvancedQuestion("344", "The news ____ our team won the game is true.", ["that", "which", "what", "whether"], "that", "that 引导同位语从句。", "The fact that he is honest is clear.", "误用 which。", GrammarCategory.NounClause, {
    "which": "The news which he told me is true.",
    "what": "I don't know what the news is.",
    "whether": "The news whether we won is still unknown."
  }),
  createAdvancedQuestion("345", "____ the project, they had a celebration.", ["Completed", "Having completed", "To complete", "Complete"], "Having completed", "现在分词完成式表示主动且发生在前。", "Having finished the work, they left.", "误用 Completed。", GrammarCategory.NonFiniteVerbs, {
    "Completed": "The project completed, they had a celebration.",
    "To complete": "To complete the project, they worked hard.",
    "Complete": "Complete the project and then celebrate."
  }),
  createAdvancedQuestion("346", "It is important that he ____ the meeting.", ["attends", "attend", "attended", "will attend"], "attend", "It is important that... 虚拟语气用原形。", "It is vital that he be there.", "误用 attends。", GrammarCategory.NounClause, {
    "attends": "He attends the meeting every week.",
    "attended": "He attended the meeting yesterday.",
    "will attend": "He will attend the meeting tomorrow."
  }),
  createAdvancedQuestion("347", "The more you practice, ____ you will be.", ["the better", "better", "the best", "good"], "the better", "the + 比较级, the + 比较级。", "The more you read, the more you know.", "误用 better。", GrammarCategory.Comparison, {
    "better": "You will be better than before.",
    "the best": "You will be the best student.",
    "good": "You are a good student."
  }),
  createAdvancedQuestion("348", "I don't know ____ he is coming or not.", ["if", "whether", "that", "what"], "whether", "whether...or not 固定搭配。", "I wonder whether it is true.", "误用 if。", GrammarCategory.NounClause, {
    "if": "I don't know if he is coming.",
    "that": "I know that he is coming.",
    "what": "I don't know what he is doing."
  }),
  createAdvancedQuestion("349", "____ by the dog, the cat ran away.", ["Frightening", "Frightened", "To frighten", "Frighten"], "Frightened", "过去分词作状语表示被动。", "Frightened by the noise, the bird flew away.", "误用 Frightening。", GrammarCategory.NonFiniteVerbs, {
    "Frightening": "The dog was frightening, so the cat ran away.",
    "To frighten": "To frighten the cat, the dog barked.",
    "Frighten": "Don't frighten the cat."
  }),
  createAdvancedQuestion("350", "He ran so fast ____ he won the race.", ["that", "as", "which", "than"], "that", "so...that... 引导结果状语从句。", "He was so tired that he fell asleep.", "误用 as。", GrammarCategory.AdverbialClause, {
    "as": "He ran as fast as he could.",
    "which": "He ran fast, which helped him win.",
    "than": "He ran faster than I expected."
  }),
  createAdvancedQuestion("351", "____ you are tired, you should take a rest.", ["Since", "Though", "Unless", "Until"], "Since", "Since 引导原因状语从句，表示'既然'。", "Since you are late, you must apologize.", "误用 Though。", GrammarCategory.AdverbialClause, {
    "Though": "Though you are tired, you must finish it.",
    "Unless": "Unless you are tired, don't stop.",
    "Until": "Until you are tired, keep working."
  }),
  createAdvancedQuestion("352", "The reason ____ he failed was that he didn't study.", ["why", "because", "that", "which"], "why", "reason 后接定语从句用 why。", "That is the reason why I'm late.", "误用 because。", GrammarCategory.RelativeClause, {
    "because": "He failed because he didn't study.",
    "that": "The reason that he gave was false.",
    "which": "The reason which he gave was false."
  }),
  createAdvancedQuestion("353", "I'll give the prize to ____ wins the race.", ["who", "whoever", "whomever", "anyone"], "whoever", "whoever 引导名词性从句作主语。", "Whoever comes first wins.", "误用 who。", GrammarCategory.NounClause, {
    "who": "I know who wins the race.",
    "whomever": "I'll give the prize to whomever you choose.",
    "anyone": "I'll give the prize to anyone who wins."
  }),
  createAdvancedQuestion("354", "____ from the top of the tower, the people look like ants.", ["Seen", "Seeing", "To see", "See"], "Seen", "过去分词作状语表示被动。", "Seen from the air, the city is beautiful.", "误用 Seeing。", GrammarCategory.NonFiniteVerbs, {
    "Seeing": "Seeing the people from the tower, he was amazed.",
    "To see": "To see the people from the tower is interesting.",
    "See": "See the people from the tower and you will be amazed."
  }),
  createAdvancedQuestion("355", "It's high time that we ____ something about it.", ["do", "did", "will do", "should do"], "did", "It's high time that... 结构用过去式。", "It's time we started.", "误用 do。", GrammarCategory.Tense, {
    "do": "We must do something.",
    "will do": "I hope we will do something.",
    "should do": "It's high time that we should do something."
  }),
  createAdvancedQuestion("356", "He is the only man ____ I can trust.", ["who", "that", "which", "whom"], "that", "先行词被 the only 修饰用 that。", "He is the only one that knows.", "误用 who。", GrammarCategory.RelativeClause, {
    "who": "He is the man who I can trust.",
    "which": "This is the thing which I can trust.",
    "whom": "He is the man whom I can trust."
  }),
  createAdvancedQuestion("357", "____ he said is not true.", ["What", "That", "Which", "Whether"], "What", "What 引导主语从句作宾语。", "What I need is help.", "误用 that。", GrammarCategory.NounClause, {
    "That": "That he said it is not true.",
    "Which": "Which one he said is not true.",
    "Whether": "Whether what he said is true is unknown."
  }),
  createAdvancedQuestion("358", "I'm looking forward to ____ from you.", ["hear", "hearing", "heard", "to hear"], "hearing", "look forward to 后接动名词。", "I look forward to seeing you.", "误用 hear。", GrammarCategory.NonFiniteVerbs, {
    "hear": "I hope to hear from you.",
    "heard": "I have heard from you.",
    "to hear": "It is nice to hear from you."
  }),
  createAdvancedQuestion("359", "____, he is very wise.", ["Child as he is", "As he is a child", "Child although he is", "A child as he is"], "Child as he is", "as 引导让步状语从句倒装。", "Young as he is, he is wise.", "误用 A child as he is。", GrammarCategory.AdverbialClause, {
    "As he is a child": "As he is a child, he is very wise.",
    "Child although he is": "Although he is a child, he is very wise.",
    "A child as he is": "A child as he is, he needs guidance."
  }),
  createAdvancedQuestion("360", "The teacher suggested that we ____ more practice.", ["have", "has", "had", "will have"], "have", "suggest 表示建议用虚拟语气。", "I suggest that you be careful.", "误用 has。", GrammarCategory.NounClause, {
    "has": "He has more practice every day.",
    "had": "He had more practice yesterday.",
    "will have": "He will have more practice soon."
  }),
  createAdvancedQuestion("361", "He has two brothers, both of ____ are students.", ["who", "whom", "them", "which"], "whom", "非限制性定语从句介词后用 whom。", "He has many friends, some of whom are teachers.", "误用 them。", GrammarCategory.RelativeClause, {
    "who": "He has a brother who is a student.",
    "them": "He has two brothers. Both of them are students.",
    "which": "He has two cars, both of which are new."
  }),
  createAdvancedQuestion("362", "Unless ____, he won't go.", ["invited", "inviting", "to invite", "invite"], "invited", "状语从句省略表示被动。", "Unless told, he won't know.", "误用 inviting。", GrammarCategory.AdverbialClause, {
    "inviting": "Inviting him, she felt happy.",
    "to invite": "To invite him, she wrote a letter.",
    "invite": "Please invite him."
  }),
  createAdvancedQuestion("363", "The manager insisted that the work ____ at once.", ["be done", "is done", "will be done", "done"], "be done", "insist 表示要求用虚拟语气。", "He insisted that we go.", "误用 is done。", GrammarCategory.NounClause, {
    "is done": "The work is done every day.",
    "will be done": "The work will be done tomorrow.",
    "done": "The work was done yesterday."
  }),
  createAdvancedQuestion("364", "____ the film, he went to bed.", ["Seen", "Having seen", "To see", "See"], "Having seen", "现在分词完成式表示主动且发生在前。", "Having finished the book, I returned it.", "误用 Seen。", GrammarCategory.NonFiniteVerbs, {
    "Seen": "The film seen, he went to bed.",
    "To see": "To see the film, he went to the cinema.",
    "See": "See the film and you will like it."
  }),
  createAdvancedQuestion("365", "This is the very house ____ I lived.", ["that", "where", "which", "when"], "where", "先行词是地点且在从句中作状语用 where。", "This is the house where I was born.", "误用 that。", GrammarCategory.RelativeClause, {
    "that": "This is the very house that I bought.",
    "which": "This is the house which I lived in.",
    "when": "That was the time when I lived there."
  }),
  createAdvancedQuestion("366", "He looks as if he ____ tired.", ["is", "was", "were", "has been"], "were", "as if 引导虚拟语气。", "He talks as if he knew.", "误用 is。", GrammarCategory.AdverbialClause, {
    "is": "He is tired.",
    "was": "He was tired yesterday.",
    "has been": "He has been tired for hours."
  }),
  createAdvancedQuestion("367", "I'll never forget the day ____ we first met.", ["when", "which", "where", "what"], "when", "定语从句中作状语用 when。", "This is the day when I was born.", "误用 which。", GrammarCategory.RelativeClause, {
    "which": "I'll never forget the day which we spent together.",
    "where": "This is the place where we first met.",
    "what": "I don't know what day it is."
  }),
  createAdvancedQuestion("368", "____ no one there, he had to wait.", ["There being", "It being", "There was", "Because there was"], "There being", "独立主格结构。", "There being nothing to do, we left.", "误用 There was。", GrammarCategory.AbsoluteConstruction, {
    "It being": "It being late, he had to wait.",
    "There was": "There was no one there, so he had to wait.",
    "Because there was": "Because there was no one there, he had to wait."
  }),
  createAdvancedQuestion("369", "It is high time that you ____ your homework.", ["do", "did", "will do", "should do"], "did", "It is high time that... 结构用过去式。", "It's time you went home.", "误用 do。", GrammarCategory.Tense, {
    "do": "You must do your homework.",
    "will do": "I hope you will do your homework.",
    "should do": "It is high time that you should do your homework."
  }),
  createAdvancedQuestion("370", "The question ____ he is honest is important.", ["whether", "if", "that", "which"], "whether", "引导同位语从句用 whether。", "The question whether it is true is key.", "误用 if。", GrammarCategory.NounClause, {
    "if": "I don't know if he is honest.",
    "that": "The fact that he is honest is important.",
    "which": "The question which he asked is important."
  }),
  createAdvancedQuestion("371", "____ for your advice, I would have made a mistake.", ["But", "Except", "Besides", "But for"], "But for", "But for 引导虚拟语气。", "But for the map, we would have been lost.", "误用 But。", GrammarCategory.Conjunctions, {
    "But": "I tried, but I failed.",
    "Except": "Everyone agreed except for you.",
    "Besides": "Besides your advice, I also need his help."
  }),
  createAdvancedQuestion("372", "The place ____ I visited last year is very beautiful.", ["where", "which", "when", "what"], "which", "定语从句中作宾语用 which。", "The place which I like most is here.", "误用 where。", GrammarCategory.RelativeClause, {
    "where": "The place where I lived last year is beautiful.",
    "when": "That was the time when I visited the place.",
    "what": "I don't know what place you visited."
  }),
  createAdvancedQuestion("373", "____ the circumstances, he did a good job.", ["Considering", "Considered", "To consider", "Consider"], "Considering", "Considering 作介词表示考虑到。", "Considering the price, it is good.", "误用 Considered。", GrammarCategory.NonFiniteVerbs, {
    "Considered": "He is considered to have done a good job.",
    "To consider": "To consider the circumstances, you must be fair.",
    "Consider": "Consider the circumstances before you judge."
  }),
  createAdvancedQuestion("374", "I don't think he will come, ____?", ["do I", "don't I", "will he", "won't he"], "will he", "否定转移的反意疑问句。", "I don't think he is right, is he?", "误用 do I。", GrammarCategory.Tense, {
    "do I": "I don't think so, do I?",
    "don't I": "I think he will come, don't I?",
    "won't he": "He will come, won't he?"
  }),
  createAdvancedQuestion("375", "No sooner ____ the game started than it began to rain.", ["had", "did", "was", "has"], "had", "No sooner...than... 倒装结构。", "No sooner had he left than it rained.", "误用 did。", GrammarCategory.AdverbialClause, {
    "did": "No sooner did the game start than it began to rain.",
    "was": "The game was starting when it began to rain.",
    "has": "The game has just started."
  }),
  createAdvancedQuestion("376", "The reason ____ he was absent was that he was ill.", ["why", "because", "that", "which"], "why", "reason 后接定语从句用 why。", "That is the reason why I'm here.", "误用 because。", GrammarCategory.RelativeClause, {
    "because": "He was absent because he was ill.",
    "that": "The reason that he gave was that he was ill.",
    "which": "The reason which he gave was that he was ill."
  }),
  createAdvancedQuestion("377", "____ you are here, you might as well stay.", ["Now that", "So that", "In order that", "Even if"], "Now that", "Now that 引导原因状语从句。", "Now that you are ready, let's go.", "误用 So that。", GrammarCategory.AdverbialClause, {
    "So that": "Stay here so that you can help.",
    "In order that": "In order that you may stay, I will help.",
    "Even if": "Even if you are here, you can't stay."
  }),
  createAdvancedQuestion("378", "The teacher, together with his students, ____ going to the park.", ["is", "are", "was", "were"], "is", "together with 不影响主语的数。", "The teacher, with his students, is coming.", "误用 are。", GrammarCategory.Tense, {
    "are": "The teacher and his students are going to the park.",
    "was": "The teacher was going to the park.",
    "were": "The students were going to the park."
  }),
  createAdvancedQuestion("379", "I wish I ____ the book yesterday.", ["read", "had read", "would read", "have read"], "had read", "wish 后接过去虚拟用过去完成时。", "I wish I had seen it.", "误用 read。", GrammarCategory.Tense, {
    "read": "I read the book yesterday.",
    "would read": "I wish I would read the book tomorrow.",
    "have read": "I have read the book many times."
  }),
  createAdvancedQuestion("380", "The man ____ car was stolen is my friend.", ["who", "whom", "whose", "which"], "whose", "whose 引导定语从句表示所属。", "The boy whose bike was stolen is here.", "误用 who。", GrammarCategory.RelativeClause, {
    "who": "The man who stole the car is my friend.",
    "whom": "The man whom you saw is my friend.",
    "which": "The car which was stolen is mine."
  }),
  createAdvancedQuestion("381", "____ by the teacher, the student worked harder.", ["Praising", "Praised", "To praise", "Praise"], "Praised", "过去分词作状语表示被动。", "Praised by his parents, he felt happy.", "误用 Praising。", GrammarCategory.NonFiniteVerbs, {
    "Praising": "Praising the student, the teacher felt happy.",
    "To praise": "To praise the student, the teacher gave a gift.",
    "Praise": "Praise the student and he will work harder."
  }),
  createAdvancedQuestion("382", "It is the first time that I ____ this book.", ["read", "readed", "have read", "had read"], "have read", "It is the first time that... 结构用现在完成时。", "It is the second time that he has been late.", "误用 read。", GrammarCategory.Tense, {
    "read": "I read this book every year.",
    "readed": "I read this book yesterday. (Incorrect form)",
    "had read": "I had read this book before you told me."
  }),
  createAdvancedQuestion("383", "____ you go, I will follow you.", ["Wherever", "However", "Whichever", "Whatever"], "Wherever", "Wherever 引导地点状语从句。", "Wherever you are, I'll find you.", "误用 However。", GrammarCategory.AdverbialClause, {
    "However": "However you go, I will follow you.",
    "Whichever": "Whichever way you go, I will follow you.",
    "Whatever": "Whatever you do, I will follow you."
  }),
  createAdvancedQuestion("384", "I'd rather you ____ anything about it.", ["don't say", "didn't say", "not say", "won't say"], "didn't say", "would rather 后接从句用虚拟语气。", "I'd rather you didn't tell him.", "误用 don't say。", GrammarCategory.Tense, {
    "don't say": "Please don't say anything.",
    "not say": "I suggest you not say anything.",
    "won't say": "I hope you won't say anything."
  }),
  createAdvancedQuestion("385", "The news ____ our team won the game is true.", ["that", "which", "what", "whether"], "that", "that 引导同位语从句。", "The fact that he is honest is clear.", "误用 which。", GrammarCategory.NounClause, {
    "which": "The news which he told me is true.",
    "what": "I don't know what the news is.",
    "whether": "The news whether we won is still unknown."
  }),
  createAdvancedQuestion("386", "____ the project, they had a celebration.", ["Completed", "Having completed", "To complete", "Complete"], "Having completed", "现在分词完成式表示主动且发生在前。", "Having finished the work, they left.", "误用 Completed。", GrammarCategory.NonFiniteVerbs, {
    "Completed": "The project completed, they had a celebration.",
    "To complete": "To complete the project, they worked hard.",
    "Complete": "Complete the project and then celebrate."
  }),
  createAdvancedQuestion("387", "It is important that he ____ the meeting.", ["attends", "attend", "attended", "will attend"], "attend", "It is important that... 虚拟语气用原形。", "It is vital that he be there.", "误用 attends。", GrammarCategory.NounClause, {
    "attends": "He attends the meeting every week.",
    "attended": "He attended the meeting yesterday.",
    "will attend": "He will attend the meeting tomorrow."
  }),
  createAdvancedQuestion("388", "The more you practice, ____ you will be.", ["the better", "better", "the best", "good"], "the better", "the + 比较级, the + 比较级。", "The more you read, the more you know.", "误用 better。", GrammarCategory.Comparison, {
    "better": "You will be better than before.",
    "the best": "You will be the best student.",
    "good": "You are a good student."
  }),
  createAdvancedQuestion("389", "I don't know ____ he is coming or not.", ["if", "whether", "that", "what"], "whether", "whether...or not 固定搭配。", "I wonder whether it is true.", "误用 if。", GrammarCategory.NounClause, {
    "if": "I don't know if he is coming.",
    "that": "I know that he is coming.",
    "what": "I don't know what he is doing."
  }),
  createAdvancedQuestion("390", "____ by the dog, the cat ran away.", ["Frightening", "Frightened", "To frighten", "Frighten"], "Frightened", "过去分词作状语表示被动。", "Frightened by the noise, the bird flew away.", "误用 Frightening。", GrammarCategory.NonFiniteVerbs, {
    "Frightening": "The dog was frightening, so the cat ran away.",
    "To frighten": "To frighten the cat, the dog barked.",
    "Frighten": "Don't frighten the cat."
  }),
  createAdvancedQuestion("391", "He ran so fast ____ he won the race.", ["that", "as", "which", "than"], "that", "so...that... 引导结果状语从句。", "He was so tired that he fell asleep.", "误用 as。", GrammarCategory.AdverbialClause, {
    "as": "He ran as fast as he could.",
    "which": "He ran fast, which helped him win.",
    "than": "He ran faster than I expected."
  }),
  createAdvancedQuestion("392", "____ you are tired, you should take a rest.", ["Since", "Though", "Unless", "Until"], "Since", "Since 引导原因状语从句，表示'既然'。", "Since you are here, let's start.", "误用 Though。", GrammarCategory.AdverbialClause, {
    "Though": "Though you are tired, you must finish it.",
    "Unless": "Unless you are tired, don't stop.",
    "Until": "Until you are tired, keep working."
  }),
  createAdvancedQuestion("393", "The reason ____ he failed was that he didn't study.", ["why", "because", "that", "which"], "why", "reason 后接定语从句用 why。", "That is the reason why I'm late.", "误用 because。", GrammarCategory.RelativeClause, {
    "because": "He failed because he didn't study.",
    "that": "The reason that he gave was false.",
    "which": "The reason which he gave was false."
  }),
  createAdvancedQuestion("394", "I'll give the prize to ____ wins the race.", ["who", "whoever", "whomever", "anyone"], "whoever", "whoever 引导名词性从句作主语。", "Whoever comes first wins.", "误用 who。", GrammarCategory.NounClause, {
    "who": "I know who wins the race.",
    "whomever": "I'll give the prize to whomever you choose.",
    "anyone": "I'll give the prize to anyone who wins."
  }),
  createAdvancedQuestion("395", "____ from the top of the tower, the people look like ants.", ["Seen", "Seeing", "To see", "See"], "Seen", "过去分词作状语表示被动。", "Seen from the air, the city is beautiful.", "误用 Seeing。", GrammarCategory.NonFiniteVerbs, {
    "Seeing": "Seeing the people from the tower, he was amazed.",
    "To see": "To see the people from the tower is interesting.",
    "See": "See the people from the tower and you will be amazed."
  }),
  createAdvancedQuestion("396", "It's high time that we ____ something about it.", ["do", "did", "will do", "should do"], "did", "It's high time that... 结构用过去式。", "It's time we started.", "误用 do。", GrammarCategory.Tense, {
    "do": "We must do something.",
    "will do": "I hope we will do something.",
    "should do": "It's high time that we should do something."
  }),
  createAdvancedQuestion("397", "He is the only man ____ I can trust.", ["who", "that", "which", "whom"], "that", "先行词被 the only 修饰用 that。", "He is the only one that knows.", "误用 who。", GrammarCategory.RelativeClause, {
    "who": "He is the man who I can trust.",
    "which": "This is the thing which I can trust.",
    "whom": "He is the man whom I can trust."
  }),
  createAdvancedQuestion("398", "____ he said is not true.", ["What", "That", "Which", "Whether"], "What", "What 引导主语从句作宾语。", "What I need is help.", "误用 that。", GrammarCategory.NounClause, {
    "That": "That he said it is not true.",
    "Which": "Which one he said is not true.",
    "Whether": "Whether what he said is true is unknown."
  }),
  createAdvancedQuestion("399", "I'm looking forward to ____ from you.", ["hear", "hearing", "heard", "to hear"], "hearing", "look forward to 后接动名词。", "I look forward to seeing you.", "误用 hear。", GrammarCategory.NonFiniteVerbs, {
    "hear": "I hope to hear from you.",
    "heard": "I have heard from you.",
    "to hear": "It is nice to hear from you."
  }),
  createAdvancedQuestion("400", "____, he is very wise.", ["Child as he is", "As he is a child", "Child although he is", "A child as he is"], "Child as he is", "as 引导让步状语从句倒装。", "Young as he is, he is wise.", "误用 A child as he is。", GrammarCategory.AdverbialClause, {
    "As he is a child": "As he is a child, he is very wise.",
    "Child although he is": "Although he is a child, he is very wise.",
    "A child as he is": "A child as he is, he needs guidance."
  }),
  createAdvancedQuestion("401", "____ he will come is still a question.", ["Whether", "If", "That", "Which"], "Whether", "Whether 引导主语从句。", "Whether he is right is unknown.", "误用 If (If 引导主语从句不能位于句首)。", GrammarCategory.NounClause, {
    "If": "I don't know if he will come.",
    "That": "That he will come is certain.",
    "Which": "Which one he will choose is a question."
  }),
  createAdvancedQuestion("402", "I'd rather you ____ here tomorrow.", ["stay", "stayed", "will stay", "should stay"], "stayed", "would rather 后接从句用虚拟语气表示将来。", "I'd rather you came tomorrow.", "误用 stay。", GrammarCategory.Tense, {
    "stay": "Please stay here tomorrow.",
    "will stay": "I hope you will stay here tomorrow.",
    "should stay": "It is suggested that you should stay here tomorrow."
  }),
  createAdvancedQuestion("403", "The idea ____ we should go for a picnic is great.", ["that", "which", "what", "whether"], "that", "that 引导同位语从句。", "The fact that he is late is true.", "误用 which。", GrammarCategory.NounClause, {
    "which": "The idea which he suggested is great.",
    "what": "I don't know what the idea is.",
    "whether": "The idea whether we should go is being discussed."
  }),
  createAdvancedQuestion("404", "____ the homework, he went to play football.", ["Finished", "Having finished", "To finish", "Finish"], "Having finished", "现在分词完成式表示动作发生在前。", "Having done the work, he left.", "误用 Finished。", GrammarCategory.NonFiniteVerbs, {
    "Finished": "The homework finished, he went to play football.",
    "To finish": "To finish the homework, he stayed at home.",
    "Finish": "Finish the homework and then play football."
  }),
  createAdvancedQuestion("405", "It is vital that the rules ____ followed.", ["are", "be", "were", "will be"], "be", "It is vital that... 虚拟语气用 be 原形。", "It is essential that he be informed.", "误用 are。", GrammarCategory.NounClause, {
    "are": "The rules are followed by everyone.",
    "were": "The rules were followed in the past.",
    "will be": "The rules will be followed in the future."
  }),
  createAdvancedQuestion("406", "The faster you walk, ____ you will get there.", ["the sooner", "sooner", "the soonest", "soon"], "the sooner", "the + 比较级, the + 比较级。", "The more you read, the more you learn.", "误用 sooner。", GrammarCategory.Comparison, {
    "sooner": "You will get there sooner than expected.",
    "the soonest": "He arrived the soonest of all.",
    "soon": "You will get there soon."
  }),
  createAdvancedQuestion("407", "I wonder ____ he has finished the work.", ["if", "whether", "that", "what"], "whether", "wonder 后接 whether/if 引导宾语从句。", "I wonder whether it is true.", "误用 that。", GrammarCategory.NounClause, {
    "if": "I wonder if he has finished the work.",
    "that": "I know that he has finished the work.",
    "what": "I wonder what he has finished."
  }),
  createAdvancedQuestion("408", "____ by the news, she burst into tears.", ["Shocking", "Shocked", "To shock", "Shock"], "Shocked", "过去分词作状语表示被动。", "Shocked by the accident, he was speechless.", "误用 Shocking。", GrammarCategory.NonFiniteVerbs, {
    "Shocking": "The news was shocking, so she cried.",
    "To shock": "To shock her, he told the bad news.",
    "Shock": "Don't shock her with the news."
  }),
  createAdvancedQuestion("409", "He was so tired ____ he couldn't walk any further.", ["that", "as", "which", "than"], "that", "so...that... 引导结果状语从句。", "He was so hungry that he ate everything.", "误用 as。", GrammarCategory.AdverbialClause, {
    "as": "He was as tired as a dog.",
    "which": "He was tired, which was obvious.",
    "than": "He was more tired than I thought."
  }),
  createAdvancedQuestion("410", "____ you are here, you might as well help me.", ["Since", "Though", "Unless", "Until"], "Since", "Since 引导原因状语从句，表示'既然'。", "Since you are late, you must apologize.", "误用 Though。", GrammarCategory.AdverbialClause, {
    "Though": "Though you are here, you can't help me.",
    "Unless": "Unless you are here, I can't finish it.",
    "Until": "Until you are here, I will wait."
  }),
  createAdvancedQuestion("411", "The reason ____ he was late was that he missed the bus.", ["why", "because", "that", "which"], "why", "reason 后接定语从句用 why。", "This is the reason why I'm late.", "误用 because。", GrammarCategory.RelativeClause, {
    "because": "He was late because he missed the bus.",
    "that": "The reason that he gave was true.",
    "which": "The reason which he gave was true."
  }),
  createAdvancedQuestion("412", "I'll give the book to ____ wants it.", ["who", "whoever", "whomever", "anyone"], "whoever", "whoever 引导名词性从句作主语。", "Whoever wants it can have it.", "误用 who。", GrammarCategory.NounClause, {
    "who": "I know who wants the book.",
    "whomever": "I'll give the book to whomever you like.",
    "anyone": "I'll give the book to anyone who wants it."
  }),
  createAdvancedQuestion("413", "____ from the hill, the city looks like a garden.", ["Seen", "Seeing", "To see", "See"], "Seen", "过去分词作状语表示被动。", "Seen from space, the earth is blue.", "误用 Seeing。", GrammarCategory.NonFiniteVerbs, {
    "Seeing": "Seeing the city from the hill, he was happy.",
    "To see": "To see the city from the hill, you must climb up.",
    "See": "See the city from the hill and you will like it."
  }),
  createAdvancedQuestion("414", "It's high time that we ____ something to stop pollution.", ["do", "did", "will do", "should do"], "did", "It's high time that... 结构用过去式。", "It's time we left.", "误用 do。", GrammarCategory.Tense, {
    "do": "We must do something to stop pollution.",
    "will do": "I hope we will do something soon.",
    "should do": "It's high time that we should do something."
  }),
  createAdvancedQuestion("415", "He is the only person ____ can solve the problem.", ["who", "that", "which", "whom"], "that", "先行词被 the only 修饰用 that。", "He is the only one that knows.", "误用 who。", GrammarCategory.RelativeClause, {
    "who": "He is the person who can solve it.",
    "which": "This is the thing which can solve it.",
    "whom": "He is the person whom you can ask."
  }),
  createAdvancedQuestion("416", "____ he said is very important.", ["What", "That", "Which", "Whether"], "What", "What 引导主语从句作宾语。", "What I want is this.", "误用 that。", GrammarCategory.NounClause, {
    "That": "That he said it is important.",
    "Which": "Which one he said is important.",
    "Whether": "Whether what he said is true is important."
  }),
  createAdvancedQuestion("417", "I'm looking forward to ____ from you soon.", ["hear", "hearing", "heard", "to hear"], "hearing", "look forward to 后接动名词。", "I look forward to seeing you.", "误用 hear。", GrammarCategory.NonFiniteVerbs, {
    "hear": "I hope to hear from you.",
    "heard": "I have heard from you.",
    "to hear": "It is nice to hear from you."
  }),
  createAdvancedQuestion("418", "____, he is very active.", ["Old as he is", "As he is old", "Old although he is", "An old as he is"], "Old as he is", "as 引导让步状语从句倒装。", "Young as he is, he is wise.", "误用 As he is old。", GrammarCategory.AdverbialClause, {
    "As he is old": "As he is old, he is very active.",
    "Old although he is": "Although he is old, he is active.",
    "An old as he is": "An old man as he is, he is active."
  }),
  createAdvancedQuestion("419", "The doctor suggested that he ____ a rest.", ["take", "takes", "took", "will take"], "take", "suggest 表示建议用虚拟语气。", "I suggest that you be careful.", "误用 takes。", GrammarCategory.NounClause, {
    "takes": "He takes a rest every day.",
    "took": "He took a rest yesterday.",
    "will take": "He will take a rest soon."
  }),
  createAdvancedQuestion("420", "He has two sons, both of ____ are doctors.", ["who", "whom", "them", "which"], "whom", "非限制性定语从句介词后用 whom。", "He has many friends, some of whom are teachers.", "误用 them。", GrammarCategory.RelativeClause, {
    "who": "He has a son who is a doctor.",
    "them": "He has two sons. Both of them are doctors.",
    "which": "He has two cars, both of which are new."
  }),
  createAdvancedQuestion("421", "Unless ____ to, he won't say a word.", ["spoken", "speaking", "to speak", "speak"], "spoken", "状语从句省略表示被动。", "Unless told, he won't know.", "误用 speaking。", GrammarCategory.AdverbialClause, {
    "speaking": "Speaking to him, she felt happy.",
    "to speak": "To speak to him, she went there.",
    "speak": "Please speak to him."
  }),
  createAdvancedQuestion("422", "The manager insisted that the work ____ finished before Friday.", ["be", "is", "was", "will be"], "be", "insist 表示要求用虚拟语气。", "He insisted that we go.", "误用 is。", GrammarCategory.NounClause, {
    "is": "The work is finished now.",
    "was": "The work was finished yesterday.",
    "will be": "The work will be finished soon."
  }),
  createAdvancedQuestion("423", "____ the project, they had a celebration.", ["Completed", "Having completed", "To complete", "Complete"], "Having completed", "现在分词完成式表示动作发生在前。", "Having finished the work, they left.", "误用 Completed。", GrammarCategory.NonFiniteVerbs, {
    "Completed": "The project completed, they had a celebration.",
    "To complete": "To complete the project, they worked hard.",
    "Complete": "Complete the project and then celebrate."
  }),
  createAdvancedQuestion("424", "This is the very book ____ I have been looking for.", ["that", "which", "who", "what"], "that", "先行词被 the very 修饰用 that。", "This is the very house that I bought.", "误用 which。", GrammarCategory.RelativeClause, {
    "which": "This is the book which I bought.",
    "who": "He is the person who wrote the book.",
    "what": "I don't know what book you want."
  }),
  createAdvancedQuestion("425", "He walked as if he ____ drunk.", ["is", "was", "were", "has been"], "were", "as if 引导虚拟语气。", "He talks as if he knew.", "误用 is。", GrammarCategory.AdverbialClause, {
    "is": "He is drunk.",
    "was": "He was drunk yesterday.",
    "has been": "He has been drunk for hours."
  }),
  createAdvancedQuestion("426", "I'll never forget the days ____ we spent together.", ["when", "which", "where", "what"], "which", "定语从句中作宾语用 which。", "This is the day which I will remember.", "误用 when。", GrammarCategory.RelativeClause, {
    "when": "I'll never forget the days when we were together.",
    "where": "This is the place where we spent our days.",
    "what": "I don't know what days you mean."
  }),
  createAdvancedQuestion("427", "____ no one to help him, he had to do it alone.", ["There being", "It being", "There was", "Because there was"], "There being", "独立主格结构。", "There being nothing to do, we left.", "误用 There was。", GrammarCategory.AbsoluteConstruction, {
    "It being": "It being late, he had to do it alone.",
    "There was": "There was no one to help him, so he did it alone.",
    "Because there was": "Because there was no one to help him, he did it alone."
  }),
  createAdvancedQuestion("428", "It is high time that the government ____ measures to stop pollution.", ["takes", "took", "will take", "should take"], "took", "It is high time that... 结构用过去式。", "It's time you went home.", "误用 takes。", GrammarCategory.Tense, {
    "takes": "The government takes measures every year.",
    "will take": "I hope the government will take measures.",
    "should take": "It is high time that the government should take measures."
  }),
  createAdvancedQuestion("429", "The question ____ we should go there has not been decided.", ["whether", "if", "that", "which"], "whether", "引导同位语从句用 whether。", "The question whether he will come is key.", "误用 if。", GrammarCategory.NounClause, {
    "if": "I don't know if we should go there.",
    "that": "The fact that we should go there is clear.",
    "which": "The question which he asked is important."
  }),
  createAdvancedQuestion("430", "____ for the help of the teacher, I would have failed.", ["But", "Except", "Besides", "But for"], "But for", "But for 引导虚拟语气。", "But for the map, we would have been lost.", "误用 But。", GrammarCategory.Conjunctions, {
    "But": "I tried, but I failed.",
    "Except": "Everyone helped except for the teacher.",
    "Besides": "Besides the teacher's help, I also need yours."
  }),
  createAdvancedQuestion("431", "The city ____ I visited last year is very beautiful.", ["where", "which", "when", "what"], "which", "定语从句中作宾语用 which。", "The city which I like most is here.", "误用 where。", GrammarCategory.RelativeClause, {
    "where": "The city where I lived last year is beautiful.",
    "when": "That was the time when I visited the city.",
    "what": "I don't know what city you visited."
  }),
  createAdvancedQuestion("432", "____ his age, he is very active.", ["Considering", "Considered", "To consider", "Consider"], "Considering", "Considering 作介词表示考虑到。", "Considering the price, it is good.", "误用 Considered。", GrammarCategory.NonFiniteVerbs, {
    "Considered": "He is considered to be active.",
    "To consider": "To consider his age, you must be patient.",
    "Consider": "Consider his age before you judge."
  }),
  createAdvancedQuestion("433", "I don't think it is a good idea, ____?", ["do I", "don't I", "is it", "isn't it"], "is it", "否定转移的反意疑问句。", "I don't think he is right, is he?", "误用 do I。", GrammarCategory.Tense, {
    "do I": "I don't think so, do I?",
    "don't I": "I think it is a good idea, don't I?",
    "isn't it": "It is a good idea, isn't it?"
  }),
  createAdvancedQuestion("434", "No sooner ____ the house than it began to rain.", ["he had entered", "had he entered", "did he enter", "he entered"], "had he entered", "No sooner...than... 倒装结构。", "No sooner had he left than it rained.", "误用 did he enter。", GrammarCategory.AdverbialClause, {
    "he had entered": "He had no sooner entered the house than it began to rain.",
    "did he enter": "No sooner did he enter the house than it began to rain.",
    "he entered": "He entered the house and it began to rain."
  }),
  createAdvancedQuestion("435", "The reason ____ he was absent was that he was ill.", ["why", "because", "that", "which"], "why", "reason 后接定语从句用 why。", "That is the reason why I'm late.", "误用 because。", GrammarCategory.RelativeClause, {
    "because": "He was absent because he was ill.",
    "that": "The reason that he gave was that he was ill.",
    "which": "The reason which he gave was that he was ill."
  }),
  createAdvancedQuestion("436", "____ you are here, you might as well stay.", ["Now that", "So that", "In order that", "Even if"], "Now that", "Now that 引导原因状语从句。", "Now that you are ready, let's go.", "误用 So that。", GrammarCategory.AdverbialClause, {
    "So that": "Stay here so that you can help.",
    "In order that": "In order that you may stay, I will help.",
    "Even if": "Even if you are here, you can't stay."
  }),
  createAdvancedQuestion("437", "The teacher, ____ with the students, is going to the museum.", ["along", "as well", "together", "as well as"], "together", "together with 不影响主语的数。", "The teacher, with his students, is coming.", "误用 are。", GrammarCategory.Tense, {
    "along": "The teacher came along with the students.",
    "as well": "The teacher is going, and the students as well.",
    "as well as": "The teacher as well as the students is going."
  }),
  createAdvancedQuestion("438", "I wish I ____ to the party last night.", ["went", "had gone", "would go", "have gone"], "had gone", "wish 后接过去虚拟用过去完成时。", "I wish I had seen it.", "误用 went。", GrammarCategory.Tense, {
    "went": "I went to the party last night.",
    "would go": "I wish I would go to the party tomorrow.",
    "have gone": "I have gone to the party many times."
  }),
  createAdvancedQuestion("439", "The boy ____ leg was broken was taken to the hospital.", ["who", "whom", "whose", "which"], "whose", "whose 引导定语从句表示所属。", "The boy whose bike was stolen is here.", "误用 who。", GrammarCategory.RelativeClause, {
    "who": "The boy who broke his leg was taken to the hospital.",
    "whom": "The boy whom you saw was taken to the hospital.",
    "which": "The leg which was broken was taken to the hospital."
  }),
  createAdvancedQuestion("440", "____ by the teacher, the student felt very happy.", ["Praising", "Praised", "To praise", "Praise"], "Praised", "过去分词作状语表示被动。", "Praised by his parents, he felt happy.", "误用 Praising。", GrammarCategory.NonFiniteVerbs, {
    "Praising": "Praising the student, the teacher felt happy.",
    "To praise": "To praise the student, the teacher gave a gift.",
    "Praise": "Praise the student and he will work harder."
  }),
  createAdvancedQuestion("441", "It is the first time that I ____ this film.", ["see", "saw", "have seen", "had seen"], "have seen", "It is the first time that... 结构用现在完成时。", "It is the second time that he has been late.", "误用 saw。", GrammarCategory.Tense, {
    "see": "I see this film every year.",
    "saw": "I saw this film yesterday.",
    "had seen": "I had seen this film before you told me."
  }),
  createAdvancedQuestion("442", "____ you go, I will follow you.", ["Wherever", "However", "Whichever", "Whatever"], "Wherever", "Wherever 引导地点状语从句。", "Wherever you are, I'll find you.", "误用 However。", GrammarCategory.AdverbialClause, {
    "However": "However you go, I will follow you.",
    "Whichever": "Whichever way you go, I will follow you.",
    "Whatever": "Whatever you do, I will follow you."
  }),
  createAdvancedQuestion("443", "I'd rather you ____ anything about it.", ["don't say", "didn't say", "not say", "won't say"], "didn't say", "would rather 后接从句用虚拟语气。", "I'd rather you didn't tell him.", "误用 don't say。", GrammarCategory.Tense, {
    "don't say": "Please don't say anything.",
    "not say": "I suggest you not say anything.",
    "won't say": "I hope you won't say anything."
  }),
  createAdvancedQuestion("444", "The news ____ our team won the game is true.", ["that", "which", "what", "whether"], "that", "that 引导同位语从句。", "The fact that he is honest is clear.", "误用 which。", GrammarCategory.NounClause, {
    "which": "The news which he told me is true.",
    "what": "I don't know what the news is.",
    "whether": "The news whether we won is still unknown."
  }),
  createAdvancedQuestion("445", "____ the project, they had a celebration.", ["Completed", "Having completed", "To complete", "Complete"], "Having completed", "现在分词完成式表示主动且发生在前。", "Having finished the work, they left.", "误用 Completed。", GrammarCategory.NonFiniteVerbs, {
    "Completed": "The project completed, they had a celebration.",
    "To complete": "To complete the project, they worked hard.",
    "Complete": "Complete the project and then celebrate."
  }),
  createAdvancedQuestion("446", "It is important that he ____ the meeting.", ["attends", "attend", "attended", "will attend"], "attend", "It is important that... 虚拟语气用原形。", "It is vital that he be there.", "误用 attends。", GrammarCategory.NounClause, {
    "attends": "He attends the meeting every week.",
    "attended": "He attended the meeting yesterday.",
    "will attend": "He will attend the meeting tomorrow."
  }),
  createAdvancedQuestion("447", "The more you practice, ____ you will be.", ["the better", "better", "the best", "good"], "the better", "the + 比较级, the + 比较级。", "The more you read, the more you know.", "误用 better。", GrammarCategory.Comparison, {
    "better": "You will be better than before.",
    "the best": "You will be the best student.",
    "good": "You are a good student."
  }),
  createAdvancedQuestion("448", "I don't know ____ he is coming or not.", ["if", "whether", "that", "what"], "whether", "whether...or not 固定搭配。", "I wonder whether it is true.", "误用 if。", GrammarCategory.NounClause, {
    "if": "I don't know if he is coming.",
    "that": "I know that he is coming.",
    "what": "I don't know what he is doing."
  }),
  createAdvancedQuestion("449", "____ by the dog, the cat ran away.", ["Frightening", "Frightened", "To frighten", "Frighten"], "Frightened", "过去分词作状语表示被动。", "Frightened by the noise, the bird flew away.", "误用 Frightening。", GrammarCategory.NonFiniteVerbs, {
    "Frightening": "The dog was frightening, so the cat ran away.",
    "To frighten": "To frighten the cat, the dog barked.",
    "Frighten": "Don't frighten the cat."
  }),
  createAdvancedQuestion("450", "He ran so fast ____ he won the race.", ["that", "as", "which", "than"], "that", "so...that... 引导结果状语从句。", "He was so tired that he fell asleep.", "误用 as。", GrammarCategory.AdverbialClause, {
    "as": "He ran as fast as he could.",
    "which": "He ran fast, which helped him win.",
    "than": "He ran faster than I expected."
  }),
  createAdvancedQuestion("451", "____ you are tired, you should take a rest.", ["Since", "Though", "Unless", "Until"], "Since", "Since 引导原因状语从句，表示'既然'。", "Since you are late, you must apologize.", "误用 Though。", GrammarCategory.AdverbialClause, {
    "Though": "Though you are tired, you must finish it.",
    "Unless": "Unless you are tired, don't stop.",
    "Until": "Until you are tired, keep working."
  }),
  createAdvancedQuestion("452", "The reason ____ he failed was that he didn't study.", ["why", "because", "that", "which"], "why", "reason 后接定语从句用 why。", "That is the reason why I'm late.", "误用 because。", GrammarCategory.RelativeClause, {
    "because": "He failed because he didn't study.",
    "that": "The reason that he gave was false.",
    "which": "The reason which he gave was false."
  }),
  createAdvancedQuestion("453", "I'll give the prize to ____ wins the race.", ["who", "whoever", "whomever", "anyone"], "whoever", "whoever 引导名词性从句作主语。", "Whoever comes first wins.", "误用 who。", GrammarCategory.NounClause, {
    "who": "I know who wins the race.",
    "whomever": "I'll give the prize to whomever you choose.",
    "anyone": "I'll give the prize to anyone who wins."
  }),
  createAdvancedQuestion("454", "____ from the top of the tower, the people look like ants.", ["Seen", "Seeing", "To see", "See"], "Seen", "过去分词作状语表示被动。", "Seen from the air, the city is beautiful.", "误用 Seeing。", GrammarCategory.NonFiniteVerbs, {
    "Seeing": "Seeing the people from the tower, he was amazed.",
    "To see": "To see the people from the tower is interesting.",
    "See": "See the people from the tower and you will be amazed."
  }),
  createAdvancedQuestion("455", "It's high time that we ____ something about it.", ["do", "did", "will do", "should do"], "did", "It's high time that... 结构用过去式。", "It's time we started.", "误用 do。", GrammarCategory.Tense, {
    "do": "We must do something.",
    "will do": "I hope we will do something.",
    "should do": "It's high time that we should do something."
  }),
  createAdvancedQuestion("456", "He is the only man ____ I can trust.", ["who", "that", "which", "whom"], "that", "先行词被 the only 修饰用 that。", "He is the only one that knows.", "误用 who。", GrammarCategory.RelativeClause, {
    "who": "He is the man who I can trust.",
    "which": "This is the thing which I can trust.",
    "whom": "He is the man whom I can trust."
  }),
  createAdvancedQuestion("457", "____ he said is not true.", ["What", "That", "Which", "Whether"], "What", "What 引导主语从句作宾语。", "What I need is help.", "误用 that。", GrammarCategory.NounClause, {
    "That": "That he said it is not true.",
    "Which": "Which one he said is not true.",
    "Whether": "Whether what he said is true is unknown."
  }),
  createAdvancedQuestion("458", "I'm looking forward to ____ from you.", ["hear", "hearing", "heard", "to hear"], "hearing", "look forward to 后接动名词。", "I look forward to seeing you.", "误用 hear。", GrammarCategory.NonFiniteVerbs, {
    "hear": "I hope to hear from you.",
    "heard": "I have heard from you.",
    "to hear": "It is nice to hear from you."
  }),
  createAdvancedQuestion("459", "____, he is very wise.", ["Child as he is", "As he is a child", "Child although he is", "A child as he is"], "Child as he is", "as 引导让步状语从句倒装。", "Young as he is, he is wise.", "误用 A child as he is。", GrammarCategory.AdverbialClause, {
    "As he is a child": "As he is a child, he is very wise.",
    "Child although he is": "Although he is a child, he is very wise.",
    "A child as he is": "A child as he is, he needs guidance."
  }),
  createAdvancedQuestion("460", "The teacher suggested that we ____ more practice.", ["have", "has", "had", "will have"], "have", "suggest 表示建议用虚拟语气。", "I suggest that you be careful.", "误用 has。", GrammarCategory.NounClause, {
    "has": "He has more practice every day.",
    "had": "He had more practice yesterday.",
    "will have": "He will have more practice soon."
  }),
  createAdvancedQuestion("461", "He has two brothers, both of ____ are students.", ["who", "whom", "them", "which"], "whom", "非限制性定语从句介词后用 whom。", "He has many friends, some of whom are teachers.", "误用 them。", GrammarCategory.RelativeClause, {
    "who": "He has a brother who is a student.",
    "them": "He has two brothers. Both of them are students.",
    "which": "He has two cars, both of which are new."
  }),
  createAdvancedQuestion("462", "Unless ____, he won't go.", ["invited", "inviting", "to invite", "invite"], "invited", "状语从句省略表示被动。", "Unless told, he won't know.", "误用 inviting。", GrammarCategory.AdverbialClause, {
    "inviting": "Inviting him, she felt happy.",
    "to invite": "To invite him, she wrote a letter.",
    "invite": "Please invite him."
  }),
  createAdvancedQuestion("463", "The manager insisted that the work ____ at once.", ["be done", "is done", "will be done", "done"], "be done", "insist 表示要求用虚拟语气。", "He insisted that we go.", "误用 is done。", GrammarCategory.NounClause, {
    "is done": "The work is done every day.",
    "will be done": "The work will be done tomorrow.",
    "done": "The work was done yesterday."
  }),
  createAdvancedQuestion("464", "____ the film, he went to bed.", ["Seen", "Having seen", "To see", "See"], "Having seen", "现在分词完成式表示主动且发生在前。", "Having finished the book, I returned it.", "误用 Seen。", GrammarCategory.NonFiniteVerbs, {
    "Seen": "The film seen, he went to bed.",
    "To see": "To see the film, he went to the cinema.",
    "See": "See the film and you will like it."
  }),
  createAdvancedQuestion("465", "This is the very house ____ I lived.", ["that", "where", "which", "when"], "where", "先行词是地点且在从句中作状语用 where。", "This is the house where I was born.", "误用 that。", GrammarCategory.RelativeClause, {
    "that": "This is the very house that I bought.",
    "which": "This is the house which I lived in.",
    "when": "That was the time when I lived there."
  }),
  createAdvancedQuestion("466", "He looks as if he ____ tired.", ["is", "was", "were", "has been"], "were", "as if 引导虚拟语气。", "He talks as if he knew.", "误用 is。", GrammarCategory.AdverbialClause, {
    "is": "He is tired.",
    "was": "He was tired yesterday.",
    "has been": "He has been tired for hours."
  }),
  createAdvancedQuestion("467", "I'll never forget the day ____ we first met.", ["when", "which", "where", "what"], "when", "定语从句中作状语用 when。", "This is the day when I was born.", "误用 which。", GrammarCategory.RelativeClause, {
    "which": "I'll never forget the day which we spent together.",
    "where": "This is the place where we first met.",
    "what": "I don't know what day it is."
  }),
  createAdvancedQuestion("468", "____ no one there, he had to wait.", ["There being", "It being", "There was", "Because there was"], "There being", "独立主格结构。", "There being nothing to do, we left.", "误用 There was。", GrammarCategory.AbsoluteConstruction, {
    "It being": "It being late, he had to wait.",
    "There was": "There was no one there, so he had to wait.",
    "Because there was": "Because there was no one there, he had to wait."
  }),
  createAdvancedQuestion("469", "It is high time that you ____ your homework.", ["do", "did", "will do", "should do"], "did", "It is high time that... 结构用过去式。", "It's time you went home.", "误用 do。", GrammarCategory.Tense, {
    "do": "You must do your homework.",
    "will do": "I hope you will do your homework.",
    "should do": "It is high time that you should do your homework."
  }),
  createAdvancedQuestion("470", "The question ____ he is honest is important.", ["whether", "if", "that", "which"], "whether", "引导同位语从句用 whether。", "The question whether it is true is key.", "误用 if。", GrammarCategory.NounClause, {
    "if": "I don't know if he is honest.",
    "that": "The fact that he is honest is important.",
    "which": "The question which he asked is important."
  }),
  createAdvancedQuestion("471", "____ for your advice, I would have made a mistake.", ["But", "Except", "Besides", "But for"], "But for", "But for 引导虚拟语气。", "But for the map, we would have been lost.", "误用 But。", GrammarCategory.Conjunctions, {
    "But": "I tried, but I failed.",
    "Except": "Everyone agreed except for you.",
    "Besides": "Besides your advice, I also need his help."
  }),
  createAdvancedQuestion("472", "The place ____ I visited last year is very beautiful.", ["where", "which", "when", "what"], "which", "定语从句中作宾语用 which。", "The place which I like most is here.", "误用 where。", GrammarCategory.RelativeClause, {
    "where": "The place where I lived last year is beautiful.",
    "when": "That was the time when I visited the place.",
    "what": "I don't know what place you visited."
  }),
  createAdvancedQuestion("473", "____ the circumstances, he did a good job.", ["Considering", "Considered", "To consider", "Consider"], "Considering", "Considering 作介词表示考虑到。", "Considering the price, it is good.", "误用 Considered。", GrammarCategory.NonFiniteVerbs, {
    "Considered": "He is considered to have done a good job.",
    "To consider": "To consider the circumstances, you must be fair.",
    "Consider": "Consider the circumstances before you judge."
  }),
  createAdvancedQuestion("474", "I don't think he will come, ____?", ["do I", "don't I", "will he", "won't he"], "will he", "否定转移的反意疑问句。", "I don't think he is right, is he?", "误用 do I。", GrammarCategory.Tense, {
    "do I": "I don't think so, do I?",
    "don't I": "I think he will come, don't I?",
    "won't he": "He will come, won't he?"
  }),
  createAdvancedQuestion("475", "No sooner ____ the game started than it began to rain.", ["had", "did", "was", "has"], "had", "No sooner...than... 倒装结构。", "No sooner had he left than it rained.", "误用 did。", GrammarCategory.AdverbialClause, {
    "did": "No sooner did the game start than it began to rain.",
    "was": "The game was starting when it began to rain.",
    "has": "The game has just started."
  }),
  createAdvancedQuestion("476", "The reason ____ he was absent was that he was ill.", ["why", "because", "that", "which"], "why", "reason 后接定语从句用 why。", "That is the reason why I'm here.", "误用 because。", GrammarCategory.RelativeClause, {
    "because": "He was absent because he was ill.",
    "that": "The reason that he gave was that he was ill.",
    "which": "The reason which he gave was that he was ill."
  }),
  createAdvancedQuestion("477", "____ you are here, you might as well stay.", ["Now that", "So that", "In order that", "Even if"], "Now that", "Now that 引导原因状语从句。", "Now that you are ready, let's go.", "误用 So that。", GrammarCategory.AdverbialClause, {
    "So that": "Stay here so that you can help.",
    "In order that": "In order that you may stay, I will help.",
    "Even if": "Even if you are here, you can't stay."
  }),
  createAdvancedQuestion("478", "The teacher, together with his students, ____ going to the park.", ["is", "are", "was", "were"], "is", "together with 不影响主语的数。", "The teacher, with his students, is coming.", "误用 are。", GrammarCategory.Tense, {
    "are": "The teacher and his students are going to the park.",
    "was": "The teacher was going to the park.",
    "were": "The students were going to the park."
  }),
  createAdvancedQuestion("479", "I wish I ____ the book yesterday.", ["read", "had read", "would read", "have read"], "had read", "wish 后接过去虚拟用过去完成时。", "I wish I had seen it.", "误用 read。", GrammarCategory.Tense, {
    "read": "I read the book yesterday.",
    "would read": "I wish I would read the book tomorrow.",
    "have read": "I have read the book many times."
  }),
  createAdvancedQuestion("480", "The man ____ car was stolen is my friend.", ["who", "whom", "whose", "which"], "whose", "whose 引导定语从句表示所属。", "The boy whose bike was stolen is here.", "误用 who。", GrammarCategory.RelativeClause, {
    "who": "The man who stole the car is my friend.",
    "whom": "The man whom you saw is my friend.",
    "which": "The car which was stolen is mine."
  }),
  createAdvancedQuestion("481", "____ by the teacher, the student worked harder.", ["Praising", "Praised", "To praise", "Praise"], "Praised", "过去分词作状语表示被动。", "Praised by his parents, he felt happy.", "误用 Praising。", GrammarCategory.NonFiniteVerbs, {
    "Praising": "Praising the student, the teacher felt happy.",
    "To praise": "To praise the student, the teacher gave a gift.",
    "Praise": "Praise the student and he will work harder."
  }),
  createAdvancedQuestion("482", "It is the first time that I ____ this book.", ["read", "readed", "have read", "had read"], "have read", "It is the first time that... 结构用现在完成时。", "It is the second time that he has been late.", "误用 read。", GrammarCategory.Tense, {
    "read": "I read this book every year.",
    "readed": "I read this book yesterday. (Incorrect form)",
    "had read": "I had read this book before you told me."
  }),
  createAdvancedQuestion("483", "____ you go, I will follow you.", ["Wherever", "However", "Whichever", "Whatever"], "Wherever", "Wherever 引导地点状语从句。", "Wherever you are, I'll find you.", "误用 However。", GrammarCategory.AdverbialClause, {
    "However": "However you go, I will follow you.",
    "Whichever": "Whichever way you go, I will follow you.",
    "Whatever": "Whatever you do, I will follow you."
  }),
  createAdvancedQuestion("484", "I'd rather you ____ anything about it.", ["don't say", "didn't say", "not say", "won't say"], "didn't say", "would rather 后接从句用虚拟语气。", "I'd rather you didn't tell him.", "误用 don't say。", GrammarCategory.Tense, {
    "don't say": "Please don't say anything.",
    "not say": "I suggest you not say anything.",
    "won't say": "I hope you won't say anything."
  }),
  createAdvancedQuestion("485", "The news ____ our team won the game is true.", ["that", "which", "what", "whether"], "that", "that 引导同位语从句。", "The fact that he is honest is clear.", "误用 which。", GrammarCategory.NounClause, {
    "which": "The news which he told me is true.",
    "what": "I don't know what the news is.",
    "whether": "The news whether we won is still unknown."
  }),
  createAdvancedQuestion("486", "____ the project, they had a celebration.", ["Completed", "Having completed", "To complete", "Complete"], "Having completed", "现在分词完成式表示主动且发生在前。", "Having finished the work, they left.", "误用 Completed。", GrammarCategory.NonFiniteVerbs, {
    "Completed": "The project completed, they had a celebration.",
    "To complete": "To complete the project, they worked hard.",
    "Complete": "Complete the project and then celebrate."
  }),
  createAdvancedQuestion("487", "It is important that he ____ the meeting.", ["attends", "attend", "attended", "will attend"], "attend", "It is important that... 虚拟语气用原形。", "It is vital that he be there.", "误用 attends。", GrammarCategory.NounClause, {
    "attends": "He attends the meeting every week.",
    "attended": "He attended the meeting yesterday.",
    "will attend": "He will attend the meeting tomorrow."
  }),
  createAdvancedQuestion("488", "The more you practice, ____ you will be.", ["the better", "better", "the best", "good"], "the better", "the + 比较级, the + 比较级。", "The more you read, the more you know.", "误用 better。", GrammarCategory.Comparison, {
    "better": "You will be better than before.",
    "the best": "You will be the best student.",
    "good": "You are a good student."
  }),
  createAdvancedQuestion("489", "I don't know ____ he is coming or not.", ["if", "whether", "that", "what"], "whether", "whether...or not 固定搭配。", "I wonder whether it is true.", "误用 if。", GrammarCategory.NounClause, {
    "if": "I don't know if he is coming.",
    "that": "I know that he is coming.",
    "what": "I don't know what he is doing."
  }),
  createAdvancedQuestion("490", "____ by the dog, the cat ran away.", ["Frightening", "Frightened", "To frighten", "Frighten"], "Frightened", "过去分词作状语表示被动。", "Frightened by the noise, the bird flew away.", "误用 Frightening。", GrammarCategory.NonFiniteVerbs, {
    "Frightening": "The dog was frightening, so the cat ran away.",
    "To frighten": "To frighten the cat, the dog barked.",
    "Frighten": "Don't frighten the cat."
  }),
  createAdvancedQuestion("491", "He ran so fast ____ he won the race.", ["that", "as", "which", "than"], "that", "so...that... 引导结果状语从句。", "He was so tired that he fell asleep.", "误用 as。", GrammarCategory.AdverbialClause, {
    "as": "He ran as fast as he could.",
    "which": "He ran fast, which helped him win.",
    "than": "He ran faster than I expected."
  }),
  createAdvancedQuestion("492", "____ you are tired, you should take a rest.", ["Since", "Though", "Unless", "Until"], "Since", "Since 引导原因状语从句，表示'既然'。", "Since you are here, let's start.", "误用 Though。", GrammarCategory.AdverbialClause, {
    "Though": "Though you are tired, you must finish it.",
    "Unless": "Unless you are tired, don't stop.",
    "Until": "Until you are tired, keep working."
  }),
  createAdvancedQuestion("493", "The reason ____ he failed was that he didn't study.", ["why", "because", "that", "which"], "why", "reason 后接定语从句用 why。", "That is the reason why I'm late.", "误用 because。", GrammarCategory.RelativeClause, {
    "because": "He failed because he didn't study.",
    "that": "The reason that he gave was false.",
    "which": "The reason which he gave was false."
  }),
  createAdvancedQuestion("494", "I'll give the prize to ____ wins the race.", ["who", "whoever", "whomever", "anyone"], "whoever", "whoever 引导名词性从句作主语。", "Whoever comes first wins.", "误用 who。", GrammarCategory.NounClause, {
    "who": "I know who wins the race.",
    "whomever": "I'll give the prize to whomever you choose.",
    "anyone": "I'll give the prize to anyone who wins."
  }),
  createAdvancedQuestion("495", "____ from the top of the tower, the people look like ants.", ["Seen", "Seeing", "To see", "See"], "Seen", "过去分词作状语表示被动。", "Seen from the air, the city is beautiful.", "误用 Seeing。", GrammarCategory.NonFiniteVerbs, {
    "Seeing": "Seeing the people from the tower, he was amazed.",
    "To see": "To see the people from the tower is interesting.",
    "See": "See the people from the tower and you will be amazed."
  }),
  createAdvancedQuestion("496", "It's high time that we ____ something about it.", ["do", "did", "will do", "should do"], "did", "It's high time that... 结构用过去式。", "It's time we started.", "误用 do。", GrammarCategory.Tense, {
    "do": "We must do something.",
    "will do": "I hope we will do something.",
    "should do": "It's high time that we should do something."
  }),
  createAdvancedQuestion("497", "He is the only man ____ I can trust.", ["who", "that", "which", "whom"], "that", "先行词被 the only 修饰用 that。", "He is the only one that knows.", "误用 who。", GrammarCategory.RelativeClause, {
    "who": "He is the man who I can trust.",
    "which": "This is the thing which I can trust.",
    "whom": "He is the man whom I can trust."
  }),
  createAdvancedQuestion("498", "____ he said is not true.", ["What", "That", "Which", "Whether"], "What", "What 引导主语从句作宾语。", "What I need is help.", "误用 that。", GrammarCategory.NounClause, {
    "That": "That he said it is not true.",
    "Which": "Which one he said is not true.",
    "Whether": "Whether what he said is true is unknown."
  }),
  createAdvancedQuestion("499", "I'm looking forward to ____ from you.", ["hear", "hearing", "heard", "to hear"], "hearing", "look forward to 后接动名词。", "I look forward to seeing you.", "误用 hear。", GrammarCategory.NonFiniteVerbs, {
    "hear": "I hope to hear from you.",
    "heard": "I have heard from you.",
    "to hear": "It is nice to hear from you."
  }),
  createAdvancedQuestion("500", "____, he is very wise.", ["Child as he is", "As he is a child", "Child although he is", "A child as he is"], "Child as he is", "as 引导让步状语从句倒装。", "Young as he is, he is wise.", "误用 A child as he is。", GrammarCategory.AdverbialClause, {
    "As he is a child": "As he is a child, he is very wise.",
    "Child although he is": "Although he is a child, he is very wise.",
    "A child as he is": "A child as he is, he needs guidance."
  }),
  createAdvancedQuestion("501", "____ he will win the game is still a question.", ["Whether", "If", "That", "Which"], "Whether", "Whether 引导主语从句。", "Whether he is right is unknown.", "误用 If (If 引导主语从句不能位于句首)。", GrammarCategory.NounClause, {
    "If": "I don't know if he will win.",
    "That": "That he will win is certain.",
    "Which": "Which one he will choose is a question."
  }),
  createAdvancedQuestion("502", "I'd rather you ____ here tomorrow.", ["stay", "stayed", "will stay", "should stay"], "stayed", "would rather 后接从句用虚拟语气表示将来。", "I'd rather you came tomorrow.", "误用 stay。", GrammarCategory.Tense, {
    "stay": "Please stay here tomorrow.",
    "will stay": "I hope you will stay here tomorrow.",
    "should stay": "It is suggested that you should stay here tomorrow."
  }),
  createAdvancedQuestion("503", "The idea ____ we should go for a picnic is great.", ["that", "which", "what", "whether"], "that", "that 引导同位语从句。", "The fact that he is late is true.", "误用 which。", GrammarCategory.NounClause, {
    "which": "The idea which he suggested is great.",
    "what": "I don't know what the idea is.",
    "whether": "The idea whether we should go is being discussed."
  }),
  createAdvancedQuestion("504", "____ the homework, he went to play football.", ["Finished", "Having finished", "To finish", "Finish"], "Having finished", "现在分词完成式表示动作发生在前。", "Having done the work, he left.", "误用 Finished。", GrammarCategory.NonFiniteVerbs, {
    "Finished": "The homework finished, he went to play football.",
    "To finish": "To finish the homework, he stayed at home.",
    "Finish": "Finish the homework and then play football."
  }),
  createAdvancedQuestion("505", "It is vital that the rules ____ followed.", ["are", "be", "were", "will be"], "be", "It is vital that... 虚拟语气用 be 原形。", "It is essential that he be informed.", "误用 are。", GrammarCategory.NounClause, {
    "are": "The rules are followed by everyone.",
    "were": "The rules were followed in the past.",
    "will be": "The rules will be followed in the future."
  }),
  createAdvancedQuestion("506", "The faster you walk, ____ you will get there.", ["the sooner", "sooner", "the soonest", "soon"], "the sooner", "the + 比较级, the + 比较级。", "The more you read, the more you learn.", "误用 sooner。", GrammarCategory.Comparison, {
    "sooner": "You will get there sooner than expected.",
    "the soonest": "He arrived the soonest of all.",
    "soon": "You will get there soon."
  }),
  createAdvancedQuestion("507", "I wonder ____ he has finished the work.", ["if", "whether", "that", "what"], "whether", "wonder 后接 whether/if 引导宾语从句。", "I wonder whether it is true.", "误用 that。", GrammarCategory.NounClause, {
    "if": "I wonder if he has finished the work.",
    "that": "I know that he has finished the work.",
    "what": "I wonder what he has finished."
  }),
  createAdvancedQuestion("508", "____ by the news, she burst into tears.", ["Shocking", "Shocked", "To shock", "Shock"], "Shocked", "过去分词作状语表示被动。", "Shocked by the accident, he was speechless.", "误用 Shocking。", GrammarCategory.NonFiniteVerbs, {
    "Shocking": "The news was shocking, so she cried.",
    "To shock": "To shock her, he told the bad news.",
    "Shock": "Don't shock her with the news."
  }),
  createAdvancedQuestion("509", "He was so tired ____ he couldn't walk any further.", ["that", "as", "which", "than"], "that", "so...that... 引导结果状语从句。", "He was so hungry that he ate everything.", "误用 as。", GrammarCategory.AdverbialClause, {
    "as": "He was as tired as a dog.",
    "which": "He was tired, which was obvious.",
    "than": "He was more tired than I thought."
  }),
  createAdvancedQuestion("510", "____ you are here, you might as well help me.", ["Since", "Though", "Unless", "Until"], "Since", "Since 引导原因状语从句，表示'既然'。", "Since you are late, you must apologize.", "误用 Though。", GrammarCategory.AdverbialClause, {
    "Though": "Though you are here, you can't help me.",
    "Unless": "Unless you are here, I can't finish it.",
    "Until": "Until you are here, I will wait."
  }),
  createAdvancedQuestion("511", "The reason ____ he was late was that he missed the bus.", ["why", "because", "that", "which"], "why", "reason 后接定语从句用 why。", "This is the reason why I'm late.", "误用 because。", GrammarCategory.RelativeClause, {
    "because": "He was late because he missed the bus.",
    "that": "The reason that he gave was true.",
    "which": "The reason which he gave was true."
  }),
  createAdvancedQuestion("512", "I'll give the book to ____ wants it.", ["who", "whoever", "whomever", "anyone"], "whoever", "whoever 引导名词性从句作主语。", "Whoever wants it can have it.", "误用 who。", GrammarCategory.NounClause, {
    "who": "I know who wants the book.",
    "whomever": "I'll give the book to whomever you like.",
    "anyone": "I'll give the book to anyone who wants it."
  }),
  createAdvancedQuestion("513", "____ from the hill, the city looks like a garden.", ["Seen", "Seeing", "To see", "See"], "Seen", "过去分词作状语表示被动。", "Seen from space, the earth is blue.", "误用 Seeing。", GrammarCategory.NonFiniteVerbs, {
    "Seeing": "Seeing the city from the hill, he was happy.",
    "To see": "To see the city from the hill, you must climb up.",
    "See": "See the city from the hill and you will like it."
  }),
  createAdvancedQuestion("514", "It's high time that we ____ something to stop pollution.", ["do", "did", "will do", "should do"], "did", "It's high time that... 结构用过去式。", "It's time we left.", "误用 do。", GrammarCategory.Tense, {
    "do": "We must do something to stop pollution.",
    "will do": "I hope we will do something soon.",
    "should do": "It's high time that we should do something."
  }),
  createAdvancedQuestion("515", "He is the only person ____ can solve the problem.", ["who", "that", "which", "whom"], "that", "先行词被 the only 修饰用 that。", "He is the only one that knows.", "误用 who。", GrammarCategory.RelativeClause, {
    "who": "He is the person who can solve it.",
    "which": "This is the thing which can solve it.",
    "whom": "He is the person whom you can ask."
  }),
  createAdvancedQuestion("516", "____ he said is very important.", ["What", "That", "Which", "Whether"], "What", "What 引导主语从句作宾语。", "What I want is this.", "误用 that。", GrammarCategory.NounClause, {
    "That": "That he said it is important.",
    "Which": "Which one he said is important.",
    "Whether": "Whether what he said is true is important."
  }),
  createAdvancedQuestion("517", "I'm looking forward to ____ from you soon.", ["hear", "hearing", "heard", "to hear"], "hearing", "look forward to 后接动名词。", "I look forward to seeing you.", "误用 hear。", GrammarCategory.NonFiniteVerbs, {
    "hear": "I hope to hear from you.",
    "heard": "I have heard from you.",
    "to hear": "It is nice to hear from you."
  }),
  createAdvancedQuestion("518", "____, he is very active.", ["Old as he is", "As he is old", "Old although he is", "An old as he is"], "Old as he is", "as 引导让步状语从句倒装。", "Young as he is, he is wise.", "误用 As he is old。", GrammarCategory.AdverbialClause, {
    "As he is old": "As he is old, he is very active.",
    "Old although he is": "Although he is old, he is active.",
    "An old as he is": "An old man as he is, he is active."
  }),
  createAdvancedQuestion("519", "The doctor suggested that he ____ a rest.", ["take", "takes", "took", "will take"], "take", "suggest 表示建议用虚拟语气。", "I suggest that you be careful.", "误用 takes。", GrammarCategory.NounClause, {
    "takes": "He takes a rest every day.",
    "took": "He took a rest yesterday.",
    "will take": "He will take a rest soon."
  }),
  createAdvancedQuestion("520", "He has two sons, both of ____ are doctors.", ["who", "whom", "them", "which"], "whom", "非限制性定语从句介词后用 whom。", "He has many friends, some of whom are teachers.", "误用 them。", GrammarCategory.RelativeClause, {
    "who": "He has a son who is a doctor.",
    "them": "He has two sons. Both of them are doctors.",
    "which": "He has two cars, both of which are new."
  }),
  createAdvancedQuestion("521", "Unless ____ to, he won't say a word.", ["spoken", "speaking", "to speak", "speak"], "spoken", "状语从句省略表示被动。", "Unless told, he won't know.", "误用 speaking。", GrammarCategory.AdverbialClause, {
    "speaking": "Speaking to him, she felt happy.",
    "to speak": "To speak to him, she went there.",
    "speak": "Please speak to him."
  }),
  createAdvancedQuestion("522", "The manager insisted that the work ____ finished before Friday.", ["be", "is", "was", "will be"], "be", "insist 表示要求用虚拟语气。", "He insisted that we go.", "误用 is。", GrammarCategory.NounClause, {
    "is": "The work is finished now.",
    "was": "The work was finished yesterday.",
    "will be": "The work will be finished soon."
  }),
  createAdvancedQuestion("523", "____ the project, they had a celebration.", ["Completed", "Having completed", "To complete", "Complete"], "Having completed", "现在分词完成式表示动作发生在前。", "Having finished the work, they left.", "误用 Completed。", GrammarCategory.NonFiniteVerbs, {
    "Completed": "The project completed, they had a celebration.",
    "To complete": "To complete the project, they worked hard.",
    "Complete": "Complete the project and then celebrate."
  }),
  createAdvancedQuestion("524", "This is the very book ____ I have been looking for.", ["that", "which", "who", "what"], "that", "先行词被 the very 修饰用 that。", "This is the very house that I bought.", "误用 which。", GrammarCategory.RelativeClause, {
    "which": "This is the book which I bought.",
    "who": "He is the person who wrote the book.",
    "what": "I don't know what book you want."
  }),
  createAdvancedQuestion("525", "He walked as if he ____ drunk.", ["is", "was", "were", "has been"], "were", "as if 引导虚拟语气。", "He talks as if he knew.", "误用 is。", GrammarCategory.AdverbialClause, {
    "is": "He is drunk.",
    "was": "He was drunk yesterday.",
    "has been": "He has been drunk for hours."
  }),
  createAdvancedQuestion("526", "I'll never forget the days ____ we spent together.", ["when", "which", "where", "what"], "which", "定语从句中作宾语用 which。", "This is the day which I will remember.", "误用 when。", GrammarCategory.RelativeClause, {
    "when": "I'll never forget the days when we were together.",
    "where": "This is the place where we spent our days.",
    "what": "I don't know what days you mean."
  }),
  createAdvancedQuestion("527", "____ no one to help him, he had to do it alone.", ["There being", "It being", "There was", "Because there was"], "There being", "独立主格结构。", "There being nothing to do, we left.", "误用 There was。", GrammarCategory.AbsoluteConstruction, {
    "It being": "It being late, he had to do it alone.",
    "There was": "There was no one to help him, so he did it alone.",
    "Because there was": "Because there was no one to help him, he did it alone."
  }),
  createAdvancedQuestion("528", "It is high time that the government ____ measures to stop pollution.", ["takes", "took", "will take", "should take"], "took", "It is high time that... 结构用过去式。", "It's time you went home.", "误用 takes。", GrammarCategory.Tense, {
    "takes": "The government takes measures every year.",
    "will take": "I hope the government will take measures.",
    "should take": "It is high time that the government should take measures."
  }),
  createAdvancedQuestion("529", "The question ____ we should go there has not been decided.", ["whether", "if", "that", "which"], "whether", "引导同位语从句用 whether。", "The question whether he will come is key.", "误用 if。", GrammarCategory.NounClause, {
    "if": "I don't know if we should go there.",
    "that": "The fact that we should go there is clear.",
    "which": "The question which he asked is important."
  }),
  createAdvancedQuestion("530", "____ for the help of the teacher, I would have failed.", ["But", "Except", "Besides", "But for"], "But for", "But for 引导虚拟语气。", "But for the map, we would have been lost.", "误用 But。", GrammarCategory.Conjunctions, {
    "But": "I tried, but I failed.",
    "Except": "Everyone helped except for the teacher.",
    "Besides": "Besides the teacher's help, I also need yours."
  }),
  createAdvancedQuestion("531", "The city ____ I visited last year is very beautiful.", ["where", "which", "when", "what"], "which", "定语从句中作宾语用 which。", "The city which I like most is here.", "误用 where。", GrammarCategory.RelativeClause, {
    "where": "The city where I lived last year is beautiful.",
    "when": "That was the time when I visited the city.",
    "what": "I don't know what city you visited."
  }),
  createAdvancedQuestion("532", "____ his age, he is very active.", ["Considering", "Considered", "To consider", "Consider"], "Considering", "Considering 作介词表示考虑到。", "Considering the price, it is good.", "误用 Considered。", GrammarCategory.NonFiniteVerbs, {
    "Considered": "He is considered to be active.",
    "To consider": "To consider his age, you must be patient.",
    "Consider": "Consider his age before you judge."
  }),
  createAdvancedQuestion("533", "I don't think it is a good idea, ____?", ["do I", "don't I", "is it", "isn't it"], "is it", "否定转移的反意疑问句。", "I don't think he is right, is he?", "误用 do I。", GrammarCategory.Tense, {
    "do I": "I don't think so, do I?",
    "don't I": "I think it is a good idea, don't I?",
    "isn't it": "It is a good idea, isn't it?"
  }),
  createAdvancedQuestion("534", "No sooner ____ the house than it began to rain.", ["he had entered", "had he entered", "did he enter", "he entered"], "had he entered", "No sooner...than... 倒装结构。", "No sooner had he left than it rained.", "误用 did he enter。", GrammarCategory.AdverbialClause, {
    "he had entered": "He had no sooner entered the house than it began to rain.",
    "did he enter": "No sooner did he enter the house than it began to rain.",
    "he entered": "He entered the house and it began to rain."
  }),
  createAdvancedQuestion("535", "The reason ____ he was absent was that he was ill.", ["why", "because", "that", "which"], "why", "reason 后接定语从句用 why。", "That is the reason why I'm late.", "误用 because。", GrammarCategory.RelativeClause, {
    "because": "He was absent because he was ill.",
    "that": "The reason that he gave was that he was ill.",
    "which": "The reason which he gave was that he was ill."
  }),
  createAdvancedQuestion("536", "____ you are here, you might as well stay.", ["Now that", "So that", "In order that", "Even if"], "Now that", "Now that 引导原因状语从句。", "Now that you are ready, let's go.", "误用 So that。", GrammarCategory.AdverbialClause, {
    "So that": "Stay here so that you can help.",
    "In order that": "In order that you may stay, I will help.",
    "Even if": "Even if you are here, you can't stay."
  }),
  createAdvancedQuestion("537", "The teacher, ____ with the students, is going to the museum.", ["along", "as well", "together", "as well as"], "together", "together with 不影响主语的数。", "The teacher, with his students, is coming.", "误用 are。", GrammarCategory.Tense, {
    "along": "The teacher came along with the students.",
    "as well": "The teacher is going, and the students as well.",
    "as well as": "The teacher as well as the students is going."
  }),
  createAdvancedQuestion("538", "I wish I ____ to the party last night.", ["went", "had gone", "would go", "have gone"], "had gone", "wish 后接过去虚拟用过去完成时。", "I wish I had seen it.", "误用 went。", GrammarCategory.Tense, {
    "went": "I went to the party last night.",
    "would go": "I wish I would go to the party tomorrow.",
    "have gone": "I have gone to the party many times."
  }),
  createAdvancedQuestion("539", "The boy ____ leg was broken was taken to the hospital.", ["who", "whom", "whose", "which"], "whose", "whose 引导定语从句表示所属。", "The boy whose bike was stolen is here.", "误用 who。", GrammarCategory.RelativeClause, {
    "who": "The boy who broke his leg was taken to the hospital.",
    "whom": "The boy whom you saw was taken to the hospital.",
    "which": "The leg which was broken was taken to the hospital."
  }),
  createAdvancedQuestion("540", "____ by the teacher, the student felt very happy.", ["Praising", "Praised", "To praise", "Praise"], "Praised", "过去分词作状语表示被动。", "Praised by his parents, he felt happy.", "误用 Praising。", GrammarCategory.NonFiniteVerbs, {
    "Praising": "Praising the student, the teacher felt happy.",
    "To praise": "To praise the student, the teacher gave a gift.",
    "Praise": "Praise the student and he will work harder."
  }),
  createAdvancedQuestion("541", "It is the first time that I ____ this film.", ["see", "saw", "have seen", "had seen"], "have seen", "It is the first time that... 结构用现在完成时。", "It is the second time that he has been late.", "误用 saw。", GrammarCategory.Tense, {
    "see": "I see this film every year.",
    "saw": "I saw this film yesterday.",
    "had seen": "I had seen this film before you told me."
  }),
  createAdvancedQuestion("542", "____ you go, I will follow you.", ["Wherever", "However", "Whichever", "Whatever"], "Wherever", "Wherever 引导地点状语从句。", "Wherever you are, I'll find you.", "误用 However。", GrammarCategory.AdverbialClause, {
    "However": "However you go, I will follow you.",
    "Whichever": "Whichever way you go, I will follow you.",
    "Whatever": "Whatever you do, I will follow you."
  }),
  createAdvancedQuestion("543", "I'd rather you ____ anything about it.", ["don't say", "didn't say", "not say", "won't say"], "didn't say", "would rather 后接从句用虚拟语气。", "I'd rather you didn't tell him.", "误用 don't say。", GrammarCategory.Tense, {
    "don't say": "Please don't say anything.",
    "not say": "I suggest you not say anything.",
    "won't say": "I hope you won't say anything."
  }),
  createAdvancedQuestion("544", "The news ____ our team won the game is true.", ["that", "which", "what", "whether"], "that", "that 引导同位语从句。", "The fact that he is honest is clear.", "误用 which。", GrammarCategory.NounClause, {
    "which": "The news which he told me is true.",
    "what": "I don't know what the news is.",
    "whether": "The news whether we won is still unknown."
  }),
  createAdvancedQuestion("545", "____ the project, they had a celebration.", ["Completed", "Having completed", "To complete", "Complete"], "Having completed", "现在分词完成式表示主动且发生在前。", "Having finished the work, they left.", "误用 Completed。", GrammarCategory.NonFiniteVerbs, {
    "Completed": "The project completed, they had a celebration.",
    "To complete": "To complete the project, they worked hard.",
    "Complete": "Complete the project and then celebrate."
  }),
  createAdvancedQuestion("546", "It is important that he ____ the meeting.", ["attends", "attend", "attended", "will attend"], "attend", "It is important that... 虚拟语气用原形。", "It is vital that he be there.", "误用 attends。", GrammarCategory.NounClause, {
    "attends": "He attends the meeting every week.",
    "attended": "He attended the meeting yesterday.",
    "will attend": "He will attend the meeting tomorrow."
  }),
  createAdvancedQuestion("547", "The more you practice, ____ you will be.", ["the better", "better", "the best", "good"], "the better", "the + 比较级, the + 比较级。", "The more you read, the more you know.", "误用 better。", GrammarCategory.Comparison, {
    "better": "You will be better than before.",
    "the best": "You will be the best student.",
    "good": "You are a good student."
  }),
  createAdvancedQuestion("548", "I don't know ____ he is coming or not.", ["if", "whether", "that", "what"], "whether", "whether...or not 固定搭配。", "I wonder whether it is true.", "误用 if。", GrammarCategory.NounClause, {
    "if": "I don't know if he is coming.",
    "that": "I know that he is coming.",
    "what": "I don't know what he is doing."
  }),
  createAdvancedQuestion("549", "____ by the dog, the cat ran away.", ["Frightening", "Frightened", "To frighten", "Frighten"], "Frightened", "过去分词作状语表示被动。", "Frightened by the noise, the bird flew away.", "误用 Frightening。", GrammarCategory.NonFiniteVerbs, {
    "Frightening": "The dog was frightening, so the cat ran away.",
    "To frighten": "To frighten the cat, the dog barked.",
    "Frighten": "Don't frighten the cat."
  }),
  createAdvancedQuestion("550", "He ran so fast ____ he won the race.", ["that", "as", "which", "than"], "that", "so...that... 引导结果状语从句。", "He was so tired that he fell asleep.", "误用 as。", GrammarCategory.AdverbialClause, {
    "as": "He ran as fast as he could.",
    "which": "He ran fast, which helped him win.",
    "than": "He ran faster than I expected."
  }),
  createAdvancedQuestion("551", "____ you are tired, you should take a rest.", ["Since", "Though", "Unless", "Until"], "Since", "Since 引导原因状语从句，表示'既然'。", "Since you are late, you must apologize.", "误用 Though。", GrammarCategory.AdverbialClause, {
    "Though": "Though you are tired, you must finish it.",
    "Unless": "Unless you are tired, don't stop.",
    "Until": "Until you are tired, keep working."
  }),
  createAdvancedQuestion("552", "The reason ____ he failed was that he didn't study.", ["why", "because", "that", "which"], "why", "reason 后接定语从句用 why。", "That is the reason why I'm late.", "误用 because。", GrammarCategory.RelativeClause, {
    "because": "He failed because he didn't study.",
    "that": "The reason that he gave was false.",
    "which": "The reason which he gave was false."
  }),
  createAdvancedQuestion("553", "I'll give the prize to ____ wins the race.", ["who", "whoever", "whomever", "anyone"], "whoever", "whoever 引导名词性从句作主语。", "Whoever comes first wins.", "误用 who。", GrammarCategory.NounClause, {
    "who": "I know who wins the race.",
    "whomever": "I'll give the prize to whomever you choose.",
    "anyone": "I'll give the prize to anyone who wins."
  }),
  createAdvancedQuestion("554", "____ from the top of the tower, the people look like ants.", ["Seen", "Seeing", "To see", "See"], "Seen", "过去分词作状语表示被动。", "Seen from the air, the city is beautiful.", "误用 Seeing。", GrammarCategory.NonFiniteVerbs, {
    "Seeing": "Seeing the people from the tower, he was amazed.",
    "To see": "To see the people from the tower is interesting.",
    "See": "See the people from the tower and you will be amazed."
  }),
  createAdvancedQuestion("555", "It's high time that we ____ something about it.", ["do", "did", "will do", "should do"], "did", "It's high time that... 结构用过去式。", "It's time we started.", "误用 do。", GrammarCategory.Tense, {
    "do": "We must do something.",
    "will do": "I hope we will do something.",
    "should do": "It's high time that we should do something."
  }),
  createAdvancedQuestion("556", "He is the only man ____ I can trust.", ["who", "that", "which", "whom"], "that", "先行词被 the only 修饰用 that。", "He is the only one that knows.", "误用 who。", GrammarCategory.RelativeClause, {
    "who": "He is the man who I can trust.",
    "which": "This is the thing which I can trust.",
    "whom": "He is the man whom I can trust."
  }),
  createAdvancedQuestion("557", "____ he said is not true.", ["What", "That", "Which", "Whether"], "What", "What 引导主语从句作宾语。", "What I need is help.", "误用 that。", GrammarCategory.NounClause, {
    "That": "That he said it is not true.",
    "Which": "Which one he said is not true.",
    "Whether": "Whether what he said is true is unknown."
  }),
  createAdvancedQuestion("558", "I'm looking forward to ____ from you.", ["hear", "hearing", "heard", "to hear"], "hearing", "look forward to 后接动名词。", "I look forward to seeing you.", "误用 hear。", GrammarCategory.NonFiniteVerbs, {
    "hear": "I hope to hear from you.",
    "heard": "I have heard from you.",
    "to hear": "It is nice to hear from you."
  }),
  createAdvancedQuestion("559", "____, he is very wise.", ["Child as he is", "As he is a child", "Child although he is", "A child as he is"], "Child as he is", "as 引导让步状语从句倒装。", "Young as he is, he is wise.", "误用 A child as he is。", GrammarCategory.AdverbialClause, {
    "As he is a child": "As he is a child, he is very wise.",
    "Child although he is": "Although he is a child, he is very wise.",
    "A child as he is": "A child as he is, he needs guidance."
  }),
  createAdvancedQuestion("560", "The teacher suggested that we ____ more practice.", ["have", "has", "had", "will have"], "have", "suggest 表示建议用虚拟语气。", "I suggest that you be careful.", "误用 has。", GrammarCategory.NounClause, {
    "has": "He has more practice every day.",
    "had": "He had more practice yesterday.",
    "will have": "He will have more practice soon."
  }),
  createAdvancedQuestion("561", "He has two brothers, both of ____ are students.", ["who", "whom", "them", "which"], "whom", "非限制性定语从句介词后用 whom。", "He has many friends, some of whom are teachers.", "误用 them。", GrammarCategory.RelativeClause, {
    "who": "He has a brother who is a student.",
    "them": "He has two brothers. Both of them are students.",
    "which": "He has two cars, both of which are new."
  }),
  createAdvancedQuestion("562", "Unless ____, he won't go.", ["invited", "inviting", "to invite", "invite"], "invited", "状语从句省略表示被动。", "Unless told, he won't know.", "误用 inviting。", GrammarCategory.AdverbialClause, {
    "inviting": "Inviting him, she felt happy.",
    "to invite": "To invite him, she wrote a letter.",
    "invite": "Please invite him."
  }),
  createAdvancedQuestion("563", "The manager insisted that the work ____ at once.", ["be done", "is done", "will be done", "done"], "be done", "insist 表示要求用虚拟语气。", "He insisted that we go.", "误用 is done。", GrammarCategory.NounClause, {
    "is done": "The work is done every day.",
    "will be done": "The work will be done tomorrow.",
    "done": "The work was done yesterday."
  }),
  createAdvancedQuestion("564", "____ the film, he went to bed.", ["Seen", "Having seen", "To see", "See"], "Having seen", "现在分词完成式表示主动且发生在前。", "Having finished the book, I returned it.", "误用 Seen。", GrammarCategory.NonFiniteVerbs, {
    "Seen": "The film seen, he went to bed.",
    "To see": "To see the film, he went to the cinema.",
    "See": "See the film and you will like it."
  }),
  createAdvancedQuestion("565", "This is the very house ____ I lived.", ["that", "where", "which", "when"], "where", "先行词是地点且在从句中作状语用 where。", "This is the house where I was born.", "误用 that。", GrammarCategory.RelativeClause, {
    "that": "This is the very house that I bought.",
    "which": "This is the house which I lived in.",
    "when": "That was the time when I lived there."
  }),
  createAdvancedQuestion("566", "He looks as if he ____ tired.", ["is", "was", "were", "has been"], "were", "as if 引导虚拟语气。", "He talks as if he knew.", "误用 is。", GrammarCategory.AdverbialClause, {
    "is": "He is tired.",
    "was": "He was tired yesterday.",
    "has been": "He has been tired for hours."
  }),
  createAdvancedQuestion("567", "I'll never forget the day ____ we first met.", ["when", "which", "where", "what"], "when", "定语从句中作状语用 when。", "This is the day when I was born.", "误用 which。", GrammarCategory.RelativeClause, {
    "which": "I'll never forget the day which we spent together.",
    "where": "This is the place where we first met.",
    "what": "I don't know what day it is."
  }),
  createAdvancedQuestion("568", "____ no one there, he had to wait.", ["There being", "It being", "There was", "Because there was"], "There being", "独立主格结构。", "There being nothing to do, we left.", "误用 There was。", GrammarCategory.AbsoluteConstruction, {
    "It being": "It being late, he had to wait.",
    "There was": "There was no one there, so he had to wait.",
    "Because there was": "Because there was no one there, he had to wait."
  }),
  createAdvancedQuestion("569", "It is high time that you ____ your homework.", ["do", "did", "will do", "should do"], "did", "It is high time that... 结构用过去式。", "It's time you went home.", "误用 do。", GrammarCategory.Tense, {
    "do": "You must do your homework.",
    "will do": "I hope you will do your homework.",
    "should do": "It is high time that you should do your homework."
  }),
  createAdvancedQuestion("570", "The question ____ he is honest is important.", ["whether", "if", "that", "which"], "whether", "引导同位语从句用 whether。", "The question whether it is true is key.", "误用 if。", GrammarCategory.NounClause, {
    "if": "I don't know if he is honest.",
    "that": "The fact that he is honest is important.",
    "which": "The question which he asked is important."
  }),
  createAdvancedQuestion("571", "____ for your advice, I would have made a mistake.", ["But", "Except", "Besides", "But for"], "But for", "But for 引导虚拟语气。", "But for the map, we would have been lost.", "误用 But。", GrammarCategory.Conjunctions, {
    "But": "I tried, but I failed.",
    "Except": "Everyone agreed except for you.",
    "Besides": "Besides your advice, I also need his help."
  }),
  createAdvancedQuestion("572", "The place ____ I visited last year is very beautiful.", ["where", "which", "when", "what"], "which", "定语从句中作宾语用 which。", "The place which I like most is here.", "误用 where。", GrammarCategory.RelativeClause, {
    "where": "The place where I lived last year is beautiful.",
    "when": "That was the time when I visited the place.",
    "what": "I don't know what place you visited."
  }),
  createAdvancedQuestion("573", "____ the circumstances, he did a good job.", ["Considering", "Considered", "To consider", "Consider"], "Considering", "Considering 作介词表示考虑到。", "Considering the price, it is good.", "误用 Considered。", GrammarCategory.NonFiniteVerbs, {
    "Considered": "He is considered to have done a good job.",
    "To consider": "To consider the circumstances, you must be fair.",
    "Consider": "Consider the circumstances before you judge."
  }),
  createAdvancedQuestion("574", "I don't think he will come, ____?", ["do I", "don't I", "will he", "won't he"], "will he", "否定转移的反意疑问句。", "I don't think he is right, is he?", "误用 do I。", GrammarCategory.Tense, {
    "do I": "I don't think so, do I?",
    "don't I": "I think he will come, don't I?",
    "won't he": "He will come, won't he?"
  }),
  createAdvancedQuestion("575", "No sooner ____ the game started than it began to rain.", ["had", "did", "was", "has"], "had", "No sooner...than... 倒装结构。", "No sooner had he left than it rained.", "误用 did。", GrammarCategory.AdverbialClause, {
    "did": "No sooner did the game start than it began to rain.",
    "was": "The game was starting when it began to rain.",
    "has": "The game has just started."
  }),
  createAdvancedQuestion("576", "The reason ____ he was absent was that he was ill.", ["why", "because", "that", "which"], "why", "reason 后接定语从句用 why。", "That is the reason why I'm here.", "误用 because。", GrammarCategory.RelativeClause, {
    "because": "He was absent because he was ill.",
    "that": "The reason that he gave was that he was ill.",
    "which": "The reason which he gave was that he was ill."
  }),
  createAdvancedQuestion("577", "____ you are here, you might as well stay.", ["Now that", "So that", "In order that", "Even if"], "Now that", "Now that 引导原因状语从句。", "Now that you are ready, let's go.", "误用 So that。", GrammarCategory.AdverbialClause, {
    "So that": "Stay here so that you can help.",
    "In order that": "In order that you may stay, I will help.",
    "Even if": "Even if you are here, you can't stay."
  }),
  createAdvancedQuestion("578", "The teacher, together with his students, ____ going to the park.", ["is", "are", "was", "were"], "is", "together with 不影响主语的数。", "The teacher, with his students, is coming.", "误用 are。", GrammarCategory.Tense, {
    "are": "The teacher and his students are going to the park.",
    "was": "The teacher was going to the park.",
    "were": "The students were going to the park."
  }),
  createAdvancedQuestion("579", "I wish I ____ the book yesterday.", ["read", "had read", "would read", "have read"], "had read", "wish 后接过去虚拟用过去完成时。", "I wish I had seen it.", "误用 read。", GrammarCategory.Tense, {
    "read": "I read the book yesterday.",
    "would read": "I wish I would read the book tomorrow.",
    "have read": "I have read the book many times."
  }),
  createAdvancedQuestion("580", "The man ____ car was stolen is my friend.", ["who", "whom", "whose", "which"], "whose", "whose 引导定语从句表示所属。", "The boy whose bike was stolen is here.", "误用 who。", GrammarCategory.RelativeClause, {
    "who": "The man who stole the car is my friend.",
    "whom": "The man whom you saw is my friend.",
    "which": "The car which was stolen is mine."
  }),
  createAdvancedQuestion("581", "____ by the teacher, the student worked harder.", ["Praising", "Praised", "To praise", "Praise"], "Praised", "过去分词作状语表示被动。", "Praised by his parents, he felt happy.", "误用 Praising。", GrammarCategory.NonFiniteVerbs, {
    "Praising": "Praising the student, the teacher felt happy.",
    "To praise": "To praise the student, the teacher gave a gift.",
    "Praise": "Praise the student and he will work harder."
  }),
  createAdvancedQuestion("582", "It is the first time that I ____ this book.", ["read", "readed", "have read", "had read"], "have read", "It is the first time that... 结构用现在完成时。", "It is the second time that he has been late.", "误用 read。", GrammarCategory.Tense, {
    "read": "I read this book every year.",
    "readed": "I read this book yesterday. (Incorrect form)",
    "had read": "I had read this book before you told me."
  }),
  createAdvancedQuestion("583", "____ you go, I will follow you.", ["Wherever", "However", "Whichever", "Whatever"], "Wherever", "Wherever 引导地点状语从句。", "Wherever you are, I'll find you.", "误用 However。", GrammarCategory.AdverbialClause, {
    "However": "However you go, I will follow you.",
    "Whichever": "Whichever way you go, I will follow you.",
    "Whatever": "Whatever you do, I will follow you."
  }),
  createAdvancedQuestion("584", "I'd rather you ____ anything about it.", ["don't say", "didn't say", "not say", "won't say"], "didn't say", "would rather 后接从句用虚拟语气。", "I'd rather you didn't tell him.", "误用 don't say。", GrammarCategory.Tense, {
    "don't say": "Please don't say anything.",
    "not say": "I suggest you not say anything.",
    "won't say": "I hope you won't say anything."
  }),
  createAdvancedQuestion("585", "The news ____ our team won the game is true.", ["that", "which", "what", "whether"], "that", "that 引导同位语从句。", "The fact that he is honest is clear.", "误用 which。", GrammarCategory.NounClause, {
    "which": "The news which he told me is true.",
    "what": "I don't know what the news is.",
    "whether": "The news whether we won is still unknown."
  }),
  createAdvancedQuestion("586", "____ the project, they had a celebration.", ["Completed", "Having completed", "To complete", "Complete"], "Having completed", "现在分词完成式表示主动且发生在前。", "Having finished the work, they left.", "误用 Completed。", GrammarCategory.NonFiniteVerbs, {
    "Completed": "The project completed, they had a celebration.",
    "To complete": "To complete the project, they worked hard.",
    "Complete": "Complete the project and then celebrate."
  }),
  createAdvancedQuestion("587", "It is important that he ____ the meeting.", ["attends", "attend", "attended", "will attend"], "attend", "It is important that... 虚拟语气用原形。", "It is vital that he be there.", "误用 attends。", GrammarCategory.NounClause, {
    "attends": "He attends the meeting every week.",
    "attended": "He attended the meeting yesterday.",
    "will attend": "He will attend the meeting tomorrow."
  }),
  createAdvancedQuestion("588", "The more you practice, ____ you will be.", ["the better", "better", "the best", "good"], "the better", "the + 比较级, the + 比较级。", "The more you read, the more you know.", "误用 better。", GrammarCategory.Comparison, {
    "better": "You will be better than before.",
    "the best": "You will be the best student.",
    "good": "You are a good student."
  }),
  createAdvancedQuestion("589", "I don't know ____ he is coming or not.", ["if", "whether", "that", "what"], "whether", "whether...or not 固定搭配。", "I wonder whether it is true.", "误用 if。", GrammarCategory.NounClause, {
    "if": "I don't know if he is coming.",
    "that": "I know that he is coming.",
    "what": "I don't know what he is doing."
  }),
  createAdvancedQuestion("590", "____ by the dog, the cat ran away.", ["Frightening", "Frightened", "To frighten", "Frighten"], "Frightened", "过去分词作状语表示被动。", "Frightened by the noise, the bird flew away.", "误用 Frightening。", GrammarCategory.NonFiniteVerbs, {
    "Frightening": "The dog was frightening, so the cat ran away.",
    "To frighten": "To frighten the cat, the dog barked.",
    "Frighten": "Don't frighten the cat."
  }),
  createAdvancedQuestion("591", "He ran so fast ____ he won the race.", ["that", "as", "which", "than"], "that", "so...that... 引导结果状语从句。", "He was so tired that he fell asleep.", "误用 as。", GrammarCategory.AdverbialClause, {
    "as": "He ran as fast as he could.",
    "which": "He ran fast, which helped him win.",
    "than": "He ran faster than I expected."
  }),
  createAdvancedQuestion("592", "____ you are tired, you should take a rest.", ["Since", "Though", "Unless", "Until"], "Since", "Since 引导原因状语从句，表示'既然'。", "Since you are here, let's start.", "误用 Though。", GrammarCategory.AdverbialClause, {
    "Though": "Though you are tired, you must finish it.",
    "Unless": "Unless you are tired, don't stop.",
    "Until": "Until you are tired, keep working."
  }),
  createAdvancedQuestion("593", "The reason ____ he failed was that he didn't study.", ["why", "because", "that", "which"], "why", "reason 后接定语从句用 why。", "That is the reason why I'm late.", "误用 because。", GrammarCategory.RelativeClause, {
    "because": "He failed because he didn't study.",
    "that": "The reason that he gave was false.",
    "which": "The reason which he gave was false."
  }),
  createAdvancedQuestion("594", "I'll give the prize to ____ wins the race.", ["who", "whoever", "whomever", "anyone"], "whoever", "whoever 引导名词性从句作主语。", "Whoever comes first wins.", "误用 who。", GrammarCategory.NounClause, {
    "who": "I know who wins the race.",
    "whomever": "I'll give the prize to whomever you choose.",
    "anyone": "I'll give the prize to anyone who wins."
  }),
  createAdvancedQuestion("595", "____ from the top of the tower, the people look like ants.", ["Seen", "Seeing", "To see", "See"], "Seen", "过去分词作状语表示被动。", "Seen from the air, the city is beautiful.", "误用 Seeing。", GrammarCategory.NonFiniteVerbs, {
    "Seeing": "Seeing the people from the tower, he was amazed.",
    "To see": "To see the people from the tower is interesting.",
    "See": "See the people from the tower and you will be amazed."
  }),
  createAdvancedQuestion("596", "It's high time that we ____ something about it.", ["do", "did", "will do", "should do"], "did", "It's high time that... 结构用过去式。", "It's time we started.", "误用 do。", GrammarCategory.Tense, {
    "do": "We must do something.",
    "will do": "I hope we will do something.",
    "should do": "It's high time that we should do something."
  }),
  createAdvancedQuestion("597", "He is the only man ____ I can trust.", ["who", "that", "which", "whom"], "that", "先行词被 the only 修饰用 that。", "He is the only one that knows.", "误用 who。", GrammarCategory.RelativeClause, {
    "who": "He is the man who I can trust.",
    "which": "This is the thing which I can trust.",
    "whom": "He is the man whom I can trust."
  }),
  createAdvancedQuestion("598", "____ he said is not true.", ["What", "That", "Which", "Whether"], "What", "What 引导主语从句作宾语。", "What I need is help.", "误用 that。", GrammarCategory.NounClause, {
    "That": "That he said it is not true.",
    "Which": "Which one he said is not true.",
    "Whether": "Whether what he said is true is unknown."
  }),
  createAdvancedQuestion("599", "I'm looking forward to ____ from you.", ["hear", "hearing", "heard", "to hear"], "hearing", "look forward to 后接动名词。", "I look forward to seeing you.", "误用 hear。", GrammarCategory.NonFiniteVerbs, {
    "hear": "I hope to hear from you.",
    "heard": "I have heard from you.",
    "to hear": "It is nice to hear from you."
  }),
  createAdvancedQuestion("600", "____, he is very wise.", ["Child as he is", "As he is a child", "Child although he is", "A child as he is"], "Child as he is", "as 引导让步状语从句倒装。", "Young as he is, he is wise.", "误用 A child as he is。", GrammarCategory.AdverbialClause, {
    "As he is a child": "As he is a child, he is very wise.",
    "Child although he is": "Although he is a child, he is very wise.",
    "A child as he is": "A child as he is, he needs guidance."
  }),
  createAdvancedQuestion("601", "____ he will come is still a question.", ["Whether", "If", "That", "Which"], "Whether", "Whether 引导主语从句。", "Whether he is right is unknown.", "误用 If (If 引导主语从句不能位于句首)。", GrammarCategory.NounClause, {
    "If": "I don't know if he will come.",
    "That": "That he will come is certain.",
    "Which": "Which one he will choose is a question."
  }),
  createAdvancedQuestion("602", "I'd rather you ____ here tomorrow.", ["stay", "stayed", "will stay", "should stay"], "stayed", "would rather 后接从句用虚拟语气表示将来。", "I'd rather you came tomorrow.", "误用 stay。", GrammarCategory.Tense, {
    "stay": "Please stay here tomorrow.",
    "will stay": "I hope you will stay here tomorrow.",
    "should stay": "It is suggested that you should stay here tomorrow."
  }),
  createAdvancedQuestion("603", "The idea ____ we should go for a picnic is great.", ["that", "which", "what", "whether"], "that", "that 引导同位语从句。", "The fact that he is late is true.", "误用 which。", GrammarCategory.NounClause, {
    "which": "The idea which he suggested is great.",
    "what": "I don't know what the idea is.",
    "whether": "The idea whether we should go is being discussed."
  }),
  createAdvancedQuestion("604", "____ the homework, he went to play football.", ["Finished", "Having finished", "To finish", "Finish"], "Having finished", "现在分词完成式表示动作发生在前。", "Having done the work, he left.", "误用 Finished。", GrammarCategory.NonFiniteVerbs, {
    "Finished": "The homework finished, he went to play football.",
    "To finish": "To finish the homework, he stayed at home.",
    "Finish": "Finish the homework and then play football."
  }),
  createAdvancedQuestion("605", "It is vital that the rules ____ followed.", ["are", "be", "were", "will be"], "be", "It is vital that... 虚拟语气用 be 原形。", "It is essential that he be informed.", "误用 are。", GrammarCategory.NounClause, {
    "are": "The rules are followed by everyone.",
    "were": "The rules were followed in the past.",
    "will be": "The rules will be followed in the future."
  }),
  createAdvancedQuestion("606", "The faster you walk, ____ you will get there.", ["the sooner", "sooner", "the soonest", "soon"], "the sooner", "the + 比较级, the + 比较级。", "The more you read, the more you learn.", "误用 sooner。", GrammarCategory.Comparison, {
    "sooner": "You will get there sooner than expected.",
    "the soonest": "He arrived the soonest of all.",
    "soon": "You will get there soon."
  }),
  createAdvancedQuestion("607", "I wonder ____ he has finished the work.", ["if", "whether", "that", "what"], "whether", "wonder 后接 whether/if 引导宾语从句。", "I wonder whether it is true.", "误用 that。", GrammarCategory.NounClause, {
    "if": "I wonder if he has finished the work.",
    "that": "I know that he has finished the work.",
    "what": "I wonder what he has finished."
  }),
  createAdvancedQuestion("608", "____ by the news, she burst into tears.", ["Shocking", "Shocked", "To shock", "Shock"], "Shocked", "过去分词作状语表示被动。", "Shocked by the accident, he was speechless.", "误用 Shocking。", GrammarCategory.NonFiniteVerbs, {
    "Shocking": "The news was shocking, so she cried.",
    "To shock": "To shock her, he told the bad news.",
    "Shock": "Don't shock her with the news."
  }),
  createAdvancedQuestion("609", "He was so tired ____ he couldn't walk any further.", ["that", "as", "which", "than"], "that", "so...that... 引导结果状语从句。", "He was so hungry that he ate everything.", "误用 as。", GrammarCategory.AdverbialClause, {
    "as": "He was as tired as a dog.",
    "which": "He was tired, which was obvious.",
    "than": "He was more tired than I thought."
  }),
  createAdvancedQuestion("610", "____ you are here, you might as well help me.", ["Since", "Though", "Unless", "Until"], "Since", "Since 引导原因状语从句，表示'既然'。", "Since you are late, you must apologize.", "误用 Though。", GrammarCategory.AdverbialClause, {
    "Though": "Though you are here, you can't help me.",
    "Unless": "Unless you are here, I can't finish it.",
    "Until": "Until you are here, I will wait."
  }),
  createAdvancedQuestion("611", "The reason ____ he was late was that he missed the bus.", ["why", "because", "that", "which"], "why", "reason 后接定语从句用 why。", "This is the reason why I'm late.", "误用 because。", GrammarCategory.RelativeClause, {
    "because": "He was late because he missed the bus.",
    "that": "The reason that he gave was true.",
    "which": "The reason which he gave was true."
  }),
  createAdvancedQuestion("612", "I'll give the book to ____ wants it.", ["who", "whoever", "whomever", "anyone"], "whoever", "whoever 引导名词性从句作主语。", "Whoever wants it can have it.", "误用 who。", GrammarCategory.NounClause, {
    "who": "I know who wants the book.",
    "whomever": "I'll give the book to whomever you like.",
    "anyone": "I'll give the book to anyone who wants it."
  }),
  createAdvancedQuestion("613", "____ from the hill, the city looks like a garden.", ["Seen", "Seeing", "To see", "See"], "Seen", "过去分词作状语表示被动。", "Seen from space, the earth is blue.", "误用 Seeing。", GrammarCategory.NonFiniteVerbs, {
    "Seeing": "Seeing the city from the hill, he was happy.",
    "To see": "To see the city from the hill, you must climb up.",
    "See": "See the city from the hill and you will like it."
  }),
  createAdvancedQuestion("614", "It's high time that we ____ something to stop pollution.", ["do", "did", "will do", "should do"], "did", "It's high time that... 结构用过去式。", "It's time we left.", "误用 do。", GrammarCategory.Tense, {
    "do": "We must do something to stop pollution.",
    "will do": "I hope we will do something soon.",
    "should do": "It's high time that we should do something."
  }),
  createAdvancedQuestion("615", "He is the only person ____ can solve the problem.", ["who", "that", "which", "whom"], "that", "先行词被 the only 修饰用 that。", "He is the only one that knows.", "误用 who。", GrammarCategory.RelativeClause, {
    "who": "He is the person who can solve it.",
    "which": "This is the thing which can solve it.",
    "whom": "He is the person whom you can ask."
  }),
  createAdvancedQuestion("616", "____ he said is very important.", ["What", "That", "Which", "Whether"], "What", "What 引导主语从句作宾语。", "What I want is this.", "误用 that。", GrammarCategory.NounClause, {
    "That": "That he said it is important.",
    "Which": "Which one he said is important.",
    "Whether": "Whether what he said is true is important."
  }),
  createAdvancedQuestion("617", "I'm looking forward to ____ from you soon.", ["hear", "hearing", "heard", "to hear"], "hearing", "look forward to 后接动名词。", "I look forward to seeing you.", "误用 hear。", GrammarCategory.NonFiniteVerbs, {
    "hear": "I hope to hear from you.",
    "heard": "I have heard from you.",
    "to hear": "It is nice to hear from you."
  }),
  createAdvancedQuestion("618", "____, he is very active.", ["Old as he is", "As he is old", "Old although he is", "An old as he is"], "Old as he is", "as 引导让步状语从句倒装。", "Young as he is, he is wise.", "误用 As he is old。", GrammarCategory.AdverbialClause, {
    "As he is old": "As he is old, he is very active.",
    "Old although he is": "Although he is old, he is active.",
    "An old as he is": "An old man as he is, he is active."
  }),
  createAdvancedQuestion("619", "The doctor suggested that he ____ a rest.", ["take", "takes", "took", "will take"], "take", "suggest 表示建议用虚拟语气。", "I suggest that you be careful.", "误用 takes。", GrammarCategory.NounClause, {
    "takes": "He takes a rest every day.",
    "took": "He took a rest yesterday.",
    "will take": "He will take a rest soon."
  }),
  createAdvancedQuestion("620", "He has two sons, both of ____ are doctors.", ["who", "whom", "them", "which"], "whom", "非限制性定语从句介词后用 whom。", "He has many friends, some of whom are teachers.", "误用 them。", GrammarCategory.RelativeClause, {
    "who": "He has a son who is a doctor.",
    "them": "He has two sons. Both of them are doctors.",
    "which": "He has two cars, both of which are new."
  }),
  createAdvancedQuestion("621", "Unless ____ to, he won't say a word.", ["spoken", "speaking", "to speak", "speak"], "spoken", "状语从句省略表示被动。", "Unless told, he won't know.", "误用 speaking。", GrammarCategory.AdverbialClause, {
    "speaking": "Speaking to him, she felt happy.",
    "to speak": "To speak to him, she went there.",
    "speak": "Please speak to him."
  }),
  createAdvancedQuestion("622", "The manager insisted that the work ____ finished before Friday.", ["be", "is", "was", "will be"], "be", "insist 表示要求用虚拟语气。", "He insisted that we go.", "误用 is。", GrammarCategory.NounClause, {
    "is": "The work is finished now.",
    "was": "The work was finished yesterday.",
    "will be": "The work will be finished soon."
  }),
  createAdvancedQuestion("623", "____ the project, they had a celebration.", ["Completed", "Having completed", "To complete", "Complete"], "Having completed", "现在分词完成式表示动作发生在前。", "Having finished the work, they left.", "误用 Completed。", GrammarCategory.NonFiniteVerbs, {
    "Completed": "The project completed, they had a celebration.",
    "To complete": "To complete the project, they worked hard.",
    "Complete": "Complete the project and then celebrate."
  }),
  createAdvancedQuestion("624", "This is the very book ____ I have been looking for.", ["that", "which", "who", "what"], "that", "先行词被 the very 修饰用 that。", "This is the very house that I bought.", "误用 which。", GrammarCategory.RelativeClause, {
    "which": "This is the book which I bought.",
    "who": "He is the person who wrote the book.",
    "what": "I don't know what book you want."
  }),
  createAdvancedQuestion("625", "He walked as if he ____ drunk.", ["is", "was", "were", "has been"], "were", "as if 引导虚拟语气。", "He talks as if he knew.", "误用 is。", GrammarCategory.AdverbialClause, {
    "is": "He is drunk.",
    "was": "He was drunk yesterday.",
    "has been": "He has been drunk for hours."
  }),
  createAdvancedQuestion("626", "I'll never forget the days ____ we spent together.", ["when", "which", "where", "what"], "which", "定语从句中作宾语用 which。", "This is the day which I will remember.", "误用 when。", GrammarCategory.RelativeClause, {
    "when": "I'll never forget the days when we were together.",
    "where": "This is the place where we spent our days.",
    "what": "I don't know what days you mean."
  }),
  createAdvancedQuestion("627", "____ no one to help him, he had to do it alone.", ["There being", "It being", "There was", "Because there was"], "There being", "独立主格结构。", "There being nothing to do, we left.", "误用 There was。", GrammarCategory.AbsoluteConstruction, {
    "It being": "It being late, he had to do it alone.",
    "There was": "There was no one to help him, so he did it alone.",
    "Because there was": "Because there was no one to help him, he did it alone."
  }),
  createAdvancedQuestion("628", "It is high time that the government ____ measures to stop pollution.", ["takes", "took", "will take", "should take"], "took", "It is high time that... 结构用过去式。", "It's time you went home.", "误用 takes。", GrammarCategory.Tense, {
    "takes": "The government takes measures every year.",
    "will take": "I hope the government will take measures.",
    "should take": "It is high time that the government should take measures."
  }),
  createAdvancedQuestion("629", "The question ____ we should go there has not been decided.", ["whether", "if", "that", "which"], "whether", "引导同位语从句用 whether。", "The question whether he will come is key.", "误用 if。", GrammarCategory.NounClause, {
    "if": "I don't know if we should go there.",
    "that": "The fact that we should go there is clear.",
    "which": "The question which he asked is important."
  }),
  createAdvancedQuestion("630", "____ for the help of the teacher, I would have failed.", ["But", "Except", "Besides", "But for"], "But for", "But for 引导虚拟语气。", "But for the map, we would have been lost.", "误用 But。", GrammarCategory.Conjunctions, {
    "But": "I tried, but I failed.",
    "Except": "Everyone helped except for the teacher.",
    "Besides": "Besides the teacher's help, I also need yours."
  }),
  createAdvancedQuestion("631", "The city ____ I visited last year is very beautiful.", ["where", "which", "when", "what"], "which", "定语从句中作宾语用 which。", "The city which I like most is here.", "误用 where。", GrammarCategory.RelativeClause, {
    "where": "The city where I lived last year is beautiful.",
    "when": "That was the time when I visited the city.",
    "what": "I don't know what city you visited."
  }),
  createAdvancedQuestion("632", "____ his age, he is very active.", ["Considering", "Considered", "To consider", "Consider"], "Considering", "Considering 作介词表示考虑到。", "Considering the price, it is good.", "误用 Considered。", GrammarCategory.NonFiniteVerbs, {
    "Considered": "He is considered to be active.",
    "To consider": "To consider his age, you must be patient.",
    "Consider": "Consider his age before you judge."
  }),
  createAdvancedQuestion("633", "I don't think it is a good idea, ____?", ["do I", "don't I", "is it", "isn't it"], "is it", "否定转移的反意疑问句。", "I don't think he is right, is he?", "误用 do I。", GrammarCategory.Tense, {
    "do I": "I don't think so, do I?",
    "don't I": "I think it is a good idea, don't I?",
    "isn't it": "It is a good idea, isn't it?"
  }),
  createAdvancedQuestion("634", "No sooner ____ the house than it began to rain.", ["he had entered", "had he entered", "did he enter", "he entered"], "had he entered", "No sooner...than... 倒装结构。", "No sooner had he left than it rained.", "误用 did he enter。", GrammarCategory.AdverbialClause, {
    "he had entered": "He had no sooner entered the house than it began to rain.",
    "did he enter": "No sooner did he enter the house than it began to rain.",
    "he entered": "He entered the house and it began to rain."
  }),
  createAdvancedQuestion("635", "The reason ____ he was absent was that he was ill.", ["why", "because", "that", "which"], "why", "reason 后接定语从句用 why。", "That is the reason why I'm late.", "误用 because。", GrammarCategory.RelativeClause, {
    "because": "He was absent because he was ill.",
    "that": "The reason that he gave was that he was ill.",
    "which": "The reason which he gave was that he was ill."
  }),
  createAdvancedQuestion("636", "____ you are here, you might as well stay.", ["Now that", "So that", "In order that", "Even if"], "Now that", "Now that 引导原因状语从句。", "Now that you are ready, let's go.", "误用 So that。", GrammarCategory.AdverbialClause, {
    "So that": "Stay here so that you can help.",
    "In order that": "In order that you may stay, I will help.",
    "Even if": "Even if you are here, you can't stay."
  }),
  createAdvancedQuestion("637", "The teacher, ____ with the students, is going to the museum.", ["along", "as well", "together", "as well as"], "together", "together with 不影响主语的数。", "The teacher, with his students, is coming.", "误用 are。", GrammarCategory.Tense, {
    "along": "The teacher came along with the students.",
    "as well": "The teacher is going, and the students as well.",
    "as well as": "The teacher as well as the students is going."
  }),
  createAdvancedQuestion("638", "I wish I ____ to the party last night.", ["went", "had gone", "would go", "have gone"], "had gone", "wish 后接过去虚拟用过去完成时。", "I wish I had seen it.", "误用 went。", GrammarCategory.Tense, {
    "went": "I went to the party last night.",
    "would go": "I wish I would go to the party tomorrow.",
    "have gone": "I have gone to the party many times."
  }),
  createAdvancedQuestion("639", "The boy ____ leg was broken was taken to the hospital.", ["who", "whom", "whose", "which"], "whose", "whose 引导定语从句表示所属。", "The boy whose bike was stolen is here.", "误用 who。", GrammarCategory.RelativeClause, {
    "who": "The boy who broke his leg was taken to the hospital.",
    "whom": "The boy whom you saw was taken to the hospital.",
    "which": "The leg which was broken was taken to the hospital."
  }),
  createAdvancedQuestion("640", "____ by the teacher, the student felt very happy.", ["Praising", "Praised", "To praise", "Praise"], "Praised", "过去分词作状语表示被动。", "Praised by his parents, he felt happy.", "误用 Praising。", GrammarCategory.NonFiniteVerbs, {
    "Praising": "Praising the student, the teacher felt happy.",
    "To praise": "To praise the student, the teacher gave a gift.",
    "Praise": "Praise the student and he will work harder."
  }),
  createAdvancedQuestion("641", "It is the first time that I ____ this film.", ["see", "saw", "have seen", "had seen"], "have seen", "It is the first time that... 结构用现在完成时。", "It is the second time that he has been late.", "误用 saw。", GrammarCategory.Tense, {
    "see": "I see this film every year.",
    "saw": "I saw this film yesterday.",
    "had seen": "I had seen this film before you told me."
  }),
  createAdvancedQuestion("642", "____ you go, I will follow you.", ["Wherever", "However", "Whichever", "Whatever"], "Wherever", "Wherever 引导地点状语从句。", "Wherever you are, I'll find you.", "误用 However。", GrammarCategory.AdverbialClause, {
    "However": "However you go, I will follow you.",
    "Whichever": "Whichever way you go, I will follow you.",
    "Whatever": "Whatever you do, I will follow you."
  }),
  createAdvancedQuestion("643", "I'd rather you ____ anything about it.", ["don't say", "didn't say", "not say", "won't say"], "didn't say", "would rather 后接从句用虚拟语气。", "I'd rather you didn't tell him.", "误用 don't say。", GrammarCategory.Tense, {
    "don't say": "Please don't say anything.",
    "not say": "I suggest you not say anything.",
    "won't say": "I hope you won't say anything."
  }),
  createAdvancedQuestion("644", "The news ____ our team won the game is true.", ["that", "which", "what", "whether"], "that", "that 引导同位语从句。", "The fact that he is honest is clear.", "误用 which。", GrammarCategory.NounClause, {
    "which": "The news which he told me is true.",
    "what": "I don't know what the news is.",
    "whether": "The news whether we won is still unknown."
  }),
  createAdvancedQuestion("645", "____ the project, they had a celebration.", ["Completed", "Having completed", "To complete", "Complete"], "Having completed", "现在分词完成式表示主动且发生在前。", "Having finished the work, they left.", "误用 Completed。", GrammarCategory.NonFiniteVerbs, {
    "Completed": "The project completed, they had a celebration.",
    "To complete": "To complete the project, they worked hard.",
    "Complete": "Complete the project and then celebrate."
  }),
  createAdvancedQuestion("646", "It is important that he ____ the meeting.", ["attends", "attend", "attended", "will attend"], "attend", "It is important that... 虚拟语气用原形。", "It is vital that he be there.", "误用 attends。", GrammarCategory.NounClause, {
    "attends": "He attends the meeting every week.",
    "attended": "He attended the meeting yesterday.",
    "will attend": "He will attend the meeting tomorrow."
  }),
  createAdvancedQuestion("647", "The more you practice, ____ you will be.", ["the better", "better", "the best", "good"], "the better", "the + 比较级, the + 比较级。", "The more you read, the more you know.", "误用 better。", GrammarCategory.Comparison, {
    "better": "You will be better than before.",
    "the best": "You will be the best student.",
    "good": "You are a good student."
  }),
  createAdvancedQuestion("648", "I don't know ____ he is coming or not.", ["if", "whether", "that", "what"], "whether", "whether...or not 固定搭配。", "I wonder whether it is true.", "误用 if。", GrammarCategory.NounClause, {
    "if": "I don't know if he is coming.",
    "that": "I know that he is coming.",
    "what": "I don't know what he is doing."
  }),
  createAdvancedQuestion("649", "____ by the dog, the cat ran away.", ["Frightening", "Frightened", "To frighten", "Frighten"], "Frightened", "过去分词作状语表示被动。", "Frightened by the noise, the bird flew away.", "误用 Frightening。", GrammarCategory.NonFiniteVerbs, {
    "Frightening": "The dog was frightening, so the cat ran away.",
    "To frighten": "To frighten the cat, the dog barked.",
    "Frighten": "Don't frighten the cat."
  }),
  createAdvancedQuestion("650", "He ran so fast ____ he won the race.", ["that", "as", "which", "than"], "that", "so...that... 引导结果状语从句。", "He was so tired that he fell asleep.", "误用 as。", GrammarCategory.AdverbialClause, {
    "as": "He ran as fast as he could.",
    "which": "He ran fast, which helped him win.",
    "than": "He ran faster than I expected."
  }),
  createAdvancedQuestion("651", "____ you are tired, you should take a rest.", ["Since", "Though", "Unless", "Until"], "Since", "Since 引导原因状语从句，表示'既然'。", "Since you are late, you must apologize.", "误用 Though。", GrammarCategory.AdverbialClause, {
    "Though": "Though you are tired, you must finish it.",
    "Unless": "Unless you are tired, don't stop.",
    "Until": "Until you are tired, keep working."
  }),
  createAdvancedQuestion("652", "The reason ____ he failed was that he didn't study.", ["why", "because", "that", "which"], "why", "reason 后接定语从句用 why。", "That is the reason why I'm late.", "误用 because。", GrammarCategory.RelativeClause, {
    "because": "He failed because he didn't study.",
    "that": "The reason that he gave was false.",
    "which": "The reason which he gave was false."
  }),
  createAdvancedQuestion("653", "I'll give the prize to ____ wins the race.", ["who", "whoever", "whomever", "anyone"], "whoever", "whoever 引导名词性从句作主语。", "Whoever comes first wins.", "误用 who。", GrammarCategory.NounClause, {
    "who": "I know who wins the race.",
    "whomever": "I'll give the prize to whomever you choose.",
    "anyone": "I'll give the prize to anyone who wins."
  }),
  createAdvancedQuestion("654", "____ from the top of the tower, the people look like ants.", ["Seen", "Seeing", "To see", "See"], "Seen", "过去分词作状语表示被动。", "Seen from the air, the city is beautiful.", "误用 Seeing。", GrammarCategory.NonFiniteVerbs, {
    "Seeing": "Seeing the people from the tower, he was amazed.",
    "To see": "To see the people from the tower is interesting.",
    "See": "See the people from the tower and you will be amazed."
  }),
  createAdvancedQuestion("655", "It's high time that we ____ something about it.", ["do", "did", "will do", "should do"], "did", "It's high time that... 结构用过去式。", "It's time we started.", "误用 do。", GrammarCategory.Tense, {
    "do": "We must do something.",
    "will do": "I hope we will do something.",
    "should do": "It's high time that we should do something."
  }),
  createAdvancedQuestion("656", "He is the only man ____ I can trust.", ["who", "that", "which", "whom"], "that", "先行词被 the only 修饰用 that。", "He is the only one that knows.", "误用 who。", GrammarCategory.RelativeClause, {
    "who": "He is the man who I can trust.",
    "which": "This is the thing which I can trust.",
    "whom": "He is the man whom I can trust."
  }),
  createAdvancedQuestion("657", "____ he said is not true.", ["What", "That", "Which", "Whether"], "What", "What 引导主语从句作宾语。", "What I need is help.", "误用 that。", GrammarCategory.NounClause, {
    "That": "That he said it is not true.",
    "Which": "Which one he said is not true.",
    "Whether": "Whether what he said is true is unknown."
  }),
  createAdvancedQuestion("658", "I'm looking forward to ____ from you.", ["hear", "hearing", "heard", "to hear"], "hearing", "look forward to 后接动名词。", "I look forward to seeing you.", "误用 hear。", GrammarCategory.NonFiniteVerbs, {
    "hear": "I hope to hear from you.",
    "heard": "I have heard from you.",
    "to hear": "It is nice to hear from you."
  }),
  createAdvancedQuestion("659", "____, he is very wise.", ["Child as he is", "As he is a child", "Child although he is", "A child as he is"], "Child as he is", "as 引导让步状语从句倒装。", "Young as he is, he is wise.", "误用 A child as he is。", GrammarCategory.AdverbialClause, {
    "As he is a child": "As he is a child, he is very wise.",
    "Child although he is": "Although he is a child, he is very wise.",
    "A child as he is": "A child as he is, he needs guidance."
  }),
  createAdvancedQuestion("660", "The teacher suggested that we ____ more practice.", ["have", "has", "had", "will have"], "have", "suggest 表示建议用虚拟语气。", "I suggest that you be careful.", "误用 has。", GrammarCategory.NounClause, {
    "has": "He has more practice every day.",
    "had": "He had more practice yesterday.",
    "will have": "He will have more practice soon."
  }),
  createAdvancedQuestion("661", "He has two brothers, both of ____ are students.", ["who", "whom", "them", "which"], "whom", "非限制性定语从句介词后用 whom。", "He has many friends, some of whom are teachers.", "误用 them。", GrammarCategory.RelativeClause, {
    "who": "He has a brother who is a student.",
    "them": "He has two brothers. Both of them are students.",
    "which": "He has two cars, both of which are new."
  }),
  createAdvancedQuestion("662", "Unless ____, he won't go.", ["invited", "inviting", "to invite", "invite"], "invited", "状语从句省略表示被动。", "Unless told, he won't know.", "误用 inviting。", GrammarCategory.AdverbialClause, {
    "inviting": "Inviting him, she felt happy.",
    "to invite": "To invite him, she wrote a letter.",
    "invite": "Please invite him."
  }),
  createAdvancedQuestion("663", "The manager insisted that the work ____ at once.", ["be done", "is done", "will be done", "done"], "be done", "insist 表示要求用虚拟语气。", "He insisted that we go.", "误用 is done。", GrammarCategory.NounClause, {
    "is done": "The work is done every day.",
    "will be done": "The work will be done tomorrow.",
    "done": "The work was done yesterday."
  }),
  createAdvancedQuestion("664", "____ the film, he went to bed.", ["Seen", "Having seen", "To see", "See"], "Having seen", "现在分词完成式表示主动且发生在前。", "Having finished the book, I returned it.", "误用 Seen。", GrammarCategory.NonFiniteVerbs, {
    "Seen": "The film seen, he went to bed.",
    "To see": "To see the film, he went to the cinema.",
    "See": "See the film and you will like it."
  }),
  createAdvancedQuestion("665", "This is the very house ____ I lived.", ["that", "where", "which", "when"], "where", "先行词是地点且在从句中作状语用 where。", "This is the house where I was born.", "误用 that。", GrammarCategory.RelativeClause, {
    "that": "This is the very house that I bought.",
    "which": "This is the house which I lived in.",
    "when": "That was the time when I lived there."
  }),
  createAdvancedQuestion("666", "He looks as if he ____ tired.", ["is", "was", "were", "has been"], "were", "as if 引导虚拟语气。", "He talks as if he knew.", "误用 is。", GrammarCategory.AdverbialClause, {
    "is": "He is tired.",
    "was": "He was tired yesterday.",
    "has been": "He has been tired for hours."
  }),
  createAdvancedQuestion("667", "I'll never forget the day ____ we first met.", ["when", "which", "where", "what"], "when", "定语从句中作状语用 when。", "This is the day when I was born.", "误用 which。", GrammarCategory.RelativeClause, {
    "which": "I'll never forget the day which we spent together.",
    "where": "This is the place where we first met.",
    "what": "I don't know what day it is."
  }),
  createAdvancedQuestion("668", "____ no one there, he had to wait.", ["There being", "It being", "There was", "Because there was"], "There being", "独立主格结构。", "There being nothing to do, we left.", "误用 There was。", GrammarCategory.AbsoluteConstruction, {
    "It being": "It being late, he had to wait.",
    "There was": "There was no one there, so he had to wait.",
    "Because there was": "Because there was no one there, he had to wait."
  }),
  createAdvancedQuestion("669", "It is high time that you ____ your homework.", ["do", "did", "will do", "should do"], "did", "It is high time that... 结构用过去式。", "It's time you went home.", "误用 do。", GrammarCategory.Tense, {
    "do": "You must do your homework.",
    "will do": "I hope you will do your homework.",
    "should do": "It is high time that you should do your homework."
  }),
  createAdvancedQuestion("670", "The question ____ he is honest is important.", ["whether", "if", "that", "which"], "whether", "引导同位语从句用 whether。", "The question whether it is true is key.", "误用 if。", GrammarCategory.NounClause, {
    "if": "I don't know if he is honest.",
    "that": "The fact that he is honest is important.",
    "which": "The question which he asked is important."
  }),
  createAdvancedQuestion("671", "____ for your advice, I would have made a mistake.", ["But", "Except", "Besides", "But for"], "But for", "But for 引导虚拟语气。", "But for the map, we would have been lost.", "误用 But。", GrammarCategory.Conjunctions, {
    "But": "I tried, but I failed.",
    "Except": "Everyone agreed except for you.",
    "Besides": "Besides your advice, I also need his help."
  }),
  createAdvancedQuestion("672", "The place ____ I visited last year is very beautiful.", ["where", "which", "when", "what"], "which", "定语从句中作宾语用 which。", "The place which I like most is here.", "误用 where。", GrammarCategory.RelativeClause, {
    "where": "The place where I lived last year is beautiful.",
    "when": "That was the time when I visited the place.",
    "what": "I don't know what place you visited."
  }),
  createAdvancedQuestion("673", "____ the circumstances, he did a good job.", ["Considering", "Considered", "To consider", "Consider"], "Considering", "Considering 作介词表示考虑到。", "Considering the price, it is good.", "误用 Considered。", GrammarCategory.NonFiniteVerbs, {
    "Considered": "He is considered to have done a good job.",
    "To consider": "To consider the circumstances, you must be fair.",
    "Consider": "Consider the circumstances before you judge."
  }),
  createAdvancedQuestion("674", "I don't think he will come, ____?", ["do I", "don't I", "will he", "won't he"], "will he", "否定转移的反意疑问句。", "I don't think he is right, is he?", "误用 do I。", GrammarCategory.Tense, {
    "do I": "I don't think so, do I?",
    "don't I": "I think he will come, don't I?",
    "won't he": "He will come, won't he?"
  }),
  createAdvancedQuestion("675", "No sooner ____ the game started than it began to rain.", ["had", "did", "was", "has"], "had", "No sooner...than... 倒装结构。", "No sooner had he left than it rained.", "误用 did。", GrammarCategory.AdverbialClause, {
    "did": "No sooner did the game start than it began to rain.",
    "was": "The game was starting when it began to rain.",
    "has": "The game has just started."
  }),
  createAdvancedQuestion("676", "The reason ____ he was absent was that he was ill.", ["why", "because", "that", "which"], "why", "reason 后接定语从句用 why。", "That is the reason why I'm here.", "误用 because。", GrammarCategory.RelativeClause, {
    "because": "He was absent because he was ill.",
    "that": "The reason that he gave was that he was ill.",
    "which": "The reason which he gave was that he was ill."
  }),
  createAdvancedQuestion("677", "____ you are here, you might as well stay.", ["Now that", "So that", "In order that", "Even if"], "Now that", "Now that 引导原因状语从句。", "Now that you are ready, let's go.", "误用 So that。", GrammarCategory.AdverbialClause, {
    "So that": "Stay here so that you can help.",
    "In order that": "In order that you may stay, I will help.",
    "Even if": "Even if you are here, you can't stay."
  }),
  createAdvancedQuestion("678", "The teacher, together with his students, ____ going to the park.", ["is", "are", "was", "were"], "is", "together with 不影响主语的数。", "The teacher, with his students, is coming.", "误用 are。", GrammarCategory.Tense, {
    "are": "The teacher and his students are going to the park.",
    "was": "The teacher was going to the park.",
    "were": "The students were going to the park."
  }),
  createAdvancedQuestion("679", "I wish I ____ the book yesterday.", ["read", "had read", "would read", "have read"], "had read", "wish 后接过去虚拟用过去完成时。", "I wish I had seen it.", "误用 read。", GrammarCategory.Tense, {
    "read": "I read the book yesterday.",
    "would read": "I wish I would read the book tomorrow.",
    "have read": "I have read the book many times."
  }),
  createAdvancedQuestion("680", "The man ____ car was stolen is my friend.", ["who", "whom", "whose", "which"], "whose", "whose 引导定语从句表示所属。", "The boy whose bike was stolen is here.", "误用 who。", GrammarCategory.RelativeClause, {
    "who": "The man who stole the car is my friend.",
    "whom": "The man whom you saw is my friend.",
    "which": "The car which was stolen is mine."
  }),
  createAdvancedQuestion("681", "____ by the teacher, the student worked harder.", ["Praising", "Praised", "To praise", "Praise"], "Praised", "过去分词作状语表示被动。", "Praised by his parents, he felt happy.", "误用 Praising。", GrammarCategory.NonFiniteVerbs, {
    "Praising": "Praising the student, the teacher felt happy.",
    "To praise": "To praise the student, the teacher gave a gift.",
    "Praise": "Praise the student and he will work harder."
  }),
  createAdvancedQuestion("682", "It is the first time that I ____ this book.", ["read", "readed", "have read", "had read"], "have read", "It is the first time that... 结构用现在完成时。", "It is the second time that he has been late.", "误用 read。", GrammarCategory.Tense, {
    "read": "I read this book every year.",
    "readed": "I read this book yesterday. (Incorrect form)",
    "had read": "I had read this book before you told me."
  }),
  createAdvancedQuestion("683", "____ you go, I will follow you.", ["Wherever", "However", "Whichever", "Whatever"], "Wherever", "Wherever 引导地点状语从句。", "Wherever you are, I'll find you.", "误用 However。", GrammarCategory.AdverbialClause, {
    "However": "However you go, I will follow you.",
    "Whichever": "Whichever way you go, I will follow you.",
    "Whatever": "Whatever you do, I will follow you."
  }),
  createAdvancedQuestion("684", "I'd rather you ____ anything about it.", ["don't say", "didn't say", "not say", "won't say"], "didn't say", "would rather 后接从句用虚拟语气。", "I'd rather you didn't tell him.", "误用 don't say。", GrammarCategory.Tense, {
    "don't say": "Please don't say anything.",
    "not say": "I suggest you not say anything.",
    "won't say": "I hope you won't say anything."
  }),
  createAdvancedQuestion("685", "The news ____ our team won the game is true.", ["that", "which", "what", "whether"], "that", "that 引导同位语从句。", "The fact that he is honest is clear.", "误用 which。", GrammarCategory.NounClause, {
    "which": "The news which he told me is true.",
    "what": "I don't know what the news is.",
    "whether": "The news whether we won is still unknown."
  }),
  createAdvancedQuestion("686", "____ the project, they had a celebration.", ["Completed", "Having completed", "To complete", "Complete"], "Having completed", "现在分词完成式表示主动且发生在前。", "Having finished the work, they left.", "误用 Completed。", GrammarCategory.NonFiniteVerbs, {
    "Completed": "The project completed, they had a celebration.",
    "To complete": "To complete the project, they worked hard.",
    "Complete": "Complete the project and then celebrate."
  }),
  createAdvancedQuestion("687", "It is important that he ____ the meeting.", ["attends", "attend", "attended", "will attend"], "attend", "It is important that... 虚拟语气用原形。", "It is vital that he be there.", "误用 attends。", GrammarCategory.NounClause, {
    "attends": "He attends the meeting every week.",
    "attended": "He attended the meeting yesterday.",
    "will attend": "He will attend the meeting tomorrow."
  }),
  createAdvancedQuestion("688", "The more you practice, ____ you will be.", ["the better", "better", "the best", "good"], "the better", "the + 比较级, the + 比较级。", "The more you read, the more you know.", "误用 better。", GrammarCategory.Comparison, {
    "better": "You will be better than before.",
    "the best": "You will be the best student.",
    "good": "You are a good student."
  }),
  createAdvancedQuestion("689", "I don't know ____ he is coming or not.", ["if", "whether", "that", "what"], "whether", "whether...or not 固定搭配。", "I wonder whether it is true.", "误用 if。", GrammarCategory.NounClause, {
    "if": "I don't know if he is coming.",
    "that": "I know that he is coming.",
    "what": "I don't know what he is doing."
  }),
  createAdvancedQuestion("690", "____ by the dog, the cat ran away.", ["Frightening", "Frightened", "To frighten", "Frighten"], "Frightened", "过去分词作状语表示被动。", "Frightened by the noise, the bird flew away.", "误用 Frightening。", GrammarCategory.NonFiniteVerbs, {
    "Frightening": "The dog was frightening, so the cat ran away.",
    "To frighten": "To frighten the cat, the dog barked.",
    "Frighten": "Don't frighten the cat."
  }),
  createAdvancedQuestion("691", "He ran so fast ____ he won the race.", ["that", "as", "which", "than"], "that", "so...that... 引导结果状语从句。", "He was so tired that he fell asleep.", "误用 as。", GrammarCategory.AdverbialClause, {
    "as": "He ran as fast as he could.",
    "which": "He ran fast, which helped him win.",
    "than": "He ran faster than I expected."
  }),
  createAdvancedQuestion("692", "____ you are tired, you should take a rest.", ["Since", "Though", "Unless", "Until"], "Since", "Since 引导原因状语从句，表示'既然'。", "Since you are here, let's start.", "误用 Though。", GrammarCategory.AdverbialClause, {
    "Though": "Though you are tired, you must finish it.",
    "Unless": "Unless you are tired, don't stop.",
    "Until": "Until you are tired, keep working."
  }),
  createAdvancedQuestion("693", "The reason ____ he failed was that he didn't study.", ["why", "because", "that", "which"], "why", "reason 后接定语从句用 why。", "That is the reason why I'm late.", "误用 because。", GrammarCategory.RelativeClause, {
    "because": "He failed because he didn't study.",
    "that": "The reason that he gave was false.",
    "which": "The reason which he gave was false."
  }),
  createAdvancedQuestion("694", "I'll give the prize to ____ wins the race.", ["who", "whoever", "whomever", "anyone"], "whoever", "whoever 引导名词性从句作主语。", "Whoever comes first wins.", "误用 who。", GrammarCategory.NounClause, {
    "who": "I know who wins the race.",
    "whomever": "I'll give the prize to whomever you choose.",
    "anyone": "I'll give the prize to anyone who wins."
  }),
  createAdvancedQuestion("695", "____ from the top of the tower, the people look like ants.", ["Seen", "Seeing", "To see", "See"], "Seen", "过去分词作状语表示被动。", "Seen from the air, the city is beautiful.", "误用 Seeing。", GrammarCategory.NonFiniteVerbs, {
    "Seeing": "Seeing the people from the tower, he was amazed.",
    "To see": "To see the people from the tower is interesting.",
    "See": "See the people from the tower and you will be amazed."
  }),
  createAdvancedQuestion("696", "It's high time that we ____ something about it.", ["do", "did", "will do", "should do"], "did", "It's high time that... 结构用过去式。", "It's time we started.", "误用 do。", GrammarCategory.Tense, {
    "do": "We must do something.",
    "will do": "I hope we will do something.",
    "should do": "It's high time that we should do something."
  }),
  createAdvancedQuestion("697", "He is the only man ____ I can trust.", ["who", "that", "which", "whom"], "that", "先行词被 the only 修饰用 that。", "He is the only one that knows.", "误用 who。", GrammarCategory.RelativeClause, {
    "who": "He is the man who I can trust.",
    "which": "This is the thing which I can trust.",
    "whom": "He is the man whom I can trust."
  }),
  createAdvancedQuestion("698", "____ he said is not true.", ["What", "That", "Which", "Whether"], "What", "What 引导主语从句作宾语。", "What I need is help.", "误用 that。", GrammarCategory.NounClause, {
    "That": "That he said it is not true.",
    "Which": "Which one he said is not true.",
    "Whether": "Whether what he said is true is unknown."
  }),
  createAdvancedQuestion("699", "I'm looking forward to ____ from you.", ["hear", "hearing", "heard", "to hear"], "hearing", "look forward to 后接动名词。", "I look forward to seeing you.", "误用 hear。", GrammarCategory.NonFiniteVerbs, {
    "hear": "I hope to hear from you.",
    "heard": "I have heard from you.",
    "to hear": "It is nice to hear from you."
  }),
  createAdvancedQuestion("700", "____, he is very wise.", ["Child as he is", "As he is a child", "Child although he is", "A child as he is"], "Child as he is", "as 引导让步状语从句倒装。", "Young as he is, he is wise.", "误用 A child as he is。", GrammarCategory.AdverbialClause, {
    "As he is a child": "As he is a child, he is very wise.",
    "Child although he is": "Although he is a child, he is very wise.",
    "A child as he is": "A child as he is, he needs guidance."
  }),
  createAdvancedQuestion("701", "____ he will come is still a question.", ["Whether", "If", "That", "Which"], "Whether", "Whether 引导主语从句。", "Whether he is right is unknown.", "误用 If (If 引导主语从句不能位于句首)。", GrammarCategory.NounClause, {
    "If": "I don't know if he will come.",
    "That": "That he will come is certain.",
    "Which": "Which one he will choose is a question."
  }),
  createAdvancedQuestion("702", "I'd rather you ____ here tomorrow.", ["stay", "stayed", "will stay", "should stay"], "stayed", "would rather 后接从句用虚拟语气表示将来。", "I'd rather you came tomorrow.", "误用 stay。", GrammarCategory.Tense, {
    "stay": "Please stay here tomorrow.",
    "will stay": "I hope you will stay here tomorrow.",
    "should stay": "It is suggested that you should stay here tomorrow."
  }),
  createAdvancedQuestion("703", "The idea ____ we should go for a picnic is great.", ["that", "which", "what", "whether"], "that", "that 引导同位语从句。", "The fact that he is late is true.", "误用 which。", GrammarCategory.NounClause, {
    "which": "The idea which he suggested is great.",
    "what": "I don't know what the idea is.",
    "whether": "The idea whether we should go is being discussed."
  }),
  createAdvancedQuestion("704", "____ the homework, he went to play football.", ["Finished", "Having finished", "To finish", "Finish"], "Having finished", "现在分词完成式表示动作发生在前。", "Having done the work, he left.", "误用 Finished。", GrammarCategory.NonFiniteVerbs, {
    "Finished": "The homework finished, he went to play football.",
    "To finish": "To finish the homework, he stayed at home.",
    "Finish": "Finish the homework and then play football."
  }),
  createAdvancedQuestion("705", "It is vital that the rules ____ followed.", ["are", "be", "were", "will be"], "be", "It is vital that... 虚拟语气用 be 原形。", "It is essential that he be informed.", "误用 are。", GrammarCategory.NounClause, {
    "are": "The rules are followed by everyone.",
    "were": "The rules were followed in the past.",
    "will be": "The rules will be followed in the future."
  }),
  createAdvancedQuestion("706", "The faster you walk, ____ you will get there.", ["the sooner", "sooner", "the soonest", "soon"], "the sooner", "the + 比较级, the + 比较级。", "The more you read, the more you learn.", "误用 sooner。", GrammarCategory.Comparison, {
    "sooner": "You will get there sooner than expected.",
    "the soonest": "He arrived the soonest of all.",
    "soon": "You will get there soon."
  }),
  createAdvancedQuestion("707", "I wonder ____ he has finished the work.", ["if", "whether", "that", "what"], "whether", "wonder 后接 whether/if 引导宾语从句。", "I wonder whether it is true.", "误用 that。", GrammarCategory.NounClause, {
    "if": "I wonder if he has finished the work.",
    "that": "I know that he has finished the work.",
    "what": "I wonder what he has finished."
  }),
  createAdvancedQuestion("708", "____ by the news, she burst into tears.", ["Shocking", "Shocked", "To shock", "Shock"], "Shocked", "过去分词作状语表示被动。", "Shocked by the accident, he was speechless.", "误用 Shocking。", GrammarCategory.NonFiniteVerbs, {
    "Shocking": "The news was shocking, so she cried.",
    "To shock": "To shock her, he told the bad news.",
    "Shock": "Don't shock her with the news."
  }),
  createAdvancedQuestion("709", "He was so tired ____ he couldn't walk any further.", ["that", "as", "which", "than"], "that", "so...that... 引导结果状语从句。", "He was so hungry that he ate everything.", "误用 as。", GrammarCategory.AdverbialClause, {
    "as": "He was as tired as a dog.",
    "which": "He was tired, which was obvious.",
    "than": "He was more tired than I thought."
  }),
  createAdvancedQuestion("710", "____ you are here, you might as well help me.", ["Since", "Though", "Unless", "Until"], "Since", "Since 引导原因状语从句，表示'既然'。", "Since you are late, you must apologize.", "误用 Though。", GrammarCategory.AdverbialClause, {
    "Though": "Though you are here, you can't help me.",
    "Unless": "Unless you are here, I can't finish it.",
    "Until": "Until you are here, I will wait."
  }),
  createAdvancedQuestion("711", "The reason ____ he was late was that he missed the bus.", ["why", "because", "that", "which"], "why", "reason 后接定语从句用 why。", "This is the reason why I'm late.", "误用 because。", GrammarCategory.RelativeClause, {
    "because": "He was late because he missed the bus.",
    "that": "The reason that he gave was true.",
    "which": "The reason which he gave was true."
  }),
  createAdvancedQuestion("712", "I'll give the book to ____ wants it.", ["who", "whoever", "whomever", "anyone"], "whoever", "whoever 引导名词性从句作主语。", "Whoever wants it can have it.", "误用 who。", GrammarCategory.NounClause, {
    "who": "I know who wants the book.",
    "whomever": "I'll give the book to whomever you like.",
    "anyone": "I'll give the book to anyone who wants it."
  }),
  createAdvancedQuestion("713", "____ from the hill, the city looks like a garden.", ["Seen", "Seeing", "To see", "See"], "Seen", "过去分词作状语表示被动。", "Seen from space, the earth is blue.", "误用 Seeing。", GrammarCategory.NonFiniteVerbs, {
    "Seeing": "Seeing the city from the hill, he was happy.",
    "To see": "To see the city from the hill, you must climb up.",
    "See": "See the city from the hill and you will like it."
  }),
  createAdvancedQuestion("714", "It's high time that we ____ something to stop pollution.", ["do", "did", "will do", "should do"], "did", "It's high time that... 结构用过去式。", "It's time we left.", "误用 do。", GrammarCategory.Tense, {
    "do": "We must do something to stop pollution.",
    "will do": "I hope we will do something soon.",
    "should do": "It's high time that we should do something."
  }),
  createAdvancedQuestion("715", "He is the only person ____ can solve the problem.", ["who", "that", "which", "whom"], "that", "先行词被 the only 修饰用 that。", "He is the only one that knows.", "误用 who。", GrammarCategory.RelativeClause, {
    "who": "He is the person who can solve it.",
    "which": "This is the thing which can solve it.",
    "whom": "He is the person whom you can ask."
  }),
  createAdvancedQuestion("716", "____ he said is very important.", ["What", "That", "Which", "Whether"], "What", "What 引导主语从句作宾语。", "What I want is this.", "误用 that。", GrammarCategory.NounClause, {
    "That": "That he said it is important.",
    "Which": "Which one he said is important.",
    "Whether": "Whether what he said is true is important."
  }),
  createAdvancedQuestion("717", "I'm looking forward to ____ from you soon.", ["hear", "hearing", "heard", "to hear"], "hearing", "look forward to 后接动名词。", "I look forward to seeing you.", "误用 hear。", GrammarCategory.NonFiniteVerbs, {
    "hear": "I hope to hear from you.",
    "heard": "I have heard from you.",
    "to hear": "It is nice to hear from you."
  }),
  createAdvancedQuestion("718", "____, he is very active.", ["Old as he is", "As he is old", "Old although he is", "An old as he is"], "Old as he is", "as 引导让步状语从句倒装。", "Young as he is, he is wise.", "误用 As he is old。", GrammarCategory.AdverbialClause, {
    "As he is old": "As he is old, he is very active.",
    "Old although he is": "Although he is old, he is active.",
    "An old as he is": "An old man as he is, he is active."
  }),
  createAdvancedQuestion("719", "The doctor suggested that he ____ a rest.", ["take", "takes", "took", "will take"], "take", "suggest 表示建议用虚拟语气。", "I suggest that you be careful.", "误用 takes。", GrammarCategory.NounClause, {
    "takes": "He takes a rest every day.",
    "took": "He took a rest yesterday.",
    "will take": "He will take a rest soon."
  }),
  createAdvancedQuestion("720", "He has two sons, both of ____ are doctors.", ["who", "whom", "them", "which"], "whom", "非限制性定语从句介词后用 whom。", "He has many friends, some of whom are teachers.", "误用 them。", GrammarCategory.RelativeClause, {
    "who": "He has a son who is a doctor.",
    "them": "He has two sons. Both of them are doctors.",
    "which": "He has two cars, both of which are new."
  }),
  createAdvancedQuestion("721", "Unless ____ to, he won't say a word.", ["spoken", "speaking", "to speak", "speak"], "spoken", "状语从句省略表示被动。", "Unless told, he won't know.", "误用 speaking。", GrammarCategory.AdverbialClause, {
    "speaking": "Speaking to him, she felt happy.",
    "to speak": "To speak to him, she went there.",
    "speak": "Please speak to him."
  }),
  createAdvancedQuestion("722", "The manager insisted that the work ____ finished before Friday.", ["be", "is", "was", "will be"], "be", "insist 表示要求用虚拟语气。", "He insisted that we go.", "误用 is。", GrammarCategory.NounClause, {
    "is": "The work is finished now.",
    "was": "The work was finished yesterday.",
    "will be": "The work will be finished soon."
  }),
  createAdvancedQuestion("723", "____ the project, they had a celebration.", ["Completed", "Having completed", "To complete", "Complete"], "Having completed", "现在分词完成式表示动作发生在前。", "Having finished the work, they left.", "误用 Completed。", GrammarCategory.NonFiniteVerbs, {
    "Completed": "The project completed, they had a celebration.",
    "To complete": "To complete the project, they worked hard.",
    "Complete": "Complete the project and then celebrate."
  }),
  createAdvancedQuestion("724", "This is the very book ____ I have been looking for.", ["that", "which", "who", "what"], "that", "先行词被 the very 修饰用 that。", "This is the very house that I bought.", "误用 which。", GrammarCategory.RelativeClause, {
    "which": "This is the book which I bought.",
    "who": "He is the person who wrote the book.",
    "what": "I don't know what book you want."
  }),
  createAdvancedQuestion("725", "He walked as if he ____ drunk.", ["is", "was", "were", "has been"], "were", "as if 引导虚拟语气。", "He talks as if he knew.", "误用 is。", GrammarCategory.AdverbialClause, {
    "is": "He is drunk.",
    "was": "He was drunk yesterday.",
    "has been": "He has been drunk for hours."
  }),
  createAdvancedQuestion("726", "I'll never forget the days ____ we spent together.", ["when", "which", "where", "what"], "which", "定语从句中作宾语用 which。", "This is the day which I will remember.", "误用 when。", GrammarCategory.RelativeClause, {
    "when": "I'll never forget the days when we were together.",
    "where": "This is the place where we spent our days.",
    "what": "I don't know what days you mean."
  }),
  createAdvancedQuestion("727", "____ no one to help him, he had to do it alone.", ["There being", "It being", "There was", "Because there was"], "There being", "独立主格结构。", "There being nothing to do, we left.", "误用 There was。", GrammarCategory.AbsoluteConstruction, {
    "It being": "It being late, he had to do it alone.",
    "There was": "There was no one to help him, so he did it alone.",
    "Because there was": "Because there was no one to help him, he did it alone."
  }),
  createAdvancedQuestion("728", "It is high time that the government ____ measures to stop pollution.", ["takes", "took", "will take", "should take"], "took", "It is high time that... 结构用过去式。", "It's time you went home.", "误用 takes。", GrammarCategory.Tense, {
    "takes": "The government takes measures every year.",
    "will take": "I hope the government will take measures.",
    "should take": "It is high time that the government should take measures."
  }),
  createAdvancedQuestion("729", "The question ____ we should go there has not been decided.", ["whether", "if", "that", "which"], "whether", "引导同位语从句用 whether。", "The question whether he will come is key.", "误用 if。", GrammarCategory.NounClause, {
    "if": "I don't know if we should go there.",
    "that": "The fact that we should go there is clear.",
    "which": "The question which he asked is important."
  }),
  createAdvancedQuestion("730", "____ for the help of the teacher, I would have failed.", ["But", "Except", "Besides", "But for"], "But for", "But for 引导虚拟语气。", "But for the map, we would have been lost.", "误用 But。", GrammarCategory.Conjunctions, {
    "But": "I tried, but I failed.",
    "Except": "Everyone helped except for the teacher.",
    "Besides": "Besides the teacher's help, I also need yours."
  }),
  createAdvancedQuestion("731", "The city ____ I visited last year is very beautiful.", ["where", "which", "when", "what"], "which", "定语从句中作宾语用 which。", "The city which I like most is here.", "误用 where。", GrammarCategory.RelativeClause, {
    "where": "The city where I lived last year is beautiful.",
    "when": "That was the time when I visited the city.",
    "what": "I don't know what city you visited."
  }),
  createAdvancedQuestion("732", "____ his age, he is very active.", ["Considering", "Considered", "To consider", "Consider"], "Considering", "Considering 作介词表示考虑到。", "Considering the price, it is good.", "误用 Considered。", GrammarCategory.NonFiniteVerbs, {
    "Considered": "He is considered to be active.",
    "To consider": "To consider his age, you must be patient.",
    "Consider": "Consider his age before you judge."
  }),
  createAdvancedQuestion("733", "I don't think it is a good idea, ____?", ["do I", "don't I", "is it", "isn't it"], "is it", "否定转移的反意疑问句。", "I don't think he is right, is he?", "误用 do I。", GrammarCategory.Tense, {
    "do I": "I don't think so, do I?",
    "don't I": "I think it is a good idea, don't I?",
    "isn't it": "It is a good idea, isn't it?"
  }),
  createAdvancedQuestion("734", "No sooner ____ the house than it began to rain.", ["he had entered", "had he entered", "did he enter", "he entered"], "had he entered", "No sooner...than... 倒装结构。", "No sooner had he left than it rained.", "误用 did he enter。", GrammarCategory.AdverbialClause, {
    "he had entered": "He had no sooner entered the house than it began to rain.",
    "did he enter": "No sooner did he enter the house than it began to rain.",
    "he entered": "He entered the house and it began to rain."
  }),
  createAdvancedQuestion("735", "The reason ____ he was absent was that he was ill.", ["why", "because", "that", "which"], "why", "reason 后接定语从句用 why。", "That is the reason why I'm late.", "误用 because。", GrammarCategory.RelativeClause, {
    "because": "He was absent because he was ill.",
    "that": "The reason that he gave was that he was ill.",
    "which": "The reason which he gave was that he was ill."
  }),
  createAdvancedQuestion("736", "____ you are here, you might as well stay.", ["Now that", "So that", "In order that", "Even if"], "Now that", "Now that 引导原因状语从句。", "Now that you are ready, let's go.", "误用 So that。", GrammarCategory.AdverbialClause, {
    "So that": "Stay here so that you can help.",
    "In order that": "In order that you may stay, I will help.",
    "Even if": "Even if you are here, you can't stay."
  }),
  createAdvancedQuestion("737", "The teacher, ____ with the students, is going to the museum.", ["along", "as well", "together", "as well as"], "together", "together with 不影响主语的数。", "The teacher, with his students, is coming.", "误用 are。", GrammarCategory.Tense, {
    "along": "The teacher came along with the students.",
    "as well": "The teacher is going, and the students as well.",
    "as well as": "The teacher as well as the students is going."
  }),
  createAdvancedQuestion("738", "I wish I ____ to the party last night.", ["went", "had gone", "would go", "have gone"], "had gone", "wish 后接过去虚拟用过去完成时。", "I wish I had seen it.", "误用 went。", GrammarCategory.Tense, {
    "went": "I went to the party last night.",
    "would go": "I wish I would go to the party tomorrow.",
    "have gone": "I have gone to the party many times."
  }),
  createAdvancedQuestion("739", "The boy ____ leg was broken was taken to the hospital.", ["who", "whom", "whose", "which"], "whose", "whose 引导定语从句表示所属。", "The boy whose bike was stolen is here.", "误用 who。", GrammarCategory.RelativeClause, {
    "who": "The boy who broke his leg was taken to the hospital.",
    "whom": "The boy whom you saw was taken to the hospital.",
    "which": "The leg which was broken was taken to the hospital."
  }),
  createAdvancedQuestion("740", "____ by the teacher, the student felt very happy.", ["Praising", "Praised", "To praise", "Praise"], "Praised", "过去分词作状语表示被动。", "Praised by his parents, he felt happy.", "误用 Praising。", GrammarCategory.NonFiniteVerbs, {
    "Praising": "Praising the student, the teacher felt happy.",
    "To praise": "To praise the student, the teacher gave a gift.",
    "Praise": "Praise the student and he will work harder."
  }),
  createAdvancedQuestion("741", "It is the first time that I ____ this film.", ["see", "saw", "have seen", "had seen"], "have seen", "It is the first time that... 结构用现在完成时。", "It is the second time that he has been late.", "误用 saw。", GrammarCategory.Tense, {
    "see": "I see this film every year.",
    "saw": "I saw this film yesterday.",
    "had seen": "I had seen this film before you told me."
  }),
  createAdvancedQuestion("742", "____ you go, I will follow you.", ["Wherever", "However", "Whichever", "Whatever"], "Wherever", "Wherever 引导地点状语从句。", "Wherever you are, I'll find you.", "误用 However。", GrammarCategory.AdverbialClause, {
    "However": "However you go, I will follow you.",
    "Whichever": "Whichever way you go, I will follow you.",
    "Whatever": "Whatever you do, I will follow you."
  }),
  createAdvancedQuestion("743", "I'd rather you ____ anything about it.", ["don't say", "didn't say", "not say", "won't say"], "didn't say", "would rather 后接从句用虚拟语气。", "I'd rather you didn't tell him.", "误用 don't say。", GrammarCategory.Tense, {
    "don't say": "Please don't say anything.",
    "not say": "I suggest you not say anything.",
    "won't say": "I hope you won't say anything."
  }),
  createAdvancedQuestion("744", "The news ____ our team won the game is true.", ["that", "which", "what", "whether"], "that", "that 引导同位语从句。", "The fact that he is honest is clear.", "误用 which。", GrammarCategory.NounClause, {
    "which": "The news which he told me is true.",
    "what": "I don't know what the news is.",
    "whether": "The news whether we won is still unknown."
  }),
  createAdvancedQuestion("745", "____ the project, they had a celebration.", ["Completed", "Having completed", "To complete", "Complete"], "Having completed", "现在分词完成式表示主动且发生在前。", "Having finished the work, they left.", "误用 Completed。", GrammarCategory.NonFiniteVerbs, {
    "Completed": "The project completed, they had a celebration.",
    "To complete": "To complete the project, they worked hard.",
    "Complete": "Complete the project and then celebrate."
  }),
  createAdvancedQuestion("746", "It is important that he ____ the meeting.", ["attends", "attend", "attended", "will attend"], "attend", "It is important that... 虚拟语气用原形。", "It is vital that he be there.", "误用 attends。", GrammarCategory.NounClause, {
    "attends": "He attends the meeting every week.",
    "attended": "He attended the meeting yesterday.",
    "will attend": "He will attend the meeting tomorrow."
  }),
  createAdvancedQuestion("747", "The more you practice, ____ you will be.", ["the better", "better", "the best", "good"], "the better", "the + 比较级, the + 比较级。", "The more you read, the more you know.", "误用 better。", GrammarCategory.Comparison, {
    "better": "You will be better than before.",
    "the best": "You will be the best student.",
    "good": "You are a good student."
  }),
  createAdvancedQuestion("748", "I don't know ____ he is coming or not.", ["if", "whether", "that", "what"], "whether", "whether...or not 固定搭配。", "I wonder whether it is true.", "误用 if。", GrammarCategory.NounClause, {
    "if": "I don't know if he is coming.",
    "that": "I know that he is coming.",
    "what": "I don't know what he is doing."
  }),
  createAdvancedQuestion("749", "____ by the dog, the cat ran away.", ["Frightening", "Frightened", "To frighten", "Frighten"], "Frightened", "过去分词作状语表示被动。", "Frightened by the noise, the bird flew away.", "误用 Frightening。", GrammarCategory.NonFiniteVerbs, {
    "Frightening": "The dog was frightening, so the cat ran away.",
    "To frighten": "To frighten the cat, the dog barked.",
    "Frighten": "Don't frighten the cat."
  }),
  createAdvancedQuestion("750", "He ran so fast ____ he won the race.", ["that", "as", "which", "than"], "that", "so...that... 引导结果状语从句。", "He was so tired that he fell asleep.", "误用 as。", GrammarCategory.AdverbialClause, {
    "as": "He ran as fast as he could.",
    "which": "He ran fast, which helped him win.",
    "than": "He ran faster than I expected."
  }),
  createAdvancedQuestion("751", "____ you are tired, you should take a rest.", ["Since", "Though", "Unless", "Until"], "Since", "Since 引导原因状语从句，表示'既然'。", "Since you are late, you must apologize.", "误用 Though。", GrammarCategory.AdverbialClause, {
    "Though": "Though you are tired, you must finish it.",
    "Unless": "Unless you are tired, don't stop.",
    "Until": "Until you are tired, keep working."
  }),
  createAdvancedQuestion("752", "The reason ____ he failed was that he didn't study.", ["why", "because", "that", "which"], "why", "reason 后接定语从句用 why。", "That is the reason why I'm late.", "误用 because。", GrammarCategory.RelativeClause, {
    "because": "He failed because he didn't study.",
    "that": "The reason that he gave was false.",
    "which": "The reason which he gave was false."
  }),
  createAdvancedQuestion("753", "I'll give the prize to ____ wins the race.", ["who", "whoever", "whomever", "anyone"], "whoever", "whoever 引导名词性从句作主语。", "Whoever comes first wins.", "误用 who。", GrammarCategory.NounClause, {
    "who": "I know who wins the race.",
    "whomever": "I'll give the prize to whomever you choose.",
    "anyone": "I'll give the prize to anyone who wins."
  }),
  createAdvancedQuestion("754", "____ from the top of the tower, the people look like ants.", ["Seen", "Seeing", "To see", "See"], "Seen", "过去分词作状语表示被动。", "Seen from the air, the city is beautiful.", "误用 Seeing。", GrammarCategory.NonFiniteVerbs, {
    "Seeing": "Seeing the people from the tower, he was amazed.",
    "To see": "To see the people from the tower is interesting.",
    "See": "See the people from the tower and you will be amazed."
  }),
  createAdvancedQuestion("755", "It's high time that we ____ something about it.", ["do", "did", "will do", "should do"], "did", "It's high time that... 结构用过去式。", "It's time we started.", "误用 do。", GrammarCategory.Tense, {
    "do": "We must do something.",
    "will do": "I hope we will do something.",
    "should do": "It's high time that we should do something."
  }),
  createAdvancedQuestion("756", "He is the only man ____ I can trust.", ["who", "that", "which", "whom"], "that", "先行词被 the only 修饰用 that。", "He is the only one that knows.", "误用 who。", GrammarCategory.RelativeClause, {
    "who": "He is the man who I can trust.",
    "which": "This is the thing which I can trust.",
    "whom": "He is the man whom I can trust."
  }),
  createAdvancedQuestion("757", "____ he said is not true.", ["What", "That", "Which", "Whether"], "What", "What 引导主语从句作宾语。", "What I need is help.", "误用 that。", GrammarCategory.NounClause, {
    "That": "That he said it is not true.",
    "Which": "Which one he said is not true.",
    "Whether": "Whether what he said is true is unknown."
  }),
  createAdvancedQuestion("758", "I'm looking forward to ____ from you.", ["hear", "hearing", "heard", "to hear"], "hearing", "look forward to 后接动名词。", "I look forward to seeing you.", "误用 hear。", GrammarCategory.NonFiniteVerbs, {
    "hear": "I hope to hear from you.",
    "heard": "I have heard from you.",
    "to hear": "It is nice to hear from you."
  }),
  createAdvancedQuestion("759", "____, he is very wise.", ["Child as he is", "As he is a child", "Child although he is", "A child as he is"], "Child as he is", "as 引导让步状语从句倒装。", "Young as he is, he is wise.", "误用 A child as he is。", GrammarCategory.AdverbialClause, {
    "As he is a child": "As he is a child, he is very wise.",
    "Child although he is": "Although he is a child, he is very wise.",
    "A child as he is": "A child as he is, he needs guidance."
  }),
  createAdvancedQuestion("760", "The teacher suggested that we ____ more practice.", ["have", "has", "had", "will have"], "have", "suggest 表示建议用虚拟语气。", "I suggest that you be careful.", "误用 has。", GrammarCategory.NounClause, {
    "has": "He has more practice every day.",
    "had": "He had more practice yesterday.",
    "will have": "He will have more practice soon."
  }),
  createAdvancedQuestion("761", "He has two brothers, both of ____ are students.", ["who", "whom", "them", "which"], "whom", "非限制性定语从句介词后用 whom。", "He has many friends, some of whom are teachers.", "误用 them。", GrammarCategory.RelativeClause, {
    "who": "He has a brother who is a student.",
    "them": "He has two brothers. Both of them are students.",
    "which": "He has two cars, both of which are new."
  }),
  createAdvancedQuestion("762", "Unless ____, he won't go.", ["invited", "inviting", "to invite", "invite"], "invited", "状语从句省略表示被动。", "Unless told, he won't know.", "误用 inviting。", GrammarCategory.AdverbialClause, {
    "inviting": "Inviting him, she felt happy.",
    "to invite": "To invite him, she wrote a letter.",
    "invite": "Please invite him."
  }),
  createAdvancedQuestion("763", "The manager insisted that the work ____ at once.", ["be done", "is done", "will be done", "done"], "be done", "insist 表示要求用虚拟语气。", "He insisted that we go.", "误用 is done。", GrammarCategory.NounClause, {
    "is done": "The work is done every day.",
    "will be done": "The work will be done tomorrow.",
    "done": "The work was done yesterday."
  }),
  createAdvancedQuestion("764", "____ the film, he went to bed.", ["Seen", "Having seen", "To see", "See"], "Having seen", "现在分词完成式表示主动且发生在前。", "Having finished the book, I returned it.", "误用 Seen。", GrammarCategory.NonFiniteVerbs, {
    "Seen": "The film seen, he went to bed.",
    "To see": "To see the film, he went to the cinema.",
    "See": "See the film and you will like it."
  }),
  createAdvancedQuestion("765", "This is the very house ____ I lived.", ["that", "where", "which", "when"], "where", "先行词是地点且在从句中作状语用 where。", "This is the house where I was born.", "误用 that。", GrammarCategory.RelativeClause, {
    "that": "This is the very house that I bought.",
    "which": "This is the house which I lived in.",
    "when": "That was the time when I lived there."
  }),
  createAdvancedQuestion("766", "He looks as if he ____ tired.", ["is", "was", "were", "has been"], "were", "as if 引导虚拟语气。", "He talks as if he knew.", "误用 is。", GrammarCategory.AdverbialClause, {
    "is": "He is tired.",
    "was": "He was tired yesterday.",
    "has been": "He has been tired for hours."
  }),
  createAdvancedQuestion("767", "I'll never forget the day ____ we first met.", ["when", "which", "where", "what"], "when", "定语从句中作状语用 when。", "This is the day when I was born.", "误用 which。", GrammarCategory.RelativeClause, {
    "which": "I'll never forget the day which we spent together.",
    "where": "This is the place where we first met.",
    "what": "I don't know what day it is."
  }),
  createAdvancedQuestion("768", "____ no one there, he had to wait.", ["There being", "It being", "There was", "Because there was"], "There being", "独立主格结构。", "There being nothing to do, we left.", "误用 There was。", GrammarCategory.AbsoluteConstruction, {
    "It being": "It being late, he had to wait.",
    "There was": "There was no one there, so he had to wait.",
    "Because there was": "Because there was no one there, he had to wait."
  }),
  createAdvancedQuestion("769", "It is high time that you ____ your homework.", ["do", "did", "will do", "should do"], "did", "It is high time that... 结构用过去式。", "It's time you went home.", "误用 do。", GrammarCategory.Tense, {
    "do": "You must do your homework.",
    "will do": "I hope you will do your homework.",
    "should do": "It is high time that you should do your homework."
  }),
  createAdvancedQuestion("770", "The question ____ he is honest is important.", ["whether", "if", "that", "which"], "whether", "引导同位语从句用 whether。", "The question whether it is true is key.", "误用 if。", GrammarCategory.NounClause, {
    "if": "I don't know if he is honest.",
    "that": "The fact that he is honest is important.",
    "which": "The question which he asked is important."
  }),
  createAdvancedQuestion("771", "____ for your advice, I would have made a mistake.", ["But", "Except", "Besides", "But for"], "But for", "But for 引导虚拟语气。", "But for the map, we would have been lost.", "误用 But。", GrammarCategory.Conjunctions, {
    "But": "I tried, but I failed.",
    "Except": "Everyone agreed except for you.",
    "Besides": "Besides your advice, I also need his help."
  }),
  createAdvancedQuestion("772", "The place ____ I visited last year is very beautiful.", ["where", "which", "when", "what"], "which", "定语从句中作宾语用 which。", "The place which I like most is here.", "误用 where。", GrammarCategory.RelativeClause, {
    "where": "The place where I lived last year is beautiful.",
    "when": "That was the time when I visited the place.",
    "what": "I don't know what place you visited."
  }),
  createAdvancedQuestion("773", "____ the circumstances, he did a good job.", ["Considering", "Considered", "To consider", "Consider"], "Considering", "Considering 作介词表示考虑到。", "Considering the price, it is good.", "误用 Considered。", GrammarCategory.NonFiniteVerbs, {
    "Considered": "He is considered to have done a good job.",
    "To consider": "To consider the circumstances, you must be fair.",
    "Consider": "Consider the circumstances before you judge."
  }),
  createAdvancedQuestion("774", "I don't think he will come, ____?", ["do I", "don't I", "will he", "won't he"], "will he", "否定转移的反意疑问句。", "I don't think he is right, is he?", "误用 do I。", GrammarCategory.Tense, {
    "do I": "I don't think so, do I?",
    "don't I": "I think he will come, don't I?",
    "won't he": "He will come, won't he?"
  }),
  createAdvancedQuestion("775", "No sooner ____ the game started than it began to rain.", ["had", "did", "was", "has"], "had", "No sooner...than... 倒装结构。", "No sooner had he left than it rained.", "误用 did。", GrammarCategory.AdverbialClause, {
    "did": "No sooner did the game start than it began to rain.",
    "was": "The game was starting when it began to rain.",
    "has": "The game has just started."
  }),
  createAdvancedQuestion("776", "The reason ____ he was absent was that he was ill.", ["why", "because", "that", "which"], "why", "reason 后接定语从句用 why。", "That is the reason why I'm here.", "误用 because。", GrammarCategory.RelativeClause, {
    "because": "He was absent because he was ill.",
    "that": "The reason that he gave was that he was ill.",
    "which": "The reason which he gave was that he was ill."
  }),
  createAdvancedQuestion("777", "____ you are here, you might as well stay.", ["Now that", "So that", "In order that", "Even if"], "Now that", "Now that 引导原因状语从句。", "Now that you are ready, let's go.", "误用 So that。", GrammarCategory.AdverbialClause, {
    "So that": "Stay here so that you can help.",
    "In order that": "In order that you may stay, I will help.",
    "Even if": "Even if you are here, you can't stay."
  }),
  createAdvancedQuestion("778", "The teacher, together with his students, ____ going to the park.", ["is", "are", "was", "were"], "is", "together with 不影响主语的数。", "The teacher, with his students, is coming.", "误用 are。", GrammarCategory.Tense, {
    "are": "The teacher and his students are going to the park.",
    "was": "The teacher was going to the park.",
    "were": "The students were going to the park."
  }),
  createAdvancedQuestion("779", "I wish I ____ the book yesterday.", ["read", "had read", "would read", "have read"], "had read", "wish 后接过去虚拟用过去完成时。", "I wish I had seen it.", "误用 read。", GrammarCategory.Tense, {
    "read": "I read the book yesterday.",
    "would read": "I wish I would read the book tomorrow.",
    "have read": "I have read the book many times."
  }),
  createAdvancedQuestion("780", "The man ____ car was stolen is my friend.", ["who", "whom", "whose", "which"], "whose", "whose 引导定语从句表示所属。", "The boy whose bike was stolen is here.", "误用 who。", GrammarCategory.RelativeClause, {
    "who": "The man who stole the car is my friend.",
    "whom": "The man whom you saw is my friend.",
    "which": "The car which was stolen is mine."
  }),
  createAdvancedQuestion("781", "____ by the teacher, the student worked harder.", ["Praising", "Praised", "To praise", "Praise"], "Praised", "过去分词作状语表示被动。", "Praised by his parents, he felt happy.", "误用 Praising。", GrammarCategory.NonFiniteVerbs, {
    "Praising": "Praising the student, the teacher felt happy.",
    "To praise": "To praise the student, the teacher gave a gift.",
    "Praise": "Praise the student and he will work harder."
  }),
  createAdvancedQuestion("782", "It is the first time that I ____ this book.", ["read", "readed", "have read", "had read"], "have read", "It is the first time that... 结构用现在完成时。", "It is the second time that he has been late.", "误用 read。", GrammarCategory.Tense, {
    "read": "I read this book every year.",
    "readed": "I read this book yesterday. (Incorrect form)",
    "had read": "I had read this book before you told me."
  }),
  createAdvancedQuestion("783", "____ you go, I will follow you.", ["Wherever", "However", "Whichever", "Whatever"], "Wherever", "Wherever 引导地点状语从句。", "Wherever you are, I'll find you.", "误用 However。", GrammarCategory.AdverbialClause, {
    "However": "However you go, I will follow you.",
    "Whichever": "Whichever way you go, I will follow you.",
    "Whatever": "Whatever you do, I will follow you."
  }),
  createAdvancedQuestion("784", "I'd rather you ____ anything about it.", ["don't say", "didn't say", "not say", "won't say"], "didn't say", "would rather 后接从句用虚拟语气。", "I'd rather you didn't tell him.", "误用 don't say。", GrammarCategory.Tense, {
    "don't say": "Please don't say anything.",
    "not say": "I suggest you not say anything.",
    "won't say": "I hope you won't say anything."
  }),
  createAdvancedQuestion("785", "The news ____ our team won the game is true.", ["that", "which", "what", "whether"], "that", "that 引导同位语从句。", "The fact that he is honest is clear.", "误用 which。", GrammarCategory.NounClause, {
    "which": "The news which he told me is true.",
    "what": "I don't know what the news is.",
    "whether": "The news whether we won is still unknown."
  }),
  createAdvancedQuestion("786", "____ the project, they had a celebration.", ["Completed", "Having completed", "To complete", "Complete"], "Having completed", "现在分词完成式表示主动且发生在前。", "Having finished the work, they left.", "误用 Completed。", GrammarCategory.NonFiniteVerbs, {
    "Completed": "The project completed, they had a celebration.",
    "To complete": "To complete the project, they worked hard.",
    "Complete": "Complete the project and then celebrate."
  }),
  createAdvancedQuestion("787", "It is important that he ____ the meeting.", ["attends", "attend", "attended", "will attend"], "attend", "It is important that... 虚拟语气用原形。", "It is vital that he be there.", "误用 attends。", GrammarCategory.NounClause, {
    "attends": "He attends the meeting every week.",
    "attended": "He attended the meeting yesterday.",
    "will attend": "He will attend the meeting tomorrow."
  }),
  createAdvancedQuestion("788", "The more you practice, ____ you will be.", ["the better", "better", "the best", "good"], "the better", "the + 比较级, the + 比较级。", "The more you read, the more you know.", "误用 better。", GrammarCategory.Comparison, {
    "better": "You will be better than before.",
    "the best": "You will be the best student.",
    "good": "You are a good student."
  }),
  createAdvancedQuestion("789", "I don't know ____ he is coming or not.", ["if", "whether", "that", "what"], "whether", "whether...or not 固定搭配。", "I wonder whether it is true.", "误用 if。", GrammarCategory.NounClause, {
    "if": "I don't know if he is coming.",
    "that": "I know that he is coming.",
    "what": "I don't know what he is doing."
  }),
  createAdvancedQuestion("790", "____ by the dog, the cat ran away.", ["Frightening", "Frightened", "To frighten", "Frighten"], "Frightened", "过去分词作状语表示被动。", "Frightened by the noise, the bird flew away.", "误用 Frightening。", GrammarCategory.NonFiniteVerbs, {
    "Frightening": "The dog was frightening, so the cat ran away.",
    "To frighten": "To frighten the cat, the dog barked.",
    "Frighten": "Don't frighten the cat."
  }),
  createAdvancedQuestion("791", "He ran so fast ____ he won the race.", ["that", "as", "which", "than"], "that", "so...that... 引导结果状语从句。", "He was so tired that he fell asleep.", "误用 as。", GrammarCategory.AdverbialClause, {
    "as": "He ran as fast as he could.",
    "which": "He ran fast, which helped him win.",
    "than": "He ran faster than I expected."
  }),
  createAdvancedQuestion("792", "____ you are tired, you should take a rest.", ["Since", "Though", "Unless", "Until"], "Since", "Since 引导原因状语从句，表示'既然'。", "Since you are here, let's start.", "误用 Though。", GrammarCategory.AdverbialClause, {
    "Though": "Though you are tired, you must finish it.",
    "Unless": "Unless you are tired, don't stop.",
    "Until": "Until you are tired, keep working."
  }),
  createAdvancedQuestion("793", "The reason ____ he failed was that he didn't study.", ["why", "because", "that", "which"], "why", "reason 后接定语从句用 why。", "That is the reason why I'm late.", "误用 because。", GrammarCategory.RelativeClause, {
    "because": "He failed because he didn't study.",
    "that": "The reason that he gave was false.",
    "which": "The reason which he gave was false."
  }),
  createAdvancedQuestion("794", "I'll give the prize to ____ wins the race.", ["who", "whoever", "whomever", "anyone"], "whoever", "whoever 引导名词性从句作主语。", "Whoever comes first wins.", "误用 who。", GrammarCategory.NounClause, {
    "who": "I know who wins the race.",
    "whomever": "I'll give the prize to whomever you choose.",
    "anyone": "I'll give the prize to anyone who wins."
  }),
  createAdvancedQuestion("795", "____ from the top of the tower, the people look like ants.", ["Seen", "Seeing", "To see", "See"], "Seen", "过去分词作状语表示被动。", "Seen from the air, the city is beautiful.", "误用 Seeing。", GrammarCategory.NonFiniteVerbs, {
    "Seeing": "Seeing the people from the tower, he was amazed.",
    "To see": "To see the people from the tower is interesting.",
    "See": "See the people from the tower and you will be amazed."
  }),
  createAdvancedQuestion("796", "It's high time that we ____ something about it.", ["do", "did", "will do", "should do"], "did", "It's high time that... 结构用过去式。", "It's time we started.", "误用 do。", GrammarCategory.Tense, {
    "do": "We must do something.",
    "will do": "I hope we will do something.",
    "should do": "It's high time that we should do something."
  }),
  createAdvancedQuestion("797", "He is the only man ____ I can trust.", ["who", "that", "which", "whom"], "that", "先行词被 the only 修饰用 that。", "He is the only one that knows.", "误用 who。", GrammarCategory.RelativeClause, {
    "who": "He is the man who I can trust.",
    "which": "This is the thing which I can trust.",
    "whom": "He is the man whom I can trust."
  }),
  createAdvancedQuestion("798", "____ he said is not true.", ["What", "That", "Which", "Whether"], "What", "What 引导主语从句作宾语。", "What I need is help.", "误用 that。", GrammarCategory.NounClause, {
    "That": "That he said it is not true.",
    "Which": "Which one he said is not true.",
    "Whether": "Whether what he said is true is unknown."
  }),
  createAdvancedQuestion("799", "I'm looking forward to ____ from you.", ["hear", "hearing", "heard", "to hear"], "hearing", "look forward to 后接动名词。", "I look forward to seeing you.", "误用 hear。", GrammarCategory.NonFiniteVerbs, {
    "hear": "I hope to hear from you.",
    "heard": "I have heard from you.",
    "to hear": "It is nice to hear from you."
  }),
  createAdvancedQuestion("800", "____, he is very wise.", ["Child as he is", "As he is a child", "Child although he is", "A child as he is"], "Child as he is", "as 引导让步状语从句倒装。", "Young as he is, he is wise.", "误用 A child as he is。", GrammarCategory.AdverbialClause, {
    "As he is a child": "As he is a child, he is very wise.",
    "Child although he is": "Although he is a child, he is very wise.",
    "A child as he is": "A child as he is, he needs guidance."
  }),
];
