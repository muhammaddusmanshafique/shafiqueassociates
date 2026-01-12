import { defineType, type SchemaTypeDefinition } from "sanity";
import { blockContent } from "./blockContent";
import { ExperienceBanner } from "./experience";
import { about } from "./aboutUs";
import { serviceItems } from "./serviceItems";
import { blogTypes } from "./blogTypes";
import { blogWriter } from "./blogWriters";
import { blogs } from "./blogs";
import { TeamMembers } from "./teamItems";
import { Projects } from "./projects";
import { Faq } from "./faq";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    blockContent,
    ExperienceBanner,
    about,  
    serviceItems,
    Projects,
    TeamMembers,
    blogs,
    blogTypes,
    blogWriter,
    Faq
  ],
};
