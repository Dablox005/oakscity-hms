import { signUpHandler } from "next-auth-sanity";

import { sanityClientWrite } from "@/libs/sanity";

export const POST = signUpHandler(sanityClientWrite as any);