# What makes a game good: the research behind master prompt 3.1, Part 2d

The school, 2026-12-14: "I need the graphics and the function like games are. I need them to be striking. They have to be. You can do your research. What makes a game a good game, and the things that we need to do, and we have to be very critical. But the games have to really work. Have to really be exciting. Have to be enjoyable to play."

Each section says what is known, how sure it is, and which rule in the prompt it became. Numbers marked "practice" are what game studios use, not research results: tune them by playing.

## 1. The skill must be the action (rule D1)
- **What is known:** Habgood and Ainsworth (2011) built one maths game three ways. In the "intrinsic" version the maths was the combat itself; in the "extrinsic" version the same questions came between levels. Children learned more from the intrinsic version in the same time, and when free to choose, played it about **7 times longer**. This is the strongest single result in the field.
- Amy Bruckman (1999) named the failure: treating fun as sugar coating on an educational core "makes about as much sense as chocolate-dipped broccoli".
- DragonBox (algebra by moving creatures) is the usual good example: huge amounts of voluntary practice. One study found players still needed an explicit bridge to standard notation. For us, that bridge is the first half of the day: the lesson.
- **How sure:** strong for the motivation result, and good for the learning result. One lab study, but the finding has been repeated in the field.
- Sources:
  - [Habgood & Ainsworth 2011, Journal of the Learning Sciences](https://www.tandfonline.com/doi/abs/10.1080/10508406.2010.508029)
  - [free full text](https://shura.shu.ac.uk/3556/)
  - [ERIC record](https://eric.ed.gov/?id=EJ922627)
  - [Nicky Case on "chocolate-covered broccoli"](https://blog.ncase.me/curse-of-the-chocolate-covered-broccoli-or-emotion-in-learning/)

## 2. Game feel and "juice" (rule D2)
- **What is known:** Steve Swink's model of game feel has three parts:
  - real-time control (your input changes the world at once);
  - a simulated space;
  - polish that confirms what happened.
- Perception research puts the edge of "instant" near **100 ms**.
- Studio practice adds three tools:
  - a short freeze on impact ("hit-stop", about 0.05-0.1 s);
  - a small camera kick that settles fast and is scaled to the event;
  - sound in layers.
- Polish never fixes a slow control: fix the control first.
- Too much shake and flashing tires and sickens some children, so effects scale with importance and can be turned down.
- **How sure:** the latency figures come from research; the effect sizes are practice.
- Sources:
  - [Game feel principles, explained with examples](https://www.manuelsanchezdev.com/blog/game-feel-principles-animated-godot)
  - [Juice principles and their sources](https://github.com/m4bwav/game-juice/blob/main/skills/juice-principles/RESEARCH.md)
  - [Game feel on the web](https://valdemird.com/blog/game-feel-on-the-web/)

## 3. Flow and the right difficulty (rule D3, and B2)
- **What is known:** Wilson et al. (2019) showed that for a broad class of learners, training is fastest at about **85% correct**. They tie this to flow:
  - challenge equal to skill means high learning and engagement;
  - too hard means anxiety;
  - too easy means boredom.
- Levels in video games use the same idea.
- **How sure:** the maths is solid. The tasks in the paper were simple right-or-wrong ones, which is exactly what a skill round is. The authors caution against applying it to whole school grades.
- Sources:
  - [Nature Communications 2019](https://www.nature.com/articles/s41467-019-12552-4)
  - [free full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC6831579/)

## 4. Teaching by doing, with no words (rule D4)
- **What is known:** the classic first level of the best-known platform game teaches every rule with no text:
  - the first enemy is placed so a jump both avoids it and finds a reward;
  - a safe gap comes before a deadly one;
  - coins lead the eye.
- Its designers reportedly built that level last, because it had to contain everything a beginner needed.
- **How sure:** widely described design analysis, not a controlled study.
- Sources:
  - [How World 1-1 teaches](https://nerdspot.events/Blog/super-mario-bros-world-1-1-level-design)
  - [Super Mario UX: the design of World 1-1](https://darioristic.com/2009/super-mario-ux-design-world-1-1)

## 5. Why players want to keep playing (rule D5)
- **What is known:** Ryan, Rigby and Przybylski (2006) ran four studies. Feeling **competent**, feeling **free to choose** (autonomy) and feeling **connected** (relatedness) each predicted enjoyment and wanting to play again, on their own.
- Easy controls fed the feeling of competence ("controls are the gatekeeper to experience").
- Later work found violent content added almost nothing once these needs were met. A game does not need violence to grip.
- **How sure:** strong, repeated research.
- Sources:
  - [Motivation and Emotion 2006](https://link.springer.com/article/10.1007/s11031-006-9051-8)
  - [free full text](https://selfdeterminationtheory.org/SDT/documents/2006_RyanRigbyPrzybylski_MandE.pdf)
  - [Przybylski, Ryan & Rigby 2009](https://selfdeterminationtheory.org/SDT/documents/2009_PrzbylskiRyanRigby_PSPB.pdf)

## 6. Striking and readable graphics (rule D7)
- **What is known:** studios check readability before beauty:
  - **silhouette:** a black-filled shape is still recognised at a glance;
  - **value:** what the player must read first has the strongest light-dark contrast, while scenery stays in a calmer, narrower range;
  - the HUD sits in its own value range;
  - on small screens, detail below about 5 mm turns into noise.
- Studios also test in bright and dim rooms.
- "Striking" comes from art direction (one style, strong shapes, deliberate light and colour), not from more detail.
- **How sure:** industry practice, consistent across studios. Not peer-reviewed.
- Sources:
  - [Readability framework: when art breaks mechanics](https://www.nextmars.com/post/when-art-breaks-mechanics-2d-game-art-readability-framework)
  - [Character silhouettes and readability](https://sandboxr.com/character-silhouettes-that-work-visual-readability-in-game-design/)
  - [Stylized environment art for mobile games](https://vsquad.art/blog/articles/eduard-kolokolov-stylized-environment-art/)

## 7. It has to really work (rule D8)
Nothing kills fun faster than a stuck screen, a lost answer, a late sound or a double tap that counts twice. The school has already met each of these in our own games (TASTE lines 20-22). D8's tests (10 clean rounds, a 5-minute random-tap "monkey run", a slow-CPU and slow-network run) are the standard checks studios run before any release.

## 8. How to be critical (rule D10)
A game is judged by whether a child **chooses** it, not whether he does it when told. That was the measure in the 7-times result above.
- The reviewer's job is to find the first moment a boy would stop, and to compare the game with the best game he plays at home, not with other educational games.
- "Good for an educational game" is a failed review.
