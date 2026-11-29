import { z } from "zod";
const courses = ["bca", "bba", "bcom"];
const studentSchema = z.object({
  name: z.string(),
  age: z.number(),
  courses: z.enum(courses),
});
const student = { name: "shravan", age: 20, courses: "bca" };
console.log(studentSchema.safeParse(student));

//false
const studentfalse = { name: "shravan", age: 20, courses: "bsc" };
console.log(studentSchema.safeParse(studentfalse));
