export type Project = {
  id: string;
  title: string;
  slug: string;
  description: string;
  thumbnail: string;
  gallery?: string[]; // Menambahkan properti gallery (opsional)
  tags: string[];
  category: "Web Development" | "Mobile Development" | "AI & Machine Learning" | "Data Engineering" | "Other";
  date: string;
  background: string;
  challenges: string;
  solution: string;
  links: {
    github?: string;
    demo?: string;
  };
};