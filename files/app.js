/* ================================================================
   XORIYOH — ASSAM HERITAGE E-LEARNING — app.js
   Fully dynamic single-page app with all data, routing, quiz,
   gallery, lessons, and UI interactions.
   ================================================================ */

'use strict';

/* ---- DATA STORE ---- */
const DATA = {

  ticker: [
    '✦ NEW: Sattriya Dance — Module 3 now live',
    '✦ Bihu Festival celebrations documented from 2024',
    '✦ Ahom Kingdom chronicles — expanded edition',
    '✦ Over 5,000 learners enrolled this month',
    '✦ Quiz challenge: Test your Assam knowledge now',
    '✦ New: Muga silk weaving traditions of Sualkuchi',
    '✦ Heritage Trail: Tea estates of Upper Assam',
    '✦ Celebrating Rongali Bihu — the festival of life'
  ],

  categories: [
    { id: 'all', label: 'All Streams' },
    { id: 'history',   label: 'History & Kingdoms' },
    { id: 'culture',   label: 'Culture & Festivals' },
    { id: 'arts',      label: 'Arts & Crafts' },
    { id: 'nature',    label: 'Nature & Ecology' },
    { id: 'language',  label: 'Language & Literature' },
    { id: 'cuisine',   label: 'Cuisine & Traditions' }
  ],

  topics: [
    { id: 'history',  icon: '🏰', name: 'History & Kingdoms', count: 8,  color: '#c4522a', desc: 'Ahom dynasty, medieval kingdoms' },
    { id: 'culture',  icon: '🥁', name: 'Culture & Festivals', count: 10, color: '#c8960a', desc: 'Bihu, Ambubachi, Raas Leela' },
    { id: 'arts',     icon: '🧵', name: 'Arts & Crafts',       count: 7,  color: '#4a8c3f', desc: 'Muga silk, weaving, Borpheta' },
    { id: 'nature',   icon: '🦏', name: 'Nature & Ecology',    count: 9,  color: '#2a5c8a', desc: 'Kaziranga, Brahmaputra, wetlands' },
    { id: 'language', icon: '📜', name: 'Language & Literature',count: 6, color: '#7a5c9a', desc: 'Assamese script, poetry, Srimanta' },
    { id: 'cuisine',  icon: '🍛', name: 'Cuisine & Traditions', count: 5, color: '#2a7c7a', desc: 'Rice culture, pitha, thali' }
  ],

  courses: [
    {
      id: 'ahom-kingdom',
      category: 'history',
      title: 'The Ahom Kingdom: Six Centuries of Sovereignty',
      desc: 'Trace the extraordinary 600-year reign of the Ahom dynasty, their unique Tai-Ahom culture, and resistance against Mughal invasions.',
      icon: '⚔️',
      bg: '#3a1508',
      lessons: 6,
      duration: '4h 20m',
      level: 'Intermediate',
      tag: 'Ahom Dynasty',
      chapters: ['ahom-origins', 'ahom-warfare', 'ahom-culture']
    },
    {
      id: 'bihu-festivals',
      category: 'culture',
      title: 'Bihu: The Living Soul of Assam',
      desc: 'Discover the three Bihu festivals — Rongali, Kongali, and Bhogali — their agricultural roots, music, dance, and cosmic significance.',
      icon: '🥁',
      bg: '#2a1a00',
      lessons: 5,
      duration: '3h 10m',
      level: 'Beginner',
      tag: 'Festival',
      chapters: ['rongali-bihu', 'kongali-bihu', 'bhogali-bihu']
    },
    {
      id: 'muga-silk',
      category: 'arts',
      title: 'Muga Silk: The Golden Thread of Assam',
      desc: 'Journey into the world of Muga silk — the rarest natural silk on earth, its cultivation, weaving traditions, and GI-tagged heritage.',
      icon: '🧵',
      bg: '#1a1800',
      lessons: 4,
      duration: '2h 45m',
      level: 'Beginner',
      tag: 'Craft & Textile',
      chapters: ['muga-origins', 'weaving-process']
    },
    {
      id: 'kaziranga',
      category: 'nature',
      title: 'Kaziranga: Where Rhinos Roam Free',
      desc: 'Explore the UNESCO World Heritage Kaziranga National Park, its one-horned rhinoceros, floodplain ecology, and conservation success story.',
      icon: '🦏',
      bg: '#001a0a',
      lessons: 5,
      duration: '3h 30m',
      level: 'Beginner',
      tag: 'Wildlife & Ecology',
      chapters: ['kaziranga-history', 'rhino-conservation']
    },
    {
      id: 'sattriya-dance',
      category: 'culture',
      title: 'Sattriya: The Sacred Dance of the Vaishnavite Monasteries',
      desc: 'Learn about Sattriya, one of India\'s eight classical dance forms, born in the Sattras (monasteries) of Assam by Srimanta Sankardeva.',
      icon: '💃',
      bg: '#1a0820',
      lessons: 7,
      duration: '5h 00m',
      level: 'Advanced',
      tag: 'Classical Art',
      chapters: ['sattriya-origins', 'sattriya-technique']
    },
    {
      id: 'assamese-script',
      category: 'language',
      title: 'The Assamese Script and Literary Heritage',
      desc: 'Master the origins of the Assamese script, its relationship with Bengali and Sanskrit, and the flourishing medieval literature of the region.',
      icon: '📜',
      bg: '#0a0a1a',
      lessons: 8,
      duration: '6h 00m',
      level: 'Intermediate',
      tag: 'Language',
      chapters: ['script-origins', 'medieval-literature']
    },
    {
      id: 'brahmaputra',
      category: 'nature',
      title: 'The Brahmaputra: River of Sacred Legends',
      desc: 'Follow the journey of the mighty Brahmaputra — from the Tibetan plateau to the Bay of Bengal — its mythology, ecology, and cultural significance.',
      icon: '🌊',
      bg: '#001020',
      lessons: 4,
      duration: '2h 50m',
      level: 'Beginner',
      tag: 'Geography & Mythology',
      chapters: ['brahmaputra-origins']
    },
    {
      id: 'assamese-cuisine',
      category: 'cuisine',
      title: 'Flavours of Assam: A Culinary Heritage',
      desc: 'Savour the unique culinary philosophy of Assam — its khar-based dishes, dried fish, Assamese thali, and the sacred tradition of rice.',
      icon: '🍚',
      bg: '#1a0800',
      lessons: 5,
      duration: '3h 15m',
      level: 'Beginner',
      tag: 'Cuisine',
      chapters: ['rice-culture', 'traditional-dishes']
    },
    {
      id: 'tea-gardens',
      category: 'history',
      title: 'Assam Tea: The Empire\'s Golden Leaf',
      desc: 'Unearth the colonial history of Assam tea, the discovery of indigenous tea plants, the plantation system, and modern tea culture.',
      icon: '🍵',
      bg: '#0a1a08',
      lessons: 5,
      duration: '3h 45m',
      level: 'Intermediate',
      tag: 'Colonial History',
      chapters: ['tea-discovery', 'plantation-era']
    },
    {
      id: 'srimanta-sankardeva',
      category: 'language',
      title: 'Srimanta Sankardeva: The Renaissance Saint',
      desc: 'Study the life and teachings of Srimanta Sankardeva — scholar, poet, playwright, musician, and the father of neo-Vaishnavism in Assam.',
      icon: '🕊️',
      bg: '#1a1000',
      lessons: 6,
      duration: '4h 10m',
      level: 'Advanced',
      tag: 'Philosophy & Art',
      chapters: ['sankardeva-life', 'ankiya-naat']
    },
    {
      id: 'vaishnavite-monasteries',
      category: 'culture',
      title: 'Sattras: The Vaishnavite Monasteries of Assam',
      desc: 'Explore the unique institution of Sattras — centres of art, culture, music, and philosophy — and their enduring role in Assamese society.',
      icon: '🛕',
      bg: '#1a0808',
      lessons: 4,
      duration: '2h 30m',
      level: 'Intermediate',
      tag: 'Religion & Culture',
      chapters: ['sattra-institution']
    },
    {
      id: 'tribal-cultures',
      category: 'culture',
      title: 'Indigenous Tribes: Voices from the Hills and Plains',
      desc: 'Meet the Bodo, Mising, Karbi, Dimasa and other indigenous communities of Assam — their distinct languages, festivals, and worldviews.',
      icon: '🌿',
      bg: '#001a08',
      lessons: 6,
      duration: '4h 00m',
      level: 'Intermediate',
      tag: 'Tribal Heritage',
      chapters: ['bodo-culture', 'mising-culture']
    }
  ],

  lessons: {
    'ahom-origins': {
      courseId: 'ahom-kingdom',
      title: 'Origins of the Ahom Kingdom',
      category: 'History & Kingdoms',
      duration: '45 min',
      level: 'Intermediate',
      content: `
        <h3>The Arrival of Sukapha (1228 CE)</h3>
        <p>The Ahom Kingdom was founded in 1228 CE when Sukapha, a Tai prince from Mong Mao (present-day Yunnan, China), crossed the Patkai mountain range and entered the Brahmaputra Valley. He established his capital at Charaideo, and his descendants would rule this land for an extraordinary six centuries.</p>
        <div class="lesson-callout">
          "The Ahoms did not merely conquer — they assimilated. Their genius lay in absorbing the cultures around them while retaining their distinct identity." — Historian S.K. Bhuyan
        </div>
        <h3>The Tai-Ahom Heritage</h3>
        <p>The Ahoms were part of the Tai-Kadai linguistic group, related to the Thai and Lao peoples of Southeast Asia. They brought with them a sophisticated administrative system called the <em>Paik</em> system, unique astronomical and ritual knowledge, and their own script.</p>
        <ul>
          <li>The Ahom script (Likha) was used for religious and official documents</li>
          <li>They maintained meticulous historical chronicles called <em>Buranjis</em></li>
          <li>Their death rituals involved elaborate burial mounds called <em>Maidams</em></li>
          <li>They worshipped ancestral deities and maintained a priestly class called <em>Deodhai</em></li>
        </ul>
        <h3>Administrative Genius</h3>
        <p>The Ahom kings, titled <em>Swargadeo</em> (Lord of Heaven), governed through a council of five great nobles called the <em>Panchang Gohain</em>. This system provided a remarkable balance between monarchy and aristocratic governance, contributing to the kingdom's longevity.</p>
        <p>The <em>Paik</em> system conscripted men for military and civil service in rotation, ensuring a standing army without maintaining a professional force — a uniquely efficient solution for a pre-modern state.</p>
      `,
      vocabulary: [
        { term: 'Swargadeo', deva: 'স্বৰ্গদেউ', def: 'Lord of Heaven — the title given to Ahom kings' },
        { term: 'Buranji', deva: 'বুৰঞ্জী', def: 'Historical chronicles maintained by the Ahom court' },
        { term: 'Maidam', deva: 'মৈদাম', def: 'Burial mound of Ahom royalty and nobility' },
        { term: 'Paik', deva: 'পাইক', def: 'Conscripted soldier-worker in the Ahom administrative system' },
        { term: 'Charaideo', deva: 'চৰাইদেউ', def: 'First capital of the Ahom Kingdom, a sacred ancestral site' },
        { term: 'Deodhai', deva: 'দেওধাই', def: 'Hereditary priestly class of the Ahom people' }
      ]
    },
    'rongali-bihu': {
      courseId: 'bihu-festivals',
      title: 'Rongali Bihu: The New Year of Life',
      category: 'Culture & Festivals',
      duration: '38 min',
      level: 'Beginner',
      content: `
        <h3>The Festival of Spring and New Beginnings</h3>
        <p>Rongali Bihu, also known as Bohag Bihu, is the most celebrated of the three Bihu festivals. Observed in mid-April, it coincides with the Assamese New Year and marks the onset of the agricultural sowing season. It is a festival of unbridled joy, colour, music, and communal celebration.</p>
        <div class="lesson-callout">
          Bihu is not merely a festival — it is the heartbeat of Assam. It is the land, the river, the monsoon, and the harvest all compressed into music and dance.
        </div>
        <h3>The Husori Tradition</h3>
        <p>One of the most beautiful customs of Rongali Bihu is the <em>Husori</em> — groups of young men who travel from house to house at dawn, singing traditional Bihu songs and offering blessings. Householders receive them with traditional hospitality and gifts.</p>
        <h3>Bihu Dance and Music</h3>
        <p>The Bihu dance is distinguished by its rapid footwork, graceful hand movements (<em>Haath Sowroj</em>), and characteristic hip movements. It is performed to the rhythmic beat of the <em>dhol</em> (drum), accompanied by the <em>toka</em> (bamboo clapper), <em>pepa</em> (buffalo-horn flute), and <em>gogona</em> (jaw harp).</p>
        <ul>
          <li>Bihu songs (<em>Bihu geet</em>) celebrate love, nature, and agricultural life</li>
          <li>The <em>pepa</em> is the iconic instrument of Bihu music</li>
          <li>Young women traditionally wore red <em>mekhela chadors</em> during Bihu</li>
          <li>Gifts of handwoven <em>Bihuwan</em> (gamosa) are exchanged as tokens of love and respect</li>
        </ul>
        <h3>Goru Bihu: The Day of the Cattle</h3>
        <p>Rongali Bihu begins with Goru Bihu — the day of cattle. On this day, cows and oxen are bathed in the river, rubbed with turmeric and black gram, and garlanded with flowers. This tradition reflects the deep connection between Assamese agriculture and bovine life.</p>
      `,
      vocabulary: [
        { term: 'Rongali', deva: 'ৰঙালী', def: 'Colourful — the adjective for the spring Bihu, celebrating life and colour' },
        { term: 'Husori', deva: 'হুচৰি', def: 'Traditional singing troupe that visits homes during Bihu' },
        { term: 'Pepa', deva: 'পেঁপা', def: 'A flute made from the horn of the Indian buffalo — symbol of Bihu music' },
        { term: 'Gogona', deva: 'গোগোনা', def: 'A jaw harp made from bamboo, used in Bihu music' },
        { term: 'Bihuwan', deva: 'বিহুৱান', def: 'A white cotton towel with red borders — the most sacred gift in Assam' },
        { term: 'Mekhela Chador', deva: 'মেখেলা চাদৰ', def: 'The traditional two-piece attire of Assamese women' }
      ]
    },
    'kaziranga-history': {
      courseId: 'kaziranga',
      title: 'Kaziranga: History and Creation of a Sanctuary',
      category: 'Nature & Ecology',
      duration: '40 min',
      level: 'Beginner',
      content: `
        <h3>A Conservation Success Story</h3>
        <p>Kaziranga National Park in the Golaghat and Nagaon districts of Assam is one of the world's most extraordinary conservation success stories. Today home to more than two-thirds of the world's one-horned rhinoceros population, the park was nearly barren of rhinos at the turn of the 20th century.</p>
        <div class="lesson-callout">
          "Kaziranga is a miracle of conservation — a place where science, community engagement, and political will converged to bring a species back from the brink." — WWF India
        </div>
        <h3>The Role of Mary Curzon</h3>
        <p>In 1904, Lady Mary Curzon, wife of the Viceroy of India, visited the area and found almost no rhinos. Alarmed, she persuaded her husband Lord Curzon to take protective measures. In 1905, a reserved forest was established, which eventually became Kaziranga National Park in 1974 and a UNESCO World Heritage Site in 1985.</p>
        <h3>The Ecosystem</h3>
        <p>Kaziranga spans 430 square kilometres along the southern bank of the Brahmaputra River. It features a mosaic of tall elephant grass, dense tropical moist broadleaf forests, and shallow wetlands — creating the perfect habitat for its remarkable wildlife.</p>
        <ul>
          <li>Over 2,600 one-horned rhinoceroses — the world's largest population</li>
          <li>More than 1,100 Asian elephants roam the park</li>
          <li>The highest density of Royal Bengal Tigers of any protected area in the world</li>
          <li>Over 480 species of birds, making it an Important Bird Area</li>
          <li>Annual Brahmaputra floods act as a natural regeneration mechanism</li>
        </ul>
        <h3>Annual Floods: A Feature, Not a Bug</h3>
        <p>Every monsoon, the Brahmaputra floods Kaziranga, driving animals to the foothills of Karbi Anglong. This annual inundation is not a disaster but a vital ecological process — it deposits nutrient-rich silt, maintains the grassland ecosystem, and prevents encroachment by woody vegetation.</p>
      `,
      vocabulary: [
        { term: 'Kaziranga', deva: 'কাজিৰঙা', def: 'UNESCO World Heritage Site and the home of the one-horned rhinoceros' },
        { term: 'Gaur', deva: 'গৌৰ', def: 'Indian Bison — one of the largest bovine species, found in Kaziranga' },
        { term: 'Gangetic Dolphin', deva: 'গাংগেয় ডলফিন', def: 'The national aquatic animal of India, found in the Brahmaputra' },
        { term: 'Terai', deva: 'তেৰাই', def: 'Marshy lowland terrain typical of North-East India and Nepal' },
        { term: 'Bheels', deva: 'বিল', def: 'Shallow ox-bow lakes that dot the Kaziranga landscape' }
      ]
    }
  },

  gallery: [
    { id: 1, emoji: '🦏', caption: 'One-Horned Rhinoceros',  sub: 'Kaziranga National Park',       category: 'nature',  desc: 'The Indian one-horned rhinoceros, symbol of Assam, grazes in the tall grasses of Kaziranga.' },
    { id: 2, emoji: '🥁', caption: 'Bihu Dance',             sub: 'Rongali Bihu Festival',          category: 'culture', desc: 'Dancers in traditional red and white perform the exuberant Bihu dance to the beat of the dhol.' },
    { id: 3, emoji: '🧵', caption: 'Muga Silk Loom',         sub: 'Sualkuchi, Assam',               category: 'arts',    desc: 'The ancient loom tradition of Sualkuchi produces the lustrous golden Muga silk.' },
    { id: 4, emoji: '⛩️', caption: 'Kamakhya Temple',        sub: 'Nilachal Hill, Guwahati',        category: 'culture', desc: 'The Kamakhya Temple, one of the 51 Shakti Peethas, sits atop the Nilachal Hill overlooking Guwahati.' },
    { id: 5, emoji: '🌿', caption: 'Tea Estates',             sub: 'Jorhat & Dibrugarh',             category: 'nature',  desc: 'Endless rows of tea bushes stretch across the rolling hills of Upper Assam.' },
    { id: 6, emoji: '🛕', caption: 'Majuli Sattra',           sub: 'Majuli Island, Assam',           category: 'culture', desc: 'The Vaishnavite monasteries of Majuli preserve centuries of art, philosophy and dance.' },
    { id: 7, emoji: '🐘', caption: 'Asian Elephant',          sub: 'Assam Forests',                  category: 'nature',  desc: 'The Asian elephant moves silently through the forests of Assam in herds.' },
    { id: 8, emoji: '🌊', caption: 'Brahmaputra at Sunset',   sub: 'Guwahati, Assam',               category: 'nature',  desc: 'The mighty Brahmaputra glows gold at sunset near the Umananda island.' },
    { id: 9, emoji: '💃', caption: 'Sattriya Dancer',         sub: 'Traditional Performance',        category: 'arts',    desc: 'A Sattriya dancer in elaborate costume performs at a monastery festival.' },
    { id:10, emoji: '🍚', caption: 'Assamese Thali',          sub: 'Traditional Cuisine',            category: 'cuisine', desc: 'A complete Assamese meal features rice, fish curry, khar, pitika and xaak.' },
    { id:11, emoji: '🏰', caption: 'Rang Ghar',               sub: 'Sibasagar, Ahom Capital',        category: 'history', desc: 'The Rang Ghar is the royal amphitheatre of the Ahom kings — one of the oldest in Asia.' },
    { id:12, emoji: '🌺', caption: 'Kopou Phool',             sub: 'Foxtail Orchid',                 category: 'nature',  desc: 'The Foxtail Orchid — state flower of Assam — blooms during the Bihu season.' },
    { id:13, emoji: '📜', caption: 'Buranji Manuscript',      sub: 'Ahom Historical Chronicle',      category: 'history', desc: 'Ancient Buranji manuscripts record the detailed history of the Ahom Kingdom.' },
    { id:14, emoji: '🎨', caption: 'Assam Gamosa',            sub: 'Sacred Woven Cloth',             category: 'arts',    desc: 'The Gamosa — white with red motifs — is the most sacred cloth in Assam.' },
    { id:15, emoji: '🦜', caption: 'Greater Adjutant Stork', sub: 'Dadara, Assam',                  category: 'nature',  desc: 'One of the world\'s rarest birds finds refuge in the wetlands around Guwahati.' }
  ],

  quizBank: [
    {
      cat: 'history',
      q: 'Who was the founder of the Ahom Kingdom in Assam?',
      options: ['Sukapha', 'Rudra Singha', 'Siu-ka-pha', 'Prataap Singha'],
      correct: 0,
      exp: 'Sukapha (also spelled Siu-ka-pha) was a Tai prince who crossed the Patkai Range in 1228 CE and founded the Ahom Kingdom, establishing his capital at Charaideo.'
    },
    {
      cat: 'history',
      q: 'What are the Ahom historical chronicles called?',
      options: ['Vedas', 'Buranjis', 'Granths', 'Puranas'],
      correct: 1,
      exp: 'Buranjis are the official historical chronicles maintained by the Ahom court, recording royal lineage, wars, treaties, and daily affairs in great detail.'
    },
    {
      cat: 'history',
      q: 'The Ahom Kingdom lasted for approximately how many centuries?',
      options: ['Two centuries', 'Four centuries', 'Six centuries', 'Eight centuries'],
      correct: 2,
      exp: 'The Ahom Kingdom lasted for approximately 600 years — from 1228 CE to 1826 CE — making it one of the longest-ruling dynasties in South Asian history.'
    },
    {
      cat: 'culture',
      q: 'What are the three Bihu festivals of Assam?',
      options: [
        'Rongali, Kongali, Bhogali',
        'Bohag, Magh, Kati',
        'Both A and B refer to the same three',
        'Khetra, Raas, Ambubachi'
      ],
      correct: 2,
      exp: 'The three Bihu festivals are Rongali/Bohag (spring), Kongali/Kati (autumn), and Bhogali/Magh (winter). Both naming systems refer to the same festivals.'
    },
    {
      cat: 'culture',
      q: 'Which instrument is most iconic to Bihu music?',
      options: ['Sitar', 'Pepa', 'Tabla', 'Bansuri'],
      correct: 1,
      exp: 'The Pepa is a short flute made from the horn of the Indian buffalo. Its unique sound is the most recognisable and iconic element of traditional Bihu music.'
    },
    {
      cat: 'nature',
      q: 'Kaziranga National Park was declared a UNESCO World Heritage Site in which year?',
      options: ['1974', '1985', '1992', '2000'],
      correct: 1,
      exp: 'Kaziranga was declared a UNESCO World Heritage Site in 1985 for its outstanding natural value, particularly for hosting over two-thirds of the world\'s one-horned rhinoceros population.'
    },
    {
      cat: 'nature',
      q: 'The Brahmaputra River originates in which region?',
      options: ['Himachal Pradesh', 'Nepal', 'Tibetan Plateau', 'Myanmar'],
      correct: 2,
      exp: 'The Brahmaputra originates from the Angsi glacier near the Chemayungdung range in the Tibetan Plateau. In Tibet, it is known as the Yarlung Tsangpo.'
    },
    {
      cat: 'arts',
      q: 'Muga silk is produced from the cocoons of which silkworm?',
      options: ['Bombyx mori', 'Antheraea assamensis', 'Philosamia ricini', 'Actias selene'],
      correct: 1,
      exp: 'Muga silk is produced from Antheraea assamensis silkworms, endemic to Assam. The silk\'s natural golden sheen intensifies with every wash, making it uniquely valuable.'
    },
    {
      cat: 'arts',
      q: 'Sattriya dance was created by which saint-scholar?',
      options: ['Azan Fakir', 'Srimanta Sankardeva', 'Lachit Borphukan', 'Vishnu Rabha'],
      correct: 1,
      exp: 'Srimanta Sankardeva created Sattriya dance in the 15th-16th centuries as part of his neo-Vaishnavism movement, to spread devotion to Vishnu through artistic expression in the Sattras.'
    },
    {
      cat: 'language',
      q: 'The Assamese language belongs to which language family?',
      options: ['Dravidian', 'Tibeto-Burman', 'Indo-Aryan', 'Austro-Asiatic'],
      correct: 2,
      exp: 'Assamese is an Indo-Aryan language, descended from Sanskrit through Apabhramsha. It is the easternmost member of the Indo-European language family in South Asia.'
    },
    {
      cat: 'history',
      q: 'The Battle of Saraighat in 1671 was won by which Assamese general against the Mughals?',
      options: ['Sukapha', 'Lachit Borphukan', 'Chakradhwaj Singha', 'Godadhar Singha'],
      correct: 1,
      exp: 'Lachit Borphukan, the legendary Ahom military commander, decisively defeated the Mughal navy at the Battle of Saraighat in 1671, preventing Mughal conquest of Assam.'
    },
    {
      cat: 'culture',
      q: 'What is the sacred white cloth with red borders that is Assam\'s most cherished gift?',
      options: ['Mekhela', 'Gamosa', 'Riha', 'Chador'],
      correct: 1,
      exp: 'The Gamosa is a white cotton cloth with red embroidered borders and motifs, representing respect, honour, and identity in Assamese culture. It is given as a mark of deep respect.'
    }
  ],

  timeline: [
    { year: 'c. 400 BCE', title: 'Kingdom of Pragjyotisha',    desc: 'Ancient Hindu kingdom mentioned in the Mahabharata, covering what is now Assam. Associated with the demon king Narakasura and the great hero Bhagadatta.' },
    { year: '350–650 CE', title: 'Varman Dynasty',              desc: 'The Varmans of the Kamarupa Kingdom patronised Sanskrit learning and maintained complex relations with the Gupta Empire.' },
    { year: '1228 CE',    title: 'Founding of the Ahom Kingdom', desc: 'Sukapha crosses the Patkai mountains with a small band of followers and establishes the Ahom Kingdom at Charaideo, beginning 600 years of Ahom rule.' },
    { year: '15th–16th C', title: 'Srimanta Sankardeva',        desc: 'The saint-scholar Srimanta Sankardeva founds the neo-Vaishnavism movement, creates the Sattriya dance form, Ankiya Naat, and spreads the Bhakti tradition across Assam.' },
    { year: '1671 CE',    title: 'Battle of Saraighat',          desc: 'Lachit Borphukan leads the Ahom forces to a decisive victory over the Mughal fleet, cementing Ahom independence and becoming a symbol of Assamese pride.' },
    { year: '1826 CE',    title: 'Treaty of Yandabo',            desc: 'The First Anglo-Burmese War ends with the Treaty of Yandabo, transferring Assam to British India — ending the era of Ahom sovereignty after 600 years.' },
    { year: '1823–37 CE', title: 'Discovery of Assam Tea',       desc: 'Robert Bruce and C.A. Bruce identify indigenous tea plants in Assam, leading to the establishment of tea plantations that would transform the region\'s economy.' },
    { year: '1905 CE',    title: 'Kaziranga Reserved Forest',    desc: 'The Vicereine Mary Curzon advocates for protection of the one-horned rhinoceros, leading to the establishment of the Kaziranga Reserved Forest.' },
    { year: '1985 CE',    title: 'UNESCO World Heritage Status', desc: 'Kaziranga National Park is designated a UNESCO World Heritage Site, recognising its outstanding universal value as a biodiversity hotspot.' },
    { year: '2004 CE',    title: 'Sattriya Declared Classical',  desc: 'Sattriya dance is officially recognised as one of India\'s eight classical dance forms by the Sangeet Natak Akademi, honouring its centuries-old tradition.' }
  ]
};

