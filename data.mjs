/**
 * Every fact on the site. A correction is one edit here, then `node build.mjs`.
 *
 * Where each fact came from is written beside it. Three sources, all YDO's own:
 *   NL  YDO-Uganda Quarterly Impact Newsletter, July to September 2026 (PDF)
 *   FB  facebook.com/youthdevelopmentorganizationuganda, posts read 2026-12-22
 *   OLD the site at theyouth.world as it stood on 2026-12-22
 *   BAN Be A Number's own published pages and posts (beanumber.org/founder, its October 2026
 *       newsletter and its Facebook posts), which report what Simon's team sent Kevin
 *   WA  photographs and videos Simon's team sent Kevin by WhatsApp, November and December 2026
 *
 * Anything Simon has not confirmed is on the `confirm` list at the bottom and prints on
 * /before-launch. Money never appears on this site: no totals, no price per child.
 */

export const site = {
  name: "Youth Development Organization Uganda", // spelled as on the logo, FB and NL
  short: "YDO Uganda",
  // www is the host attached to this Vercel project. The bare address is a different
  // deployment (see README, "Two sites on one name").
  home: "https://www.ydo-ug.com", // Kevin bought ydo-ug.com on 2026-12-23 and made it the main address. www.theyouth.world forwards here (vercel.json).
  tagline: "Saving children, fostering a mother's independence.", // the line on the logo
  since: 2012,
  registration: { body: "Gulu District Community Development Services", number: "CDR/4980", date: "December 2012" }, // OLD
  phone: "+256 777 325490", // FB and OLD
  emails: ["scholarship.uganda@gmail.com"], // OLD and FB. info@theyouth.world is left off: mail Kevin sent to it on 2026-12-23 bounced (550, address not found).
  office: { line1: "Moroto Road", line2: "P.O. Box 362856", city: "Gulu", country: "Uganda" }, // FB
  campus: { village: "Yito Duny Village", district: "Omoro District", region: "Northern Uganda" }, // FB, 2026-12-01
  // BAN /founder: "an international lodge for visiting sponsors and university cohorts". Kevin had it added 2026-12-23.
  lodge: "The campus has a lodge for visitors, where sponsors and university groups stay.",
  facebook: "https://www.facebook.com/youthdevelopmentorganizationuganda/",
  founder: { name: "Simon Peter Wilobo", role: "Founder and Head" },
  motto: "Learning in Christ, Living with Purpose.", // Hope Bridge School, NL and FB
};

// The partner in the United States. Facts from glaze/clients/beanumber.md.
export const ban = {
  name: "Be A Number, International",
  short: "Be A Number",
  url: "https://www.beanumber.org",
  give: "https://www.beanumber.org/donate",
  where: "Marshall, Michigan",
  status: "a registered 501(c)(3) charity in the United States",
  founder: "Kevin Hershock", founded: 2010, firstVisit: 2011, // BAN /founder
  // The Christmas fund. Kevin, 2026-12-23: every child gets clothes and shoes, and the fund is
  // open now. The site stops printing this the day after `until`, at the next build.
  christmas: { url: "https://www.beanumber.org/christmas", until: "2026-12-31", untilLabel: "December 31, 2026" },
};

// The numbers on the front page. Each carries its date, because they move.
export const figures = [
  { n: "90", label: "learners at Hope Bridge School", when: "September 2026" }, // NL; Kevin confirmed 90 on 2026-12-22
  { n: "380", label: "learners the school is built to hold", when: "" }, // Kevin, 2026-12-23
  { n: "20", label: "women in the adult literacy class", when: "December 2026" }, // FB 2026-12-11
  { n: "2012", label: "the year we registered in Gulu", when: "" }, // OLD
];

// The campus in four numbers, on the Hope Bridge page. All four are BAN /founder, and all
// four are on the confirm list for Simon.
export const campusFacts = [
  { n: "6", label: "acres of community land in Omoro District", when: "" },
  { n: "30", label: "local staff and volunteers", when: "" },
  { n: "700+", label: "patients treated at the medical center", when: "2025" },
  { n: "68", label: "adults finished vocational and construction training", when: "2025" },
];

