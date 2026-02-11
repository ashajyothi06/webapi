const { z } = require("zod");

const updateProfileSchema = z.object({
  name: z.string().min(2).max(80).optional(),
  profile: z.object({
    bio: z.string().max(300).optional(),
    location: z.string().max(120).optional()
  }).optional()
});

module.exports = { updateProfileSchema };
