export const extractTicketKey = (text: string | null | undefined): string | null => {
  if (!text) return null;

  // Matches DN-12345 or DORA-123 or ANYTHINGLIKE-1234
  const regex = /([A-Z]+-\d+)/i;
  const match = text.match(regex);

  return match ? match[1].toUpperCase() : null;
};
