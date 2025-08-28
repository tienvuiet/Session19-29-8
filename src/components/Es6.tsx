import { useEffect, useState } from "react";

export default function Es6() {
  const [key, setKey] = useState<string>("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      setKey(e.key); 
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div>
      <p >
        Phim nhan
      </p>
      <div>
        [{key}]
      </div>
    </div>
  );
}
