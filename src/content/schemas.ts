import { z } from 'zod';
export const schemas = {
  pages: {
    home: z.object({
      "hero": z.object({
        "headline": z.string(),
        "subheading": z.string(),
        "cta": z.string(),
        "ctaLink": z.string()
      }),
      "services": z.object({
        "sectionLabel": z.string(),
        "heading": z.string(),
        "subheading": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "title": z.string(),
          "description": z.string(),
          "imageAlt": z.string()
        }))
      }),
      "stats": z.object({
        "items": z.array(z.object({
          "id": z.string(),
          "value": z.string(),
          "label": z.string()
        }))
      }),
      "gallery": z.object({
        "sectionLabel": z.string(),
        "heading": z.string(),
        "subheading": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "title": z.string(),
          "category": z.string(),
          "imageAlt": z.string()
        }))
      }),
      "testimonials": z.object({
        "sectionLabel": z.string(),
        "heading": z.string(),
        "subheading": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "name": z.string(),
          "location": z.string(),
          "rating": z.number(),
          "quote": z.string(),
          "avatarSlot": z.string()
        }))
      }),
      "cta": z.object({
        "heading": z.string(),
        "body": z.string(),
        "primaryCta": z.string(),
        "secondaryCta": z.string()
      })
    }),
    services: z.object({
      "meta": z.object({
        "title": z.string(),
        "description": z.string()
      }),
      "hero": z.object({
        "label": z.string(),
        "heading": z.string(),
        "subheading": z.string()
      }),
      "services": z.array(z.object({
        "id": z.string(),
        "title": z.string(),
        "tagline": z.string(),
        "description": z.string(),
        "features": z.array(z.string()),
        "imageAlt": z.string()
      })),
      "process": z.object({
        "label": z.string(),
        "heading": z.string(),
        "subheading": z.string(),
        "steps": z.array(z.object({
          "id": z.string(),
          "number": z.string(),
          "title": z.string(),
          "description": z.string()
        }))
      }),
      "cta": z.object({
        "heading": z.string(),
        "body": z.string(),
        "buttonLabel": z.string()
      })
    }),
    gallery: z.object({
      "meta": z.object({
        "title": z.string(),
        "description": z.string()
      }),
      "hero": z.object({
        "label": z.string(),
        "heading": z.string(),
        "subheading": z.string()
      }),
      "note": z.object({
        "heading": z.string(),
        "body": z.string()
      }),
      "categories": z.array(z.object({
        "id": z.string(),
        "label": z.string(),
        "projects": z.array(z.object({
          "id": z.string(),
          "title": z.string(),
          "location": z.string(),
          "description": z.string(),
          "beforeAlt": z.string(),
          "afterAlt": z.string()
        }))
      })),
      "cta": z.object({
        "heading": z.string(),
        "body": z.string(),
        "buttonLabel": z.string()
      })
    }),
    about: z.object({
      "meta": z.object({
        "title": z.string(),
        "description": z.string()
      }),
      "hero": z.object({
        "label": z.string(),
        "heading": z.string(),
        "subheading": z.string()
      }),
      "story": z.object({
        "label": z.string(),
        "heading": z.string(),
        "paragraphs": z.array(z.string())
      }),
      "values": z.object({
        "label": z.string(),
        "heading": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "title": z.string(),
          "description": z.string()
        }))
      }),
      "experience": z.object({
        "label": z.string(),
        "heading": z.string(),
        "subheading": z.string(),
        "stats": z.array(z.object({
          "id": z.string(),
          "value": z.string(),
          "label": z.string()
        }))
      }),
      "team": z.object({
        "label": z.string(),
        "heading": z.string(),
        "subheading": z.string(),
        "members": z.array(z.object({
          "id": z.string(),
          "name": z.string(),
          "role": z.string(),
          "bio": z.string()
        }))
      }),
      "cta": z.object({
        "heading": z.string(),
        "body": z.string(),
        "buttonLabel": z.string()
      })
    }),
    contact: z.object({
      "meta": z.object({
        "title": z.string(),
        "description": z.string()
      }),
      "hero": z.object({
        "label": z.string(),
        "heading": z.string(),
        "subheading": z.string()
      }),
      "details": z.object({
        "heading": z.string(),
        "phone": z.string(),
        "email": z.string(),
        "address": z.string(),
        "hours": z.array(z.object({
          "id": z.string(),
          "days": z.string(),
          "time": z.string()
        })),
        "serviceArea": z.string()
      }),
      "form": z.object({
        "heading": z.string(),
        "subheading": z.string(),
        "successMessage": z.string(),
        "errorMessage": z.string()
      })
    })
  }
};
export type Schemas = typeof schemas;