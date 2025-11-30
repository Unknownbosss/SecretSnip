import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { Note } from "../types/types";
import { NoteSeervie } from "../services/noteService";

//  Create Note
export const useCreateNote = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (newNote: Note) => NoteSeervie.createNote(newNote),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["note"] });
    },
  });
};

//  Get details of a single Note
export const useNoteDetails = (id: string | undefined) => {
  return useQuery({
    queryKey: ["noteDetail", id],
    queryFn: () => NoteSeervie.getNote(id!),
    enabled: !!id, // Only run query when id is available
    refetchOnWindowFocus: false,
  });
};
