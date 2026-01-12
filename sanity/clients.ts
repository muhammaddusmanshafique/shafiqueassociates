export const clients = {
  name: "Clients",
  title: "Clients Section",
  type: "document",
  fields: [
    {
      name: "image",
      title: "image",
      type: "array",
      of: [{ type: "image" }],
      options: {
        hotspot: true,
      },
    },
  ],
};
