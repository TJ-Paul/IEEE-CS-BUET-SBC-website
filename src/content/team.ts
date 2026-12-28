/** From the committee cards on the chapter's Facebook page, 13 September 2026. Confirm spellings with each person. */
export type Member = {
  name: string;
  role: string;
  /** Portrait photo, 4:5. Save it in /public/team and set e.g. "/team/chair.jpg". */
  photo?: string;
};

export const term = "2026–27";

export const officers: Member[] = [
  { name: "Sakif Naieb Raiyan", role: "Chairperson" },
  { name: "Mehedi Khan", role: "Vice-Chairperson, Technical" },
  { name: "Raihan Rashid", role: "Vice-Chairperson, Activity" },
  { name: "Tamzeed Mahfuz", role: "Vice-Chairperson, Strategy" },
  { name: "Rafsan Jani Bin Islam", role: "General Secretary" },
  { name: "Rawnak Mubtasim Rafid", role: "Assistant General Secretary, Technical" },
  { name: "Umme Habiba Lamia", role: "Assistant General Secretary, Activity" },
  { name: "Mohammad Ashfaq-Ur-Rahman", role: "Assistant General Secretary, Strategy" },
  { name: "Sadia Binte Sayed", role: "Treasurer" },
  { name: "Sheikh Iftikharun Nisa", role: "Assistant Treasurer" },
];

export const committees: { name: string; chair: string; coordinators?: string; executive?: string }[] = [
  { name: "Technical", chair: "Amit Saha", coordinators: "Shah Mohammad Abdul Mannan, Dipit Saha", executive: "K M Intisar Uddin" },
  { name: "Program", chair: "Aurchi Chowdhury", coordinators: "Zaki Rehnoom Unmona" },
  { name: "Organizing", chair: "Sadman Sakib", coordinators: "Md. Usha Khan", executive: "Junayed Ahmed Khan" },
  { name: "Outreach & Networking", chair: "Ibtida Bin Ahmed", executive: "Arijit Kundu" },
  { name: "Publication", chair: "Fariha Ifrat", executive: "Farzin Awsaf Zaman" },
  { name: "Graphics & Design", chair: "Mehedi Mim", coordinators: "Nabiha Tahseen", executive: "Adib Bin Iqbal" },
  { name: "Photography & Videography", chair: "Atika Tabassum Suchi", executive: "Sheikh Ibtesham Bhuban" },
];

export const members: { group: string; names: string[] }[] = [
  { group: "Executive members", names: ["Moshiur Rahman Anonda", "Arafat Rahman", "Gopal Roy", "Irham Dipra", "Mashruf Alam"] },
  { group: "Associate executive members", names: ["Solaiman Seyam", "Shuvodip Das", "Zannatun Nayeem Ohee"] },
  { group: "Affiliate members", names: ["Kazi Fahin Abraz Abir", "Zarif Mahir", "Turjjo Paul", "Nafis Iqbal", "Rafsan Rahman", "Sayeeb Rahman", "Shafnan Wasif", "Sumaiya Sultana Labiba", "Ramisa Musarrat Sujana", "Sadman Zaman", "Ahammad Shawki", "Fahim Muhtamim", "Farhan Anjum", "Fatin Nehal Zubaeer", "Jahin Hasan Sneha", "Lamia Buruz", "Mahdiat Tarannum", "Nusaiba Nehleen Bhuiyan", "Niloy Das", "Protik Roy", "Joyshree Mukharjee Joya", "Nawshin Jamin", "Rahat Mohashin Zarif", "Aditya Roy", "Fariha Forhad", "Khandoker Naeemul Haque", "Abu Ubida Wadi", "Sanonda Deb"] },
];

export const pastLeaders = [
  { term: "2025", chair: "Abid Hasan Khondaker", secretary: "Sakif Naieb Raiyan", treasurer: "Mostafa Rifat Tazwar" },
  { term: "2024", chair: "Shahriar Raj", secretary: "Abid Hasan Khondaker", treasurer: "Md Tanvir Hassan" },
  { term: "2023", chair: "Fabiha Tasneem", secretary: "Shahriar Raj", treasurer: "Riad Ahmed Anonto" },
  { term: "2022–23", chair: "Rasman Mubtasim Swargo", secretary: "Fabiha Tasneem", treasurer: "Tanjeem Azwad Zaman" },
  { term: "2021–22", chair: "Adiba Shaira", secretary: "Tasnim Rahman", treasurer: "Md. Hasibul Husain Hisham" },
  { term: "2019–20", chair: "Kazi Sajeed Mehrab", secretary: "Adiba Shaira", treasurer: "Tasnim Rahman" },
];
