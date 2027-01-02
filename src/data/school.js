export const image = (name) => `${import.meta.env.BASE_URL}images/${name}`;

export const navLinks = [
  ["home", "Home"],
  ["about", "About"],
  ["classes", "Classes"],
  ["admission", "Admissions"],
  ["faculty", "Faculty"],
  ["life", "School Life"],
  ["facilities", "Facilities"],
  ["contact", "Contact"],
];
export const slides = [
  {
    image: "carousal-image1.jpg",
    alt: "Students",
    title: "Welcome to Government School for Girls",
    description:
      "Empowering the next generation with education and excellence.",
    action: "Explore Admissions",
    href: "#admission",
  },
  {
    image: "carousal-image2.jpg",
    alt: "Quality education",
    title: "Quality Education",
    description:
      "Nurturing confidence, discipline, and lifelong learning for every girl.",
    action: "Meet Our Teachers",
    href: "#faculty",
  },
  {
    image: "carousal-image3.jpg",
    alt: "Bright future",
    title: "Bright Future Begins Here",
    description:
      "Join a community that inspires growth, creativity, and confidence.",
    action: "Contact Us",
    href: "#contact",
  },
];

// Fictional sample profiles and qualifications for the portfolio design.
export const faculty = [
  {
    title: "Ms. Ayesha Khan",
    subtitle: "Mathematics",
    qualification: "M.Sc. Mathematics · B.Ed.",
    image: "math-teacher.png",
    description:
      "Helping students build confidence in numbers and problem-solving.",
  },
  {
    title: "Mrs. Sana Ali",
    subtitle: "English",
    qualification: "M.A. English · B.Ed.",
    image: "english-teacher.png",
    description: "Encouraging clear communication and a love of reading.",
  },
  {
    title: "Ms. Fatima Riaz",
    subtitle: "Science",
    qualification: "M.Sc. Science Education · B.Ed.",
    image: "science-teacher.png",
    description: "Making science engaging through questions and exploration.",
  },
  {
    title: "Ms. Areeba Iqbal",
    subtitle: "Urdu",
    qualification: "M.A. Urdu · B.Ed.",
    image: "faculty-portraits.png",
    portraitPosition: "0% 0%",
    description:
      "Supporting thoughtful expression through language and literature.",
  },
  {
    title: "Ms. Hina Malik",
    subtitle: "Computer Science",
    qualification: "BS Computer Science · B.Ed.",
    image: "faculty-portraits.png",
    portraitPosition: "50% 0%",
    description: "Introducing practical digital skills and creative thinking.",
  },
  {
    title: "Mrs. Rabia Ahmed",
    subtitle: "Social Studies",
    qualification: "M.A. Education · B.Ed.",
    image: "faculty-portraits.png",
    portraitPosition: "100% 0%",
    description:
      "Helping students understand their communities and the wider world.",
  },
];

export const subjects = [
  {
    title: "Mathematics",
    description:
      "Develop problem-solving skills, analytical thinking, and a strong foundation in numbers and logic.",
  },
  {
    title: "Science",
    description:
      "Explore the world of physics, chemistry, and biology with hands-on experiments and inquiry-based learning.",
  },
  {
    title: "English",
    description:
      "Enhance reading, writing, and communication skills while fostering creativity and critical thinking.",
  },
  {
    title: "Social Studies",
    description:
      "Learn about history, geography, and civic responsibilities to become informed and responsible citizens.",
  },
  {
    title: "Computer Science",
    description:
      "Introduction to coding, digital literacy, and technology skills essential for the modern world.",
  },
  {
    title: "Arts & Crafts",
    description:
      "Encouraging creativity and self-expression through drawing, painting, and various craft activities.",
  },
];

// Sample details for the website design; replace with verified school information.
export const contacts = [
  {
    title: "Email",
    icon: "mail",
    value: "gsg@gmail.com",
    href: "mailto:gsg@gmail.com",
  },
  {
    title: "Phone",
    icon: "phone",
    value: "0300 3030300",
    href: "tel:+923003030300",
  },
  {
    title: "Address",
    icon: "pin",
    value: "Model Town, Lahore, Punjab, Pakistan",
  },
];