/* ================================================================
   ROUTER & STATE
   ================================================================ */
const STATE = {
  currentSection: 'home',
  currentLesson: null,
  currentCourseFilter: 'all',
  currentGalleryFilter: 'all',
  quiz: {
    questions: [],
    current: 0,
    score: 0,
    answered: false,
    category: 'all',
    count: 10
  },
  lightbox: { index: 0, items: [] },
  progress: 0
};

/* ================================================================
   UTILITIES
   ================================================================ */
function $(id) { return document.getElementById(id); }
function qsa(sel, root = document) { return [...root.querySelectorAll(sel)]; }

function showToast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 3200);
}

function setProgress(pct) {
  $('progressBar').style.width = pct + '%';
}

function animateCount(el, target, duration = 1800) {
  let start = 0;
  const step = timestamp => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target).toLocaleString();
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target.toLocaleString();
  };
  requestAnimationFrame(step);
}

/* ================================================================
   NAVIGATION
   ================================================================ */
function navigateTo(sectionId) {
  qsa('.section').forEach(s => s.classList.remove('active'));
  qsa('.nav-link').forEach(a => a.classList.remove('active'));

  const target = $(sectionId);
  if (target) {
    target.classList.add('active');
    STATE.currentSection = sectionId;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const navLink = document.querySelector(`.nav-link[data-section="${sectionId}"]`);
  if (navLink) navLink.classList.add('active');

  // Close mobile nav
  $('main-nav').classList.remove('open');
}

function setupNav() {
  qsa('.nav-link').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      navigateTo(link.dataset.section);
    });
  });

  // Delegate btn clicks with data-goto
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-goto]');
    if (btn) {
      e.preventDefault();
      navigateTo(btn.dataset.goto);
    }
  });

  // Mobile toggle
  $('navToggle').addEventListener('click', () => {
    $('main-nav').classList.toggle('open');
  });

  // Footer links
  qsa('.footer-links a').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      navigateTo(a.dataset.goto);
    });
  });
}

