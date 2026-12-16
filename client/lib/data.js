const U = 'https://thesociolabs.com/wp-content/uploads/2025/12';

export const site = {
  name: 'SocioLabs',
  logo: `${U}/cropped-socio-lab-logo-black-1.webp`,
  salesPhone: '+919650750546',
  salesWa: '919650750546',
  hrPhone: '+917355069113',
  hrWa: '917355069113',
  calendar: 'https://cal.com/socio-labs/meeting',
  googleLogo: `${U}/google-logo-1-1536x640-1.webp`,
  socials: [
    { label: 'X', href: 'https://twitter.com/labs_socio' },
    { label: 'Facebook', href: 'https://www.facebook.com/DMSocioLabs' },
    { label: 'Instagram', href: 'https://www.instagram.com/socio_labs' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/socio-labs' },
  ],
};

// Verify each slug against the live URLs before launch
export const services = [
  { slug: 'ppc-services-company-in-india', title: 'Pay Per Click (PPC)', image: `${U}/7-1.jpg`,
    text: 'Precision-targeted ad campaigns that maximize ROI and drive high-quality conversions. Businesses using integrated strategies can see up to 3x higher returns than single-channel approaches.' },
  { slug: 'best-seo-company-in-india-to-improve-traffic-sales-leads', title: 'Search Engine Optimization (SEO)', image: `${U}/6-3.jpg`,
    text: 'Boost visibility, attract quality traffic, and generate organic leads. Ranking on the first page is crucial, as most users never scroll past it.' },
  { slug: 'ai-seo-service-company', title: 'GEO (Generative Engine Optimization)', image: `${U}/5-1.jpg`,
    text: 'AI-driven strategies to optimize content, improve search performance, and stay ahead of trends. Intelligent campaigns can enhance engagement by up to 50%.' },
  { slug: 'social-media-marketing-services-company-in-india', title: 'Social Media Marketing', image: `${U}/4-1.jpg`,
    text: 'Engage audiences, foster loyalty, and strengthen brand presence across platforms. Brands active on social media generate twice the awareness compared to inactive ones.' },
  { slug: 'best-web-designing-development-company-in-india', title: 'Website Design & Development', image: `${U}/2-1.jpg`,
    text: 'User-friendly, responsive websites designed to convert visitors into customers. Strong design ensures a memorable first impression and better retention.' },
  { slug: 'shopify-development-services-in-india', title: 'Shopify Development', image: `${U}/3-2.jpg`,
    text: 'Tailored Shopify solutions for smooth, intuitive e-commerce journeys. Built to boost sales, drive loyalty, and elevate the customer experience.' },
  { slug: 'digital-marketing-agency-in-india', title: 'Digital Marketing', image: `${U}/7-1.jpg`,
    text: 'Full-funnel digital marketing that combines SEO, paid media, social and content to grow traffic, leads and revenue.' },
];

export const nav = [
  { label: 'About Us', href: '/about-us/' },
  { label: 'Our Services', href: '/our-services/', children: true },
  { label: 'Case Study', href: '/case-study/' },
  { label: 'Blogs', href: '/blogs/' },
  { label: 'Careers', href: '/career/' },
  { label: 'Contact Us', href: '/contact-us/' },
];

export const badges = ['1-2-1.webp', '1-1-1.webp', '1-3-1-1.webp', '1-2-1-1.webp', '1-1-1-1.webp', '1-3-1-1-1.webp'].map((f) => `${U}/${f}`);

export const edge = [
  { img: 'user-experience.png', title: 'Trusted Google & Meta Expertise', text: 'Global campaigns need advanced tools and actionable insights, our certified partnership with Google and Meta ensures your brand stays ahead in competitive markets.' },
  { img: 'enterprise.png', title: 'Deep Industry Knowledge', text: 'Markets vary, and so do challenges. Our cross-industry experience enables strategies that address complex problems and deliver measurable growth.' },
  { img: 'goal.png', title: 'Proven Client Success', text: 'Building brands takes strategy. Having served 350+ clients, we craft tailored approaches that overcome obstacles and accelerate results.' },
  { img: 'analytics-2.png', title: 'ROI-Focused Strategies', text: 'Every marketing dollar counts. Our data-driven approach maximizes returns and provides clear insights into campaign performance.' },
  { img: 'transparency.png', title: 'Complete Transparency', text: 'Global leaders value clarity. With open communication, detailed reporting, and no hidden costs, we ensure full confidence in every initiative.' },
  { img: 'speed-test.png', title: 'Optimized Multi-Crore Ad Spend', text: 'Having managed USD 60 million across Google and Meta, we strategically allocate budgets to enhance reach, engagement, and conversion outcomes.' },
].map((e) => ({ ...e, img: `${U}/${e.img}` }));

export const testimonials = [
  { name: 'Olivia Grant', role: 'Founder, Wellness & Healthcare (London, UK)', text: 'Socio Labs handled our Meta Ads campaigns for our wellness clinic, and the results were beyond expectations! Our cost per lead dropped by nearly 40%, and the creatives were perfectly localized for the UK audience.' },
  { name: 'Ethan Morales', role: 'Founder, eCommerce & Technology (San Francisco, USA)', text: 'I hired Socio Labs to optimize our Google Ads for our eCommerce store. Within two weeks, our ROAS jumped, and they even fixed tracking issues that my previous agency ignored.' },
  { name: 'Aisha Rahman', role: 'Founder, Beauty & Wellness (Dubai, UAE)', text: 'Working with Socio Labs for our local SEO in Dubai has been a total turning point. Within just a few months, we started ranking on the first page for multiple keywords in our niche.' },
];

export const processSteps = [
  ['number-one.png', 'Market Insight Analysis', 'We study your industry, competitors, and audience to unveil actionable opportunities for growth.'],
  ['number-2.png', 'Tailored Strategy Development', 'Every brand is unique; we design strategies that align with your business goals and market dynamics.'],
  ['number-3.png', 'Data-Driven Campaign Planning', 'We leverage analytics and market data to plan campaigns that maximize ROI and impact.'],
  ['number-four.png', 'Creative & Content Excellence', 'Our team delivers compelling, on-brand content that resonates with target audiences and drives engagement.'],
  ['number-5.png', 'Execution & Optimization', 'Campaigns are implemented with agility, continuously monitored, and refined for optimal performance.'],
  ['six.png', 'Reporting & Strategic Insights', 'Transparent reports provide actionable insights, helping leadership make informed decisions for long-term growth.'],
].map(([img, title, text]) => ({ img: `${U}/${img}`, title, text }));

export const industries = [
  ['start-up.png', 'Startups & SMEs', 'Accelerating growth by turning insights into actionable strategies that capture the right audience at the right time.'],
  ['online-store-1.png', 'E-commerce & D2C', 'Fueling sales and engagement through precision-targeted campaigns that strengthen brand presence and deliver measurable results.'],
  ['fashion-1.png', 'Lifestyle, Fashion & Luxury', 'Elevating brand positioning with high-impact digital initiatives that create memorable experiences and foster customer loyalty.'],
  ['residential-1.png', 'Real Estate & Infrastructure', 'Enhancing visibility and authority in competitive markets by converting prospects into long-term stakeholders through strategic campaigns.'],
  ['image-removebg-preview-2022-12-07T160948-1.png', 'Healthcare & Education', 'Connecting with audiences through intelligent, insight-driven campaigns that build trust and drive meaningful engagement.'],
  ['money-1.png', 'Finance & Professional Services', 'Delivering impact-focused campaigns that empower brands to achieve strategic objectives and strengthen market leadership.'],
].map(([img, title, text]) => ({ img: `${U}/${img}`, title, text }));

export const faqs = [
  ['What is the role of a digital marketing agency?', 'A digital marketing agency helps businesses grow online by creating and executing strategies that increase visibility, attract the right audience, and drive measurable results across SEO, social media, PPC, content, and more.'],
  ['How can SEO improve a website’s traffic?', 'SEO enhances your website’s ranking on search engines, making it easier for potential customers to find your brand. Higher visibility leads to more organic traffic and better opportunities for conversions.'],
  ['What are the benefits of running PPC campaigns?', 'PPC campaigns allow businesses to reach their target audience quickly through paid ads. Benefits include immediate visibility, precise targeting, measurable ROI, and the ability to drive high-quality leads.'],
  ['How does social media marketing help businesses?', 'Social media marketing enables brands to connect with their audience directly, build trust, increase engagement, and promote products or services.'],
  ['Why is website design important for business growth?', 'A well-designed website improves user experience, builds credibility, and encourages visitors to take action. Responsive, fast, and visually appealing websites can significantly boost conversions.'],
];

export const locations = [
  ['united-arab-emirates.png', 'UAE'], ['united-states.png', 'USA'], ['canada.png', 'Canada'],
  ['flag.png', 'Australia'], ['singapore.png', 'Singapore'],
].map(([img, name]) => ({ img: `${U}/${img}`, name }));

// Put your own success-story images in client/public/stories/ and list them here, e.g.
// '/stories/1.jpg'. While this list is empty, the six placeholder images are used instead.
export const storyImages = [
  // '/stories/1.jpg',
  // '/stories/2.jpg',
];