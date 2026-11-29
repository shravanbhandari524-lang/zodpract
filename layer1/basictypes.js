import { z } from "zod";
const courses = ["bca", "bba", "bcom"];
const studentSchema = z.object({
  name: z.string(),
  age: z.number(),
  courses: z.enum(courses),
  paidFees: z.boolean(),
  marks: z.array(z.number()),
  eligible: z.literal(true),
});
const student = {
  name: "shravan",
  age: 20,
  paidFees: true,
  courses: "bca",
  marks: [10, 0, 9],
  eligible: true,
};
console.log(studentSchema.safeParse(student));

//false
const studentfalse = {
  name: "shravan",
  age: 20,
  courses: "bca",
  paidFees: false,
  marks: [0, 0],
  eligible: true,
};
console.log(studentSchema.safeParse(studentfalse));
