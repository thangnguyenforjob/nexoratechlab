import Link from "next/link";
import { SearchButton } from "@/components/Search";

export default function NotFound() {
  return (
    <section className="wrap plain">
      <h1>
        That page <em>isn’t here.</em>
      </h1>
      <p className="lead">It may have moved. Search for the product, or start from the latest reviews.</p>
      <p className="acts">
        <Link className="btn" href="/reviews">
          Latest reviews
        </Link>
        <SearchButton className="btn line">Search</SearchButton>
      </p>
    </section>
  );
}
