export const demoAccounts = [
  {
    id: "user-1",
    name: "Maya Pratama",
    username: "mayapr",
    email: "maya@linkedout.dev",
    password: "linkedout123",
    initials: "MP",
    accent: "#0A66C2",
  },
  {
    id: "user-2",
    name: "Raka Aditya",
    username: "rakadev",
    email: "raka@linkedout.dev",
    password: "123456",
    initials: "RA",
    accent: "#2563EB",
  },
];

export const demoPosts = [
  {
    id: "post-1",
    authorId: "user-1",
    content:
      "Just simplified a candidate onboarding flow from eight screens to three. Completion rate climbed, confusion dropped, and my PM finally sent a happy message instead of a bug list.",
    tags: ["product", "design"],
    imgUrl: "",
    comments: [
      {
        content: "That is a huge win for onboarding.",
        username: "rakadev",
        createdAt: "2025-04-08T09:20:00.000Z",
        updatedAt: "2025-04-08T09:20:00.000Z",
      },
    ],
    likes: [
      {
        username: "rakadev",
        createdAt: "2025-04-08T09:10:00.000Z",
        updatedAt: "2025-04-08T09:10:00.000Z",
      },
    ],
    createdAt: "2025-04-08T08:55:00.000Z",
    updatedAt: "2025-04-08T08:55:00.000Z",
  },
  {
    id: "post-2",
    authorId: "user-2",
    content:
      "Merged three chatty endpoints into one resolver today. The mobile feed now feels instant, the logs are quieter, and the coffee budget remains the only thing still scaling hard.",
    tags: ["graphql", "backend"],
    imgUrl: "",
    comments: [
      {
        content: "Clean resolvers always feel so good.",
        username: "mayapr",
        createdAt: "2025-04-08T11:35:00.000Z",
        updatedAt: "2025-04-08T11:35:00.000Z",
      },
      {
        content: "Nice, that should reduce mobile latency a lot.",
        username: "mayapr",
        createdAt: "2025-04-08T11:42:00.000Z",
        updatedAt: "2025-04-08T11:42:00.000Z",
      },
    ],
    likes: [
      {
        username: "mayapr",
        createdAt: "2025-04-08T11:20:00.000Z",
        updatedAt: "2025-04-08T11:20:00.000Z",
      },
    ],
    createdAt: "2025-04-08T10:50:00.000Z",
    updatedAt: "2025-04-08T10:50:00.000Z",
  },
];
