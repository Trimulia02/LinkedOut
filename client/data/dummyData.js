export const demoAccounts = [
  {
    id: "user-1",
    name: "Maya Pratama",
    username: "mayapr",
    email: "maya@linkedout.dev",
    password: "linkedout123",
    initials: "MP",
    accent: "#0A66C2",
    bannerColor: "#D8EAFE",
    headline: "Product Designer at LinkedOut",
    location: "Jakarta, Indonesia",
    about:
      "Building social product flows that feel clearer, lighter, and easier to trust for first-time users.",
    canLogin: true,
  },
  {
    id: "user-2",
    name: "Raka Aditya",
    username: "rakadev",
    email: "raka@linkedout.dev",
    password: "123456",
    initials: "RA",
    accent: "#2563EB",
    bannerColor: "#DDEBFF",
    headline: "Backend Engineer focused on GraphQL and caching",
    location: "Bandung, Indonesia",
    about:
      "I like turning noisy APIs into smaller, calmer systems that mobile apps can depend on.",
    canLogin: true,
  },
  {
    id: "user-3",
    name: "Nabila Putri",
    username: "nabilahr",
    email: "nabila@linkedout.dev",
    password: "linkedout123",
    initials: "NP",
    accent: "#7C3AED",
    bannerColor: "#EFE5FF",
    headline: "Tech Recruiter helping early-career talent stand out",
    location: "Surabaya, Indonesia",
    about:
      "I help candidates tell clearer stories about their work, growth, and practical impact.",
    canLogin: false,
  },
  {
    id: "user-4",
    name: "Bima Saputra",
    username: "bimas",
    email: "bima@linkedout.dev",
    password: "linkedout123",
    initials: "BS",
    accent: "#047857",
    bannerColor: "#DCFCE7",
    headline: "React Native Engineer at Studi Mobile",
    location: "Yogyakarta, Indonesia",
    about:
      "Shipping mobile interfaces that feel polished on both Android and iOS without slowing the team down.",
    canLogin: false,
  },
  {
    id: "user-5",
    name: "Sinta Lestari",
    username: "sintapeople",
    email: "sinta@linkedout.dev",
    password: "linkedout123",
    initials: "SL",
    accent: "#EA580C",
    bannerColor: "#FFEDD5",
    headline: "People Partner for product and engineering teams",
    location: "Jakarta, Indonesia",
    about:
      "I care about healthy teams, practical feedback loops, and hiring experiences that respect candidates.",
    canLogin: false,
  },
];

export const demoFollows = [
  { id: "follow-1", followerId: "user-2", followingId: "user-1" },
  { id: "follow-2", followerId: "user-3", followingId: "user-1" },
  { id: "follow-3", followerId: "user-4", followingId: "user-1" },
  { id: "follow-4", followerId: "user-1", followingId: "user-2" },
  { id: "follow-5", followerId: "user-1", followingId: "user-3" },
  { id: "follow-6", followerId: "user-1", followingId: "user-4" },
  { id: "follow-7", followerId: "user-5", followingId: "user-2" },
  { id: "follow-8", followerId: "user-2", followingId: "user-4" },
  { id: "follow-9", followerId: "user-4", followingId: "user-2" },
  { id: "follow-10", followerId: "user-3", followingId: "user-5" },
];

export const demoPosts = [
  {
    id: "post-1",
    authorId: "user-1",
    content:
      "Just simplified a candidate onboarding flow from eight screens to three. Completion rate climbed, confusion dropped, and my PM finally sent a happy message instead of a bug list.",
    tags: ["product", "design", "ux"],
    imgUrl: "",
    comments: [
      {
        content: "That is a huge win for onboarding.",
        username: "rakadev",
        createdAt: "2026-05-07T09:20:00.000Z",
        updatedAt: "2026-05-07T09:20:00.000Z",
      },
    ],
    likes: [
      {
        username: "rakadev",
        createdAt: "2026-05-07T09:10:00.000Z",
        updatedAt: "2026-05-07T09:10:00.000Z",
      },
      {
        username: "nabilahr",
        createdAt: "2026-05-07T09:12:00.000Z",
        updatedAt: "2026-05-07T09:12:00.000Z",
      },
    ],
    createdAt: "2026-05-07T08:55:00.000Z",
    updatedAt: "2026-05-07T08:55:00.000Z",
  },
  {
    id: "post-2",
    authorId: "user-2",
    content:
      "Merged three chatty endpoints into one resolver today. The mobile feed now feels instant, the logs are quieter, and the coffee budget remains the only thing still scaling hard.",
    tags: ["graphql", "backend", "performance"],
    imgUrl: "",
    comments: [
      {
        content: "Clean resolvers always feel so good.",
        username: "mayapr",
        createdAt: "2026-05-07T11:35:00.000Z",
        updatedAt: "2026-05-07T11:35:00.000Z",
      },
      {
        content: "Nice, that should reduce mobile latency a lot.",
        username: "bimas",
        createdAt: "2026-05-07T11:42:00.000Z",
        updatedAt: "2026-05-07T11:42:00.000Z",
      },
    ],
    likes: [
      {
        username: "mayapr",
        createdAt: "2026-05-07T11:20:00.000Z",
        updatedAt: "2026-05-07T11:20:00.000Z",
      },
      {
        username: "sintapeople",
        createdAt: "2026-05-07T11:25:00.000Z",
        updatedAt: "2026-05-07T11:25:00.000Z",
      },
    ],
    createdAt: "2026-05-07T10:50:00.000Z",
    updatedAt: "2026-05-07T10:50:00.000Z",
  },
  {
    id: "post-3",
    authorId: "user-4",
    content:
      "A small React Native cleanup paid off today: one screen shell, one post card component, fewer repeated styles, and faster iteration for everyone touching the client.",
    tags: ["reactnative", "frontend"],
    imgUrl: "",
    comments: [
      {
        content: "Refactors like this always save more time than they cost.",
        username: "mayapr",
        createdAt: "2026-05-06T14:00:00.000Z",
        updatedAt: "2026-05-06T14:00:00.000Z",
      },
    ],
    likes: [
      {
        username: "rakadev",
        createdAt: "2026-05-06T13:40:00.000Z",
        updatedAt: "2026-05-06T13:40:00.000Z",
      },
    ],
    createdAt: "2026-05-06T13:20:00.000Z",
    updatedAt: "2026-05-06T13:20:00.000Z",
  },
  {
    id: "post-4",
    authorId: "user-3",
    content:
      "One thing junior candidates consistently undervalue is writing down impact clearly. The project matters, but the before and after matters even more.",
    tags: ["career", "hiring"],
    imgUrl: "",
    comments: [],
    likes: [
      {
        username: "mayapr",
        createdAt: "2026-05-05T07:30:00.000Z",
        updatedAt: "2026-05-05T07:30:00.000Z",
      },
      {
        username: "sintapeople",
        createdAt: "2026-05-05T07:31:00.000Z",
        updatedAt: "2026-05-05T07:31:00.000Z",
      },
    ],
    createdAt: "2026-05-05T07:20:00.000Z",
    updatedAt: "2026-05-05T07:20:00.000Z",
  },
];
