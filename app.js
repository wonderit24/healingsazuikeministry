const main = document.querySelector('#main');
const requestedPage = new URLSearchParams(window.location.search).get('page') || 'home';
const routes = ['home', 'about', 'ministries', 'tanm', 'campus', 'heam', 'work', 'articles', 'article', 'media', 'events', 'event', 'custom', 'teens-camp-meeting', 'school-convergence', 'fire-in-his-bones', 'other-tanm', 'conferences', 'books', 'platforms', 'speaking', 'mentorship', 'testimonials', 'press', 'partnerships', 'contact'];
const page = routes.includes(requestedPage) ? requestedPage : 'not-found';

const pageInfo = {
  about: ['About Prophet Healings', 'Faith at the centre. People at heart. Purpose in action.', 'Prophet Healings Erhuvwuigho Azuike is an author, leader, creative, entrepreneur, mentor and realtor committed to building people and purposeful platforms.'],
  ministries: ['Ministries', 'Building a generation rooted in faith.', 'The ministry expressions connected to Healings Erhuvwuigho Azuike Ministry.'],
  tanm: ['Teens Aflame Network Ministry', 'Preserving the Generation Next.', 'A para-church ministry reaching, discipling, training and raising teenagers consecrated unto the Lord.'],
  campus: ['Aflame Network Campus Church', 'Faith and fellowship on campus.', 'The campus expression of the Aflame Network discipleship culture.'],
  heam: ['Healings Erhuvwuigho Azuike Ministry', 'An umbrella for purposeful ministry.', 'The overarching ministry framework associated with Healings’ vision and ministry work.'],
  work: ['My Work', 'People, platforms and purposeful service.', 'Explore Healings’ ministry, writing, speaking, mentorship, creative enterprise and professional work.'],
  articles: ['Articles', 'Ideas for a life lived with purpose.', 'Reflections on faith, personal growth, family, leadership, mentorship and stewardship.'],
  article: ['Article', 'A reflection for the journey.', 'Read the latest writing from Healings E. Azuike.'],
  media: ['Media Centre', 'Conversations and resources that shape lives.', 'Explore teaching, preaching, interviews, conversations, ministry highlights and approved photographs.'],
  events: ['Events', 'Come together. Grow together.', 'Ministry gatherings, teaching programmes, conferences and speaking engagements.'],
  event: ['Event information', 'Gather, learn and grow.', 'Information about ministry events and public engagements.'],
  custom: ['Page', 'More from Healings E. Azuike.', 'Additional information from the HEAM website.'],
  books: ['Books & Resources · Streams Enterprises', 'Resources for every season of growth.', 'Books, devotionals, studies and practical resources available through Streams Enterprises.'],
  platforms: ['Platforms', 'Platforms built to serve people.', 'Conversation, discipleship, creative media and enterprise platforms developed or hosted by Healings.'],
  speaking: ['Speaking & Invitations', 'Invite Healings to your next gathering.', 'For churches, conferences, teenagers’ programmes, leadership sessions, interviews and workshops.'],
  mentorship: ['MENTORSHIP', 'Guidance for the journey. Development for the becoming.', 'An intentional development community offering guidance, knowledge, exposure, accountability and support.'],
  testimonials: ['Testimonials', 'Stories of growth and encouragement.', 'Feedback from people whose lives have been touched by ministry, teaching, books and mentorship.'],
  press: ['Press & Media', 'A clear introduction for the media.', 'Biography, approved photographs, speaking profile and information for interviewers and event organisers.'],
  partnerships: ['Partnership & Collaboration', 'Let’s build something purposeful.', 'For churches, organisations, businesses and people exploring shared work and service.'],
  contact: ['Contact', 'Let’s connect about what matters.', 'For personal, ministry, speaking, mentorship, media, creative business and real estate enquiries.']
};

function pageHero(id) {
  const [eyebrow, title, lead] = pageInfo[id];
  return `<section class="page-hero"><div class="eyebrow">${eyebrow}</div><h1 class="page-heading">${title}</h1><p class="page-lead">${lead}</p></section>`;
}

function card(label, title, copy, href = '') {
  const body = `<span class="card-topline">${label}</span><h3>${title}</h3><p>${copy}</p>`;
  return href ? `<a class="content-card content-card-link" href="${href}">${body}<span class="pathway-arrow" aria-hidden="true">↗</span></a>` : `<article class="content-card">${body}</article>`;
}

function enquiryForm(kind, fields = '') {
  return `<form class="contact-form enquiry-form" data-enquiry-form="${kind}">
    ${fields || `<div class="field"><label for="${kind}-name">Your name</label><input id="${kind}-name" name="name" autocomplete="name" required></div><div class="field"><label for="${kind}-email">Your email</label><input id="${kind}-email" name="email" type="email" autocomplete="email" required></div><div class="field full"><label for="${kind}-message">Your message</label><textarea id="${kind}-message" name="message" required></textarea></div>`}
    <label class="honeypot" aria-hidden="true">Leave this blank<input name="website" tabindex="-1" autocomplete="off"></label>
    <button class="button-primary" type="submit">Send enquiry <span aria-hidden="true">→</span></button><p class="form-note">If the website email service is unavailable, write directly to <a href="mailto:healingseazuike@gmail.com">healingseazuike@gmail.com</a>.</p><p class="form-feedback" data-form-feedback role="status" aria-live="polite"></p>
    <a class="text-link" href="https://linktr.ee/HealingsE.Azuike" target="_blank" rel="noopener noreferrer">Open the official connect page ↗</a>
  </form>`;
}

