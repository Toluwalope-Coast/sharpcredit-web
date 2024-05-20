// // pages/api/register.ts

// import type { NextApiRequest, NextApiResponse } from "next";
// import { signUpAuth } from "@/app/action/auth"; // Adjust the path as needed
// import { SignupFormSchema } from "@/lib/zodDefinition";
// import { zodResolver } from "@hookform/resolvers/zod";

// const registerHandler = async (req: NextApiRequest, res: NextApiResponse) => {
//   if (req.method !== "POST") {
//     return res.status(405).json({ message: "Method not allowed" });
//   }

//   const formData = new FormData();
//   Object.entries(req.body).forEach(([key, value]) => {
//     formData.append(key, value as string);
//   });

//   const result = await signUpAuth(formData);

//   if (result.errors) {
//     return res.status(400).json({ errors: result.errors });
//   }

//   if (result.success) {
//     return res.status(200).json({ message: "User created successfully" });
//   }

//   return res
//     .status(500)
//     .json({ message: result.message || "An unexpected error occurred" });
// };

// export const config = {
//   api: {
//     bodyParser: {
//       sizeLimit: "1mb", // Adjust the limit as needed
//     },
//   },
// };

// export default registerHandler;