// Films. Simon's team shot them on a phone and sent them to Kevin (WA). Each was cut to
// 640 by 360 with its location data removed; the command is in the README.
export const films = {
  procession: { title: "The walk to the ceremony", len: "1:11", label: "Film: the brass band, the graduates in caps and gowns and their families walk the road to Hope Bridge School" },
  blackboard: { title: "A graduate at the blackboard", len: "0:45", label: "Film: a graduate in a gown writes on a blackboard in front of the seated graduates and the crowd" },
  dancers: { title: "Traditional dancers on the field", len: "0:40", label: "Film: traditional dancers perform on the field at the graduation" },
  literacy: { title: "The adult literacy class at work", len: "0:54", label: "Film: women at wooden desks write in exercise books during the adult literacy class" },
};

// Enrollment by term, for the chart on the front page. NL.
export const enrollment = [
  { term: "Term II, 2026", n: 65 },
  { term: "Term III, 2026", n: 90 },
];

// The line that closes the September 2026 newsletter.
export const quote = { text: "Every new learner is a new story of hope.", from: "YDO-Uganda quarterly newsletter, September 2026" };

// Hope Bridge: the campus in Omoro District. `facts` print as short labels under each part.
export const campus = [
  {
    id: "school", name: "Hope Bridge School", kind: "Nursery and primary",
    photo: "assembly", alt: "Learners and teachers at morning assembly outside the Hope Bridge School classroom block",
    short: "A nursery and primary school for children in Omoro District. It ended September 2026 with 90 learners.",
    facts: ["90 learners", "Built for 380", "Nursery and primary classes", "Meals at school", "First graduation: November 27, 2026"],
    body: [
      "Hope Bridge Nursery and Primary School closed Term II of 2026 with 65 learners. Term III, the last term of the school year, opened on September 14, 25 more children joined, and enrollment reached 90.", // NL
      "The school is built to hold 380 learners, so there is room to grow.", // Kevin, 2026-12-23: 380 is the capacity
      "Teachers check each child's progress through the term and give extra help where a child has fallen behind. Learners get meals at school and medical help when they need it.", // NL
      "Lessons come with spiritual mentorship and character formation. The school's motto is \"Learning in Christ, Living with Purpose.\"", // NL
      "On November 27, 2026, the school held its first graduation. The top class, the last year of nursery, finished and starts Primary 1 in the new year.", // FB, BAN post 2026-11-30
    ],
  },
  {
    id: "medical", name: "Hope Bridge Medical Center", kind: "Health care",
    photo: "outreach", alt: "A health worker vaccinating young children outdoors, with the Hope Bridge School buildings behind",
    short: "A place to be treated, for learners at the school and for families who live nearby.",
    facts: ["Open to learners and neighbors", "More than 700 patients in 2025", "Vaccination day in 2026"],
    body: [
      "Hope Bridge Medical Center treats learners at the school and people from the surrounding community. It helps the school deal with health problems that would otherwise interrupt a child's learning.", // NL
      "Between July and September 2026 the school hosted a measles and rubella vaccination day for children aged 8 months to 5 years, which brought that care closer to families nearby.", // NL
      "A community health team set up beside the school field, and families from the villages around the school brought their youngest children.", // BAN newsletter, October 2026
      "In 2025 the medical center treated more than 700 patients.", // BAN /founder
    ],
  },
  {
    id: "vocational", name: "Hope Bridge Vocational Training Centre", kind: "Skills for work",
    photo: "sewing", alt: "Women at sewing machines in the tailoring classroom, its yellow walls painted with murals",
    short: "Tailoring and construction training, so that adults can earn a living from a trade.",
    facts: ["Tailoring", "Construction", "60 women in training", "68 adults trained in 2025", "Home of the adult literacy class"],
    body: [
      "The Vocational Training Centre has taught tailoring and construction. The tailoring classroom has its own sewing machines.", // Kevin, 2026-12-23
      "Sixty women are learning a trade here.", // BAN /founder; Kevin had it added 2026-12-23
      "We hope to add more trades in the future.", // Kevin, 2026-12-23
      "In 2025, 68 adults completed vocational and construction training.", // BAN /founder
      "The same building hosts the adult literacy class.", // FB 2026-12-04
    ],
  },
  {
    id: "literacy", name: "Functional Adult Literacy", kind: "A second chance to learn",
    photo: "literacy-class", alt: "Women seated at small wooden desks, writing in exercise books during the adult literacy class",
    short: "Reading, writing and numbers for women who never had the chance to go to school.",
    facts: ["Opened December 1, 2026", "20 learners by day four"],
    body: [
      "We opened the Functional Adult Literacy class on December 1, 2026, for women who did not go to school as children. On the fourth day there were 20 learners.", // FB
      "They are learning to hold a pen, write their names, read simple words and work with numbers. We believe education has no age limit.", // FB
      "The first lessons were the Acholi alphabet, the five vowels and the first syllables: BA, CA, DA, GA. The learners come from our community and the ones around it.", // WA, the board of 2026-12-11
    ],
  },
];