const books = ['Scripted Life', 'Dear Teenager', 'Dear Teens Parent', 'Redefine', 'A Sailing Ship', 'Out With It', 'Not Alone', 'As I Am Reminded', 'The Balance of Life', 'The Becoming', 'Every Naira Has an Assignment'];
const articleCategories = ['Faith and Christian Living', 'Purpose and Personal Development', 'Teenagers and Parenting', 'Family and Relationships', 'Leadership and Mentorship', 'Excellence and Stewardship', 'Life Lessons and Reflections'];
const eventData = [
  ['teens-camp-meeting', 'Teens Camp Meeting', 'A HEAM conference with TANM involvement through Healings’ role as its Visionary.'],
  ['school-convergence', 'School Convergence', 'A HEAM conference with TANM involvement through Healings’ role as its Visionary.'],
  ['fire-in-his-bones', 'Fire in His Bones', 'A HEAM conference with TANM involvement through Healings’ role as its Visionary.'],
  ['other-tanm', 'Other TANM programmes', 'Discipleship, fellowship, evangelism and leadership development.'],
  ['speaking', 'Speaking engagements', 'Church services, conferences, programmes and workshops.'],
  ['conferences', 'Conferences and workshops', 'Public engagements and opportunities to learn together.']
];

const pages = {
  home: `<div class="page-home"><section class="hero-home"><div class="hero-copy"><div class="eyebrow">Prophet | Minister | Author | Leader | Creative</div><h1 class="hero-title">Building people and platforms for <em>purposeful living.</em></h1><p class="hero-description">Healings Erhuvwuigho Azuike is a minister, author, leader, creative, entrepreneur, mentor and realtor committed to building people, developing purposeful platforms and helping individuals grow into God’s design for their lives.</p><p class="hero-description">Through ministry, writing, mentorship, leadership, creative expression and enterprise, she is committed to raising people, strengthening families and building structures that create meaningful impact.</p><div class="button-row"><a class="button-primary" href="?page=about">Meet Healings <span aria-hidden="true">↗</span></a><a class="button-secondary" href="?page=speaking">Invite her to speak <span aria-hidden="true">→</span></a></div></div><div class="hero-media"><div class="hero-media-image"><img src="public/images/healings-studio-seated.png" alt="Healings Erhuvwuigho Azuike seated in a navy suit in a studio portrait" fetchpriority="high"></div><div class="hero-stamp">FAITH<br>&amp;<br>PURPOSE</div><div class="hero-media-caption"><strong>Healings E. Azuike</strong><span>Prophet | Minister | Author</span></div></div></section><section class="signature"><blockquote>To Show forth His Glory as His Express Image</blockquote><span>A guiding conviction</span></section><section class="section-wrap"><div class="section-top"><div><div class="eyebrow">A life of purposeful service</div><h2 class="section-heading">Many expressions. <em>One purpose.</em></h2></div><a class="text-link" href="?page=work">Explore my work →</a></div><div class="pathway-grid">${[['01','Ministry & leadership','Discipleship, teaching and developing purposeful ministry structures.','ministries'],['02','Writing & publishing','Books, devotionals, Bible studies, articles and growth resources.','books'],['03','Speaking & mentorship','Conferences, churches, teenagers’ programmes and personal development.','speaking'],['04','Creative & enterprise','Creative direction, branding, printing and project management through Streams.','platforms'],['05','Media & conversations','Honest conversations about life, faith, family, purpose and becoming.','media'],['06','Real estate','Professional real estate services and property enquiries.','contact']].map(([n,t,c,h])=>`<a class="pathway-card" href="?page=${h}"><span class="pathway-number">${n}</span><h3>${t}</h3><p>${c}</p><span class="pathway-arrow" aria-hidden="true">↗</span></a>`).join('')}</div></section><section class="section-wrap section-tint"><div class="section-top"><div><div class="eyebrow">Featured ministries</div><h2 class="section-heading">Building faith across <em>generations.</em></h2></div><a class="text-link" href="?page=ministries">Explore ministries →</a></div><div class="content-grid">${card('MINISTRY UMBRELLA','HEAM','The umbrella framework for Healings’ ministry expressions and initiatives.','?page=heam')}${card('NEXT GENERATION','Teens Aflame Network Ministry','Discipling and raising teenagers consecrated unto the Lord.','?page=tanm')}</div></section><section class="feature-band"><div class="feature-inner"><div class="feature-photo"><img src="public/images/healings-conversation-portrait-cutout.png" alt="Healings E. Azuike in a relaxed seated portrait" loading="lazy" decoding="async"></div><div><span class="feature-kicker">Conversations that shape lives</span><h2 class="feature-title">Make room for the conversations that matter.</h2><p class="feature-copy">Shape Space with Healings makes room for teenagers, parents, young adults, teachers and mentors to talk about life, faith, family, purpose and becoming.</p><a class="text-link" href="?page=platforms">Discover the platforms →</a></div></div></section><section class="section-wrap"><div class="section-top"><div><div class="eyebrow">Books &amp; publications · Streams Enterprises</div><h2 class="section-heading">Words to support <em>the journey.</em></h2></div><a class="text-link" href="?page=books">Browse the catalogue →</a></div><div class="compact-grid">${books.slice(0,3).map((title,i)=>`<article class="book-card"><span class="book-index">0${i+1}</span><h3>${title}</h3><p>Catalogue entry · availability to be confirmed.</p></article>`).join('')}</div><p class="notice">Book covers, publication details and title-specific purchase links will be added after the catalogue is confirmed.</p></section><section class="section-wrap section-tint"><div class="section-top"><div><div class="eyebrow">Writing &amp; teaching</div><h2 class="section-heading">Latest articles <em>&amp; reflections.</em></h2></div><a class="text-link" href="?page=articles">Visit the reading room →</a></div><p class="empty-state">New articles and teachings will appear here as approved material is prepared for publication.</p></section><section class="section-wrap"><div class="section-top"><div><div class="eyebrow">Gatherings &amp; engagements</div><h2 class="section-heading">Upcoming <em>events.</em></h2></div><a class="text-link" href="?page=events">View all events →</a></div><p class="empty-state">Event dates, venues and registration details will be shared when confirmed.</p><a class="button-primary" href="?page=speaking">Invite Healings to speak <span aria-hidden="true">↗</span></a></section></div>`,

  about: `${pageHero('about')}<section class="about-profile"><div class="about-profile-photo"><img src="public/images/healings-seated-portrait-cutout.png" alt="Healings E. Azuike smiling in a seated portrait" loading="lazy" decoding="async"></div><div class="about-profile-copy"><span class="feature-kicker">Meet Healings</span><h2>Faith at the centre. People at heart.</h2><p>Through ministry, writing, mentorship, media, enterprise and real estate, Healings seeks to bring clarity, structure and excellence to the things she is called to build.</p><p>Her work includes serving teenagers and families, making space for honest conversations, developing growth resources and helping organisations move from ideas to intentional action.</p><a class="text-link" href="?page=contact">Connect with Healings →</a></div></section><section class="portrait-gallery" aria-label="Professional portraits of Healings E. Azuike"><figure><img src="public/images/healings-studio-seated-cutout.png" alt="Full-length seated portrait of Healings E. Azuike in a navy suit" loading="lazy" decoding="async"><figcaption>Studio portrait</figcaption></figure><figure><img src="public/images/healings-standing-portrait-cutout.png" alt="Full-length standing portrait of Healings E. Azuike in a navy suit" loading="lazy" decoding="async"><figcaption>Leadership portrait</figcaption></figure></section><section class="biography-content" id="about-biography"></section><div class="content-grid">${card('VISION','To see people grow into God’s design','To see individuals discover, develop and express God’s design for their lives, becoming people of purpose, character and meaningful influence.')}${card('MISSION','Build people and purposeful platforms','To build people and purposeful platforms through ministry, teaching, writing, mentorship, creativity and enterprise.')}</div><h2 class="section-divider">Areas of engagement</h2><div class="compact-grid">${['Ministry and Christian leadership','Writing and publishing','Teenagers’ development and mentorship','Family values and intentional parenting','Leadership and organisational development','Creative enterprise and entrepreneurship','Real estate'].map((x,i)=>`<article class="content-card"><span class="card-topline">0${i+1}</span><h3>${x}</h3></article>`).join('')}</div><h2 class="section-divider">Professional profile</h2><p class="page-lead">A concise profile for event organisers, media teams and professional enquiries, prepared from the approved information currently available.</p><a class="button-primary" href="downloads/healings-professional-profile.html" download>Download professional profile <span aria-hidden="true">↓</span></a><p class="notice">A fuller personal biography and journey can be added when Healings supplies and approves those details.</p>`,

  ministries: `${pageHero('ministries')}<div class="content-grid">${card('OVERARCHING MINISTRY','Healings Erhuvwuigho Azuike Ministry (HEAM)','The ministry umbrella through which related ministry expressions and initiatives are developed and coordinated.','?page=heam')}${card('TEENAGERS','Teens Aflame Network Ministry (TANM)','A para-church ministry committed to raising generations of teenagers consecrated unto the Lord.','?page=tanm')}${card('CAMPUS','Aflame Network Campus Church','The campus expression of the Aflame Network vision, fellowship and discipleship structure.','?page=campus')}</div><div class="notice"><strong>Ministry relationship:</strong> HEAM is the umbrella; Teens Aflame Network Ministry and Aflame Network Campus Church are distinct ministry expressions.</div><h2 class="section-divider">Gatherings &amp; initiatives</h2><div class="compact-grid">${eventData.slice(0,4).map(([id,title,copy])=>`<article class="event-card"><span class="event-badge">TANM initiative</span><h3>${title}</h3><p>${copy}</p><a class="text-link" href="?page=${id}">About this programme →</a></article>`).join('')}</div>`,

  heam: `${pageHero('heam')}<div class="content-grid">${card('MINISTRY FRAMEWORK','A ministry umbrella','HEAM coordinates related ministry expressions and initiatives associated with Healings’ vision and work.')}${card('CONNECTED EXPRESSIONS','Distinct ministries','Teens Aflame Network Ministry and Aflame Network Campus Church have their own audiences and ministry activities.','?page=ministries')}</div><h2 class="section-divider">Ministry directory</h2><div class="compact-grid">${card('TEENAGERS','Teens Aflame Network Ministry','A para-church ministry for discipleship, outreach and the spiritual development of teenagers.','?page=tanm')}${card('CAMPUS','Aflame Network Campus Church','Campus fellowship and discipleship within the Aflame Network ministry family.','?page=campus')}</div>`,

  tanm: `${pageHero('tanm')}<div class="ministry-motto"><span>MOTTO</span><strong>Spreading the Light</strong><small>Matthew 5:16</small><span class="motto-divider">MANDATE</span><strong>Preserving the Generation Next</strong></div><div class="content-grid">${card('WHO WE ARE','A para-church ministry','TANM is committed to raising generations of teenagers consecrated unto the Lord and equipped for purposeful living and global impact.')}${card('OUR HISTORY','Established in 2011','Teens Aflame Network Ministry was established in 2011. Further milestones and programme history can be added as approved details are supplied.')}</div><h2 class="section-divider">How TANM serves teenagers</h2><div class="compact-grid">${['Teenagers’ discipleship and spiritual development','Secondary school outreaches','Local church and discipleship centre partnerships','One-on-one evangelism','Leadership development and fellowship','Church and community relationships'].map((x,i)=>`<article class="content-card"><span class="card-topline">0${i+1}</span><h3>${x}</h3></article>`).join('')}</div><h2 class="section-divider">Programmes</h2><div class="content-grid">${eventData.slice(0,3).map(([id,title,copy])=>card('TANM PROGRAMME',title,copy,`?page=${id}`)).join('')}</div><a class="text-link" href="https://t.me/TEENSAFLAME01" target="_blank" rel="noopener noreferrer">Join the TANM Telegram channel ↗</a><div class="notice">TANM’s detailed history, programme photographs and current activity information can be added as the ministry approves those materials.</div>`,

  campus: `${pageHero('campus')}<div class="notice">The Aflame Network Campus Church is the campus expression within the ministry family. Earlier materials also refer to this campus work as Aflame Network Campus Ministry (ANCM).</div><div class="content-grid">${card('IDENTITY','A campus expression','Aflame Network Campus Church carries the Aflame Network vision into tertiary institutions and campus communities.')}${card('VISION & MANDATE','Discipleship on campus','Campus ministry activities, fellowship and discipleship extend the values and ministry culture of the Aflame Network.')}</div><h2 class="section-divider">Fellowship &amp; discipleship</h2><div class="compact-grid">${['Campus fellowship','Bible teaching and spiritual formation','Student leadership development','Evangelism and outreach','Partnership with campus communities','Connection with the wider Aflame Network'].map((x,i)=>`<article class="content-card"><span class="card-topline">0${i+1}</span><h3>${x}</h3></article>`).join('')}</div><p class="notice">Campus locations, local leaders, meeting schedules and programme details will be added when confirmed by the ministry.</p>`,

  work: `${pageHero('work')}<div class="compact-grid">${[['MINISTRY & LEADERSHIP','Building people','Develop ministry structures, teach, disciple and support leadership development.','ministries'],['WRITING & PUBLISHING','Words for growth','Author books, devotionals, Bible studies, articles and practical growth resources.','books'],['SPEAKING & TEACHING','Teach and encourage','Churches, conferences, teenagers’ programmes, leadership meetings and workshops.','speaking'],['MENTORSHIP','Grow with intention','Mentorship for teenagers, young adults and people seeking personal and spiritual development.','contact'],['CREATIVE & ENTERPRISE','Streams Enterprises','Creative direction, branding, printing, media, project management and business development.','platforms'],['REAL ESTATE','Property enquiries','Professional real estate services and property-related engagements.','contact']].map(([label,title,copy,href])=>card(label,title,copy,`?page=${href}`)).join('')}</div>`,

  articles: `${pageHero('articles')}<div class="article-tools"><label class="sr-only" for="article-search">Search article categories</label><input class="book-search" id="article-search" type="search" placeholder="Search topics…"><button class="button-secondary" type="button" data-share-page>Share this reading page <span aria-hidden="true">↗</span></button></div><div class="filter-row" role="group" aria-label="Filter article categories"><button class="filter-button is-active" type="button" data-article-filter="all">All topics</button>${articleCategories.map(x=>`<button class="filter-button" type="button" data-article-filter="${x}">${x}</button>`).join('')}</div><div class="compact-grid" id="article-categories">${articleCategories.map((x,i)=>`<article class="content-card article-category" data-category="${x}" data-search="${x.toLowerCase()}"><span class="card-topline">READ &amp; REFLECT · 0${i+1}</span><h3>${x}</h3><p>Articles in this category will appear here when approved writing is published.</p><span class="content-status">Coming soon</span></article>`).join('')}</div><p class="notice">No articles or publication dates have been supplied yet. New writing will include its publication date and related resources when available.</p>`,

  media: `${pageHero('media')}<div class="filter-row" role="group" aria-label="Filter media categories"><button class="filter-button is-active" type="button" data-media-filter="all">All media</button>${['Teaching and preaching','Interviews','Podcast episodes','Television appearances','Heart-to-Heart Conversations','Teens Talk','Event highlights','Photo gallery'].map(x=>`<button class="filter-button" type="button" data-media-filter="${x}">${x}</button>`).join('')}</div><div class="compact-grid" id="media-library">${[['Teaching and preaching','Messages and practical biblical teaching.'],['Interviews','Conversations and appearances with other hosts.'],['Podcast episodes','Podcast recordings and audio conversations.'],['Television appearances','Television interviews and programme appearances.'],['Heart-to-Heart Conversations','Honest conversations about life, faith, family and purpose.'],['Teens Talk','Teen-centred conversations that are developing into Shape Space with Healings.'],['Event highlights','Highlights from ministry gatherings and programmes.'],['Photo gallery','Approved photographs for media and ministry use.']].map(([title,copy],i)=>`<article class="media-card" data-media-category="${title}"><span class="book-index">0${i+1}</span><h3>${title}</h3><p>${copy}</p>${i<4?'<span class="content-status">Media to be added</span>':''}</article>`).join('')}</div><section class="audio-messages" id="audio-messages"><span class="feature-kicker">Listen &amp; reflect</span><h2>Audio messages</h2><p>Listen to ministry audio messages through the Teens Aflame Network Telegram channel.</p><a class="button-secondary" href="https://t.me/TEENSAFLAME01" target="_blank" rel="noopener noreferrer">Listen on Telegram</a></section><div class="media-feature"><div><span class="feature-kicker">Watch &amp; follow</span><h2 class="feature-title">Shape Space with Healings</h2><p class="feature-copy">Find video conversations and media releases on Healings’ public channels.</p><div class="outbound-list"><a href="https://www.youtube.com/@shapespacewithhealings" target="_blank" rel="noopener noreferrer">Visit YouTube ↗</a><a href="https://www.tiktok.com/@shapespacewithhealings" target="_blank" rel="noopener noreferrer">Visit TikTok ↗</a></div></div><img src="public/images/healings-conversation-portrait-cutout.png" alt="Healings E. Azuike smiling in a seated portrait" loading="lazy" decoding="async"></div><p class="notice">Video URLs, podcast feeds, interviews and event photographs can be added when the approved media files and channel links are supplied.</p>`,

  events: `${pageHero('events')}<div class="filter-row" role="group" aria-label="Choose event dates"><button class="filter-button is-active" type="button" data-event-filter="all">All programmes</button><button class="filter-button" type="button" data-event-filter="upcoming">Upcoming</button><button class="filter-button" type="button" data-event-filter="past">Past events</button></div><div class="compact-grid" id="events-list">${eventData.map(([id,title,copy])=>`<article class="event-card" data-event-status="unconfirmed"><span class="event-badge">Date to be announced</span><h3>${title}</h3><p>${copy}</p><p class="event-detail-line">Venue, registration and highlights will be added when confirmed.</p><a class="text-link" href="?page=${id}">Event information →</a></article>`).join('')}</div><p class="empty-state" id="event-empty" hidden>There are no dated events in this view yet.</p><div class="notice">Dates, venues, photographs, registration links and past-event highlights are not invented; they will be added when approved.</div>`,

  'teens-camp-meeting': eventPage('Teens Camp Meeting', 'A HEAM conference with TANM involvement through Healings’ role as its Visionary.'),
  'school-convergence': eventPage('School Convergence', 'A HEAM conference with TANM involvement through Healings’ role as its Visionary.'),
  'fire-in-his-bones': eventPage('Fire in His Bones', 'A HEAM conference with TANM involvement through Healings’ role as its Visionary.'),
  'other-tanm': eventPage('Other TANM programmes', 'Discipleship, fellowship, evangelism and leadership development.'),
  conferences: eventPage('Conferences and workshops', 'Public engagements and opportunities to learn together.'),
  article: `${pageHero('article')}<article class="event-detail" id="article-content"><p>Loading this article…</p></article>`,
  event: `${pageHero('event')}<article class="event-detail" id="event-content"><p>Loading event information…</p></article>`,
  custom: `${pageHero('custom')}<article class="event-detail" id="custom-content"><p>Loading page…</p></article>`,

  books: `${pageHero('books')}<label class="sr-only" for="book-search">Search the book catalogue</label><input class="book-search" id="book-search" type="search" placeholder="Search the book catalogue…"><div class="compact-grid" id="book-grid">${books.map((x,i)=>`<article class="book-card" data-title="${x.toLowerCase()}"><span class="book-index">${String(i+1).padStart(2,'0')}</span><h3>${x}</h3><p>Publication details, description, audience and title-specific purchase link to be confirmed.</p></article>`).join('')}</div><div class="outbound-list store-link"><a href="https://selar.co/m/Streams" target="_blank" rel="noopener noreferrer">Browse the Streams store on Selar ↗</a></div><p class="notice">The catalogue includes titles supplied for the website. Publication status, book descriptions, intended audience, covers and direct purchase links need confirmation before purchase buttons are added.</p><p class="notice streams-bookshop-note">Books and written resources are part of Streams Enterprises. Browse the Streams shop for current availability.</p><h2 class="section-divider">Growth Diet</h2><p class="page-lead">A Christian growth and discipleship resource with daily devotional teaching and practical application.</p><div class="compact-grid">${['Daily devotional materials','Bible study resources','Annual Bible reading plans','Monthly study themes','Confessions and declarations','Personal growth resources'].map((x,i)=>`<article class="content-card"><span class="card-topline">GROWTH DIET · 0${i+1}</span><h3>${x}</h3><p>Explore Growth Diet resources through the app.</p></article>`).join('')}</div><a class="button-primary" href="https://mygrowth-app.vercel.app" target="_blank" rel="noopener noreferrer">Open Growth Diet <span aria-hidden="true">↗</span></a><h2 class="section-divider">Free resources</h2><p class="empty-state">Study materials, reading plans and downloadable resources will be added when the approved files are available.</p>`,

  platforms: `${pageHero('platforms')}<div class="content-grid">${card('CONVERSATIONS THAT SHAPE LIVES','Shape Space with Healings','A space for honest conversations about life, faith, family, purpose and becoming. Teenagers and parents are primary audiences.','?page=media')}${card('CHRISTIAN GROWTH & DISCIPLESHIP','Growth Diet','A devotional and spiritual growth resource for teenagers, young adults and adults.','?page=books')}${card('TEEN CONVERSATIONS','Teens Talk','The Teens Talk identity is developing into Shape Space with Healings, which widens the conversation to include parents, young adults, teachers and mentors.','?page=media')}${card('BUSINESS & CREATIVE SERVICES','Streams Enterprises','Business services covering printing, real estate, project management, event planning and creative enterprise.','?page=work')}${card('CREATIVE MEDIA & CONTENT','Streams Bible Toons','A creative media and content platform led by Healings as Creative Director.')}${card('CONVERSATION & COMMUNITY','Heart-to-Heart Conversations','A conversation platform hosted by Healings E. Azuike.','?page=media')}</div><div class="outbound-list"><a href="https://www.youtube.com/@shapespacewithhealings" target="_blank" rel="noopener noreferrer">Shape Space on YouTube ↗</a><a href="https://www.tiktok.com/@shapespacewithhealings" target="_blank" rel="noopener noreferrer">Shape Space on TikTok ↗</a><a href="https://selar.co/m/Streams" target="_blank" rel="noopener noreferrer">Streams on Selar ↗</a><a href="https://mygrowth-app.vercel.app" target="_blank" rel="noopener noreferrer">Growth Diet app ↗</a></div>`,

  speaking: `${pageHero('speaking')}<div class="content-grid speaking-invites">${['Church services and conferences','Teenagers’ programmes','Women’s meetings','Leadership and mentorship sessions','Christian seminars','Interviews and podcasts','Workshops and special events'].map((x,i)=>`<article class="content-card"><span class="card-topline">INVITATION · 0${i+1}</span><h3>${x}</h3></article>`).join('')}</div><h2 class="section-divider">Send an invitation</h2><p class="page-lead">Share the essentials so the invitation can be considered. Dates are subject to confirmation.</p>${enquiryForm('speaking', `<div class="field"><label for="invite-name">Your name</label><input id="invite-name" name="name" autocomplete="name" required></div><div class="field"><label for="invite-organisation">Organisation or church</label><input id="invite-organisation" name="organisation" required></div><div class="field"><label for="invite-email">Email address</label><input id="invite-email" name="email" type="email" autocomplete="email" required></div><div class="field"><label for="invite-phone">Phone number</label><input id="invite-phone" name="phone" type="tel" autocomplete="tel" required></div><div class="field full"><label for="invite-type">Nature of invitation</label><select id="invite-type" name="invitationType" required><option value="">Choose an invitation</option>${['Church service or conference','Teenagers’ programme','Women’s meeting','Leadership or mentorship','Christian seminar','Interview or podcast','Workshop or special event'].map(x=>`<option>${x}</option>`).join('')}</select></div><div class="field"><label for="invite-date">Proposed date</label><input id="invite-date" name="proposedDate" type="date"></div><div class="field"><label for="invite-location">Location</label><input id="invite-location" name="location"></div><div class="field full"><label for="invite-details">Additional information</label><textarea id="invite-details" name="message" required></textarea></div>`)}<p class="notice">Please do not treat an invitation as confirmed until Healings’ team responds.</p>`,

  mentorship: `${pageHero('mentorship')}<section class="mentorship-intro"><p>MENTORSHIP is an intentional development platform for adults who are ready to learn, participate and take responsibility for their growth. Members receive guidance, knowledge, exposure, accountability and support.</p><p>Applications are reviewed by the mentorship team. Submitting the form does not guarantee admission. The application asks for personal, educational, professional and development information and includes its own privacy and consent statement.</p><a class="button-primary" href="https://docs.google.com/forms/d/1joi1pEdWFEMMnFjy4jm4RPYQiVu8iJmjVrpIs7nw8tM/viewform" target="_blank" rel="noopener noreferrer">Open the MENTORSHIP application</a><p class="notice">Google currently requires sign-in to access this form. For public applications, the form owner needs to enable responder access or share a public responder link. Until then, contact Healings through the official connect page.</p><a class="text-link" href="https://linktr.ee/HealingsE.Azuike" target="_blank" rel="noopener noreferrer">Ask about MENTORSHIP on the official connect page</a></section>`,
  testimonials: `${pageHero('testimonials')}<section class="testimonial-empty"><span class="book-index">“</span><h2>Stories will be shared with permission.</h2><p>Testimonials from ministry, books, mentorship, teaching and programmes will be added after they have been received and approved for publication.</p><a class="text-link" href="?page=contact">Share a message with Healings →</a></section>`,

  press: `${pageHero('press')}<div class="content-grid">${card('OFFICIAL BIOGRAPHY','Professional profile','A concise introduction for event organisers and media, based on the approved information currently supplied.')}<div class="content-card"><span class="card-topline">SPEAKING PROFILE</span><h3>Prophet | Minister | Author | Leader | Mentor</h3><p>Engagements include churches, conferences, teenagers’ programmes, leadership and mentorship sessions, interviews, podcasts and workshops.</p><a class="text-link" href="?page=speaking">Invite Healings to speak →</a></div></div><h2 class="section-divider">Downloadable profile</h2><a class="button-primary" href="downloads/healings-professional-profile.html" download>Download professional profile <span aria-hidden="true">↓</span></a><h2 class="section-divider">Approved photographs</h2><div class="portrait-gallery press-gallery"><a href="public/images/healings-studio-seated.png" download><img src="public/images/healings-studio-seated.png" alt="Download the studio portrait of Healings E. Azuike" loading="lazy"><span>Studio portrait · download</span></a><a href="public/images/healings-standing-portrait-cutout.png" download><img src="public/images/healings-standing-portrait-cutout.png" alt="Download the standing portrait of Healings E. Azuike" loading="lazy"><span>Standing portrait · download</span></a></div><div class="content-card"><span class="card-topline">MEDIA ENQUIRIES</span><h3>Interviews &amp; press</h3><p>For interviews, appearances, biographies and approved image use, contact Healings through the official connect page.</p><a class="text-link" href="https://linktr.ee/HealingsE.Azuike" target="_blank" rel="noopener noreferrer">Make a press enquiry ↗</a></div><p class="notice">Media appearance history and a longer biography will be added when approved details are available.</p>`,

  partnerships: `${pageHero('partnerships')}<div class="compact-grid">${[['MINISTRY','Ministry partnerships','Collaborate on ministry, discipleship and community initiatives.'],['TEENAGERS','Teenagers’ development','Support initiatives serving and developing teenagers.'],['SPEAKING','Teaching collaborations','Work together on speaking, teaching and mentorship sessions.'],['CREATIVE','Creative and business','Explore creative production, business and enterprise partnerships.'],['SPONSORSHIP','Events and programmes','Discuss sponsorship or practical support for a ministry event.']].map(([tag,title,copy])=>card(tag,title,copy)).join('')}</div><h2 class="section-divider">Explore a partnership</h2>${enquiryForm('partnership', `<div class="field"><label for="partner-name">Your name</label><input id="partner-name" name="name" autocomplete="name" required></div><div class="field"><label for="partner-org">Organisation or business</label><input id="partner-org" name="organisation"></div><div class="field"><label for="partner-email">Email address</label><input id="partner-email" name="email" type="email" autocomplete="email" required></div><div class="field"><label for="partner-phone">Phone number</label><input id="partner-phone" name="phone" type="tel" autocomplete="tel"></div><div class="field full"><label for="partner-type">Partnership area</label><select id="partner-type" name="partnershipType" required><option value="">Choose an area</option>${['Ministry partnership','Teenagers’ development','Speaking and teaching','Creative and business','Sponsorship and event support','Other'].map(x=>`<option>${x}</option>`).join('')}</select></div><div class="field full"><label for="partner-message">Tell us about your idea</label><textarea id="partner-message" name="message" required></textarea></div>`)}<p class="notice">Partnership enquiries are subject to review and written confirmation.</p>`,

  contact: `${pageHero('contact')}<div class="contact-layout"><aside class="contact-details"><h2>There’s room for a conversation.</h2><p>Reach out about ministry, speaking, mentorship, media, creative services, partnerships or real estate.</p><a href="https://linktr.ee/HealingsE.Azuike" target="_blank" rel="noopener noreferrer">Open the official connect page ↗</a><h3 class="footer-label" style="margin-top:32px">FIND US ONLINE</h3><div class="footer-col"><a href="https://www.youtube.com/@shapespacewithhealings" target="_blank" rel="noopener noreferrer">YouTube ↗</a><a href="https://www.tiktok.com/@shapespacewithhealings" target="_blank" rel="noopener noreferrer">TikTok ↗</a><a href="https://www.facebook.com/HealingsAzuike" target="_blank" rel="noopener noreferrer">Facebook ↗</a><a href="https://t.me/TEENSAFLAME01" target="_blank" rel="noopener noreferrer">TANM Telegram ↗</a></div><p class="notice">Email and phone details will be added when supplied by the owner.</p></aside><div><h2 class="section-divider">Send an enquiry</h2>${enquiryForm('contact', `<div class="field"><label for="contact-name">Your name</label><input id="contact-name" name="name" autocomplete="name" required></div><div class="field"><label for="contact-email">Your email</label><input id="contact-email" name="email" type="email" autocomplete="email" required></div><div class="field full"><label for="contact-type">Enquiry type</label><select id="contact-type" name="category" required><option value="">Choose a category</option>${['Personal or ministry enquiry','Speaking or teaching invitation','Mentorship','Media collaboration','Business or creative services','Real estate','Partnership','Other'].map(x=>`<option>${x}</option>`).join('')}</select></div><div class="field full"><label for="contact-message">Your message</label><textarea id="contact-message" name="message" required></textarea></div>` )}</div></div>`,

  'not-found': `<section class="page-hero"><div class="eyebrow">Page not found</div><h1 class="page-heading">Let’s find the right place.</h1><p class="page-lead">That page isn’t available. Return home or choose a section from the main navigation.</p><a class="button-primary" href="/">Return home ↗</a></section>`
};

