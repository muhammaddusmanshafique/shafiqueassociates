export const serviceItems = {
  name: "ServicesItems",
  title: "Service Items",
  type: "document",
  fields: [
    {
      name: "CMSheading",
      title: "CMS Heading of Service",
      type: "string",
      required: false,
    },
    {
      name: "image",
      title: "Logo of Service",
      type: "image",
      required: false,
    },
    {
      name: "serviceName",
      title: "Name of Service",
      type: "string",
      required: false,
    },
    {
      name: "ServicDetails",
      title: "Details of Service",
      type: "string",
      required: false,
    },
    {
      "name": "textColor",
      "title": "Color of text",
      "type": "string",
      "options": {
        "list": [
          { "title": "White", "value": "text-white" },
          { "title": "Yellow", "value": "text-customYellow" }
         
        ]
      },
      "required": false
    },
    {
      "name": "bgColor",
      "title": "Color of Background",
      "type": "string",
      "options": {
        "list": [
          { "title": "White", "value": "bg-white" },
          { "title": "Yellow", "value": "bg-customYellow" }
          
        ]
      },
      "required": false
    },

  ]
}

