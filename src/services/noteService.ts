import type { Note } from "../types/types";
import axiosInstance from "../api/axiosInstance";

export class NoteSeervie {
  static async createNote(note: Note): Promise<Note> {
    try {
      const response = await axiosInstance.post("/api/create", note);
      return response.data;
    } catch (error: any) {
      console.error("Error creating note:", error);
      // Provide more detailed error information
      if (error.response) {
        // Server responded with error status
        throw new Error(
          `Failed to create Note: ${error.response.status} - ${
            error.response.data?.message || error.response.statusText
          }`
        );
      } else if (error.request) {
        // Request was made but no response received (Network Error)
        const apiUrl = error.config?.baseURL || "unknown";
        throw new Error(
          `Network Error: Cannot connect to server at ${apiUrl}. Please check:\n`
        );
      } else {
        // Error setting up the request
        throw new Error(`Failed to create Note: ${error.message}`);
      }
    }
  }

  static async getNote(
    id: string
  ): Promise<{ content: string; remainingVisits: number }> {
    try {
      const response = await axiosInstance.get(`/api/${id}/`);

      return response.data;
    } catch (error: any) {
      console.error("Error fetching note:", error);
      // Provide more detailed error information
      if (error.response) {
        // Server responded with error status - preserve status code
        const customError: any = new Error(
          `Failed to fetch Note: ${error.response.status} - ${
            error.response.data?.message || error.response.statusText
          }`
        );
        customError.status = error.response.status;
        customError.response = error.response;
        throw customError;
      } else if (error.request) {
        // Request was made but no response received (Network Error)
        const apiUrl = error.config?.baseURL || "unknown";
        throw new Error(
          `Network Error: Cannot connect to server at ${apiUrl}. Please check:\n`
        );
      } else {
        // Error setting up the request
        throw new Error(`Failed to fetch Note: ${error.message}`);
      }
    }
  }
}