/* ================================================================
   TICKER
   ================================================================ */
function initTicker() {
  $('ticker').textContent = DATA.ticker.join('    ✦    ');
}

/* ================================================================
   HOME PAGE
   ================================================================ */
function renderHome() {
  renderTopicGrid();
  initCounters();
}

function renderTopicGrid() {
  const grid = $('featuredTopics');
  grid.innerHTML = DATA.topics.map(t => `
    <div class="topic-card" data-category="${t.id}" role="button" tabindex="0">
      <div class="topic-stripe" style="background:${t.color}"></div>
      <div class="topic-icon">${t.icon}</div>
      <div class="topic-name">${t.name}</div>
      <div class="topic-count">${t.count} courses · ${t.desc}</div>
    </div>
  `).join('');

  grid.addEventListener('click', e => {
    const card = e.target.closest('.topic-card');
    if (!card) return;
    STATE.currentCourseFilter = card.dataset.category;
    navigateTo('courses');
    setTimeout(() => {
      filterCourses(card.dataset.category);
      qsa('.filter-btn').forEach(b => b.classList.toggle('active', b.dataset.cat === card.dataset.category));
    }, 100);
  });
}

function initCounters() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        animateCount(el.querySelector('.stat-num'), +el.dataset.count);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.3 });

  qsa('.stat-item').forEach(el => observer.observe(el));
}

