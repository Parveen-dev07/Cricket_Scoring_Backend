import Joi from "joi";

export const registerSchema = Joi.object({
  first_name: Joi.string().min(2).required().messages({
    "string.empty": "First name is required",
    "string.min": "First name must be at least 2 characters",
    "string.max": "First name cannot exceed 30 characters",
  }),

  last_name: Joi.string().min(2).max(30).required().messages({
    "string.empty": "Last name is required",
    "string.min": "Last name must be at least 2 characters",
    "string.max": "Last name cannot exceed 30 characters",  
  }),
  mobile: Joi.string()
    .pattern(/^\+\d{10,15}$/)
    .required()
    .messages({
      "string.empty": "Mobile number is required",
      "string.pattern.base":
        "Mobile number must include country code, e.g., +911234567890",
    }),
  role: Joi.string().valid("user", "vendor", "admin").default("user"),

  password: Joi.string()
    .min(6) // minimum 6 characters
    .max(20) // maximum 20 characters
    .required() // password is required
    .messages({
      "string.empty": "Password is required",
      "string.min": "Password must be at least 6 characters",
      "string.max": "Password cannot exceed 20 characters",
    }),
  Player_role: Joi.string()
    .valid("batsman", "bowler", "allRounder", "wicketKeeper", "captain")
    .required()
    .messages({
      "any.required": "Player role is required",
      "any.empty": "Please enter your role",
      
      "any.only":
        "Invalid role selected. Valid roles are batsman, bowler, allRounder, wicketKeeper, captain",
    }),
  jersey_number: Joi.string().optional(),
  // Player_role: Player_role,
});



export const TeamSchemaValid = Joi.object({
  team_name: Joi.string().required().messages({
    "string.required": "Team name is required",
    "string.empty": "Please enter team name",
  }),
  players:Joi.array().items(Joi.string().required()).length(11).messages({
    "array length":"A team should be contain 11 player"
  })
 
});


