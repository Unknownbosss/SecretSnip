import { useState } from "react";
import LinkModal from "../components/LinkModal";
import CreateNoteSection from "../components/CreateNoteSection";
import { useCreateNote } from "../hooks/useNote";
import toast from "react-hot-toast";
import Loading from "../components/Loading";

const CreateNotePage = () => {
  const [noteContent, setNoteContent] = useState("");
  const [views, setViews] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [generatedLink, setGeneratedLink] = useState("");
  const createNote = useCreateNote();

  const generateLink = () => {
    const payload = { content: noteContent, maxVisits: views };

    createNote.mutate(payload, {
      onSuccess: (data) => {
        const link = window.location.origin + `/note/${data.link}`;
        setGeneratedLink(link);
        toast.success("Note created successfully!");
        setIsModalOpen(true);
      },
      onError: (error) => {
        toast.error(
          error.message || "Error creating Note. Check console for details."
        );
      },
    });
  };

  return (
    <div className="min-h-[90vh] bg-background font-sans text-foreground">
      {createNote.isPending && <Loading />}
      <main className="pt-16">
        <CreateNoteSection
          onGenerate={generateLink}
          noteContent={noteContent}
          setNoteContent={setNoteContent}
          setViews={setViews}
          views={views}
        />
      </main>

      <LinkModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setNoteContent("");
          setViews(1);
          setGeneratedLink("");
        }}
        link={generatedLink}
      />
    </div>
  );
};

export default CreateNotePage;
