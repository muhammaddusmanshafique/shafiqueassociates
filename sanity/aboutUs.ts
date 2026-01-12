export const about = {
  name: "testimonials",
  title: "Testimonial ",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Title of the Page",
      type: "string",
      required: true,
    },
    {
      name: "customerName",
      title: "Customer Name ",
      type: "string",
     
    },
    {
      name: "description",
      title: "Description",
      type: "blockContent",
    },
    {
      name: "Stars",
      title: " Number of Stars",
      type: "number",

    },
    {
      name: "textColor",
      title: "Text Color ",
      type: "string",
     
    },
    {
      name: "bgColor",
      title: "Background Color ",
      type: "string",
     
    },
    {
      name: "image",
      title: "Image",
      type: "array",
      of: [{ type: "image" }],
      options: {
        hotspot: true,
      },
    },
  ],
};
