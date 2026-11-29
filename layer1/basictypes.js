import { z } from "zod";
const courses = ["bca", "bba", "bcom"];
const studentSchema = z.object({
  name: z.string(),
  age: z.number(),
  courses: z.enum(courses),
  marks: z.array(z.number()),
});
const student = { name: "shravan", age: 20, courses: "bca", marks: [10, 0, 9] };
console.log(studentSchema.safeParse(student));

//false
const studentfalse = {
  name: "shravan",
  age: 20,
  courses: "bca",
  marks: [0, 0],
};
console.log(studentSchema.safeParse(studentfalse));