/* ================================================================
   COURSES
   ================================================================ */
function renderCourses() {
  renderFilterBar();
  filterCourses('all');
}

function renderFilterBar() {
  $('filterBar').innerHTML = DATA.categories.map(cat => `
    <button class="filter-btn ${cat.id === 'all' ? 'active' : ''}" data-cat="${cat.id}">${cat.label}</button>
  `).join('');

  $('filterBar').addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    qsa('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    filterCourses(btn.dataset.cat);
  });
}

function filterCourses(catId) {
  const filtered = catId === 'all'
    ? DATA.courses
    : DATA.courses.filter(c => c.category === catId);

  const grid = $('coursesGrid');
  grid.innerHTML = filtered.map((course, i) => `
    <div class="course-card" data-course="${course.id}" style="animation-delay:${i*60}ms" role="button" tabindex="0">
      <div class="course-thumb" style="background:${course.bg}">
        <div class="course-thumb-bg"></div>
        <span style="position:relative;z-index:1;font-size:3.5rem">${course.icon}</span>
      </div>
      <div class="course-body">
        <div class="course-category">${DATA.categories.find(c=>c.id===course.category)?.label || ''}</div>
        <h3 class="course-title">${course.title}</h3>
        <p class="course-desc">${course.desc}</p>
        <div class="course-meta">
          <span>📚 ${course.lessons} lessons</span>
          <span>⏱ ${course.duration}</span>
          <span>📊 ${course.level}</span>
        </div>
        <span class="course-tag">${course.tag}</span>
      </div>
    </div>
  `).join('');

  grid.addEventListener('click', e => {
    const card = e.target.closest('.course-card');
    if (!card) return;
    openCourse(card.dataset.course);
  });
}

