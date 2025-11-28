import { AlertCircle } from "lucide-react";

const NotFoundPage = () => {
  return (
    <div className="min-h-[90vh] w-full flex items-center justify-center bg-background font-sans text-foreground ">
      <div className="w-full max-w-md mx-4 rounded-xl border bg-card text-card-foreground shadow">
        <div className="p-6 text-center">
          <div className="flex mb-4 gap-2">
            <AlertCircle className="h-8 w-8 text-red-500" />
            <h1 className="text-2xl font-bold tracking-tighter mb-6 text-balance text-muted-foreground">
              404 Page Not Found
            </h1>
          </div>

          <p className="mt-4 text-sm text-gray-600">
            We cannot find the page you're looking for. It might have been
            removed, had its name changed, or is temporarily unavailable.
          </p>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
