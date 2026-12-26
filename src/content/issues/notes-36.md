---
title: "Notes # 36: OpenAI’s Skydive, Overlay Risks, Marko’s Lego Skills"
number: 36
date: "2026-12-26"
description: "My cat Marko and the Lego pieces, the FTC refund process after accessiBe, a card skimmer hidden in an overlay widget, older adults and digital services, readability scores, weighted RICE, and a voice-controlled computer test with Skydive."
cover: "/images/notes-36-cover.jpg"
album: {"artist": "Angelique Kidjo", "title": "MORE HOPE!!", "url": "https://open.spotify.com/album/2VmHHTZJGZo7ZrLzxqjZM0"}
personalNoteTitle: "My Cat Marko’s New Accessibility Feature"
inDetailTitle: "A Skydive Demo: An Accessibility Test From A Partially Sighted Perspective"
inDetailSlug: "a-skydive-demo-an-accessibility-test-from-a-partially-sighted-perspective"
discussion: [{"context": "The FTC will refund companies harmed by accessiBe’s widget. I think accessiBe is at fault for misrepresenting its tool, but the companies that bought it without any accessibility check share some responsibility.", "question": "Who is more responsible?", "options": ["The vendor, it misled its customers", "The companies, they should have checked", "Both share it equally"], "from": "news-1"}]
oneMinute: "inspiration-2"
inspirationTopics: [["Resources"], ["AI", "Disability & Stories"], ["Strategy", "Development"]]
newsDates: ["2026-12-17", "2026-12-17", "2026-12-15"]
pledges: [{"role": "Authoring", "text": "I will test my content with real readers, not only with a readability score", "from": "inspiration-1"}]
---

<!-- section:personal-notes -->
## Personal Notes

We have been living with our cat, Marko, for 7 years, and we adopted him from birth. So, he is used to living with people who are partially sighted. He always brings his toys to us to throw for him, or hits the toy with his paw when we cannot see it. Recently, we discovered his new accessibility feature. My wife started building new Lego sets. As you can guess, there are many small pieces in the package, and they can fall on the floor when you are building. Finding small pieces on our own can be very challenging for us, but we realized that Marko does it very well. So, when a piece falls on the floor, we started waking Marko up and bringing him to the living room to do his duty. We have a mutual relationship: we feed him, and he finds Lego pieces for us.

<!-- section:news -->
## News

### FTC Announces Claims Process For Companies Harmed By accessiBe

Source: [FTC](https://www.ftc.gov/news-events/news/press-releases/2026/12/ftc-announces-claims-process-companies-harmed-accessibes-deceptive-promises-about-its-automated-web)

The phenomenal accessiBe case is one of the biggest accessibility occurrences of 2025. The Federal Trade Commission required software provider accessiBe to pay \$1 million because it misrepresented the ability of its AI-powered web accessibility tool to make any website compliant. We didn’t know what happened to this \$1 million until this update. The FTC announced that this money will be used as refunds for the companies that used and were harmed by accessiBe’s widget. Businesses should notify the FTC by mail to receive the refund. It is a logical step, but I have a question: I admit that misrepresenting your features is completely at fault and should be punished. But aren’t the organizations buying accessiBe’s widget also responsible for the harm, for buying it without any accessibility check?

### 300,000+ Websites Trusted One Widget. An Attacker Turned It Into A Card Skimmer.

Source: [Source Defense](https://sourcedefense.com/resources/300000-websites-trusted-one-widget-an-attacker-turned-it-into-a-card-skimmer/)

Let’s continue to explain the downsides of accessibility overlays or widgets. One of their main arguments is, “just a simple code integration to your website, and you are done with accessibility.” We saw that accessibility is not possible with a simple integration in accessiBe’s case. And now this article explains how “a simple code integration” can be very risky. “Source Defense research team discovered that threat actors had added malicious code to UserWay’s loader, delivering a card skimmer. The attack may have affected more than 300,000 websites that run UserWay’s widget.” Fortunately, the attacker was discovered on the same day and blocked. But it is useful to know the risks.

### Older Adults Struggle To Use Basic Digital Services, Even Though The Law Mandates Accessibility

Source: [Pension Policy International](https://www.pensionpolicyinternational.com/norway-older-adults-struggle-to-use-basic-digital-services-even-though-the-law-mandates-accessibility/)

A recent study from Norway explains that compliance with accessibility standards does not guarantee usability for older adults. Especially with rising technical complexity, increased animations, or design-heavy digital products, navigation and usability can be affected negatively. Some of the most commonly encountered issues are: difficulties in navigation, error or chatbot messages full of technical terms, OTP steps in the login and ID verification process, and insufficient time limits.

<!-- section:inspirations -->
## Inspirations

### Do Readability Scores Actually Measure Readability?

Source: [Geri Reid](https://gerireid.com/blog/do-readability-scores-measure-readability/)

As a person working on easy-read, this is an important article for me. I use the "Information for All" standards by Inclusion Europe to create my easy-read materials and do not measure them with a readability score. Most scores use mathematical formulas that count the number of words or syllables, but understandability is much more than that, as explained in the article: “Readability checkers have their uses. They can flag long sentences and complicated words that might be worth revisiting. But a score can’t tell you whether someone understands what you’ve written.”

### Skydive: A Glimpse Of How I Want To Use My Computer

Source: [Blake Watson](https://blakewatson.com/journal/skydive-a-glimpse-of-how-i-want-to-use-my-computer/)

Blake Watson has severe muscle weakness due to spinal muscular atrophy. In this case, rather than using standard input devices like a mouse or keyboard, voice control is a great way to use a computer. Skydive can understand natural language and operate your computer, removing the dependence on strict rules. Even though there are some privacy and security concerns, it is a huge paradigm shift.

### Bugs First, Mostly: A Weighted RICE Model For Issue Priority

Source: [AFixt](https://afixt.com/bugs-first-mostly-a-weighted-rice-model-for-issue-priority/)

RICE (Reach, Impact, Confidence, Effort) is a framework used to prioritize tasks. However, as Karl Groves highlights, standard RICE methodology can sometimes allow cosmetic tasks to outrank critical security and accessibility bugs. He proposes a weighted RICE model that adds a multiplier prioritizing security (3.0) and accessibility bugs, while handling emergencies through a separate "Highest" gate.

<!-- section:in-detail -->
## In Detail: A Skydive Demo: An Accessibility Test From A Partially Sighted Perspective

I tried Skydive, OpenAI’s new tool that uses your computer with you through voice commands, on a friend’s computer. The process was really smooth. I opened a web page and asked it to run a contrast test. That computer didn’t have a contrast checker installed, but it still found WebAIM’s Contrast Checker website. It compared the contrast of the elements on the page and sent me the error it found as a Teams message with an explanation.

It’s really impressive, but there is one problem: I had a sighted friend with me while doing all of this. Skydive shows its actions and questions as text on the screen, and that text is too small for me. I wasn’t sure if I could use a screen magnifier to read it, because I don’t know how that would affect Skydive. Also, I think there is currently no feature to read that text out loud. Right now, Skydive doesn’t seem usable for blind or visually impaired users. Still, it’s very impressive. It’s a kind of magic.
