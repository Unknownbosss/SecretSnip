import { useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import NoteDisplaySection from "../components/NoteDisplaySection";
import { useNoteDetails } from "../hooks/useNote";
import Loading from "../components/Loading";
import toast from "react-hot-toast";

const ViewNotePage = () => {
  const { id } = useParams<{ id: string }>();
  const { data: note, isLoading, error } = useNoteDetails(id);
  const navigate = useNavigate();

  useEffect(() => {
    if (error) {
      // Check if error has status property (from our custom error) or check message
      const status = (error as any).status;
      const errorMessage = error.message || "";
      if (status === 404 || errorMessage.includes("404")) {
        navigate("/expired");
        toast.error("Note not Found");
      }
    }
  }, [error, navigate]);

  if (isLoading) return <Loading />;

  if (!id) {
    return (
      <div className="min-h-[90vh] bg-background font-sans text-foreground flex items-center justify-center">
        <div className="text-center">
          <p className="text-foreground text-lg">Note ID not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[90vh] bg-background font-sans text-foreground">
      <main className="pt-18">
        {note && (
          <NoteDisplaySection
            content={note?.content}
            remainingViews={note?.remainingVisits}
          />
        )}
      </main>
    </div>
  );
};

export default ViewNotePage;
