export const site = {
  name: "Muslim Cultural Foundation",
  shortName: "MCF",
  tagline: "In harmony we grow with the nation",
  motto: "Driven by charity, guided by compassion.",
  registration: "ER/1099-11",
  registeredYear: 2011,
  address:
    "67/432, A Block, First Floor, Mather Square, Opp. North Railway Station, Kochi-682018",
  phone: "9947009414",
  email: "info@muslimculturalfoundation.org",
  website: "www.muslimculturalfoundation.org",
};

export const hero = {
  headline: "Reaching Out, Touching Lives",
  subheadline: "in the State of Kerala, India",
  description:
    "A registered charitable NGO empowering communities through education, welfare, cultural preservation, and social harmony since 2011.",
};

export const about = {
  intro: `An NGO organization registered in the year 2011, under Travancore-Kochi charitable societies act 1955, led by a group of volunteers dedicated to the core belief that when outreaches are done with an indelible code of conduct, converged with modern information technology and management, commendable results are achieved that uplift the talent and skill of the underprivileged. This facilitates loving of their skills in developing livelihood opportunities.`,
  invitation: `We have conducted many programmes. Let us join and work together for the rebuilding of the needy and poor citizens of our community and bring them to the mainstream of our country, thereby we can achieve a self-sufficient, cultured modern community as the pride of our great Nation.`,
  membership: `Hence we invite you all to participate and building community programmes by taking membership in MCF.`,
  vision: `MCF's vision goes beyond boundaries. We strive to integrate the Muslim community into society while preserving their cultural and religious identity, seek constitutional benefits, foster interfaith harmony, empower Muslim women through education, promote cultural expressions, and combat extremism for a more equitable and just world.`,
};

export const highlights = [
  "Promoting information and knowledge in education, health, entrepreneurship, arts and law",
  "Motivating self-reliant and sustainable achievement of the community",
  "Eliminating poverty through financial and social interventions",
  "Promoting entrepreneurship through micro-level education and new livelihood opportunities",
  "Strengthening the community from grass root level with confidence and employment proficiency",
  "Promoting natural resources management and conservation practices",
  "Organizing Self-Help Groups (SHG) among women like kerala Kudumbasree model",
  "Empowering beneficiaries with central and state minority welfare schemes through panchayat level promoters",
];

export const featuredEvent = {
  id: "women-entrepreneurs-meet-2026",
  badge: "Upcoming Event",
  title: "Muslim Women Entrepreneurs' Meet 2026",
  date: "Saturday, 29 August 2026",
  time: "10:00 AM – 4:00 PM",
  venue: "Renewal Centre, Kaloor, Ernakulam (Kochi)",
  contact: "9947009414",
  description:
    "Bringing together aspiring and established Muslim women entrepreneurs for learning, networking, and growth. Empowering women through entrepreneurship, leadership, innovation, and business opportunities — with distinguished guests including senior IAS officers, the Deputy Speaker of Kerala, and other eminent personalities.",
  inauguration: "Advt. Shanimol Usman — Deputy Speaker, Kerala Assembly",
  presidential: "Iqbal Valiyaveettil — Presidential Address",
  image: "/images/events/women-entrepreneurs-meet-2026.jpeg",
};

export type GalleryImage = {
  src: string;
  alt: string;
};

export type GalleryItem = {
  id: string;
  description: string;
  images: GalleryImage[];
};

