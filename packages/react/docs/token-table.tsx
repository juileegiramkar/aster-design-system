import tokens from "@aster/tokens/tokens.json";

const cell = { padding: "8px 12px", textAlign: "left", verticalAlign: "top" } as const;

function Swatch({ theme, name }: { theme: "light" | "dark"; name: string }) {
  const value = tokens[theme].find((token) => token.name === name)?.value;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 8, whiteSpace: "nowrap" }}>
      <span
        style={{ width: 24, height: 24, borderRadius: 6, border: "1px solid #79768a", background: value }}
      />
      <code>{value}</code>
    </span>
  );
}

export function ColorTable() {
  return (
    <table>
      <thead>
        <tr>
          {["Token", "Light", "Dark", "Use"].map((title) => (
            <th key={title} scope="col" style={cell}>
              {title}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {tokens.light
          .filter((token) => token.type === "color")
          .map((token) => (
            <tr key={token.name}>
              <th scope="row" style={cell}>
                <code>--aster-{token.name}</code>
              </th>
              <td style={cell}>
                <Swatch theme="light" name={token.name} />
              </td>
              <td style={cell}>
                <Swatch theme="dark" name={token.name} />
              </td>
              <td style={cell}>{token.description}</td>
            </tr>
          ))}
      </tbody>
    </table>
  );
}

export function BaseTable({ prefix }: { prefix: string }) {
  return (
    <table>
      <thead>
        <tr>
          {["Token", "Value", "Use"].map((title) => (
            <th key={title} scope="col" style={cell}>
              {title}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {tokens.base
          .filter((token) => token.name.startsWith(prefix))
          .map((token) => (
            <tr key={token.name}>
              <th scope="row" style={cell}>
                <code>--aster-{token.name}</code>
              </th>
              <td style={cell}>
                <code>{token.value}</code>
              </td>
              <td style={cell}>{"description" in token ? token.description : ""}</td>
            </tr>
          ))}
      </tbody>
    </table>
  );
}