function openCourse(courseId) {
  const course = DATA.courses.find(c => c.id === courseId);
  if (!course) return;

  // For courses with defined lessons, open the first one
  const firstChapter = course.chapters?.[0];
  const lessonData = firstChapter ? DATA.lessons[firstChapter] : null;

  if (lessonData) {
    openLesson(firstChapter, course);
  } else {
    showToast(`Opening ${course.title} — more chapters coming soon!`);
  }
}

/* ================================================================
   LESSON VIEW
   ================================================================ */
function openLesson(lessonId, course) {
  const lesson = DATA.lessons[lessonId];
  if (!lesson) { showToast('Lesson coming soon!'); return; }

  STATE.currentLesson = lessonId;
  setProgress(35);

  const wrap = $('lessonWrap');
  wrap.innerHTML = `
    <button class="lesson-back" id="lessonBack">← Back to Courses</button>
    <div class="lesson-header">
      <div class="lesson-cat">${lesson.category}</div>
      <h2 class="lesson-title">${lesson.title}</h2>
      <div class="lesson-meta">
        <span>⏱ ${lesson.duration}</span>
        <span>📊 ${lesson.level}</span>
        <span>📚 ${DATA.courses.find(c=>c.id===lesson.courseId)?.title || ''}</span>
      </div>
    </div>
    <div class="lesson-tabs">
      <button class="lesson-tab active" data-tab="content">Content</button>
      <button class="lesson-tab" data-tab="vocab">Vocabulary</button>
      <button class="lesson-tab" data-tab="quiz">Quick Quiz</button>
    </div>
    <div id="tabContent" class="tab-panel active">
      <div class="lesson-content-body">${lesson.content}</div>
    </div>
    <div id="tabVocab" class="tab-panel">
      <div class="vocab-list">
        ${lesson.vocabulary.map(v => `
          <div class="vocab-item">
            <div class="vocab-term">${v.term}</div>
            <div class="vocab-deva">${v.deva}</div>
            <div class="vocab-def">${v.def}</div>
          </div>
        `).join('')}
      </div>
    </div>
    <div id="tabQuiz" class="tab-panel">
      <div style="text-align:center;padding:40px 0">
        <div style="font-size:3rem;margin-bottom:16px">🎯</div>
        <h3 style="font-family:var(--font-display);color:var(--gold-bright);margin-bottom:12px">Test Your Knowledge</h3>
        <p style="color:var(--text-muted);margin-bottom:28px">Ready to quiz yourself on this lesson?</p>
        <button class="btn btn-primary" id="goToQuiz">Go to Quiz Section</button>
      </div>
    </div>
    <div class="lesson-nav-row">
      <button class="btn btn-ghost" id="lessonBack2">← Back to Courses</button>
      <button class="btn btn-primary" id="markComplete">Mark Complete ✦</button>
    </div>
  `;

  // Tab switching
  qsa('.lesson-tab', wrap).forEach(tab => {
    tab.addEventListener('click', () => {
      qsa('.lesson-tab', wrap).forEach(t => t.classList.remove('active'));
      qsa('.tab-panel', wrap).forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      $('tab' + tab.dataset.tab.charAt(0).toUpperCase() + tab.dataset.tab.slice(1)).classList.add('active');
    });
  });

  $('lessonBack').addEventListener('click', () => { navigateTo('courses'); setProgress(0); });
  $('lessonBack2').addEventListener('click', () => { navigateTo('courses'); setProgress(0); });
  $('markComplete').addEventListener('click', () => { setProgress(100); showToast('Lesson completed! ✦'); });
  $('goToQuiz').addEventListener('click', () => navigateTo('quiz'));

  navigateTo('lesson');
}