// Programs that run beyond the campus. Wording follows OLD /programs.
export const programs = [
  {
    id: "sponsorship", who: "For children", name: "Child Sponsorship", photo: "children", alt: "Four young children with their arms around each other outside a thatched home",
    body: [
      "Sponsorship pays for a child's schooling and medical care, and for counseling where a child needs it.",
      "Sponsors and children write to each other and trade photographs. Sponsors are welcome to visit Uganda and meet the child they support.",
    ],
    link: { text: "Sponsor a child through Be A Number", href: "https://www.beanumber.org" },
  },
  {
    id: "gain", who: "For girls", name: "Girls Advocacy and Information Network (GAIN)", photo: null,
    body: [
      "Many girls here miss school every month because their families cannot afford sanitary pads, and because menstruation is not spoken about. Some of them drop out.",
      "GAIN works with female students on hygiene and sanitation, so that a period does not cost a girl her place in class.",
    ],
  },
  {
    id: "weep", who: "For women", name: "Women Economic Empowerment Program (WEEP)", photo: "mother", alt: "A smiling mother carrying her young daughter on her back",
    body: [
      "WEEP helps women in Northern Uganda start small businesses that bring in an income.",
      "Women in the program take the adult literacy class, learn how to run a business, and receive start-up capital.",
    ],
  },
  {
    id: "discipleship", who: "For church leaders", name: "Gospel Discipleship Program", photo: null,
    body: [
      "We train and equip pastors and church leaders across Uganda. The training is practical and fitted to the places where they serve.",
    ],
  },
];

// What the campus needs before the 2027 school year. NL, "Priority investment areas",
// plus the library, computer lab and desks from FB 2026-10-01.
export const needs = [
  { name: "Water", why: "The school needs a reliable water source. A deep well would serve drinking, washing, cooking and a school garden, for the school and its neighbors." },
  { name: "A classroom block", why: "This year's learners move up a class in 2027 and new children will enroll. The rooms we have will not hold them." },
  { name: "Teachers' houses", why: "No teacher lives on campus yet. Housing would keep staff safe and close to the children." },
  { name: "Sports, music, dance and drama", why: "The school needs a playing field, equipment, instruments and costumes." },
  { name: "Medical center supplies", why: "Medicines and equipment, so the center can keep treating learners and neighbors." },
  { name: "A library, a computer lab and desks", why: "Books, computers and classroom furniture." },
];

// Friends named in YDO's own posts. How each one helps is on the confirm list.
export const partners = [
  { name: "Be A Number, International", where: "Marshall, Michigan, USA", href: "https://www.beanumber.org" },
  { name: "Hope Center Covenant Church Uganda", where: "Uganda", href: null },
  { name: "Marshall Rotary Club", where: "Marshall, Michigan, USA", href: null },
];

