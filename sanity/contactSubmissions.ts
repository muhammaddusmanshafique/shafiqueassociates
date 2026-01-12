export const contactSubmissions = {
  name: "contactSubmissions",
  title: "Contact Submissions",
  type: "document",
  fields: [
    {
      name: "name",
      title: "Name",
      type: "string",
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "email",
      title: "Email",
      type: "string",
      validation: (Rule: any) => Rule.required().email(),
    },
    {
      name: "subject",
      title: "Subject",
      type: "string",
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "message",
      title: "Message",
      type: "text",
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "status",
      title: "Status",
      type: "string",
      options: {
        list: [
          { title: "New", value: "new" },
          { title: "Read", value: "read" },
          { title: "Replied", value: "replied" },
          { title: "Archived", value: "archived" },
        ],
        layout: "dropdown",
      },
      initialValue: "new",
    },
    {
      name: "replies",
      title: "Replies",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "message",
              title: "Reply Message",
              type: "text",
            },
            {
              name: "sentAt",
              title: "Sent At",
              type: "datetime",
              initialValue: () => new Date().toISOString(),
            },
            {
              name: "sentBy",
              title: "Sent By",
              type: "string",
            },
          ],
        },
      ],
    },
    {
      name: "submittedAt",
      title: "Submitted At",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    },
    {
      name: "readAt",
      title: "Read At",
      type: "datetime",
    },
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "subject",
      status: "status",
      submittedAt: "submittedAt",
    },
    prepare({ title, subtitle, status, submittedAt }: any) {
      const date = submittedAt ? new Date(submittedAt).toLocaleDateString() : "";
      return {
        title: `${title}${title && subtitle ? " - " : ""}${subtitle || ""}`,
        subtitle: `${status || "new"} • ${date}`,
      };
    },
  },
};