/* ================================================================
   GALLERY
   ================================================================ */
function renderGallery() {
  const cats = ['all', ...new Set(DATA.gallery.map(g => g.category))];
  $('galleryFilter').innerHTML = cats.map(cat => `
    <button class="filter-btn ${cat === 'all' ? 'active' : ''}" data-cat="${cat}">
      ${cat === 'all' ? 'All Items' : DATA.categories.find(c => c.id === cat)?.label || cat}
    </button>
  `).join('');

  $('galleryFilter').addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    qsa('.filter-btn', $('galleryFilter')).forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    filterGallery(btn.dataset.cat);
  });

  filterGallery('all');
  setupLightbox();
}

function filterGallery(catId) {
  STATE.currentGalleryFilter = catId;
  const items = catId === 'all' ? DATA.gallery : DATA.gallery.filter(g => g.category === catId);
  STATE.lightbox.items = items;

  $('galleryGrid').innerHTML = items.map((item, i) => `
    <div class="gallery-item" data-idx="${i}" role="button" tabindex="0">
      <div class="gallery-item-inner">
        <div class="gallery-emoji">${item.emoji}</div>
        <div class="gallery-caption">${item.caption}</div>
        <div class="gallery-sub">${item.sub}</div>
      </div>
      <div class="gallery-overlay">🔍</div>
    </div>
  `).join('');

  $('galleryGrid').addEventListener('click', e => {
    const item = e.target.closest('.gallery-item');
    if (!item) return;
    openLightbox(+item.dataset.idx);
  });
}

