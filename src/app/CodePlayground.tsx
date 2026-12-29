import type { CSSProperties, ComponentProps } from "react";
import { LiveProvider, LiveEditor, LivePreview, LiveError } from "react-live";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { Input } from "../components/Input";
import { Switch } from "../components/Switch";
import {
  MacWindow,
  MacBar,
  MacDot,
  MacTitle,
  EditorSplit,
  CodePane,
  PreviewPane,
  PreviewTag,
  LiveErrorBar,
} from "./App.styles";

const scope = { Button, Badge, Input, Switch };

const INITIAL_CODE = `// go ahead and play with it!
<div style={{ display: "grid", gap: 14, maxWidth: 260 }}>
  <Button variant="primary">Ship it</Button>
  <Button variant="danger">Delete</Button>
  <div style={{ display: "flex", gap: 8 }}>
    <Badge variant="success">shipped</Badge>
    <Badge variant="warning">beta</Badge>
  </div>
  <Input placeholder="you@example.com" />
  <Switch label="Live preview" defaultChecked />
</div>`;

const editorStyle: CSSProperties = {
  fontFamily: 'ui-monospace, "SF Mono", Menlo, Consolas, monospace',
  fontSize: 13,
  lineHeight: 1.6,
};

const codeTheme = {
  plain: { color: "#d6deeb", backgroundColor: "#011627" },
  styles: [
    { types: ["comment"], style: { color: "#637777", fontStyle: "italic" } },
    { types: ["string", "attr-value"], style: { color: "#addb67" } },
    { types: ["keyword", "boolean"], style: { color: "#c792ea" } },
    { types: ["tag", "punctuation", "operator"], style: { color: "#7fdbca" } },
    { types: ["function", "attr-name"], style: { color: "#82aaff" } },
    { types: ["number"], style: { color: "#f78c6c" } },
  ],
};

export function CodePlayground() {
  return (
    <LiveProvider
      code={INITIAL_CODE}
      scope={scope}
      theme={codeTheme as ComponentProps<typeof LiveProvider>["theme"]}
    >
      <MacWindow>
        <MacBar>
          <MacDot $color="#ff5f57" />
          <MacDot $color="#febc2e" />
          <MacDot $color="#28c840" />
          <MacTitle>App.tsx — blunt-ui</MacTitle>
        </MacBar>
        <EditorSplit>
          <CodePane>
            <LiveEditor style={editorStyle} />
          </CodePane>
          <PreviewPane>
            <PreviewTag>live</PreviewTag>
            <LivePreview />
            <LiveErrorBar>
              <LiveError />
            </LiveErrorBar>
          </PreviewPane>
        </EditorSplit>
      </MacWindow>
    </LiveProvider>
  );
}
