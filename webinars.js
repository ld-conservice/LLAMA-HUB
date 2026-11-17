/* =========================================================================
   WEBINARS  —  the ONLY file you edit to change the webinar listings.
   -------------------------------------------------------------------------
   To add a webinar: copy one { ... } block below, paste it, edit the fields.
   To remove one: delete its { ... } block (including the trailing comma).
   Past-dated webinars hide themselves automatically — no need to delete them.

   Fields:
     title     text shown as the card heading
     host      presenter / source line
     dateCST   start time in U.S. Central, 24-hour, "YYYY-MM-DDTHH:MM"
     durLabel  e.g. "1 hr", "30 min", "Half-day"
     endLabel  (optional) only for half-day events, e.g. "ends 3:30 PM ET"
     skills    any of: "ai","strategy","video","accessibility","lmsdocebo","authoring"
     overview  1-2 sentence description
     link      registration URL
   ========================================================================= */

/* EDIT MONTHLY: add/remove rows below. dateCST = start in U.S. Central, 24h.
   Past dates auto-hide. For half-day events set durLabel + endLabel. */
var WEBINARS=[
  { title:"Learning is an Investment. Can You Prove It?",
    host:"Rafael Santamaria & Jack Pappara · Docebo",
    dateCST:"2026-09-24T09:00", durLabel:"1 hr",
    skills:["lmsdocebo","strategy"],
    overview:"Docebo Customer Success Managers Rafael Santamaria and Jack Pappara run a hands-on working session on moving from LMS activity metrics to proving real business impact — with a program maturity benchmark, a 90-day action plan template, and an evidence-based model for communicating success to executives.",
    link:"https://community.docebo.com/events/learning-is-an-investment-can-you-prove-it-215" },

  { title:"Watch Me Build an eLearning Course With Claude in One Sitting",
    host:"Dr. Pooja Jaisingh · Training Magazine Network",
    dateCST:"2026-09-03T11:00", durLabel:"1 hr",
    skills:["ai","authoring"],
    overview:"Dr. Pooja Jaisingh builds an eLearning course from a blank page to finished interactions in one sitting, using Claude at every phase. You see the actual prompts, the moments she steps in to redirect, and the design decisions she still makes herself, including the parts that do not go smoothly.",
    link:"https://www.trainingmagnetwork.com/events/4551" },

  { title:"The AI Implementation Guide for L&D: Book Release Celebration",
    host:"Megan Torrance · Training Magazine Network",
    dateCST:"2026-06-24T11:00", durLabel:"1 hr",
    skills:["ai","strategy"],
    overview:"Megan Torrance shares key insights from her new ATD Press book — moving teams past AI experimentation into real implementation, using the AI Implementation Canvas for planning, data strategy, and change management.",
    link:"https://www.trainingmagnetwork.com/events/4517" },

  { title:"Create Smarter, Not Harder: Docebo Creator Best Practices & New Features",
    host:"Paul Clance · eSkillz",
    dateCST:"2026-06-25T12:00", durLabel:"30 min",
    skills:["lmsdocebo","authoring"],
    overview:"A fast, hands-on tour of Docebo Creator — best practices and the newest features for building and publishing high-impact courses in a fraction of the time.",
    link:"https://eskillz.com/events/create-smarter-not-harder-docebo-creator-best-practices-new-features/#registration" },

  { title:"Avatars, Agents, & AI, Oh My!",
    host:"Mark Itskowitch · Training Magazine Network",
    dateCST:"2026-07-22T14:00", durLabel:"1 hr",
    skills:["ai","video"],
    overview:"HeyGen Ambassador Mark Itskowitch shows how AI video tools expand what one designer can produce — build a digital twin or use ready-made avatars to bring bold ideas to life affordably.",
    link:"https://www.trainingmagnetwork.com/events/4524" },

  { title:"How Pax8 Built a Best-in-Class Partner Education Program",
    host:"Olivia Reid · eSkillz",
    dateCST:"2026-07-30T12:00", durLabel:"1 hr",
    skills:["strategy","lmsdocebo"],
    overview:"Pax8's learning-tech team shares how they scaled partner education in Docebo — the strategies, tools, and decisions behind their Docebo Inspire Award for Best Customer Education Program.",
    link:"https://eskillz.com/events/how-pax8-built-a-best-in-class-partner-education-program/#registration" },

  { title:"ATD Demo Day: Assessments",
    host:"ATD",
    dateCST:"2026-08-17T10:55", durLabel:"Half-day", endLabel:"ends 3:30 PM ET",
    skills:["strategy"],
    overview:"Free half-day event with live 30-minute demos from five leading assessment tools — see each platform in action and compare solutions side by side to inform your buying decision.",
    link:"https://webinars.td.org/atd-demo-day-assessments-august-2026" },

  { title:"The ADHD-Friendly LMS: Designing for Focus in a Distracted World",
    host:"Sheila James · eSkillz",
    dateCST:"2026-08-27T12:00", durLabel:"1 hr",
    skills:["accessibility","lmsdocebo"],
    overview:"Sheila James reprises her Docebo Inspire session on designing LMS experiences that support focus — practical strategies to reduce friction and build accessible, learner-centered training for everyone.",
    link:"https://eskillz.com/events/the-adhd-friendly-lms-designing-for-focus-in-a-distracted-world/#registration" },

  { title:"ATD Demo Day: Augment L&D with AI",
    host:"ATD",
    dateCST:"2026-06-22T10:55", durLabel:"Half-day", endLabel:"ends 3:30 PM ET",
    skills:["ai","strategy"],
    overview:"Free half-day event with live 30-minute demos from five learning-tech vendors (SmartWinnr, Administrate, The Regis Company, Chronus, Cornerstone) — see AI-driven L&D solutions in action and compare options side by side.",
    link:"https://webinars.td.org/demo-day-augment-ld-with-ai-june-2026" },

  { title:"Crafting Choices That Challenge: Designing Scenarios for Authentic Practice",
    host:"Christy Tucker · Training Magazine Network",
    dateCST:"2026-07-15T14:00", durLabel:"1 hr",
    skills:["strategy"],
    overview:"Techniques for writing scenario choices and distractors that give learners authentic decision-making practice: how to find the decisions that drive performance, mine real mistakes for believable wrong answers, and write consequences that actually teach.",
    link:"https://www.trainingmagnetwork.com/events/4499" },

  { title:"Reveal, Explore, Learn: Designing Content That Unfolds with the Learner",
    host:"Sharath Ramaswamy · Training Magazine Network",
    dateCST:"2026-07-16T11:00", durLabel:"1 hr",
    skills:["authoring","strategy"],
    overview:"How progressive disclosure turns content-heavy courses into learner-driven experiences. Structure content in layers to cut cognitive overload and boost retention, with live examples built in Adobe Captivate.",
    link:"https://www.trainingmagnetwork.com/events/4519" },

  { title:"Branching Scenarios Made Easy: A Beginner's Guide to Adaptive Design",
    host:"Garima Gupta · Training Magazine Network",
    dateCST:"2026-08-04T11:00", durLabel:"1 hr",
    skills:["ai","strategy"],
    overview:"Build branching scenarios without coding or heavy writing. Use ChatGPT to rapidly prototype realistic dialogue, tough choices, and meaningful consequences, plus a beginner-friendly framework for adaptive decision trees.",
    link:"https://www.trainingmagnetwork.com/events/4370" },

  { title:"Make Blended Learning Stickier with Science",
    host:"Karen Hyder & Melissa Chambers · Training Magazine Network",
    dateCST:"2026-08-11T14:00", durLabel:"1 hr",
    skills:["strategy"],
    overview:"Learning science and insights from the Training Conference Virtual Engagement Lab, applied to blended learning that stays engaging and drives retention even when the ask is faster, shorter, and more scalable.",
    link:"https://www.trainingmagnetwork.com/events/4494" },

  { title:"Rules of Engagement for Highly Engaging Virtual Learning",
    host:"Rick Altman · Training Magazine Network",
    dateCST:"2026-08-13T11:00", durLabel:"1 hr",
    skills:["strategy"],
    overview:"Broadcasting techniques mixed with fresh tactics for connecting with learners you cannot see over Zoom, Teams, and Connect, turning the limits of virtual delivery into an advantage that makes audiences sit up.",
    link:"https://www.trainingmagnetwork.com/events/4520" },

  { title:"Story-based Technical Training: A How-To Session",
    host:"Rance Greene · Training Magazine Network",
    dateCST:"2026-08-19T11:00", durLabel:"1 hr",
    skills:["strategy"],
    overview:"Even software, machine, and safety training can be story-driven. Practical steps from the Instructional Story Design method for turning dry technical content into humanized, performance-focused learning.",
    link:"https://www.trainingmagnetwork.com/events/4361" },

  { title:"Rise on Steroids: Elevating Your Course Functionality with Simple Custom Blocks",
    host:"Garima Gupta · Training Magazine Network",
    dateCST:"2026-09-10T11:00", durLabel:"1 hr",
    skills:["ai","authoring"],
    overview:"Push past Rise's standard block library with AI-generated custom blocks. Vibe-code functional HTML, CSS, and JS from plain descriptions and wire in AI APIs for dynamic interactions like instant-feedback generators, no JavaScript expertise required.",
    link:"https://www.trainingmagnetwork.com/events/4371" },

  { title:"The AI Paradox: The More Technology Advances, the More Human Influence Matters",
    host:"Elaina Zuker · Training Magazine Network",
    dateCST:"2026-08-18T11:00", durLabel:"1 hr",
    skills:["ai","strategy"],
    overview:"Influence expert Elaina Zuker makes the case that as AI handles more of the routine work, human influence becomes the real competitive advantage. Research-based strategies to earn trust, gain buy-in, and inspire action across teams and departments.",
    link:"https://www.trainingmagnetwork.com/events/4548" },

  { title:"Beyond the Hype: How to Actually Use AI in Virtual Training",
    host:"Cindy Huggett · Training Magazine Network",
    dateCST:"2026-08-19T14:00", durLabel:"1 hr",
    skills:["ai","strategy"],
    overview:"Virtual training expert Cindy Huggett cuts through the noise with three concrete ways to use AI in your live online classes: building an engaging experience, supporting facilitation so you stay present, and handling platform issues without derailing the session.",
    link:"https://www.trainingmagnetwork.com/events/4528" },

  { title:"Where AI Speeds Me Up and Where It Still Slows Me Down",
    host:"Dr. Pooja Jaisingh · Training Magazine Network",
    dateCST:"2026-12-15T11:00", durLabel:"1 hr",
    skills:["ai","strategy"],
    overview:"Dr. Pooja Jaisingh walks through her own design workflow phase by phase, showing honestly where AI saves real time and where it does not. A practical look at what she hands off completely, what she still does herself, and how she decides which is which.",
    link:"https://www.trainingmagnetwork.com/events/4553" },

  { title:"Looking Forward to Compliance: How Stories Transform Required Training",
    host:"Rance Greene · Training Magazine Network",
    dateCST:"2026-11-19T11:00", durLabel:"1 hr",
    skills:["strategy"],
    overview:"Rance Greene shows how Instructional Story Design turns dry, click-through compliance training into something learners actually look forward to, focusing required training on real performance and characters learners can relate to.",
    link:"https://www.trainingmagnetwork.com/events/4362" },

  { title:"Transforming What Your SMEs Know to What Your Learners Need",
    host:"Amy Morrisey & Annie Schmitt · Training Magazine Network",
    dateCST:"2026-11-10T11:00", durLabel:"1 hr",
    skills:["strategy"],
    overview:"Five strategies for working more effectively with subject-matter experts to create content that sticks. Move your courses from long-on-information, short-on-application toward material that helps learners solve the real problems they face every day.",
    link:"https://www.trainingmagnetwork.com/events/4376" },

  { title:"Making the Complex Simple: How Story, Simulation, and AI Transform Systems Training",
    host:"Garima Gupta · Training Magazine Network",
    dateCST:"2026-10-13T11:00", durLabel:"1 hr",
    skills:["ai","strategy"],
    overview:"Garima Gupta breaks down an award-winning systems-training case study that replaced click-next screen captures with a narrative wrapper, high-fidelity simulations, and AI-driven practice scenarios, plus the design architecture that stitched them together.",
    link:"https://www.trainingmagnetwork.com/events/4372" },

  { title:"Building Flip Cards, Tabs, and Branching Scenarios in Claude Design",
    host:"Dr. Pooja Jaisingh · Training Magazine Network",
    dateCST:"2026-10-08T11:00", durLabel:"1 hr",
    skills:["ai","authoring"],
    overview:"Dr. Pooja Jaisingh builds flip cards, tabs, accordions, and branching scenarios directly in Claude, showing how a rough idea becomes a clickable interaction and where this fits alongside the authoring tools you already use.",
    link:"https://www.trainingmagnetwork.com/events/4552" },

  { title:"The Shift from Transactional to Transformational Learning Experiences",
    host:"Moe Poirier & Megan Torrance · Training Magazine Network",
    dateCST:"2026-10-06T14:00", durLabel:"1 hr",
    skills:["strategy"],
    overview:"As AI makes content instantly available, Moe Poirier and Megan Torrance explore what facilitators need to add that content alone cannot: connection, participation, and trust. Includes a live coaching demo of advanced facilitation techniques.",
    link:"https://www.trainingmagnetwork.com/events/4575" },

  { title:"Assessment Strategies That Improve Learning Outcomes",
    host:"Sharath Ramaswamy · Training Magazine Network",
    dateCST:"2026-08-20T11:00", durLabel:"1 hr",
    skills:["strategy"],
    overview:"Adobe's Sharath Ramaswamy covers how to design eLearning assessments that do more than score: align them with objectives, write engaging question types, deliver constructive feedback, and use assessment data to keep improving your programs.",
    link:"https://www.trainingmagnetwork.com/events/4540" },

  { title:"Prompt, Build, Play: Vibe Coding for Learning Designers",
    host:"Destery Hildenbrand · Training Magazine Network",
    dateCST:"2026-08-26T14:00", durLabel:"1 hr",
    skills:["ai","authoring"],
    overview:"Destery Hildenbrand shows how vibe coding takes you from idea to interactive prototype with AI as a build partner, using three scenario- and game-driven examples covering branching logic, feedback writing, and simple game mechanics. No developer skills required.",
    link:"https://www.trainingmagnetwork.com/events/4535" },

  { title:"Do We Still Need Authoring Tools? How AI Is Reshaping Enterprise Learning",
    host:"Mark Schuster · eLearning Industry",
    dateCST:"2026-09-03T09:30", durLabel:"1 hr",
    skills:["ai","authoring"],
    overview:"Mark Schuster of CYPHER Learning asks whether standalone authoring tools are becoming obsolete as AI creates, personalizes, and validates learning in minutes. A practical framework for evaluating AI-enabled tools, with governance, security, and compliance front and center.",
    link:"https://elearningindustry.com/webinars/do-we-still-need-authoring-tools-how-ai-is-reshaping-enterprise-learning" },

  { title:"Telling Magical Stories with PowerPoint",
    host:"Rick Altman · Training Magazine Network",
    dateCST:"2026-09-25T10:00", durLabel:"1 hr",
    skills:["strategy","authoring"],
    overview:"Rick Altman digs into PowerPoint's Animation, Morph, and interactivity tools to show how they help you explain complex concepts and systems. A hands-on hour with live examples and a full download site so you can see exactly how each story is built.",
    link:"https://www.trainingmagnetwork.com/events/4586?gref=SG_SA1_082826" },

  { title:"AI Voices vs Humans: What We're Learning and What It Means",
    host:"David Goldberg & Kerri Acheson · Training Magazine Network",
    dateCST:"2026-11-05T11:00", durLabel:"1 hr",
    skills:["ai","video"],
    overview:"A research-based look at AI-generated voiceover versus human narration in training: where each performs best, how learner retention and engagement compare, and a decision model for choosing between AI, voice actors, and in-house recording. Attendees take home a comparison tool.",
    link:"https://www.trainingmagnetwork.com/events/4317" },

  { title:"Create Accessible Training Videos Faster: AI-Powered Workflows for L&D",
    host:"Dani Watkins & Sarah Eiler · Training Magazine Network",
    dateCST:"2026-11-19T14:00", durLabel:"1 hr",
    skills:["video","accessibility"],
    overview:"A complete, low-overhead workflow for producing accessible training videos from recording to delivery. Record polished video, make quick edits, and use AI tools to generate captions and audio descriptions that support WCAG 2.2, then publish through an LMS.",
    link:"https://www.trainingmagnetwork.com/events/4591" },

  { title:"Bring Your Own Damn Chair!: Unlock Confidence and Clarity",
    host:"Dr. Myra Roldan · Training Magazine Network",
    dateCST:"2026-12-02T14:00", durLabel:"1 hr",
    skills:["strategy"],
    overview:"Technologist Dr. Myra Roldan shares The Audacity Principle, a mindset shift for claiming authority in fast-moving AI and tech environments. A playbook for moving from waiting for permission to building your own seat at the table and holding the door open for others.",
    link:"https://www.trainingmagnetwork.com/events/4612" },

  { title:"AI Generated the Content. Now What? How to Be the Part of the Experience AI Can't Replace",
    host:"Kassy LaBorie · Training Magazine Network",
    dateCST:"2026-12-16T11:00", durLabel:"1 hr",
    skills:["ai","strategy"],
    overview:"Virtual engagement expert Kassy LaBorie offers a three-part approach for working with AI-generated content without letting it take over: direct it, bring it to life, and invite people in. How to add the human presence and participation that content alone cannot provide.",
    link:"https://www.trainingmagnetwork.com/events/4617" },

  { title:"Beyond the Prompt: Building Better Learning with Vibe Coding",
    host:"Destery Hildenbrand & Jeff Batt · Training Magazine Network",
    dateCST:"2027-01-06T14:00", durLabel:"1 hr",
    skills:["ai","authoring"],
    overview:"Vibe coding gets you from idea to working interaction fast, but the first prompt is only the start. See how planning, prompting, testing, troubleshooting, and iteration turn a learning need into a functional browser-based experience, with a build refined live and a look at where instructional design still matters most.",
    link:"https://www.trainingmagnetwork.com/events/4593" },

  { title:"Training Measurement Simplified",
    host:"David Vance · Training Magazine Network",
    dateCST:"2027-01-07T11:00", durLabel:"1 hr",
    skills:["strategy"],
    overview:"Dave Vance cuts through 100-plus possible L&D measures using the TDRp/ISO framework to identify a starting set that matters: the 11 most important program measures, the 16 key department measures, the four report types and when to use each, and a four-step process for choosing the right ones.",
    link:"https://www.trainingmagnetwork.com/events/4633" },

  { title:"4 Questions L&D Professionals Forget to Ask Before They Build",
    host:"Monica Cornetti · Training Magazine Network",
    dateCST:"2027-01-13T14:00", durLabel:"1 hr",
    skills:["strategy"],
    overview:"AI can generate a course outline in seconds, but that is not the same as designing a learning experience. Monica Cornetti reveals four questions too often skipped before development begins, the ones that challenge assumptions, expose gaps, and can change what you decide to build. Bring a current project.",
    link:"https://www.trainingmagnetwork.com/events/4611" },

  { title:"How to Turn Expert Knowledge Into Training People Remember and Use",
    host:"Aleya Harris · Training Magazine Network",
    dateCST:"2027-03-10T11:00", durLabel:"1 hr",
    skills:["strategy"],
    overview:"Strategic storytelling consultant Aleya Harris shows how to move SME expertise beyond a content dump by identifying one clear message, choosing a relevant human story, and connecting it to a specific action. Practice turning dense expert content into a clearer experience using a Content-to-Action Story Map.",
    link:"https://www.trainingmagnetwork.com/events/4641" },

  { title:"Learning Tech Showcase: AI in Training",
    host:"Training Industry",
    dateCST:"2026-11-16T10:00", durLabel:"Half-day", endLabel:"ends 2:30 PM ET",
    skills:["ai"],
    overview:"Live 30-minute demonstrations from leading providers showing how organizations use AI to streamline workflows, enhance learning experiences, support skills development, and generate insights. Includes live Q&A to compare solutions side by side.",
    link:"https://trainingindustry.com/webinar/artificial-intelligence/learning-tech-showcase-ai-in-training-6/" },

  { title:"Leader Talk: Closing the Learning-to-Performance Gap",
    host:"Training Industry",
    dateCST:"2027-02-18T10:00", durLabel:"Half-day", endLabel:"ends 3:45 PM ET",
    skills:["strategy"],
    overview:"Completing a course does not guarantee behavior change. This Leader Talk explores how organizations strengthen the connection between learning and performance, with practical strategies for knowledge transfer, skill reinforcement, and engaging managers to support application on the job.",
    link:"https://trainingindustry.com/webinar/performance-management/leader-talk-closing-the-learning-to-performance-gap/" },

  { title:"Learning Tech Showcase: Authoring Tools and Content Platforms",
    host:"Training Industry",
    dateCST:"2027-03-08T10:00", durLabel:"Half-day", endLabel:"ends 2:30 PM ET",
    skills:["authoring","ai"],
    overview:"Live demonstrations of the latest authoring tools and content platforms, showing how providers use multimedia, customization, AI-assisted development, and content management to help teams create and maintain learning more efficiently. Includes live Q&A to compare solutions.",
    link:"https://trainingindustry.com/webinar/learning-technologies/learning-tech-showcase-authoring-tools-and-content-platforms/" },

  { title:"Learning Tech Showcase: Emerging Technologies",
    host:"Training Industry",
    dateCST:"2027-03-29T10:00", durLabel:"Half-day", endLabel:"ends 2:30 PM ET",
    skills:["strategy"],
    overview:"A curated look at emerging learning technologies that go beyond traditional LMS and authoring tools, supporting new formats, engagement, performance support, and learning in the flow of work. Live demos and expert insight into where these tools add value now and next.",
    link:"https://trainingindustry.com/webinar/learning-technologies/learning-tech-showcase-emerging-technologies-3/" },

  { title:"AI Made Course Building Easy. Now What?",
    host:"Markus Bernhardt & Panopto · Training Magazine Network",
    dateCST:"2026-12-08T14:00", durLabel:"1 hr",
    skills:["ai","authoring"],
    overview:"AI can turn a webinar or a stack of SOPs into a course in minutes, which raises questions most teams haven't settled. Markus Bernhardt and Panopto examine when existing content is the right starting point, where people need to stay in the loop, and how the training team's role shifts from producing content to standing behind it.",
    link:"https://www.trainingmagnetwork.com/events/4660" },

  { title:"AI-Powered, Human-Governed: What the New Learning Paradigm Asks of L&D",
    host:"Cara Halter, Tom Pizer, Peggy Durbin & Ella Richardson · GP Strategies",
    dateCST:"2026-12-02T13:00", durLabel:"45 min",
    skills:["ai","strategy"],
    overview:"A GP Strategies panel on the shifts reshaping enterprise learning: from discrete courses to continuous ecosystems, one-size-fits-all content to personalized experiences, and completion tracking to validated performance. Where organizations are gaining ground, where they're stuck, and why effective AI-powered learning still depends on people to govern it.",
    link:"https://www.gpstrategies.com/webinar/ai-powered-learning-paradigm/" }
];
