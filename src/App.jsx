import { useState } from "react";
import GuestInfo from "./Guest";
import GuestList from "./GuestList";
import "./index.css";

export default function App() {
  const [guestId, setGuestId] = useState(null);
  return (
    <main>
      {guestId ? (
        <GuestInfo guestId={guestId} setGuestId={setGuestId} />
      ) : (
        <GuestList setGuestId={setGuestId} />
      )}
    </main>
  );
}
