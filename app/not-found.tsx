import Link from "next/link";

const NotFound = () => {
  return (
    <div className="not-found">
      <h1>404 - Not Found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link href="/">Go back to Home</Link>
    </div>
  );
};
export default NotFound;
