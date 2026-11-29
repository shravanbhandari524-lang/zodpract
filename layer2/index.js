import { z } from "zod";
import { fromError } from "zod-validation-error";
const courses = ["bca", "bba", "bcom"];
const studentSchema = z.object({
  usn: z.string().includes("NNS"),
  name: z.string(),
  age: z.number(),
  courses: z.enum(courses),
  paidFees: z.boolean(),
  marks: z
    .array(z.number().min(35, "fail").max(100, "invalid marks").int())
    .length(4),
  eligible: z.literal(true),
});
const student = {
  usn: "NNS25BC090",
  name: "shravan",
  age: 20,
  paidFees: true,
  courses: "bca",
  marks: [100, 100, 90, 40],
  eligible: true,
};
console.log(studentSchema.safeParse(student));

//false
const studentfalse = {
  usn: "NN25bc090",
  name: "shravan",
  age: 20,
  courses: "bca",
  paidFees: false,
  marks: [100, 100, 100, 100],
  eligible: true,
};
const temp = studentSchema.safeParse(studentfalse);
if (!temp.success) {
  console.log(fromError(temp.error));
} else {
  console.log(studentSchema.parse(student));
}
