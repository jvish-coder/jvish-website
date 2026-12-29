import { defineField, defineType } from "sanity";

export const serviceType = defineType({
  name: "service",
  title: "Service",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title" },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "tagline", title: "Tagline", type: "string" }),
    defineField({ name: "description", title: "Description", type: "text", rows: 4 }),
    defineField({
      name: "deliverables",
      title: "Deliverables",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "iconKey",
      title: "Icon key",
      type: "string",
      options: {
        list: [
          { title: "Mall", value: "mall" },
          { title: "Sports", value: "sports" },
          { title: "Launch", value: "launch" },
          { title: "Corporate", value: "corporate" },
        ],
      },
    }),
    defineField({ name: "sortOrder", title: "Sort order", type: "number" }),
  ],
});
