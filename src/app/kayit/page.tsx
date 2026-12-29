import { redirect } from "next/navigation";

export default function KayitRedirect() {
  redirect("/hesap?tab=register");
}
