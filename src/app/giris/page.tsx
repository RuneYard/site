import { redirect } from "next/navigation";

export default function GirisRedirect() {
  redirect("/hesap?tab=login");
}