// The row of photographs on the front page. Captions say only what the picture shows.
export const strip = [
  { photo: "assembly", cap: "Morning assembly at Hope Bridge School", alt: "Learners and teachers at morning assembly outside the classroom block" },
  { photo: "nursery", cap: "The nursery class at its desks", alt: "Young children at red desks in a blue classroom while a teacher leans over one of them" },
  { photo: "classroom", cap: "A primary class with its teacher", alt: "A teacher stands among learners seated at wooden desks in a blue classroom" },
  { photo: "outreach", cap: "Measles and rubella vaccination day", alt: "A health worker vaccinating young children outdoors, with the school buildings behind" },
  { photo: "sewing", cap: "The tailoring classroom", alt: "Women at sewing machines in a classroom with yellow painted walls" },
  { photo: "literacy-class", cap: "The adult literacy class", alt: "Women seated at small wooden desks, writing in exercise books" },
  { photo: "literacy-writing", cap: "Writing practice in the literacy class", alt: "A woman in a pink headscarf writes letters in an exercise book" },
  { photo: "children", cap: "Friends outside a family home", alt: "Four young children with their arms around each other outside a thatched home" },
];

// The years on the About page. 2006 and 2016 are public history, the rest is YDO's own.
export const timeline = [
  { year: "2006", text: "The war in Northern Uganda ends after about twenty years. Families begin to leave the displacement camps and go home." },
  { year: "2011", text: "Kevin Hershock of Be A Number comes to Northern Uganda for the first time. Be A Number is now our partner in the United States." }, // BAN /founder
  { year: "2012", text: "YDO registers with Gulu District Community Development Services, number CDR/4980." }, // OLD
  { year: "2016", text: "Omoro District is created out of Gulu District. Our office stays in Gulu." },
  { year: "2025", text: "The medical center treats more than 700 patients, and 68 adults finish vocational and construction training." }, // BAN /founder
  { year: "2026", text: "Hope Bridge School reaches 90 learners and holds its first graduation. The adult literacy class opens in December." }, // NL, FB
];

// Questions on the Give and partner page. Each answer uses only facts already on this site
// or on beanumber.org. Kevin has not yet read the wording.
export const faq = [
  ["Where does a gift made through Be A Number go?", "Be A Number sends support to YDO for the school, the medical center and the training centre at Hope Bridge. Our team in Omoro District plans and runs the work."],
  ["Is my gift tax-deductible?", "Be A Number is a registered 501(c)(3) charity in the United States, and it emails a receipt for each gift made on its website. Ask your own tax adviser how that applies to you."],
  ["How does sponsoring a child work?", "Sponsorship covers a child's schooling and medical care. You and the child write to each other, and you are welcome to visit. It is arranged through Be A Number."],
  ["Can I pay for one thing on the list, such as the well?", "Yes. Write to scholarship.uganda@gmail.com first, so that we can tell you what it would take and agree on how the gift is used."],
  ["Can I visit Hope Bridge?", "Yes. The campus has a lodge for visitors. Write ahead so that we can meet you."],
];

export const values = ["Service", "Teamwork", "Diversity", "Compassion", "Responsibility", "Innovation"]; // OLD /about

// Newest first. `photo` is a file in assets/.
export const news = [
  {
    id: "literacy-day-4", date: "2026-12-11", title: "Twenty women in class on day four",
    photo: "literacy-writing", alt: "A woman in a pink headscarf writing letters in an exercise book",
    body: ["The adult literacy class had 20 learners on its fourth day."],
  },
  {
    id: "literacy-opens", date: "2026-12-01", title: "The adult literacy class opens",
    photo: "literacy-board", alt: "A blackboard on a brick wall with the alphabet and syllables written in chalk",
    body: [
      "We opened the Functional Adult Literacy class in Yito Duny Village for women who never went to school as children.",
      "The first lessons cover the alphabet and writing a name. It is never too late to learn.",
    ],
  },
  {
    id: "first-graduation", date: "2026-11-27", title: "Hope Bridge School holds its first graduation",
    photo: "band", alt: "Children in graduation gowns and caps walk past a brass band at Hope Bridge School",
    body: [
      "Children in caps and gowns walked the red road to the school while a brass band played.",
      "They are the top class, the last year of nursery. In the new year they start Primary 1.", // BAN post 2026-11-30
      "The ceremony was held on the field under a tent, with traditional dancers and families from the village. Graduates showed their parents what they had learned by writing on a blackboard and reading it back to the crowd.", // WA videos
    ],
  },
  {
    id: "term-three", date: "2026-09-14", title: "Term III opens and enrollment reaches 90",
    photo: "classroom", alt: "A teacher stands among learners seated at wooden desks in a blue classroom",
    body: [
      "Hope Bridge School ended Term II with 65 learners. Twenty-five children joined in Term III, which brought the school to 90.",
    ],
  },
  {
    id: "vaccination", date: "2026-09-01", dateLabel: "July to September 2026", title: "Measles and rubella vaccination at the school",
    photo: "outreach", alt: "A health worker vaccinating young children outdoors, with the Hope Bridge School buildings behind",
    body: [
      "Children aged 8 months to 5 years were vaccinated against measles and rubella at Hope Bridge School.",
    ],
  },
];

