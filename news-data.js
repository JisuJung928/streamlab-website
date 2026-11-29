// Shared source of truth for the lab's news feed, used by both News.dc.html
// (full timeline) and Index.dc.html (Recent News preview) — so the same
// item, with the same photo, shows up in both places automatically.
//
// Attach a photo by setting `photo` to the image's full path, extension
// included (e.g. 'assets/news_foo.jpg'). Items without a photo simply
// omit `photo`.
//
// Attach a link by setting `link` to a URL. When present, a link-preview
// card renders under the item with a live thumbnail of that page.

export const NEWS_ITEMS = [
  { date: '2026.12.01', title: '2026 H2 Undergraduate Researcher', excerpt: 'Ms. Yukyeong Kang and Ms. So Hyeong Kang joined the lab as undergraduate researchers. Welcome!' },
  { date: '2026.11.25', title: 'Invited seminar at Korea Institute of Energy Research', excerpt: 'Developing Reactive Machine Learning Potentials for Interfacial Chemistry: Model Selection, Data Acquisition, and Reaction Exploration' },
  { date: '2026.11.12', title: 'Invited seminar at the 2nd Workshop of Korea-Japan Joint Research Project', excerpt: 'Extending Atomistic Simulation in Time and Chemical Space with Machine Learning', photo: 'assets/news_unist.png' },
  { date: '2026.09.30', title: '2026 H2 Undergraduate Researcher', excerpt: 'Ms. Kyurin Park joined the lab as an undergraduate researcher. Welcome!' },
  { date: '2026.09.01', title: 'New chapter @ PKNU', excerpt: 'STREAM Lab has officially moved to PKNU. New home, same mission. We are excited for all the great work ahead.', photo: 'assets/hero-bg.jpg' },
  { date: '2026.08.18', title: 'First group photo @ KICET', excerpt: 'STREAM Lab members took the first group photo @ KICET', photo: 'assets/news_20260818.jpeg' },
  { date: '2026.07.01', title: '2026 H2 Research Trainee', excerpt: 'M.S. Jae Min Jeong and Mr. Jeonghu Mun joined the lab as a research trainee. Welcome!' },
  { date: '2026.04.26', title: 'MRS 2026 Spring Meeting', excerpt: 'Ph.D. Jisu Jung attended MRS 2026 Spring Meeting @ Hawaii and gave poster presentation', photo: 'assets/news_mrs2026.jpeg'},
  { date: '2026.03.19', title: 'Invited seminar at MSE of PNU', excerpt: 'AI-driven atomistic simulation: from property prediction to long-timescale behavior analysis — invited seminar at the Dept. of Materials Science and Engineering, Pusan National University', photo: 'assets/news_pnu.png'},
//  { date: '2026.03.02', title: '2026 Spring M.S. course student', excerpt: 'Mr. Hyeongeun Bak joined the lab as an M.S. student, affiliated with both KICET and UNIST. Welcome!' },
  { date: '2026.02.24', title: 'Seminar with Prof. Byungjo Kim (UNIST)', excerpt: 'Prof. Byungjo Kim presented a seminar titled "Leveraging Computational Science for Advanced Semiconductor Process Design" at KICET. Thanks!', photo: 'assets/news_byungjo.jpg' },
  { date: '2026.01.22', title: 'Invited presentation at 2026 Computational Material Science Winter Symposium', excerpt: 'Korean Institute of Metals and Materials, Pohang (Korea), Jan. 23\u201325', link: 'https://www.kim.or.kr/events/?part=01&c_id=139'},
  { date: '2026.01.16', title: '2026 Q1 Media Highlight', excerpt: 'Demonstration of immersion cooling equipment', link: 'https://www.news1.kr/industry/general-industry/6041784'},
  { date: '2026.01.05', title: '2026 H1 Research Trainee', excerpt: 'Mr. Hyeonseung Ahn (UNIST) joined the lab as a research trainee for six months. Welcome!' },
  { date: '2025.11.03', title: '2025 Q3 Research Intern', excerpt: 'M.S. Yeojin Kim joined the lab as a research intern for a year. Welcome!' },
  { date: '2025.07.01', title: '2025 Summer Co-op students', excerpt: 'Mr. Seongha Jo and Ms. Miryung Song joined the lab as a Co-op students for two months. Welcome!' },
  { date: '2025.03.04', title: 'Beginning', excerpt: 'Ph.D. Jisu Jung has been a researcher at KICET since 2025.', photo: 'assets/kicet_building.jpg' },
];

// Builds a live thumbnail URL for a link preview card (via a public
// screenshot service — no API key needed for light use). Falls back to a
// plain link row if the image fails to load (handled in the template).
export function linkThumbnailUrl(link) {
  return `https://api.microlink.io/?url=${encodeURIComponent(link)}&screenshot=true&meta=false&embed=screenshot.url`;
}

export function linkDomain(link) {
  try { return new URL(link).hostname.replace(/^www\./, ''); } catch (e) { return link; }
}
