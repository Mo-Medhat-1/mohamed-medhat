import { Link } from "react-router-dom";
import { Home } from "lucide-react";

/**
 * NotFound 404 Page View.
 * Displayed when user enters an unregistered URL route.
 * 
 * @component
 */
const NotFound = () => (
  <div className="min-h-screen flex items-center justify-center bg-background pt-20 px-4">
    <div className="text-center max-w-md">
      <p className="font-display text-7xl font-bold text-primary">404</p>
      <h1 className="font-display text-2xl mt-4 mb-2">Page not found</h1>
      <p className="text-muted-foreground mb-6">The page you're looking for doesn't exist or has been moved.</p>
      <Link to="/" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold">
        <Home className="h-4 w-4" /> Back home
      </Link>
    </div>
  </div>
);

export default NotFound;
