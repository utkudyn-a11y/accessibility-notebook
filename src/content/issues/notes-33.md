---
title: "Notes # 33: GTA VI, Slack At 200% Zoom, Band-Aid Accessibility"
number: 33
date: "2026-11-29"
description: "GTA VI's accessibility features, my test of Slack at 200% browser zoom and band-aid accessibility, plus India's technical approach, a GAO report on US federal agencies, the accessibility hype cycle and Istanbul's vanished moving walkways."
cover: "/images/notes-33-cover.jpg"
album: {"artist": "PERMA", "title": "PERMAVERSE", "url": "https://open.spotify.com/album/66y2SEVH0068Kg0XIgoZ6O"}
personalNoteTitle: "Removing Instead Of Maintaining: Zincirlikuyu's Moving Walkways"
inDetailTitle: "Testing Slack At 200% Browser Zoom"
inDetailSlug: "testing-slack-at-200-browser-zoom"
discussion: [{"context": "In India, the Ministry of Electronics and Information Technology is responsible for digital accessibility, so it can build its own testing tool and technical standards. In Turkey, the responsibility lies with the Ministry of Family and Social Services, and I think that makes the process slow.", "question": "Who should own digital accessibility?", "options": ["A technical ministry", "A social ministry", "Both, together"], "from": "news-2"}]
oneMinute: "inspiration-3"
inspirationTopics: [["AI", "Strategy"], ["Design", "Testing"], ["Strategy"]]
newsDates: [null, "2026-11-20", "2026-11-19"]
pledges: [{"role": "Testing", "text": "I will test our product at 200% browser zoom", "from": "in-detail"}]
---

<!-- section:personal-notes -->
## Personal Notes

One of the most crowded and busy places in Istanbul is the Zincirlikuyu underpass. You can reach a metro line, a metrobus station, and a shopping mall from there. Therefore, especially during rush hours, the underpass is packed with people, and you have no choice but to go with the flow of the crowd. Until two years ago, there were moving walkways in the underpass, similar to those in airports, to speed up the crowd and make walking long distances easier. However, these walkways were always out of service. Nobody could use them properly; for this reason, they were just blocking the pedestrian walkway in general.

Finally, they decided to remove these moving walkways. Now, there are no moving walkways, and the underpass is wider. However, I have an accessibility concern here: People with cerebral palsy or motor disabilities may struggle to walk long distances. These moving walkways made their lives easier. Therefore, removing them rather than maintaining them seems like a shortcut solution.

<!-- section:news -->
## News

### Grand Theft Auto 6 Accessibility Features

