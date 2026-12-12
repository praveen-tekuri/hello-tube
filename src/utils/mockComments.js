const mockComments = [
  {
    id: "comment-1",
    author: "Alex Rivera",
    avatar: "https://i.pravatar.cc/150?img=12",
    text: "This is the first top-level comment.",
    likes: 24,
    timestamp: "2 hours ago",
    replies: [
      {
        id: "comment-1-1",
        author: "Maya Chen",
        avatar: "https://i.pravatar.cc/150?img=32",
        text: "This is a first-level reply.",
        likes: 8,
        timestamp: "1 hour ago",
        replies: [
          {
            id: "comment-1-1-1",
            author: "Jordan Lee",
            avatar: "https://i.pravatar.cc/150?img=15",
            text: "This is a second-level reply.",
            likes: 3,
            timestamp: "45 minutes ago",
            replies: [
              {
                id: "comment-1-1-1-1",
                author: "Sam Patel",
                avatar: "https://i.pravatar.cc/150?img=53",
                text: "This is a third-level reply.",
                likes: 1,
                timestamp: "30 minutes ago",
                replies: [],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "comment-2",
    author: "Taylor Morgan",
    avatar: "https://i.pravatar.cc/150?img=45",
    text: "This is the second top-level comment.",
    likes: 18,
    timestamp: "3 hours ago",
    replies: [
      {
        id: "comment-2-1",
        author: "Casey Kim",
        avatar: "https://i.pravatar.cc/150?img=26",
        text: "This is a first-level reply.",
        likes: 6,
        timestamp: "2 hours ago",
        replies: [
          {
            id: "comment-2-1-1",
            author: "Riley Singh",
            avatar: "https://i.pravatar.cc/150?img=47",
            text: "This is a second-level reply.",
            likes: 4,
            timestamp: "1 hour ago",
            replies: [
              {
                id: "comment-2-1-1-1",
                author: "Jamie Brooks",
                avatar: "https://i.pravatar.cc/150?img=49",
                text: "This is a third-level reply.",
                likes: 2,
                timestamp: "50 minutes ago",
                replies: [],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "comment-3",
    author: "Morgan Davis",
    avatar: "https://i.pravatar.cc/150?img=33",
    text: "This is the third top-level comment.",
    likes: 31,
    timestamp: "5 hours ago",
    replies: [
      {
        id: "comment-3-1",
        author: "Nora Wilson",
        avatar: "https://i.pravatar.cc/150?img=44",
        text: "This is a first-level reply.",
        likes: 10,
        timestamp: "4 hours ago",
        replies: [
          {
            id: "comment-3-1-1",
            author: "Ethan Brown",
            avatar: "https://i.pravatar.cc/150?img=11",
            text: "This is a second-level reply.",
            likes: 5,
            timestamp: "3 hours ago",
            replies: [
              {
                id: "comment-3-1-1-1",
                author: "Avery Martinez",
                avatar: "https://i.pravatar.cc/150?img=29",
                text: "This is a third-level reply.",
                likes: 2,
                timestamp: "2 hours ago",
                replies: [],
              },
            ],
          },
        ],
      },
    ],
  },
];

export default mockComments;