export const galleryItems: GalleryItem[] = [
  {
    id: "shanimol-usman-bouquet",
    description:
      "A.I.C.C. Minority Cell All India Vice Chairman Iqbal Valiyaveetil presents a bouquet to Kerala Assembly Deputy Speaker Advocate Shanimol Usman at her official residence. Kerala University Arabic Department Former Head Dr. A.Ubaid and Journalist Mujeeb. K. Tanur are nearby.",
    images: [
      {
        src: "/images/gallery/image5.jpeg",
        alt: "Iqbal Valiyaveetil presenting a bouquet to Advocate Shanimol Usman",
      },
    ],
  },
  {
    id: "un-day-kv-thomas",
    description:
      "Union Minister KV Thomas draws a map of India on United Nations Day. Hibi Eden MLA, Iqbal Valiyaveettil also seen.",
    images: [
      {
        src: "/images/gallery/image4.jpeg",
        alt: "Union Minister KV Thomas drawing a map of India on United Nations Day",
      },
    ],
  },
  {
    id: "minority-harmony-forum",
    description:
      "Bishop Alencheri with AICC Minority Committee All India Chairman Syed to Kurshid Ahmed, National Vice chairman Iqbal Valiyaveettil, State Chairman KK Kochu Muhammad, and State General Secretary Joseph Anthony Xavier Thayinkeri are at the Christian-Muslim Minority Harmony Forum.",
    images: [
      {
        src: "/images/gallery/image3.jpeg",
        alt: "Christian-Muslim Minority Harmony Forum gathering with Bishop Alencheri and committee members",
      },
    ],
  },
  {
    id: "minority-commission-sitting",
    description: "Minority Commission sitting held at Ernakulam Collectorate.",
    images: [
      {
        src: "/images/gallery/image2.jpeg",
        alt: "Minority Commission sitting held at Ernakulam Collectorate",
      },
    ],
  },
  {
    id: "anti-liquor-meeting",
    description: "Iqbal Valiya Veettil speaking at Anti-liquor committee meeting.",
    images: [
      {
        src: "/images/gallery/image1.jpeg",
        alt: "Iqbal Valiya Veettil speaking at Anti-liquor committee meeting",
      },
    ],
  },
];

export const leadership = {
  chairman: {
    name: "Iqbal Valiyaveettil",
    role: "Chairman",
    education: "Post Graduate in Economics",
    photo: "/images/team/chairman.png",
    roles: [
      "National Vice Chairperson, AICC Minority Dept. 24 Akbar Road, New Delhi",
      "Executive Director, HOUSEFED Ltd.",
      "Director, Indira Gandhi Co-Operative Hospital, Kadavanthra, Kochi",
      "Vice President, Ernakulam Co. Operative House Construction Society Ltd., Girinagar",
      "Chairman, Ernakulam City Handicraft Industrial Co-Operative Society Ltd.",
    ],
    bio: "A committed social activist and visionary entrepreneur who has strived for over 35 years in community development and human resource development activities. Lives in Kochi.",
    contact: "Kutty Sahib Avenue, SRM Road, Cochin-18. Mob: 9847515026",
  },
  generalSecretary: {
    name: "Sri. B. Ismayil",
    role: "General Secretary",
    bio: "Businessman and social worker from Kannur.",
    photo: "/images/team/general-secretary.png",
  },
  viceChairpersons: [
    {
      name: "Adv. Nazeeba Shukoor",
      role: "Vice Chairperson",
      bio: "B.Com, LLM. Practicing as advocate in High Court for the past 21 years.",
      photo: "/images/team/nazeeba.png",
    },
    {
      name: "Adv. A. Aseem Hussain",
      role: "Vice Chairperson",
      bio: "Practicing as a Lawyer, running an institution, and a social worker from Trivandrum.",
      photo: "/images/team/naseem.png",
    },
  ],
  treasurer: {
    name: "Adv. K. Siyadudeen",
    role: "Treasurer",
    bio: "LL.M (US). Advocate / Mediator / Legal Tech Innovator. ",
    photo: "/images/team/Siyadudeen.jpeg",
  },
  chiefEditor: {
    name: "Pro. SA Shanavas",
    role: "Chief Editor",
    bio: "",
    photo: "/images/team/shanavas.jpeg",
  },
  directorOfMedia: {
    name: "Mujeeb K. Thanoor",
    role: "Director of Media",
    bio: "A distinguished media personality, writer, and socio-cultural organizer. Holding a postgraduate degree in English Language and Literature with a specialization in Writing for the Media, he has contributed to renowned publications, including The Times of India and Esquire. Over the years, he has interviewed nationally acclaimed leaders, earning recognition for insightful journalism. Beyond the newsroom, he is celebrated as an influential national political debater, committed cultural advocate and perspective music critic. His work reflects intellectual depth, literary elegance, and a lasting dedication to public discourse, culture, and meaningful communication. He is from Tanur in Malappuram, Kerala.",
    photo: "/images/team/mujeeb.png",
  },
  secretaries: [
    {
      name: "Adv. C.A. Majeed",
      role: "Secretary",
      bio: "Practicing Advocate in the Kerala High Court. Presently officiating as Executive Director of RAMS by CRAFT, a stand-alone MBA College",
      photo: "/images/team/majeed.png",
    },
    {
      name: "Dr. P.M Naushad Ali",
      role: "Secretary",
      bio: "Professor in the Department of Library and Information Science, Aligarh Muslim University, Aligarh, U.P India. Presently, he is provost at AMU.",
      photo: "/images/team/naushad.png",
    },
    {
      name: "Adv. Manzoor Ali",
      role: "Secretary",
      bio: "Practicing for the last 27 years in High Court and other various courts.",
      photo: "/images/team/manzoor.png",
    },
    {
      name: "SM Haja",
      role: "Secretary",
      bio: "Leading businessman in Alappuzha.",
      photo: "/images/team/haja.png",
    },
  ],
};

