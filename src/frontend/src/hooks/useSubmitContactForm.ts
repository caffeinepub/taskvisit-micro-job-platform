import { useMutation } from "@tanstack/react-query";

interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export function useSubmitContactForm() {
  return useMutation({
    mutationFn: async (_data: ContactFormData) => {
      // No contact form endpoint in the new backend
      await Promise.resolve();
    },
  });
}
