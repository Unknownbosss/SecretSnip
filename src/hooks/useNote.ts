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
    retry: (failureCount, error: any) => {
      // Don't retry on 404 errors (note not found/expired)
      const status = error?.status;
      const errorMessage = error?.message || "";
      if (status === 404 || errorMessage.includes("404")) {
        return false;
      }
      // Retry up to 2 times for other errors
      return failureCount < 2;
    },
  });
};
