import type { User } from "@/features/profile/types/user";

export const USER: User = {
  firstName: "Rotonda",
  lastName: "Mulelu",
  displayName: "Rotonda",
  username: "mulelur",
  gender: "male",
  pronouns: "he/him",
  bio: "Software engineer building secure, scalable products for the web and cloud.",
  flipSentences: [
    "Creating with code. Small details matter.",
    "DevSecOps & Backend Engineer",
    "Founder of Weblinnk & StoreUp",
  ],
  address: "Lonehill, Johannesburg, South Africa",
  phoneNumber: "KzI3NzEyMDUxMzUz", // E.164 format, base64 encoded (https://t.io.vn/base64-string-converter)
  email: "cm90b25kd2FtdWxlbHVAZ21haWwuY29t", // base64 encoded
  website: "https://rotonda-bice.vercel.app",
  jobTitle: "Software Engineer",
  jobs: [
    {
      title: "DevSecOps / Backend Engineer",
      company: "Port443",
      website: "https://port443.co.za",
    },
    {
      title: "Founder & Director",
      company: "Weblinnk",
      website: "https://storeup.co.za",
    },
  ],
  about: `
Hello, World! I am Rotonda, a Software Engineer from Johannesburg, South Africa, who loves turning ideas into secure, reliable and well-crafted software.

I have been building software since 2018, from freelance e-commerce and real-time web apps, to WebRTC softphones and cloud VoIP billing systems, to my current role at **Port443**, where I build Python and AWS data pipelines that integrate enterprise security platforms like Microsoft Defender, Qualys, CyberArk and Mimecast.

On the side I run **Weblinnk**, and I am building [StoreUp](https://storeup.co.za): an e-commerce platform that lets South African businesses open an online store in minutes, with Yoco card payments, The Courier Guy delivery and live order tracking, all self-hosted on a Docker, Caddy and Cloudflare stack I designed and operate.

I enjoy working across the whole stack (React, TypeScript, Node.js, Python, Rust) and care about the small details that make software feel fast and trustworthy.

Let's connect and build something great together!
  `,
  avatar: "/images/avatar.jpg",
  ogImage:
    "/og/simple?title=Rotonda%20Mulelu%20%E2%80%94%20Software%20Engineer",
  keywords: [
    "Rotonda Mulelu",
    "Software Engineer",
    "DevSecOps",
    "Backend Engineer",
    "Full Stack Developer",
    "React",
    "TypeScript",
    "Node.js",
    "Python",
    "AWS",
    "Johannesburg",
    "South Africa",
  ],
  dateCreated: "2023-10-20", // YYYY-MM-DD
};
