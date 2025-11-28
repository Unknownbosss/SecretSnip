import { useState } from "react";
import LinkModal from "../components/LinkModal";
import CreateNoteSection from "../components/CreateNoteSection";

const CreateNotePage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-[90vh] bg-background font-sans text-foreground">
      <main className="pt-16">
        <CreateNoteSection
          onGenerate={() => {
            setIsModalOpen(true);
          }}
        />
      </main>

      <LinkModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)} // we will also clear the form
        link={"generatedLinkHere"}
      />
    </div>
  );
};

export default CreateNotePage;
