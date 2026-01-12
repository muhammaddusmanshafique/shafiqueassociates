export const TeamMembers = {
  name: "TeamMembers",
  title: "TeamMembers",
  type: "document",
  fields: [
    {
      name: "memberImage",
      title: "Project Images",
      type: "image",
    },
    {
      name: "memberName",
      title: "Member Name",
      type: "string",
      required: false,
    },
    {
      name: "position",
      title: "Position of Member",
      type: "string",
      required: false,
    },
  ],
};