// Things only YDO can settle. Each prints on /before-launch, written to Simon.
export const confirm = [
  { id: "opened", q: "When did Hope Bridge School, the medical center and the vocational centre each open?", why: "The About page has a timeline that jumps from 2012 to 2026. The opening years belong on it." },
  { id: "campus", q: "Is the whole campus in Yito Duny Village?", why: "The site says the school, the medical center and the vocational centre are in Yito Duny Village, Omoro District. We took the village name from the adult literacy post." },
  { id: "vaccinated", q: "How many children were vaccinated, and on what date?", why: "Your newsletter left both blank, so the site gives neither." },
  { id: "medical", q: "What does the medical center treat, who works there, and when is it open?", why: "The site has two sentences about it. People looking for care, and people thinking of giving, will want more." },
  { id: "programs", q: "Are GAIN, WEEP, child sponsorship and the Gospel Discipleship Program all running now?", why: "They are described the way your current site describes them. Tell us if any has changed or stopped." },
  { id: "partners", q: "How should we describe Hope Center Covenant Church Uganda and Marshall Rotary Club?", why: "Both are named in your posts. The site lists them as friends of YDO and says nothing more." },
  { id: "team", q: "How many staff and volunteers work with YDO, and who sits on the board?", why: "The site names you and nobody else. Names of a board and a head teacher help a funder trust what they read." },
  { id: "registration", q: "Is YDO also registered with the national NGO Bureau?", why: "The site gives the Gulu District registration, CDR/4980 from December 2012. If there is a newer number, it belongs beside it." },
  { id: "inbox", q: "Which email address should the site send people to?", why: "Mail sent to info@theyouth.world on December 23, 2026 came back as address not found, so the site lists only scholarship.uganda@gmail.com. Tell us whether you read that one every day, and whether you want info@theyouth.world set up." },
  { id: "whatsapp", q: "Is +256 777 325490 on WhatsApp?", why: "If it is, the site can carry a WhatsApp button, which is how most visitors in Uganda will want to reach you." },
  { id: "logo", q: "Can you send the original logo files for YDO and Hope Bridge School?", why: "The ones on the site were lifted from the newsletter and are small." },
  { id: "figures", q: "Are these figures right: six acres, 30 staff and volunteers, more than 700 patients in 2025, 68 adults trained in 2025, and 60 women in vocational training?", why: "They come from Be A Number's website, not from you. They are on the Hope Bridge page and the About page. Correct any that are off." },
  { id: "worcester", q: "Should the University of Worcester be listed as a partner?", why: "Be A Number's site names it. The new site does not, because none of your own posts mention it." },
  { id: "enroll", q: "How does a family enroll a child at Hope Bridge School?", why: "The site has one button for it and no details. Tell us the ages you take, what a family pays or brings, and when the terms start." },
  { id: "spelling", q: "Is it Vocational Training Centre or Center?", why: "The site writes Medical Center and Training Centre, as your own posts do. Seen side by side it can look like a mistake." },
  { id: "photos", q: "Can you send more photographs?", why: "We need the inside of the medical center, the teachers, and the vocational students with their work. Photographs taken with the phone held sideways work best." },
];