function eventPage(title, copy) {
  return `<div class="page-shell"><section class="page-hero"><div class="eyebrow">Event information</div><h1 class="page-heading">${title}</h1><p class="page-lead">${copy}</p></section><article class="event-detail"><span class="event-badge">Date to be announced</span><h2>${title}</h2><p>${copy}</p><dl><div><dt>Date</dt><dd>To be announced</dd></div><div><dt>Venue</dt><dd>To be announced</dd></div><div><dt>Registration</dt><dd>Details will be shared when available</dd></div></dl><p>Event photographs and highlights will be added after the programme.</p><a class="button-primary" href="?page=contact">Ask about this programme <span aria-hidden="true">↗</span></a></article><div class="notice">This programme has its own information page. The date, venue, registration link and highlights have not yet been supplied.</div><a class="text-link" href="?page=events">← All events</a></div>`;
}

document.body.className = `page-${page}`;
main.innerHTML = pages[page] || pages['not-found'];
if (page === 'ministries') {
  main.querySelectorAll('.event-card').forEach((eventCard) => {
    const title = eventCard.querySelector('h3')?.textContent.trim();
    const badge = eventCard.querySelector('.event-badge');
    if (badge) badge.textContent = ['Teens Camp Meeting', 'School Convergence', 'Fire in His Bones'].includes(title) ? 'HEAM Conference' : 'TANM Programme';
  });
}
if (page === 'home') {
  const platformSection = document.createElement('section');
  platformSection.className = 'section-wrap featured-platforms';
  platformSection.innerHTML = `<div class="section-top"><div><div class="eyebrow">Featured platforms</div><h2 class="section-heading">Purpose in <em>practice.</em></h2></div><a class="text-link" href="?page=platforms">Explore the platforms →</a></div><div class="content-grid">${card('CONVERSATIONS','Shape Space with Healings','Conversations about life, faith, family, purpose and becoming.','?page=platforms')}${card('GROWTH & DISCIPLESHIP','Growth Diet','A devotional and practical resource for spiritual growth.','?page=books')}${card('CREATIVE ENTERPRISE','Streams Enterprises','Business services across branding, printing, real estate, project management and event planning.','?page=work')}</div>`;
  platformSection.querySelector('.content-grid').insertAdjacentHTML('beforeend', card('TEEN CONVERSATIONS', 'Teens Memo', 'Teen conversations, reminders and truths for becoming who you are meant to be.', '?page=platforms'));
  const booksSection = [...main.querySelectorAll('.section-wrap')].find((section) => section.textContent.includes('Books & publications'));
  if (booksSection) {
    booksSection.before(platformSection);
    const heading = booksSection.querySelector('.section-heading');
    if (heading) heading.innerHTML = 'Stories for <em>the road ahead.</em>';
    const note = booksSection.querySelector('.notice');
    if (note) note.textContent = 'Shop featured titles through Streams. Book covers and title-specific product links can be added as they are supplied.';
  }
  const articleSection = [...main.querySelectorAll('.section-wrap')].find((section) => section.textContent.includes('Latest articles'));
  if (articleSection) {
    const note = articleSection.querySelector('.empty-state');
    if (note) note.textContent = 'Articles are added to this website after they are approved. Posts to social or messaging channels do not appear here automatically; each article must be added to the website.';
  }
  const eventSection = [...main.querySelectorAll('.section-wrap')].find((section) => section.textContent.includes('Upcoming events'));
  if (eventSection) {
    const note = document.createElement('p');
    note.className = 'notice';
    note.textContent = 'Event details are updated here by the team when dates, venues and registration are confirmed. This list does not sync automatically with social channels.';
    eventSection.append(note);
  }
}
if (page === 'tanm') {
  const programmeHeading = [...main.querySelectorAll('.section-divider')].find((heading) => heading.textContent.trim() === 'Programmes');
  const programmeGrid = programmeHeading?.nextElementSibling;
  const tanmProgrammes = [
    ['Faith Seminar', 'Teaching and conversations that strengthen faith.'],
    ['Gospel Campaign', 'Outreach sharing the message of Jesus.'],
    ['Gospel Crusade', 'Gatherings for gospel preaching and response.'],
    ['Faith and Fire Conference', 'A TANM conference for faith, prayer and spiritual growth.']
  ];
  if (programmeGrid?.classList.contains('content-grid')) programmeGrid.innerHTML = tanmProgrammes.map(([title, copy]) => card('TANM PROGRAMME', title, copy, '?page=events')).join('');
}
if (page === 'speaking') {
  const form = main.querySelector('[data-enquiry-form="speaking"]');
  if (form) {
    form.id = 'speaking-invitation';
    main.querySelectorAll('.speaking-invites .content-card').forEach((item) => {
      const link = document.createElement('a');
      link.className = 'content-card content-card-link';
      link.href = '#speaking-invitation';
      link.innerHTML = item.innerHTML + '<span class="text-link">Send an invitation →</span>';
      item.replaceWith(link);
    });
  }
}
if (page === 'press') {
  main.querySelectorAll('.content-grid .content-card').forEach((item) => {
    if (item.querySelector('h3')?.textContent.trim() === 'Professional profile') item.remove();
  });
}
if (page === 'articles') {
  const note = main.querySelector('.notice');
  if (note) note.textContent = 'Approved articles are added to this website separately. New posts on social media or Telegram do not appear here automatically.';
}
if (page === 'events') {
  const note = main.querySelector('.notice');
  if (note) note.textContent = 'This list displays event entries published on the website. The team adds dates, venues and registration details when confirmed; it does not sync automatically with social channels.';
}
const eventTitle = eventData.find(([slug]) => slug === page)?.[1];
document.title = page === 'home' ? 'Healings E. Azuike | Building people and platforms for purposeful living' : `${pageInfo[page]?.[0] || eventTitle || 'Page not found'} | Healings E. Azuike`;
document.querySelector('#year').textContent = new Date().getFullYear();

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.primary-nav');
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('is-open', open);
});
nav.querySelectorAll('a').forEach((anchor) => anchor.addEventListener('click', () => {
  nav.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
  nav.querySelector('.nav-dropdown')?.removeAttribute('open');
}));
nav.querySelectorAll('a').forEach((anchor) => {
  const target = new URL(anchor.href, location.href).searchParams.get('page') || 'home';
  if (target === page) anchor.classList.add('active');
});

