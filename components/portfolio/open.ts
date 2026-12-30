/** Opens the full notes of one project, from anywhere on the page. */
export const openNotes = (slug: string) => (document.getElementById(`notes-${slug}`) as HTMLDialogElement | null)?.showModal();
