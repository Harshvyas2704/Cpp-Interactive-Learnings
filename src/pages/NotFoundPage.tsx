import { Link } from "react-router";

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-[70ch] py-16 text-center">
      <title>Not found</title>
      <h1 className="text-3xl font-bold">Page not found</h1>
      <p className="mt-3 text-muted">That topic doesn't exist. It may have been renamed in the plan.</p>
      <Link to="/" className="btn btn-primary mt-6">
        Go to the home page
      </Link>
    </div>
  );
}
