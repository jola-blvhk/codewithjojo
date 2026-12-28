import { notFound } from "next/navigation";

export { metadata } from "../not-found";

// Sends unknown addresses to this language's not-found page
export default function UnknownPage() {
  notFound();
}
