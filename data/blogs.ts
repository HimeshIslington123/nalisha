
export type BlogBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "quote"; text: string; author?: string }
  | { type: "list"; items: string[] }
  | { type: "image"; src: string; alt: string };

export type Blog = {
  slug: string;
  title: string;
  description: string;
  category: string;
  author: string;
  image: string;
  content: BlogBlock[];
};

export const blogs: Blog[] = [
    {
  slug: "nayabazar-yomari-fest-2083",
  title: "Nayabazar Yomari Fest 2083",
  description:
    "Discover Nayabazar Yomari Fest 2083, a cultural celebration bringing communities together to celebrate Yomari Punhi, Newa traditions and heritage.",
  category: "Events",
  author: "Na Lisah Team",
  image: "/yoamri.png",
  content: [
    {
      type: "paragraph",
      text: "Nayabazar Yomari Fest 2083 is a cultural celebration organised by Na Lisah Sanskritik Pucha in collaboration with Rising Star Nepal. Scheduled for 24 December 2026 on the occasion of Yomari Punhi, the festival aims to bring communities together to celebrate Newa culture, traditions and heritage. Taking place in Nayabazar, Kathmandu, the event creates an opportunity for people to come together and experience the richness of Newa cultural identity."
    },
    {
      type: "heading",
      text: "Celebrating the Tradition of Yomari Punhi"
    },
    {
      type: "paragraph",
      text: "Yomari Punhi is an important celebration in Newa culture, traditionally associated with the harvest season and the preparation of Yomari, a special delicacy made from rice flour and filled with sweet ingredients such as chaku and sesame seeds. The festival reflects the cultural importance of traditional food, family gatherings and community celebrations. It is an occasion that connects people with their cultural roots and brings traditional practices into everyday community life."
    },
    
    {
      type: "heading",
      text: "Bringing Communities Together"
    },
    {
      type: "paragraph",
      text: "The festival is planned to take place from 11:00 AM to 7:00 PM, welcoming visitors from different communities and backgrounds. With free admission and open access to the general public, Nayabazar Yomari Fest 2083 aims to create an inclusive environment where families, young people and cultural enthusiasts can participate in the celebration. The event is expected to welcome more than 20,000 physical attendees, reflecting its ambition to become a significant community gathering."
    },
    {
      type: "quote",
      text: "Culture becomes stronger when people come together to celebrate, participate and preserve their traditions.",
      author: "Na Lisah Team"
    },
    {
      type: "heading",
      text: "Taking Newa Culture Beyond the Community"
    },
    {
      type: "paragraph",
      text: "Beyond the physical event, Nayabazar Yomari Fest 2083 aims to create a wider digital presence. With a projected reach of more than 25 million views across digital platforms, the festival hopes to introduce Newa cultural traditions to audiences beyond Kathmandu. Digital platforms provide an opportunity to share cultural experiences, raise awareness and encourage more people to appreciate the richness of Newa heritage."
    },
    {
      type: "heading",
      text: "The Power of Collaboration"
    },
    {
      type: "paragraph",
      text: "The collaboration between Na Lisah Sanskritik Pucha and Rising Star Nepal represents a shared commitment to cultural celebration and community engagement. Through this partnership, the organisations aim to create an event that encourages participation, promotes cultural awareness and provides a platform for celebrating Newa traditions. Working together also highlights the importance of collaboration in organising meaningful cultural initiatives."
    },
    {
      type: "heading",
      text: "The Role of Young Generations"
    },
    {
      type: "paragraph",
      text: "Young people have an important role in preserving and promoting cultural heritage. Events like Nayabazar Yomari Fest provide opportunities for younger generations to connect with their traditions, learn about their cultural identity and become actively involved in community activities. By encouraging participation and cultural awareness, such initiatives help ensure that traditions continue to be appreciated by future generations."
    },
    {
      type: "heading",
      text: "Moving Forward Together"
    },
    {
      type: "paragraph",
      text: "Nayabazar Yomari Fest 2083 is more than a festival; it represents an opportunity to strengthen community connections, celebrate cultural identity and bring people closer through shared traditions. By creating a space for cultural participation and public engagement, the initiative aims to make Newa heritage accessible and meaningful to people of all generations."
    },
    {
      type: "paragraph",
      text: "At Na Lisah Sanskritik Pucha, we believe that preserving culture begins with participation. Through initiatives like Nayabazar Yomari Fest 2083, we hope to encourage people to celebrate their roots, support cultural activities and create lasting connections with their heritage. Together, we can keep our traditions alive and pass their beauty on to future generations."
    }
  ]
},
  {
    slug: "preserving-newa-culture",
    title: "Preserving Newa Culture for Future Generations",
    description:
      "Discover why preserving Newa culture, traditional music, festivals, rituals and ancestral knowledge matters for future generations.",
    category: "Heritage",
    author: "Na Lisah Team",
    image: "/blogs/newa-heritage.jpg",
    content: [
      {
        type: "paragraph",
        text: "Culture is more than the traditions we practise. It represents our identity, our history and the connection we share with the generations who came before us. Newa culture is a living heritage shaped by centuries of art, music, architecture, festivals, rituals and community life."
      },
      {
        type: "heading",
        text: "Understanding Our Cultural Heritage"
      },
      {
        type: "paragraph",
        text: "The Kathmandu Valley is home to a remarkable cultural tradition. From traditional Newa music and instruments to jatras, dance, architecture and religious celebrations, every practice carries stories and knowledge passed down through generations."
      },
      {
        type: "image",
        src: "/blogs/newa-festival.jpg",
        alt: "Traditional Newa cultural celebration"
      },
      {
        type: "heading",
        text: "The Importance of Traditional Music"
      },
      {
        type: "paragraph",
        text: "Traditional music plays an important role in Newa community life. Instruments such as Dhime, Bhusya and other traditional instruments are part of cultural performances, processions and celebrations. Learning these musical traditions helps younger generations understand the meaning behind the sounds and the occasions in which they are performed."
      },
      {
        type: "quote",
        text: "Our heritage is not simply something we inherit. It is something we have a responsibility to preserve.",
        author: "Na Lisah"
      },
      {
        type: "heading",
        text: "The Role of Young Generations"
      },
      {
        type: "paragraph",
        text: "Young people have an important role in keeping cultural traditions alive. Through participation, documentation, learning and community engagement, younger generations can create meaningful connections with their heritage while making cultural activities accessible to the future."
      },
      {
        type: "list",
        items: [
          "Learn traditional music, instruments and dance.",
          "Participate in local jatras and cultural celebrations.",
          "Document cultural practices and community stories.",
          "Share cultural knowledge with younger generations.",
          "Create opportunities for community collaboration."
        ]
      },
      {
        type: "heading",
        text: "Moving Forward Together"
      },
      {
        type: "paragraph",
        text: "Preserving culture requires collective effort. Families, cultural organisations, artists and young people all have a role to play. By creating opportunities to learn, perform and document our traditions, we can ensure that Newa heritage remains a meaningful part of everyday life."
      },
      {
        type: "paragraph",
        text: "At Na Lisah Sanskritik Pucha, we believe that culture becomes stronger when communities participate in it. Our journey is about connecting generations, celebrating our identity and creating opportunities for our heritage to continue moving forward."
      }
    ]
  },

  {
    slug: "the-beauty-of-newa-festivals",
    title: "The Beauty and Meaning of Newa Festivals",
    description:
      "Explore the traditions, community connections and cultural meanings behind Newa festivals and jatras.",
    category: "Festivals",
    author: "Na Lisah Team",
    image: "/blogs/newa-festival.jpg",
    content: [
      {
        type: "paragraph",
        text: "Newa festivals are an important expression of community identity, faith, art and tradition. They bring people together through music, processions, rituals and shared celebrations."
      },
      {
        type: "heading",
        text: "Festivals That Connect Communities"
      },
      {
        type: "paragraph",
        text: "Throughout the Kathmandu Valley, festivals and jatras create opportunities for communities to come together. These celebrations reflect local histories, beliefs and customs that have been maintained across generations."
      },
      {
        type: "quote",
        text: "A festival is not only a celebration. It is a connection between people, place and tradition.",
        author: "Na Lisah Team"
      },
      {
        type: "heading",
        text: "Keeping Traditions Alive"
      },
      {
        type: "paragraph",
        text: "Participation from younger generations is essential to the continuation of these celebrations. Learning the rituals, understanding their meanings and supporting community activities can help preserve their significance."
      }
    ]
  },

  {
    slug: "traditional-newa-music",
    title: "The Rhythm of Newa Traditional Music",
    description:
      "Learn about the importance of traditional Newa instruments, music and performances in cultural identity.",
    category: "Music",
    author: "Na Lisah Team",
    image: "/blogs/newa-music.jpg",
    content: [
      {
        type: "paragraph",
        text: "Music is one of the most recognisable expressions of Newa cultural heritage. Traditional rhythms accompany festivals, rituals, processions and community gatherings."
      },
      {
        type: "heading",
        text: "Instruments and Their Cultural Significance"
      },
      {
        type: "paragraph",
        text: "Traditional instruments are not simply musical objects. They represent knowledge, craftsmanship and practices passed between generations. Learning to play them also means learning about the cultural contexts in which they are used."
      },
      {
        type: "heading",
        text: "Passing the Rhythm Forward"
      },
      {
        type: "paragraph",
        text: "Encouraging young people to learn and perform traditional music creates opportunities for cultural exchange. It ensures that traditional sounds continue to be heard, appreciated and understood."
      }
    ]
  },
];

export function getBlogBySlug(slug: string) {
  return blogs.find((blog) => blog.slug === slug);
}

export function getRelatedBlogs(slug: string, limit = 3) {
  const currentBlog = getBlogBySlug(slug);

  return blogs
    .filter(
      (blog) =>
        blog.slug !== slug &&
        blog.category === currentBlog?.category
    )
    .concat(
      blogs.filter(
        (blog) =>
          blog.slug !== slug &&
          blog.category !== currentBlog?.category
      )
    )
    .slice(0, limit);
}
