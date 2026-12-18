export default async () => {
  const flag = process.env.PUZZLE_FLAG;
  // Random bytes, hex; must match X-Puzzle-Key in netlify.toml.
  const key = "f63250d0cb5fe566e8d25cb7cd57907427fdf9328df31dd59b4927a4e5c295f217fb40311600ab6782a8d8cc23b0d4303ecd86ca979cbd3902b0272fda2dd54e";

  if (!flag) {
    return Response.json({ error: "server not configured" }, { status: 500 });
  }

  const flagBytes = Buffer.from(flag, "utf8");
  const keyBytes = Buffer.from(key, "hex");
  // A repeating key leaks plaintext structure; refuse instead of wrapping.
  if (flagBytes.length > keyBytes.length) {
    return Response.json({ error: "flag longer than key" }, { status: 500 });
  }
  const xored = Buffer.from(flagBytes.map((b, i) => b ^ keyBytes[i]));

  return Response.json({ cipher: xored.toString("base64") });
};