document.querySelector('#book-search')?.addEventListener('input', (event) => {
  const query = event.target.value.trim().toLowerCase();
  document.querySelectorAll('.book-card').forEach((item) => { item.hidden = !item.dataset.title.includes(query); });
});

const articleFilterButtons = [...document.querySelectorAll('[data-article-filter]')];
function filterArticles() {
  const activeButton = document.querySelector('[data-article-filter].is-active');
  const category = activeButton?.dataset.articleFilter || 'all';
  const query = document.querySelector('#article-search')?.value.trim().toLowerCase() || '';
  document.querySelectorAll('.article-category').forEach((item) => {
    item.hidden = (category !== 'all' && item.dataset.category !== category) || !item.dataset.search.includes(query);
  });
}
articleFilterButtons.forEach((button) => button.addEventListener('click', () => {
  articleFilterButtons.forEach((item) => item.classList.toggle('is-active', item === button));
  filterArticles();
}));
document.querySelector('#article-search')?.addEventListener('input', filterArticles);

document.querySelectorAll('[data-media-filter]').forEach((button) => button.addEventListener('click', () => {
  document.querySelectorAll('[data-media-filter]').forEach((item) => item.classList.toggle('is-active', item === button));
  const filter = button.dataset.mediaFilter;
  document.querySelectorAll('[data-media-category]').forEach((item) => { item.hidden = filter !== 'all' && item.dataset.mediaCategory !== filter; });
}));

