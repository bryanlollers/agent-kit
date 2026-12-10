export function readNote(request, notes) {
  const note = notes.find(item => item.id === request.id);
  return note ? { status: 200, body: note } : { status: 404 };
}
