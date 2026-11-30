"use client";

import { useState } from "react";

export function DemoJoin({ tier }: { tier: string }) {
  const [shown, setShown] = useState(false);
  return (
    <div className="h4-join">
      <button type="button" className="h4-btn h4-btn-blue h4-btn-full" onClick={() => setShown(true)}>
        Join {tier} <small>(demo)</small>
      </button>
      {shown ? (
        <p className="h4-join-note" role="status">
          Demo only. Sign-up and payments open later; nothing was charged and no account was created.
        </p>
      ) : null}
    </div>
  );
}
