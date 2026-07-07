import axios from "axios";
import { useState, useEffect } from "react";
import "./index.css";

export default function GuestInfo({ guestId, setGuestId }) {
  const [guest, setGuest] = useState(null);
  useEffect(() => {
    const fetchGuest = async () => {
      const data = await axios.get(
        "https://fsa-crud-2aa9294fe819.herokuapp.com/api/2605-FTB-ET-WEB-FT/guests/" +
          guestId,
      );
      console.log(data);
      setGuest(data.data.data);
    };
    fetchGuest();
  }, [guestId]);

  if (!guest) {
    return <p>Loading</p>;
  }
  console.log("guest: " + guest);
  return (
    <article>
      <h1>{guest.name}</h1>
      <address>
        {guest.email}: {guest.phone}
      </address>
      <p>{guest.job}</p>
      <p>{guest.bio}</p>
      <button onClick={() => setGuestId(null)}>Back</button>
    </article>
  );
}