document.querySelectorAll('[data-event-filter]').forEach((button) => button.addEventListener('click', () => {
  document.querySelectorAll('[data-event-filter]').forEach((item) => item.classList.toggle('is-active', item === button));
  const filter = button.dataset.eventFilter;
  const eventCards = [...document.querySelectorAll('[data-event-status]')];
  eventCards.forEach((item) => { item.hidden = filter !== 'all' && item.dataset.eventStatus !== filter; });
  const empty = document.querySelector('#event-empty');
  if (empty) empty.hidden = filter === 'all' || eventCards.length === 0;
}));

document.querySelectorAll('[data-share-page]').forEach((button) => button.addEventListener('click', async () => {
  const shareData = { title: document.title, url: location.href };
  try {
    if (navigator.share) await navigator.share(shareData);
    else { await navigator.clipboard.writeText(shareData.url); button.textContent = 'Link copied'; }
  } catch (error) {
    if (error.name !== 'AbortError') button.textContent = 'Copy the page URL to share';
  }
}));

document.querySelectorAll('[data-enquiry-form]').forEach((form) => form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const feedback = form.querySelector('[data-form-feedback]');
  const submit = form.querySelector('button[type="submit"]');
  const payload = Object.fromEntries(new FormData(form));
  payload.type = form.dataset.enquiryForm;
  feedback.textContent = 'Sending your enquiry…';
  submit.disabled = true;
  try {
    const response = await fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || 'The enquiry service is not available yet.');
    form.reset();
    feedback.textContent = 'Thank you. Your enquiry has been sent.';
  } catch (error) {
    feedback.innerHTML = 'The website email service is unavailable. Please email <a href="mailto:healingseazuike@gmail.com">healingseazuike@gmail.com</a> or use the <a href="https://linktr.ee/HealingsE.Azuike" target="_blank" rel="noopener noreferrer">official connect page</a>.';
  } finally {
    submit.disabled = false;
  }
}));

const newsletterForm = document.querySelector('#newsletter-form');
newsletterForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const feedback = document.querySelector('#newsletter-feedback');
  const submit = newsletterForm.querySelector('button[type="submit"]');
  const formData = new FormData(newsletterForm);
  feedback.textContent = 'Adding your subscription…';
  submit.disabled = true;
  try {
    const response = await fetch('/api/newsletter', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: formData.get('email'), consent: formData.get('consent') === 'yes', website: formData.get('website') }) });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || 'The newsletter service is not available yet.');
    newsletterForm.reset();
    feedback.textContent = 'You’re subscribed. Thank you for joining us.';
  } catch (error) {
    feedback.innerHTML = 'Online sign-up is temporarily unavailable. To request updates, email <a href="mailto:healingseazuike@gmail.com">healingseazuike@gmail.com</a>.';
  } finally {
    submit.disabled = false;
  }
});