export const advisoryBoard = [
  {
    name: "Adv. S.M. Ameerul Millath",
    title: "ICLS Retd.",
    bio: "Former Regional Director, Ministry of Corporate Affairs, Govt. of India (Western Region-Mumbai). Former Registrar of Companies, Kerala. Served as Officer on Special Duty to the Union Minister for State Home and Information & Broadcasting, New Delhi. Currently practicing advocate specializing in corporate law.",
    photo: "/images/team/ameerul.png",
  },
  {
    name: "Dr. M. I. Junaid Rahman",
    title: "Paediatrician",
    bio: "Former Superintendent General of Ernakulam General Hospital and former DMO of Ernakulam. Currently Medical Director at Sudheendra Hospital, Ernakulam.",
    photo: "/images/team/junaid.png",
  },
  {
    name: "Dr. V.A. Afzal",
    title: "Managing Director, Bismi Group",
    bio: "Consultant Orthodontist and former Principal and Head of Orthodontics at Al-Azhar Dental College. Managing Director of Bismi Group of Concerns.",
    photo: "/images/team/afzal.png",
  },
  {
    name: "Dr. A.A. Mohamed Hatha",
    title: "Academic & Researcher",
    bio: "Former Director of School of Marine Sciences, CUSAT. Fulbright Scholar and Country Ambassador of the American Society for Microbiology. Led the 2nd Indian Arctic Expedition. Authored 14 books and 250+ research articles.",
    photo: "/images/team/hatha.png",
  },
  {
    name: "Sri. Sayed Mohamad IRS",
    title: "Former IRS Officer",
    bio: "Retired Deputy Director of the Enforcement Directorate, Kochi. Recipient of the President's Award. Currently consultant and advocate in FEMA and PMLA laws.",
    photo: "/images/team/sayed-mohamad.png",
  },
];

