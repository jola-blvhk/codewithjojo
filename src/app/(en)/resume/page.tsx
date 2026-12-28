import { redirect } from "next/navigation";
import { RESUME_URL } from "@/lib/links";

export default function ResumePage() {
  redirect(RESUME_URL);
}