function setupLightbox() {
  $('lightboxClose').addEventListener('click', closeLightbox);
  $('lightboxPrev').addEventListener('click', () => shiftLightbox(-1));
  $('lightboxNext').addEventListener('click', () => shiftLightbox(1));
  $('lightbox').addEventListener('click', e => {
    if (e.target === $('lightbox')) closeLightbox();
  });
  document.addEventListener('keydown', e => {
    if (!$('lightbox').classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') shiftLightbox(-1);
    if (e.key === 'ArrowRight') shiftLightbox(1);
  });
}

function openLightbox(idx) {
  STATE.lightbox.index = idx;
  renderLightboxContent();
  $('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  $('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

function shiftLightbox(dir) {
  const items = STATE.lightbox.items;
  STATE.lightbox.index = (STATE.lightbox.index + dir + items.length) % items.length;
  renderLightboxContent();
}

function renderLightboxContent() {
  const item = STATE.lightbox.items[STATE.lightbox.index];
  if (!item) return;
  $('lightboxContent').innerHTML = `
    <div style="font-size:6rem;margin-bottom:20px">${item.emoji}</div>
    <h3 style="font-family:var(--font-display);color:var(--gold-bright);margin-bottom:8px;letter-spacing:2px">${item.caption}</h3>
    <p style="color:var(--terracotta);font-size:0.75rem;letter-spacing:3px;margin-bottom:16px;text-transform:uppercase">${item.sub}</p>
    <p style="color:var(--text-muted);font-size:0.85rem;line-height:1.7">${item.desc}</p>
    <p style="color:var(--gold-dim);font-size:0.7rem;margin-top:16px">${STATE.lightbox.index + 1} / ${STATE.lightbox.items.length}</p>
  `;
}

/* ================================================================
   QUIZ
   ================================================================ */
function renderQuiz() {
  $('quizContainer').innerHTML = buildQuizStart();
  bindQuizStart();
}

function buildQuizStart() {
  const catOptions = DATA.categories.map(c =>
    `<option value="${c.id}">${c.label}</option>`
  ).join('');
  const countOptions = [5, 10, 15].map(n =>
    `<option value="${n}" ${n === 10 ? 'selected' : ''}>${n} Questions</option>`
  ).join('');
  return `
    <div class="quiz-start">
      <div class="quiz-intro-icon">🏺</div>
      <h2 class="quiz-title">Heritage Knowledge Quiz</h2>
      <p class="quiz-desc">How well do you know the land of Assam? Test yourself on history, culture, arts, nature and more.</p>
      <div class="quiz-select-wrap">
        <select class="quiz-select" id="quizCatSelect">${catOptions}</select>
        <select class="quiz-select" id="quizCountSelect">${countOptions}</select>
      </div>
      <button class="btn btn-primary" id="startQuizBtn">Begin the Quiz ✦</button>
    </div>
  `;
}

function bindQuizStart() {
  $('startQuizBtn').addEventListener('click', () => {
    const cat = $('quizCatSelect').value;
    const count = +$('quizCountSelect').value;
    startQuiz(cat, count);
  });
}

function startQuiz(catId, count) {
  let pool = catId === 'all'
    ? DATA.quizBank
    : DATA.quizBank.filter(q => q.cat === catId);

  if (pool.length === 0) { showToast('No questions for that category yet!'); return; }

  // Shuffle and slice
  pool = [...pool].sort(() => Math.random() - 0.5).slice(0, Math.min(count, pool.length));
  STATE.quiz.questions = pool;
  STATE.quiz.current = 0;
  STATE.quiz.score = 0;
  STATE.quiz.answered = false;
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const { questions, current } = STATE.quiz;
  const total = questions.length;
  const q = questions[current];
  const pct = ((current) / total) * 100;

  $('quizContainer').innerHTML = `
    <div class="quiz-body">
      <div class="quiz-progress-bar-wrap">
        <div class="quiz-progress-fill" style="width:${pct}%"></div>
      </div>
      <div class="quiz-question-num">Question ${current + 1} of ${total}</div>
      <p class="quiz-question-text">${q.q}</p>
      <div class="quiz-options" id="quizOptions">
        ${q.options.map((opt, i) => `
          <button class="quiz-option" data-idx="${i}">${opt}</button>
        `).join('')}
      </div>
      <div id="quizExplanation" class="quiz-explanation" style="display:none"></div>
      <div style="text-align:center;margin-top:8px">
        <button class="btn btn-primary" id="quizNextBtn" style="display:none">
          ${current + 1 < total ? 'Next Question →' : 'See Results ✦'}
        </button>
      </div>
    </div>
  `;

  qsa('.quiz-option').forEach(btn => {
    btn.addEventListener('click', () => answerQuestion(+btn.dataset.idx, q));
  });
}

function answerQuestion(selected, q) {
  if (STATE.quiz.answered) return;
  STATE.quiz.answered = true;

  const isCorrect = selected === q.correct;
  if (isCorrect) STATE.quiz.score++;

  qsa('.quiz-option').forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.correct) btn.classList.add('correct');
    if (i === selected && !isCorrect) btn.classList.add('wrong');
  });

  const exp = $('quizExplanation');
  exp.style.display = 'block';
  exp.textContent = q.exp;

  $('quizNextBtn').style.display = 'inline-block';
  $('quizNextBtn').addEventListener('click', () => {
    STATE.quiz.current++;
    STATE.quiz.answered = false;
    if (STATE.quiz.current < STATE.quiz.questions.length) {
      renderQuizQuestion();
    } else {
      renderQuizResults();
    }
  });
}