export const programmes = [
  {
    id: "mate",
    title: "MATE — Study Abroad",
    subtitle: "Maulana Azad Academy for Training and Empowerment",
    description:
      "A dream project for education and uplifting of the community. To be the number one service provider in Education Services — the name that pops up every time a student thinks of studying abroad anywhere in the world.",
    detailsHeading: "Moulana Abul Kalam Azad",
    details:
      "Maulana Abul Kalam Azad (1888–1958) was one of India's foremost freedom fighters, an eminent scholar, journalist, and visionary educationist. Born in Makkah and raised in Calcutta (now Kolkata), he displayed exceptional intellectual brilliance from an early age. Through his influential Urdu journal Al-Hilal, he inspired patriotic consciousness and opposed British colonial rule. A close associate of Mahatma Gandhi, Azad played a pivotal role in the Indian freedom movement and became the youngest President of the Indian National Congress in 1923. After Independence, he served as India's first Minister of Education, laying the foundation for modern education and promoting scientific research, cultural institutions, and higher learning. He championed national unity, secularism, and communal harmony, believing that India's strength lay in its diversity. Revered as a symbol of wisdom, integrity, and patriotism, Maulana Azad's enduring legacy continues to inspire generations in the pursuit of knowledge, unity, and nation-building.",
    cta: "Discover your study abroad dream!",
    image: "/images/maulana.jpg",
    logo: "/images/mate-logo.png",
    accent: "navy" as const,
  },
  {
    id: "ladies-hostel",
    title: "MCF Ladies Hostel",
    subtitle: "Safe accommodation for women",
    description:
      "The MCF Ernakulam has initiated a new hostel dedicated to the safety and well-being of women. This facility, located in Thevara within the city limits, aims to provide convenient accommodation for students and working women.",
    details:
      "Inaugurated by Mayor Sri. M. Anil Kumar. Sri. T.J. Vinod MLA delivered the felicitation address. MCF has announced plans to expand its services across Kerala, reflecting its commitment to support women throughout the state.",
    image: "/images/brochure/page-06.png",
    accent: "green" as const,
  },
  {
    id: "mediation",
    title: "Mediation & Arbitration Cell",
    subtitle: "Cost-effective dispute resolution",
    description:
      "The Act aims to promote and facilitate mediation, placing a special emphasis on institutional mediation. It offers a framework for cost-effective and timely dispute resolution through both online and community mediation. Additionally, the Act includes provisions for the enforcement of mediated settlement agreements and the establishment of the Mediation Council of India.",
    details:
      "The function was inaugurated by Hon'ble Justice C.K. Abdul Raheem. Adv. A. Assim Hussain made the keynote address. Iqbal Valiyaveettil — Chairman MCF presided over the function.",
    image: "/images/brochure/page-07.png",
    accent: "navy" as const,
  },
  {
    id: "umrah",
    title: "Umrah Package 2024",
    subtitle: "In partnership with Alfalah Group",
    description:
      "Whether you seek a short Umrah trip or a comprehensive Umrah holiday package, we have perfect options for you. Discover our range of Umrah packages from India. Let Fly Hajj Umrah Tours be your trusted guide, ensuring a smooth and fulfilling pilgrimage. At Fly Hajj Umrah Tours, we understand the profound importance of a stress-free and spiritually fulfilling Umrah experience.",
    details:
      "Umrah service programme conducted by MCF in incorporation with Alfalah Group, inaugurated by Hibi Eden MP. Sri. T.J. Vinod MLA made the keynote address. Iqbal Valiyaveettil — Chairman MCF — presided over the meeting, and Adv. T.P.M Ibrahim Khan and Sri. Sahil — Chairman Alfalah Group — participated at the function.",
    image: "/images/brochure/page-05.png",
    accent: "green" as const,
  },
];

export const ladiesHostelGallery = [
  {
    src: "/images/ladies-hostel/hostel-inauguration.png",
    alt: "MCF Ladies Hostel inaugurated by Mayor Sri. M. Anil Kumar",
  },
  {
    src: "/images/ladies-hostel/hostel-felicitation.png",
    alt: "Felicitation address by Sri. T.J. Vinod MLA at the hostel inauguration",
  },
];

export const mediationGallery = [
  {
    src: "/images/mediation-arbitration/mediation-keynote.png",
    alt: "Keynote address at the Mediation & Arbitration Cell inauguration",
  },
  {
    src: "/images/mediation-arbitration/mediation-inauguration.png",
    alt: "Hon'ble Justice C.K. Abdul Raheem inaugurating the Mediation & Arbitration Cell",
  },
];

export const umrahGallery = [
  {
    src: "/images/umrah/umrah-1.png",
    alt: "Ribbon-cutting inauguration of the MCF Umrah Package",
  },
  {
    src: "/images/umrah/umrah-2.png",
    alt: "MLA Sri. T.J. Vinod addressing the gathering",
  },
  {
    src: "/images/umrah/umrah-3.png",
    alt: "State Chairman Sri. Iqbal Valiyaveettil at the Umrah programme",
  },
];

