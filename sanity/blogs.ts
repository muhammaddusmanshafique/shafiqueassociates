export const blogs = {
  name: "blogs",
  title: "blogs",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Title",
      type: "string",
    },
    {
      name: "blogTitle",
      title: "Title of Blog",
      type: "string",
    },

    {
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "blogTitle",
        maxLength: 96,
      },
    },
    {
      name: "blogHeading",
      title: "Heading of Blog",
      type: "string",
    },
    {
      name: "category",
      title: "Category",
      type: "reference",
      to: [{ type: "blogTypes" }],
    },

    {
      name: "description",
      title: "Description",
      type: "blockContent",
    },
    {
      name: "blogWriter",
      title: "Writer of Blog",
      type: "array",
      of: [
        {
          type: "reference",
          to: [{ type: "blogWriter" }],
        },
      ],
    },
    {
      name: "image",
      title: "image",
      type: "array",
      of: [{ type: "image" }],
      options: {
        hotspot: true,
      },
    },
    {
      title: "Published At",
      name: "publishedAt",
      type: "datetime",
      options: {
        dateFormat: "YYYY-MM-DD",
        timeFormat: "HH:mm:ss",
        timeStep: 15,
        calendarTodayLabel: "Today",
      },
    },
  ],
};