Source: [Rockstar Games](https://support.rockstargames.com/articles/5g5CmDTne3WcpK7nsWsMR8/grand-theft-auto-vi-accessibility-features)

Honestly, I haven’t been able to experience GTA 6 yet, so I am just writing based on what I read on the Rockstar Games support page. Gameplay-based features seem more like an “easy mode” and simplification without loss of content. My main curiosity is around display-based features because in graphically heavy games, there are many shadows, colors, and visual elements that can negatively affect the experience of a partially sighted gamer. So, adjusting shadows and contrast is a good idea. Additionally, audio description toggles that can activate descriptions for cinematic content caught my attention. Even though screen reader users cannot play the game, audio descriptions can be beneficial for me as well.

### MeitY Engages with UN Special Rapporteur On Digital Accessibility And Inclusion Of Persons With Disabilities

Source: [Tripura Star News](https://www.tripurastarnews.com/meity-engages-with-un-special-rapporteur-on-digital-accessibility-and-inclusion-of-persons-with-disabilities/)

Actually, India’s legal and technical approach to digital accessibility seems logical to me. The main responsibility lies with the Ministry of Electronics and Information Technology. Since the responsibility rests with a technical ministry, they can implement an automated accessibility testing tool developed in-house, inclusive UX standards for web design, and technical certification that also includes accessibility testing. In Turkey, the full responsibility lies with the Ministry of Family and Social Services, and digital accessibility is handled by a small department within the ministry, which makes the process very slow and questionable. That is why India’s technical approach draws my attention.

### Agencies Not Consistently Meeting The Information And Communication Technology Needs Of People With Disabilities

Source: [GAO](https://www.gao.gov/products/gao-27-107934)

The U.S. Government Accountability Office (GAO) conducted a study to assess the accessibility of federal agencies. While the U.S. has strict rules for digital accessibility, there are some important gaps in implementation. Out-of-date accessibility policies, inconsistent accessibility testing before deployment, and complex or ineffective feedback mechanisms are some of the findings. Also, the GAO anonymously sent accessibility feedback to 23 agencies to be resolved, but 9 of these 23 agencies didn’t fix the issues. Clearly, a strong legal framework is not the finish line.

<!-- section:inspirations -->
## Inspirations

### Band-Aid Accessibility

Source: [Eric Eggert](https://yatil.net/blog/band-aid-accessibility)

A great article from an LLM skeptic. Many disabled people can now create their own solutions via vibe coding. Because of inaccessible websites and apps, the community has started building their own tools, which is absolutely liberating. However, as Eric Eggert mentions, solving accessibility issues with these kinds of workarounds (i.e., AI-based solutions) comes with certain risks. Vibe-coded solutions can create separate, parallel paths and shift the responsibility from main developers onto the disabled community, potentially leading to a 'disability tax' in the future due to the rising costs of LLM-based coding. Therefore, it is important to remember that all apps and websites must be accessible from the start, even though we can find alternative workarounds.

### Building Slack’s Simplified Layout Mode

Source: [Accessibility NYC - YouTube](https://www.youtube.com/watch?v=VpH1Qryi50E)

At first, I have to say that I love Slack’s simplified layout. There is only one column, easy to scroll and easy to use pinch-to-zoom function. Reliance on hover states is reduced in the simplified mode, which is also fine for me as a magnifier user. In the talk, they also talked about their accessibility journey starting with feedback from eye-tracking technology users and the ALS community, and user testing before going live. I have just one piece of feedback: I still cannot use Slack in the browser at 200% text zoom, which is also a WCAG failure. For now, the simplified layout is useful for me and solves my main problems. On the other hand, we have to acknowledge that the main application should also be accessible and meet basic needs. You can read my main issues in “In Detail” section.

### Starting In Accessibility Is Like The Hype Cycle

Source: [Alastair Campbell](https://alastairc.uk/blog/2026/10/new-accessibility-hype-cycle/)

Interest in accessibility starts with a triggering event, comes with a huge surge of enthusiasm, followed by a disappointment phase which can be related to struggling to make progress or not knowing how to solve every problem. If you are still willing to continue, there comes an enlightenment phase to keep working. This is an interpretation of the Gartner Hype Cycle by Alastair Campbell, which can guide all those working, or trying to work, in the field of accessibility.

<!-- section:in-detail -->
## In Detail: Testing Slack At 200% Browser Zoom

WCAG [success criterion 1.4.4](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html) says that text on a web page should be resizable up to 200 percent without loss of content or functionality. [Technique G142](https://www.w3.org/WAI/WCAG22/Techniques/general/G142), which WCAG refers to, recommends doing this with "a technology that has commonly-available user agents that support zoom". At work, I use Slack with browser zoom, too. I found the issues below at 200% browser zoom. In fact, these are common failures I run into on many websites. Here are the examples from Slack:

- **Hidden conversation area:** Only one message is visible in the conversation area. Unfortunately, the date label sits on top of that one visible message, so it can’t be read.

![Slack conversation at 200% browser zoom. A "Sunday, November 22nd" date label covers the only visible message, so just the words "Hello" and "t of this" show around it. The message field below fills most of the screen, and only a sliver of the send button shows in the bottom right corner.](/images/notes-33-1.png)

- **Hidden controls:** You may have noticed in the image above that only a tiny part of the send button is visible. In some cases, neither the message field nor the send button is visible.

![Slack’s New message screen at 200% browser zoom. A banner says the recipient "has paused their notifications", and the formatting toolbar sits at the bottom edge of the window. There is no message field or send button on screen. Names are hidden with blue marks.](/images/notes-33-2.png)

- **Overlapping elements:** Overlap is the most common failure at 200%. In the image below, the message field and the bottom toolbar with the send button overlap.

![Slack’s New message screen at 200% browser zoom. In the message box, the placeholder text "Start a new message" overlaps the bottom toolbar: the icons for attachments, text formatting, emoji, mentions, video, audio, shortcuts and send sit on top of the text. The "To:" field above is also cut off.](/images/notes-33-3.png)
