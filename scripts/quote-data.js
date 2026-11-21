// One shared collection for homepage.html and quotes.html.
// Existing text, credits, and attribution qualifications are preserved.
// Matthew’s explanations accompany the quotes on quotes.html.
const quotes = [
    {
        "text": "A man chooses. A slave obeys.",
        "author": "Andrew Ryan",
        "work": "BioShock (2007)",
        "credit": "",
        "id": "q01",
        "reason": "It’s very easy to go with the crowd. But the real test of your morals and will is whether you choose for yourself and take responsibility for your choices."
    },
    {
        "text": "I chose the impossible.",
        "author": "Andrew Ryan",
        "work": "BioShock (2007)",
        "credit": "Introductory recording",
        "id": "q02",
        "reason": "You may not accomplish what you set out to, but you lay the foundations for the next generation to move a little closer to what was considered impossible."
    },
    {
        "text": "What is better—to be born good, or to overcome your evil nature through great effort?",
        "author": "Paarthurnax",
        "work": "The Elder Scrolls V: Skyrim (2011)",
        "credit": "",
        "id": "q03",
        "reason": "I believe that all of mankind was born carnal and driven by instinct. But what makes us different than animals is the ability to choose to act against the instinctual desires. Through effort, we become better people."
    },
    {
        "text": "If not us, then who?",
        "author": "Spartan Rangers’ motto",
        "work": "Metro video-game series",
        "credit": "",
        "id": "q04",
        "reason": "Many times we wonder why bad things happen or when better times will come.  We must take responsibility for our own lives and the welfare of our families and communities.  Also, if you don't know about the bystander effect, look up Kitty Genovese. Content Warning: Involves violence and mature themes."
    },
    {
        "text": "From the moment I understood the weakness of my flesh, it disgusted me. I craved the strength and certainty of steel.",
        "author": "Magos-Dominus Reditus",
        "work": "Warhammer 40,000: Mechanicus (2018)",
        "credit": "Teaser-trailer monologue",
        "id": "q05",
        "reason": "From an early age, I did not necessarily hate my body, but I did aspire to gain the capabilities that technology could offer. One of my passions has been improving cybernetics and pursuing human augmentation."
    },
    {
        "text": "Even the waves of fate can break upon the shores of will.",
        "author": "Elminster Aumar",
        "work": "Baldur’s Gate 3 (2023)",
        "credit": "",
        "id": "q06",
        "reason": "Many people feel one person cannot make a difference, or that they are fated to fail or only reach so far.  But one thing humans have proven throughout history is that the will of a single person can be the driving force behind a huge wave that alters history."
    },
    {
        "text": "Do not be sorry. Be better.",
        "author": "Kratos",
        "work": "God of War (2018)",
        "credit": "",
        "id": "q07",
        "reason": "Sorry is a word that is often used performatively. The best way to earn my forgiveness or to prove that I myself have become a better person, is to actually try to be better."
    },
    {
        "text": "I came to this place to build the impossible.",
        "author": "Andrew Ryan",
        "work": "BioShock (2007)",
        "credit": "Arcadia radio message",
        "id": "q08",
        "reason": "Why let what people think is impossible limit us?  We may not accomplish the end goal we set out for, but our discoveries and achievements build the knowledge of those who come after us."
    },
    {
        "text": "Life is not measured in years, but by the deeds of men.",
        "author": "Unattributed Imperial quotation",
        "work": "Warhammer 40,000: Rogue Trader (1987)",
        "credit": "Tabletop rulebook, p. 113",
        "id": "q09",
        "reason": "We may value a long life filled with security and safety, but the true measure of a person is what they are willing to suffer and work for."
    },
    {
        "text": "Courage is to look your fear in the eye and know that it has no dominion over you!",
        "author": "Will Anthonio Zeppeli",
        "work": "JoJo’s Bizarre Adventure (2012), episode 4, “Overdrive”",
        "credit": "English dub",
        "id": "q10",
        "reason": "I have let anxiety and fear rule my life. But to be courageous is to feel fear, not to be fearless, and to move forward despite your fear."
    },
    {
        "text": "The sheer impossibility of a quest is no reason to abandon it.",
        "author": "Ignace Karkasy",
        "work": "False Gods",
        "credit": "Graham McNeill",
        "note": "Excerpt from a longer sentence.",
        "id": "q11",
        "reason": "Sometimes our goals or aspirations may seem too far-fetched to others.  But if no one strives to improve their condition we cannot learn how far we could have come."
    },
    {
        "text": "Not because I can win, but because it is right.",
        "author": "Sanguinius",
        "work": "Echoes of Eternity",
        "credit": "Aaron Dembski-Bowden",
        "id": "q12",
        "reason": "Sometimes we have to do things, uncomfortable or scary, because they are how we should behave morally."
    },
    {
        "text": "All we need do is make a good choice, see it through and accept the consequences.",
        "author": "Solomon Demeter",
        "work": "Fulgrim",
        "credit": "Graham McNeill",
        "id": "q13",
        "reason": "Many times it is hard to see what the best course of action is.  But the best we can do is make a decision based on the information we have and adjust as needed based on what we believe is the next right choice."
    },
    {
        "text": "Death comes for us all. What we do while it approaches is the only freedom we have.",
        "author": "Speaker not established",
        "work": "Belisarius Cawl: The Great Work",
        "credit": "Guy Haley",
        "note": "Provisional attribution: the book attribution has not been verified against the novel.",
        "id": "q14",
        "reason": "Death is the only certainty in life. What sets us apart from those who came before us and those who will follow is how we choose to spend our time in life."
    },
    {
        "text": "Ten thousand victories have started with a retreat. The only dishonour is in not coming back.",
        "author": "Vorgha Khan, White Scars 8th Company",
        "work": "Codex Supplement: White Scars (8th edition)",
        "credit": "p. 19",
        "id": "q15",
        "reason": "Failure is part of life. If you need to pull back, there is no shame in that. The only shame is in giving up."
    },
    {
        "text": "We cannot avoid risk, my friend, for if we do, we achieve nothing.",
        "author": "Horus Lupercal",
        "work": "False Gods",
        "credit": "Graham McNeill",
        "id": "q16",
        "reason": "Life is full of failure and consequences.  Nothing can be accomplished without suffering consequences of our actions."
    },
    {
        "text": "The only good is knowledge and the only evil is ignorance.",
        "author": "Ahzek Ahriman",
        "work": "A Thousand Sons",
        "credit": "Graham McNeill",
        "note": "Credited to Ahriman in the book’s epigraph.",
        "id": "q17",
        "reason": "Seek wisdom and value truth. Doing so makes it harder to be misled by lies and deceit."
    },
    {
        "text": "Cage your mind with the possible and you have stolen your own future.",
        "author": "Magnus the Red",
        "work": "Ahriman: Sorcerer",
        "credit": "John French",
        "id": "q18",
        "reason": "Don't limit yourself with the impossibility or likelihood of a task.  Chase it, and you might become one of the greats."
    },
    {
        "text": "Every experience is an opportunity to learn.",
        "author": "Ahzek Ahriman",
        "work": "A Thousand Sons",
        "credit": "Graham McNeill",
        "id": "q19",
        "reason": "Whether it’s failure or an unsatisfying outcome, trying is the only path to knowledge."
    },
    {
        "text": "Hard-won knowledge is of no value unless it is put into practice.",
        "author": "Magnus the Red",
        "work": "A Thousand Sons",
        "credit": "Graham McNeill",
        "id": "q20",
        "reason": "Sometimes we work hard to gain knowledge that we never put to use. We should use what we have learned to improve ourselves and help others."
    },
    {
        "text": "Were I to await perfection, my work would never be finished.",
        "author": "Ostian Delafour",
        "work": "Fulgrim",
        "credit": "Graham McNeill",
        "id": "q21",
        "reason": "I have made this mistake many times, holding myself back out of fear that my work would not be good enough. I must remember to keep moving forward so I have the opportunity to succeed."
    },
    {
        "text": "If I am guilty of anything, it is the simple pursuit of knowledge.",
        "author": "Magnus the Red",
        "work": "A Thousand Sons",
        "credit": "Graham McNeill",
        "id": "q22",
        "reason": "From an early age I always wanted to learn everything.  I still have a thirst for knowledge."
    },
    {
        "text": "It is not simplicity, … It is clarity of purpose.",
        "author": "Magnus the Red",
        "work": "A Thousand Sons",
        "credit": "Graham McNeill",
        "note": "The ellipsis omits intervening narration.",
        "id": "q23",
        "reason": "Sometimes people think their life is worthless, or that their gifts are wasted in a simple life.  I do not think that is so.  There is joy in a clear purpose for your life."
    },
    {
        "text": "Wicked phenomenon, yes? But, you know, it’s not any more \"evil\" than, say… fire. It all depends on your point of view. Try to get a better understanding of things before you make your judgement.",
        "author": "Khan",
        "work": "Metro 2033 (video game)",
        "credit": "“Anomaly” level",
        "id": "q24",
        "reason": "When I was young, my father warned me against making judgments too quickly. That advice stayed with me. I try to understand how the world works, why people make certain choices, and the circumstances surrounding an issue before forming an opinion. I want my judgments to be grounded in facts and enough context to reach a reasonably informed conclusion."
    }
];
