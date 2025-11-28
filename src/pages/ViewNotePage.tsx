import NoteDisplaySection from "../components/NoteDisplaySection";

const ViewNotePage = () => {
  // get id from params and fetch note data
  return (
    <div className="min-h-[90vh] bg-background font-sans text-foreground">
      <main className="pt-18">
        <NoteDisplaySection content={"mockContent"} remainingViews={1} />
      </main>
    </div>
  );
};

export default ViewNotePage;