export const azadCommemoration = {
  title: "Commemoration programme of Maulana Abul Kalam Azad",
  description:
    "Maulana Abul Kalam Azad 135th Birthday Celebration and Award Presentation was inaugurated by Minister P. Rajiv.",
  gallery: [
    {
      src: "/images/azad-commemoration/azad-rajiv-keynote.png",
      alt: "Minister P. Rajiv addressing the 135th birthday celebration",
      caption:
        "Minister P. Rajiv inaugurating the Maulana Abul Kalam Azad 135th Birthday Celebration",
    },
    {
      src: "/images/azad-commemoration/azad-rajiv-award.png",
      alt: "Award presentation at the Azad commemoration ceremony",
      caption:
        "Award presentation at the 135th Birthday Celebration and Award Presentation",
    },
    {
      src: "/images/azad-commemoration/azad-2021.png",
      alt: "Justice N. Nagaresh at commemoration ceremony in 2021",
      caption: "Justice N. Nagaresh at commemoration ceremony in 2021",
    },
    {
      src: "/images/azad-commemoration/azad-2022.png",
      alt: "Dr. Junaid Rahman, IMA President inaugurates the meeting in 2022",
      caption: "2022 — Dr. Junaid Rahman, IMA President inaugurates the meeting",
    },
    {
      src: "/images/azad-commemoration/azad-2023.png",
      alt: "Maulana Abul Kalam Azad 135th commemorative ceremony in 2023",
      caption: "2023 — Maulana Abul Kalam Azad 135th commemorative ceremony",
    },
    {
      src: "/images/azad-commemoration/azad-shield.png",
      alt: "Justice N. Nagaresh presenting the shield of appreciation to Dr. Junaid Rahman",
      caption:
        "Justice N. Nagaresh presenting the shield of appreciation to Dr. Junaid Rahman",
    },
    {
      src: "/images/azad-commemoration/azad-inaugural-speech.png",
      alt: "Inaugural speech of Hon. Justice N. Nagaresh",
      caption: "Inaugural speech of Hon. Justice N. Nagaresh",
    },
  ],
};

export const events = [
  {
    id: "basheer",
    title: "Commemoration of Vaikom Muhammad Basheer",
    description:
      "As far as Malayalam literature is concerned, Basheer is still a prophet. M.K. Sanu opined that Basheer's prose is inimitable and Basheer, who turned Malayalam prose into poetry, will live as Basheer.",
    highlights: [
      "The most anticipated book release — Basheer Vartamanat Bhavi, 3rd edition",
      "Organized commemoration on Basheer Memorial Day",
    ],
    image: "/images/brochure/page-05.png",
  },
  {
    id: "inauguration",
    title: "MCF Organisation Inauguration",
    description:
      "Sri. Safthar H Khan IPS (Chairman, Minority Commission, New Delhi) inaugurated the MCF Organisation alongside a seminar on 'Social Position of Muslim Minorities in the Independent India' at YMCA Hall, Kochi.",
    highlights: [
      "Justice P.K. Shamsudheen",
      "Sri. Ameer Ahammed Babu — UAE-based entrepreneur",
      "Sri. K.K. Kochumuhammed — Chairman, KPCC Minority Department",
      "MCF Chairman Sri. Iqbal Valiyaveettil delivering the presidential address",
    ],
    image: "/images/brochure/page-03.png",
  },
];

export const newsItems = [
  {
    source: "Madhyamam",
    headline: "Muslim community should achieve self-sufficiency",
    summary:
      "MCF advocates for community empowerment and economic self-reliance among Muslim communities in Kerala.",
    category: "Community",
  },
  {
    source: "Malayala Manorama",
    headline: "MCF with awareness against drugs",
    summary:
      "Muslim Cultural Foundation organized drug awareness programmes to protect youth and families.",
    category: "Social Welfare",
  },
  {
    source: "Kerala Kaumudi",
    headline: "Maulana Abul Kalam Azad Commemoration",
    summary:
      "Annual commemorative ceremonies honoring India's first Education Minister and freedom fighter.",
    category: "Cultural",
  },
  {
    source: "Madhyamam",
    headline: "Talibanism is a danger — Muslim Cultural Foundation",
    summary:
      "MCF takes a firm stand against extremism, promoting moderate Islamic values and social harmony for the future and development of nation.",
    category: "Advocacy",
  },
  {
    source: "Malayala Manorama",
    headline: "Quran Malayalam gifted to M. Leelavathi",
    summary:
      "MCF members presented a Malayalam translation of the Quran to renowned scholar M. Leelavathi on her birthday, fostering interfaith dialogue.",
    category: "Interfaith",
  },
  {
    source: "Madhyamam",
    headline: "Basheer is the prophet of Malayalam literature",
    summary:
      "Commemoration event featuring Prof. M.K. Sanu honoring the legendary writer Vaikom Muhammad Basheer.",
    category: "Cultural",
  },
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/leadership", label: "Leadership" },
  { href: "/programmes", label: "Programmes" },
  { href: "/gallery", label: "Gallery" },
  { href: "/news", label: "In the News" },
  { href: "/contact", label: "Contact" },
];
