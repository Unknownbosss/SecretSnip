import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  Home,
  PlusCircle,
  PlusIcon,
} from "lucide-react";
import { Link } from "react-router";

const ExpiredPage = () => {
  return (
    <section className="min-h-[90vh] flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full text-center"
      >
        <div className="w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center text-destructive mx-auto mb-6">
          <AlertTriangle className="w-10 h-10" />
        </div>

        <h2 className="text-2xl font-bold mb-3 text-destructive">
          Note Destroyed
        </h2>
        <p className="text-muted-foreground mb-8 leading-relaxed">
          This note has reached its view limit or expiration time and has been
          permanently deleted from our servers.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/">
            <button
              className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90 transition-colors h-10 px-8 text-base rounded-md group flex items-center justify-center cursor-pointer"
              data-testid="button-return-home"
            >
              <Home className="mr-2 w-4 h-4" />
              Return Home
            </button>
          </Link>
          <Link to="/create">
            <button className="w-full sm:w-auto   border [border-color:var(--button-outline)] shadow-xs active:shadow-none transition-colors h-10 px-8 text-base rounded-md group flex items-center justify-center cursor-pointer">
              <PlusIcon className="mr-2 w-4 h-4" />
              Create New Note
            </button>
          </Link>
        </div>
      </motion.div>
    </section>
  );
};

export default ExpiredPage;