function renderQuizResults() {
  const { score, questions } = STATE.quiz;
  const total = questions.length;
  const pct = Math.round((score / total) * 100);
  const circumference = 2 * Math.PI * 54; // r=54
  const dash = (pct / 100) * circumference;

  let message, color;
  if (pct >= 80) { message = 'Outstanding! You are a true guardian of Assamese heritage.'; color = 'var(--bihu-green)'; }
  else if (pct >= 60) { message = 'Well done! You have a strong knowledge of Assam\'s heritage.'; color = 'var(--gold)'; }
  else if (pct >= 40) { message = 'Good effort! Keep exploring our courses to learn more.'; color = 'var(--terracotta)'; }
  else { message = 'Keep learning! Assam\'s heritage is deep and rewarding.'; color = 'var(--silk-red)'; }

  $('quizContainer').innerHTML = `
    <div class="quiz-results">
      <div class="quiz-score-ring">
        <svg viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="54" fill="none" stroke="var(--bg-card)" stroke-width="10"/>
          <circle cx="60" cy="60" r="54" fill="none" stroke="${color}" stroke-width="10"
            stroke-dasharray="${dash} ${circumference}" stroke-linecap="round"
            style="transition:stroke-dasharray 1s ease"/>
        </svg>
        <div>
          <div class="quiz-score-num">${pct}%</div>
          <div class="quiz-score-label">${score}/${total}</div>
        </div>
      </div>
      <h2 class="quiz-title" style="font-size:1.4rem;margin-bottom:12px">Quiz Complete!</h2>
      <p class="quiz-desc" style="color:${color};margin-bottom:32px">${message}</p>
      <div style="display:flex;gap:16px;justify-content:center;flex-wrap:wrap">
        <button class="btn btn-primary" id="retryQuizBtn">Try Again ↺</button>
        <button class="btn btn-ghost" data-goto="courses">Explore Courses</button>
      </div>
    </div>
  `;

  $('retryQuizBtn').addEventListener('click', renderQuiz);
}

/* ================================================================
   ABOUT & TIMELINE
   ================================================================ */
function renderAbout() {
  const tl = $('timeline');
  tl.innerHTML = DATA.timeline.map((item, i) => `
    <div class="timeline-item" style="animation-delay:${i * 80}ms">
      <div class="timeline-dot"></div>
      <div class="timeline-year">${item.year}</div>
      <div class="timeline-event-title">${item.title}</div>
      <div class="timeline-event-desc">${item.desc}</div>
    </div>
  `).join('');
}

/* ================================================================
   SCROLL PROGRESS
   ================================================================ */
function initScrollProgress() {
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const max = document.body.scrollHeight - window.innerHeight;
    if (STATE.currentSection !== 'lesson') {
      setProgress(max > 0 ? (scrolled / max) * 100 : 0);
    }
  }, { passive: true });
}

/* ================================================================
   INIT
   ================================================================ */
function init() {
  initTicker();
  renderHome();
  renderCourses();
  renderGallery();
  renderQuiz();
  renderAbout();
  setupNav();
  initScrollProgress();

  // Animate hero title on load
  qsa('.title-line').forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `opacity 0.7s ${i * 0.2}s ease, transform 0.7s ${i * 0.2}s ease`;
    requestAnimationFrame(() => {
      setTimeout(() => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, 100 + i * 200);
    });
  });

  console.log('%c✦ Xoriyoh — Assam Heritage ✦', 'color:#c8960a;font-family:serif;font-size:18px;font-weight:bold');
  console.log('%cজয় আই অসম — Glory to Mother Assam', 'color:#7a5a10;font-family:serif;font-size:12px');
}

document.addEventListener('DOMContentLoaded', init);
