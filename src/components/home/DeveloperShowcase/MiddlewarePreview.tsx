import { useEffect, useState } from 'react';

const code = `// protect_route.js

const { auth } = require("@devauth/express");

const app = express();

// Secure any route with one line
app.get("/api/dashboard", auth.protect(), (req, res) => {
  const { user, sessionId } = req;

  // Logs show full audit trail in DevAuth console
  res.json({
    status: "authorized",
    identity: user.sub,
    claims: user.permissions
  });
});

app.listen(3000, () => console.log("Running"));`;

export default function MiddlewarePreview() {
  const [displayed, setDisplayed] = useState('');

  useEffect(() => {
    let index = 0;

    const interval = setInterval(() => {
      setDisplayed(code.slice(0, index));
      index++;

      if (index > code.length) clearInterval(interval);
    }, 15);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className='rounded-[28px] border border-slate-800 bg-[#11131B] p-8'>
      <pre className='overflow-auto whitespace-pre-wrap font-mono text-[15px] leading-8 text-slate-300'>
        {displayed}
        <span className='animate-pulse text-cyan-400'>|</span>
      </pre>
    </div>
  );
}
