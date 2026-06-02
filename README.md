# LinkedOut

> A professional networking mobile app — inspired by LinkedIn, built with GraphQL.

LinkedOut is a full-stack mobile application that lets users connect, share posts, comment, like, and follow each other in a professional network. It features a GraphQL API with Redis caching on the backend and a React Native client powered by Apollo Client.

---

## Tech Stack

### Client
| Technology | Role |
|---|---|
| React Native + Expo | Mobile app framework |
| Apollo Client v4 | GraphQL client & cache |
| React Navigation | Stack & bottom-tab navigation |
| Expo Secure Store | Secure JWT token storage |

### Server
| Technology | Role |
|---|---|
| Apollo Server v5 | GraphQL API server |
| MongoDB | Primary database |
| Redis (ioredis) | Post list caching layer |
| JSON Web Token | Authentication |
| bcryptjs | Password hashing |

---

## Features

- **Authentication** — Register and login with hashed passwords and JWT tokens
- **Feed** — Browse all posts with author info, likes, and comments
- **Create Post** — Write posts with optional image URL and tags
- **Post Detail** — View a single post, add a comment, or like it
- **Follow System** — Follow other users; view followers & following on profile
- **Search** — Search users by keyword
- **Profile** — View any user's profile with their follower/following count
- **Caching** — Post list is cached in Redis and invalidated on mutations

---

## Project Structure

```
LinkedOut/
├── client/                   # React Native (Expo) app
│   ├── screens/              # Login, Register, Home, Profile, Search, PostDetail, CreatedPost
│   ├── navigations/          # RootStack (auth guard) + MainTabs (bottom nav)
│   ├── components/           # PostCard, AppAvatar, LinkedOutBrand
│   ├── contexts/             # AuthContext (hydration + session state)
│   ├── config/               # Apollo Client setup with auth link
│   ├── constants/            # Theme colors, storage keys
│   └── utils/                # Secure storage helpers
│
└── server/                   # Node.js GraphQL API
    ├── schemas/              # GraphQL typeDefs + resolvers (user, post, follow)
    ├── models/               # MongoDB data access (users, posts, follow)
    ├── middleware/           # JWT auth middleware
    ├── helpers/              # JWT & bcrypt utilities
    └── config/               # MongoDB + Redis connection
```

---

## GraphQL API

### Queries
```graphql
getPosts: [Posts]
getPostById(id: ID!): Posts
getUserById(id: ID!): UserProfile       # includes followers & followings
getUserByUsername(username: String!): Users
searchUsers(keyword: String!): [Users]
getFollow: [Follow]
```

### Mutations
```graphql
register(name, username, email, password): Users
login(username, password): LoginResponse   # returns JWT token
createdPost(content, tags, imgUrl): Posts
commentPost(postId, content): Posts
likePost(postId): Posts
followUser(followingId): Follow
```

---

## Getting Started

### Prerequisites
- Node.js v18+
- MongoDB instance (local or Atlas)
- Redis instance (local or cloud)
- Expo CLI (`npm install -g expo-cli`)

### Server Setup

```bash
cd server
npm install
```

Create a `.env` file based on `.env-example`:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
PORT=4000
```

Start the server:

```bash
npm run dev
```

The GraphQL server will be running at `http://localhost:4000`.

### Client Setup

```bash
cd client
npm install
```

Update the Apollo Client URI in [client/config/apollo.js](client/config/apollo.js) to point to your running server:

```js
const httpLink = new HttpLink({
  uri: "http://localhost:4000/",
});
```

Start the Expo app:

```bash
# Start with Expo Go
npm start

# Or target a specific platform
npm run ios
npm run android

# Tunnel mode (for physical device testing)
npm run tunnel
```

---

## Authentication Flow

1. User registers with name, username, email, and password
2. Password is hashed with **bcryptjs** before storing in MongoDB
3. On login, a **JWT** is issued and stored securely via **Expo Secure Store**
4. Apollo Client attaches the token as a `Bearer` header on every request
5. Server middleware verifies the token and injects user into GraphQL context

---

## Caching Strategy

The `getPosts` query result is cached in **Redis** under the key `posts:all`.

- **Cache hit** → returns JSON directly from Redis (fast)
- **Cache miss** → queries MongoDB, stores result in Redis
- **Invalidation** → any mutation that changes posts (`createdPost`, `commentPost`, `likePost`) deletes the cache key so the next read is always fresh

---

## Screenshots

> Coming soon

---

## License

MIT
