// Articles shown at /articles/. A new article is one new entry here.
// Links inside text are written [label](/path/).

export type ArticleBlock = { heading: string } | { text: string } | { list: string[] };

export type Article = {
  slug: string;
  title: string;
  description: string;
  answer: string;
  body: ArticleBlock[];
  faqs: { question: string; answer: string }[];
  closing: string;
};

export const articles: Article[] = [
  {
    slug: "kl-mall-roadshow-event-company",
    title: "Which event company in KL can plan and build a mall roadshow?",
    description: "Jvish plans and builds mall roadshows in Kuala Lumpur, with booths and arches from its own workshop and both founders on the floor.",
    answer: "Jvish, an on-ground activation company in Kuala Lumpur, plans and builds mall roadshows and concourse activations. One team shapes the concept, builds the booth, arch, stage and counters in its own workshop, and runs the floor. Founders Joey Ong and Jinny Liu lead every project themselves.",
    body: [
      { heading: "What “plan and build” should include" },
      { text: "A mall roadshow has two halves: deciding what shoppers will see and do, and making it real on a busy retail floor. Check that the company you brief covers both." },
      { text: "Jvish’s [mall roadshow service](/services/mall-roadshows-concourse-activations/) includes:" },
      { list: ["Concourse and atrium planning", "Custom booths, arches and counters", "Sampling and gift-with-purchase (GWP) mechanics", "On-ground floor management"] },
      { heading: "Plan the visitor journey before the booth" },
      { text: "Start with what you want a shopper to do: stop, try a sample, join an activity or redeem a gift. The layout should follow that path, so that the arch, stage and counters each have a job." },
      { text: "Jvish works directly with the project owner or organiser on the [concept and guest journey](/services/ideation-concept-development/) before fabrication and activation begin." },
      { heading: "Questions to ask before you choose" },
      { list: ["Who builds the booth and the arch?", "Who will be on the floor while the roadshow is running?", "How will sampling and gift redemption work?", "Who takes everything down and clears the space?", "What will you receive after the event?"] },
      { heading: "How Jvish answers them" },
      { text: "Both founders are physically on site, not only a coordinator. Booths and stages are built in Jvish’s own workshop, and one team stays with the project from the first brief to pack-down. Wrap-up covers teardown, logistics and venue clearance, and a post-event summary with outcomes follows within 5 working days." },
      { heading: "What to send in your first message" },
      { list: ["Your brand or product, and what you want shoppers to do", "The mall or area you have in mind", "Your dates", "How many people you expect", "Your budget range, if you have one"] },
      { text: "Jvish replies within 24 hours. There is no fixed starting price: the budget is discussed with you and planned around your budget and needs." },
    ],
    faqs: [
      { question: "Do you build the booth and arch yourselves?", answer: "Yes. Jvish has its own workshop and fabricates booths, stages, signage and branded structures itself, without outsourcing." },
      { question: "Can you run a roadshow outside Kuala Lumpur?", answer: "Yes. Jvish works Malaysia-wide, and the cost is discussed based on your budget and needs." },
    ],
    closing: "Planning a mall roadshow? [Tell Joey and Jinny about your event](/contact/).",
  },
  {
    slug: "custom-exhibition-booth-builder-kl",
    title: "Who builds custom exhibition booths in KL with their own workshop?",
    description: "Jvish, based in Kuala Lumpur, designs and builds custom exhibition booths with its own workshop, then installs and runs them on site.",
    answer: "Jvish, an on-ground activation company based at Bandar Sri Damansara, Kuala Lumpur, designs and builds custom exhibition booths and has its own workshop. Booth structures and signage are fabricated by Jvish itself, without outsourcing, and the same team then shows up on site.",
    body: [
      { heading: "Why “own workshop” matters when you brief" },
      { text: "When the people planning your booth also build it, you have one team to talk to about a change in size, graphics or layout. You do not have to carry the message from a designer to a separate builder yourself." },
      { text: "At Jvish, the team fabricates, prints, wires and loads, then runs the booth on site. Booth structures, signage, stage sets and branded installations are all built by the same team that shows up on the ground." },
      { heading: "What the booth work can cover" },
      { text: "Exhibition booth design and fabrication is part of Jvish’s [corporate and brand experience service](/services/corporate-conferences-brand-experiences/)." },
      { heading: "How a project runs" },
      { list: ["Discovery: your objective, audience, budget and timeline", "Concept: a full concept, not just a quote", "Proposal: a detailed plan with timeline, budget and vendor map", "Build: fabrication, printing, wiring and preparation", "Execution: both founders on the ground", "Wrap-up: teardown, logistics and venue clearance", "Debrief: a post-event summary and outcomes within 5 working days"] },
      { heading: "Questions to ask any booth builder" },
      { list: ["Is the booth built in your own workshop, or passed to another supplier?", "Who installs it, and who is there during the show?", "Who handles the application paperwork?", "Who takes it down and clears the space?", "What exactly is included in the quote?"] },
      { heading: "Start with what visitors should do" },
      { text: "Decide this before talking about walls and colours. Do you want visitors to try a product, sit down with your team, or leave their details? The answer shapes the counter, the lighting, the storage and the space your staff need." },
      { text: "Jvish works directly with project owners on the [concept and guest journey](/services/ideation-concept-development/), so the booth is planned around what happens in it." },
      { heading: "What to send for a proposal" },
      { text: "Send the name of the show, the venue, your dates, the booth size, what you want visitors to do at the booth and your budget range. If you are not sure yet, say so: the enquiry form also has a “just exploring” option." },
      { text: "Jvish replies within 24 hours." },
    ],
    faqs: [
      { question: "Do you outsource the fabrication?", answer: "No. Jvish fabricates booths, stages, signage and branded structures in its own workshop." },
      { question: "Can you build for a show outside Kuala Lumpur?", answer: "Yes. Jvish works Malaysia-wide, and the cost is discussed based on your budget and needs." },
      { question: "Is there a starting price?", answer: "There is no fixed starting price. Jvish discusses the budget with you and plans around your budget and needs." },
    ],
    closing: "Need a booth for your next show? [Send Jvish your brief](/contact/).",
  },
  {
    slug: "walkathon-organiser-malaysia",
    title: "Which event company can organise a walkathon in Malaysia?",
    description: "Jvish organises walkathons from Kuala Lumpur, Malaysia-wide: licenses, route signage, structures, flag-off and on-ground direction.",
    answer: "Jvish, an on-ground activation company based in Kuala Lumpur, organises walkathons and sports events across Malaysia. It handles licenses, structures, route signage, participant mechanics, recovery zones and live event direction, with founders Joey Ong and Jinny Liu on the ground.",
    body: [
      { heading: "What your organiser should take care of" },
      { text: "A walkathon has many moving parts. Jvish’s [walkathon and sports event service](/services/mass-walkathons-sports-events/) includes:" },
      { list: ["License application and route planning", "Flag-off and crowd direction", "Event structures and signage", "Recovery zones and participant mechanics"] },
      { heading: "Start with the license and the route" },
      { text: "Raise these at the first meeting: where you want to walk, your date, how many people you expect and who will apply for the license." },
      { text: "For walkathons and sports events, Jvish handles licenses." },
      { heading: "Think beyond the route" },
      { text: "Decide what you want people to remember. It may be a cause, a product or a partner. Then plan what happens before the flag-off, along the way and at the finish, so that sponsors and activities have a clear place and the crowd knows where to go." },
      { heading: "From first brief to debrief" },
      { text: "Jvish starts by understanding your objective, audience, budget and timeline, then proposes a full concept and a detailed plan with timeline, budget and vendor map. Both founders are on the ground for the event. Teardown, logistics and venue clearance are handled, and a post-event summary with outcomes follows within 5 working days." },
      { heading: "Questions to ask any organiser" },
      { list: ["Who applies for the license?", "Who directs the flag-off and the crowd?", "Who puts up and takes down the structures and signs?", "Who manages the vendors and guests?", "What report will you receive afterwards?"] },
      { heading: "What to send in your enquiry" },
      { list: ["The purpose of the walk", "Your preferred date and location", "Expected number of participants", "Partners or sponsors already involved", "Your budget range, if you have one"] },
      { text: "Jvish replies within 24 hours." },
    ],
    faqs: [
      { question: "Who handles the license application?", answer: "For walkathons and sports events, Jvish handles licenses, including the application." },
      { question: "Do you organise walkathons outside Kuala Lumpur?", answer: "Yes. Jvish works Malaysia-wide, and the cost is discussed based on your budget and needs." },
      { question: "How much does a walkathon cost?", answer: "There is no fixed starting price. Jvish discusses the budget with you and plans around your budget and needs." },
    ],
    closing: "Planning a walkathon? [Tell Jvish your date and idea](/contact/).",
  },
  {
    slug: "one-event-company-or-separate-booth-contractor",
    title: "One event company, or a separate organiser and booth contractor?",
    description: "One event company or separate suppliers? When each works, what to ask, and how Jvish plans, builds and runs events with one team.",
    answer: "If your booth or stage and your event programme depend on each other, one company that does both is usually the simpler choice: one plan and one team, with no details lost between suppliers. A separate organiser and booth contractor can work when the two jobs are clearly separate and someone is ready to coordinate them.",
    body: [
      { text: "Jvish is the first kind. It shapes the concept, builds booths and stages in its own workshop, and runs them on the ground in Kuala Lumpur and across Malaysia." },
      { heading: "When one company makes sense" },
      { list: ["The booth or stage is central to what guests will do", "The layout or programme may still change, and a change to one affects the other", "You do not have someone free to sit between two suppliers", "You want the same team from the first brief to pack-down"] },
      { heading: "When splitting the work can make sense" },
      { list: ["You already have a booth contractor you are happy with", "The booth is simple and the real work is the programme and the guests", "You only need help with selected parts of the event"] },
      { text: "For that last case, Jvish also offers [on-ground coordination support](/work/on-ground-coordination-support/): vendor follow-up, setup supervision, timeline management, guest flow and event support." },
      { text: "If you do split the work, name one person as the overall lead, and agree in writing who handles each task and each handover." },
      { heading: "Questions to ask either way" },
      { list: ["Who builds the booth and stage?", "Who decides when the design and the programme clash?", "Who will be on site?", "Who handles teardown and venue clearance?", "What report will you receive after the event?"] },
      { heading: "How Jvish handles it" },
      { text: "Jvish works directly with project owners and organisers to [develop the idea and guest journey](/services/ideation-concept-development/) before coordination, fabrication and activation. Booth structures, signage and stage sets are built by the same team that shows up on the day." },
      { text: "Founders Joey Ong and Jinny Liu are physically on site. Wrap-up includes teardown, logistics and venue clearance, and a post-event summary with outcomes follows within 5 working days." },
      { heading: "What to send if you are unsure" },
      { text: "Say what you are planning, your date and venue, how many guests you expect, your budget range and which suppliers you have already booked. That makes it clear whether you need the whole event handled or only parts of it. Jvish replies within 24 hours." },
    ],
    faqs: [
      { question: "Do you build the booths yourselves?", answer: "Yes. Jvish fabricates booths, stages, signage and branded structures in its own workshop." },
      { question: "Can you help if we have already booked some suppliers?", answer: "Jvish offers coordination support for selected parts of an event, including vendor follow-up and setup supervision. Say in your brief who you have booked." },
      { question: "Who will be on site from Jvish?", answer: "Both founders, Joey Ong and Jinny Liu, are physically on the ground at every event." },
    ],
    closing: "Not sure which set-up fits your event? [Ask Joey and Jinny](/contact/).",
  },
];
