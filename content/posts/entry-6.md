---

title: 6 - Designing a Reading Test w/ AI

date: 2026-12-29

---

**Target Learners:** 10<sup>th</sup> grade high-school students with B1 level of proficiency in English.

**Target Operations:** Skimming, Inference.

**Justification for the Material:** The story I selected has a detailed sequence of events involving multiple characters. The only problem was its length ([source material](https://easyenglish.com/short-stories/b1-stories/while-you-were-gone/)), and I had Gemini paraphrase it to fit its word count around the ideal length for a B1 level reading test. It’s become quite useful to ask different kinds of comprehension questions after that. 

### **Reading Text:** 

>#### **While You Were Gone** 
>
>The Green family arrived home at nine on Sunday evening after a relaxing ten-day holiday. They were very tired, and Sarah just wanted to sleep in her own bed. Her husband, Daniel, carried the suitcases while their teenage son, Jamie, walked to the front door. However, Jamie’s key did not turn in the lock. 
>
>Just then, Sarah noticed the living room lights were on. She looked through the curtains and saw a man and a woman watching television on their sofa. Daniel knocked loudly on the door and shouted that it was his house. A frightened couple, Mark and Helen, opened the door and explained that they had rented the house four days earlier. They showed a professional contract and said they had paid three months’ rent to a man named Richard Cole. The contract even included photos taken inside the Greens’ kitchen. 
>
>Daniel called the police. When two officers arrived, Mark explained that Richard had shown them the house two weeks earlier while the owners were "at work." Suddenly, Daniel remembered that three weeks ago, Sarah had lost her keys and they had hired a locksmith to change the back-door lock. 
>
>Jamie quickly checked the security camera above the garage. In the video, the locksmith returned five days after fixing the lock and let another man inside. "That's Richard!" Helen shouted. The two men had stayed for eighteen minutes to take photos for the fake advertisement. 
>
>Suddenly, everyone heard a door close inside the house. The officers ran in and soon brought out a man in handcuffs. It was the locksmith. Earlier, Mark had texted Richard about the problem, so the locksmith had used his spare key to sneak in and hide the fake documents. However, when the police arrived, he panicked and hid under the stairs. 
>
>Police found messages on his phone proving that he and Richard ran this scam regularly, losing innocent renters thousands of pounds. Richard was arrested the next morning. The following day, Daniel changed every lock in the house. That evening, Jamie looked at the new keys and joked, "Next year, can we just go camping?"

**AI Prompt:** Write 4 comprehension multiple-choice questions for this story. Each must have 4 options, and the distractors must be plausible and similar in length to the correct one. 2 of the questions must be about the gist of the story, and the other 2 must check learners' abilities to infer tone/attitudes/hidden meanings. 

### **AI Output:** 

**1. What is the main purpose of this story?** 

- A) To warn homeowners about the risks of hiring unqualified workers 

- B) To tell a suspenseful story about a family uncovering a rental scam 

- C) To explain how modern security cameras help prevent home robberies 

- D) To describe a family’s terrible experience during a ten-day holiday 

**2. Which sentence best states the central idea of the passage?** 

- A) Two innocent renters worked together with a locksmith to take over a family’s home. 

- B) A family discovered that someone had secretly used their empty house for a fake rental business. 

- C) A police investigation revealed that Jamie’s security camera had been broken before the holiday. 

- D) A couple decided to move into a stranger’s house because their own apartment was being repaired. 

**3. When Mark and Helen first opened the door, how did they most likely feel?** 

- A) Confident that they had the legal right to stay inside the house 

- B) Angry at the Green family for knocking so loudly at night 

- C) Confused and scared because they thought they had rented it legally 

- D) Guilty about moving into the house without telling the owners 

**4. What does Sarah’s reaction when she saw the living room lights on suggest about her?** 

- A) She immediately realized that something was wrong because she knew they had left the house dark. 

- B) She felt relieved because she thought a neighbor had come in to check on the house. 

- C) She assumed Jamie had forgotten to turn off the lights before they left for the airport. 

- D) She was excited to see that Mark and Helen had already moved in and welcomed them. 

### **Evaluation of the Questions:** 

1. It was supposed to check comprehension (gist), but AI asked for the main purpose of the text in the first question. That could be useful in different genres, but the purpose of a narrative is almost always to tell a story. The answer was obvious, and I would ditch this question completely. 

2. The second one is slightly better; it checks comprehension at least. The learner must read the text and understand the plot to answer it. The distractors are very weak, but that can be fixed with some extra effort in prompting. The final form of the options is passable in my opinion: 

>A) Two strangers tricked a family into believing they had rented their home illegally. 
>
>B) A family discovered that their home had been secretly used for a fake rental scam. 
>
>C) A locksmith returned to a family's house to replace a broken lock while they were away. 
>
>D) A teenage boy caught two burglars who tried to steal from his family's garage.

3. The third question also lacks plausible distractors. The story describes the couple “frightened” right at the start of the second paragraph, so asking for inference in that situation can’t be justified. Matching “frightened” with “scared” isn’t inferring meaning or feelings; it’s just matching synonyms. By changing the wording in option C from _"Confused and scared”_ to _“Shocked and worried”_ , for example, we can make it more like an inferring question with no obvious clues. It’s still easy to answer but at least it matches the objective this way. 

4. This one’s also weak for an inferring question, and the AI made the usual mistake of making the right option longer than the others. Option D was also a very bad distractor in particular. I prompted it to change the wording and improve its difficulty. The final version is as follows: 

>**Why did Sarah look through the curtains after noticing the living room lights were on?** 
>
>A) She wanted to check if something unusual was happening inside their home.
>
>B) She thought her husband had forgotten to turn the lights off earlier.
>
>C) She hoped to see whether their neighbors were waiting to welcome them.
>
>D) She wanted to find out why Jamie’s front-door key would not turn.

## **Final Version** 

**Read the story "While You Were Gone" carefully. Then, answer questions 1–4 by choosing the best option. Mark only one answer for each question.** 

### **1. Which statement best captures the overall outcome of the story?** 

- A) The police arrest the renters after they fail to prove their contract is real. 

- B) The family reclaims their home after security footage exposes a fraud ring. 

- C) The locksmith repairs the damaged locks and convinces the family to move on. 

- D) The Greens spend the night at a hotel while officers search the neighborhood. 

### **2. Which sentence best states the central idea of the passage?** 

- A) A family discovered that their home had been secretly used for a fake rental scam. 

- B) Two strangers tricked a family into believing they had rented their home illegally. 

- C) A locksmith returned to a family's house to replace a broken lock while they were away. 

- D) A teenage boy caught two burglars who tried to steal from his family's garage. 

**3. When Mark and Helen first opened the door, how did they most likely feel?** 

- A) Confident that they had the legal right to stay inside the house 

- B) Angry at the Green family for knocking so loudly at night 

- C) Shocked and worried because they thought they had rented it legally 

- D) Guilty about moving into the house without telling the owners 

**4. Why did Sarah look through the curtains after noticing the living room lights were on?** 

- A) She wanted to check if something unusual was happening inside their home. 

- B) She hoped to see whether their neighbors were waiting to welcome them. 

- C) She wanted to find out why Jamie's front-door key would not turn. 

- D) She thought her husband had forgotten to turn the lights off earlier. 

**Answer Key** : B, A, C, D 