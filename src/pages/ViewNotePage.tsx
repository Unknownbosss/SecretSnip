import { useParams } from "react-router";
import NoteDisplaySection from "../components/NoteDisplaySection";
import { useNoteDetails } from "../hooks/useNote";
import Loading from "../components/Loading";

const ViewNotePage = () => {
  const { id } = useParams<{ id: string }>();
  const { data: note, isLoading, error } = useNoteDetails(id);

  if (isLoading) return <Loading />;

  if (error) {
    return (
      <div className="min-h-[90vh] bg-background font-sans text-foreground flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 text-lg">
            Error loading note: {error.message}
          </p>
        </div>
      </div>
    );
  }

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
