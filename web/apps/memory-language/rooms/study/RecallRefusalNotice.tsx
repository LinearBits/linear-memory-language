import { useMemoryRoomStudyActivity } from './MemoryRoomStudyContext';

/** The server refused the room's recall rating (its daily cap on new review cards). */
export function RecallRefusalNotice() {
  const { recallRefusal } = useMemoryRoomStudyActivity();
  if (!recallRefusal) return null;
  return (
    <p className="mroom-rail__recall-refused" role="alert">
      Your rating was not saved. {recallRefusal}
    </p>
  );
}
