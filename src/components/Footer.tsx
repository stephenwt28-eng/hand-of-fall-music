import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-ash">
      <div className="mx-auto max-w-5xl px-4 py-8 text-sm text-fog">
        <p>
          &copy; {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}
