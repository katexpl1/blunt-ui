import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { Input } from "../components/Input";
import { Select } from "../components/Select";
import { Switch } from "../components/Switch";
import { Link } from "../components/Link";
import { CodePlayground } from "./CodePlayground";
import { ACCENTS, SELECT_OPTIONS } from "./App.consts";
import {
  Canvas,
  Blob,
  Shell,
  Brandmark,
  Panel,
  Group,
  GroupLabel,
  Row,
  Fields,
  Footer,
  FooterLinks,
} from "./App.styles";
import {
  TopNav,
  LandingHero,
  LandingBig,
  LandingHint,
  BigSwatchRow,
  BigSwatch,
  ParallaxLayer,
  Grain,
  SectionRule,
} from "./Landing.styles";

const STORYBOOK = "https://blunt-ui-storybook.vercel.app";
const GITHUB = "https://github.com/katexpl1";
const NPM = "https://www.npmjs.com/package/blunt-ui";

interface Props {
  accentIndex: number;
  setAccentIndex: (index: number) => void;
}

export function Landing({ accentIndex, setAccentIndex }: Props) {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const frame = useRef(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        setMouse({
          x: (e.clientX / window.innerWidth - 0.5) * 2,
          y: (e.clientY / window.innerHeight - 0.5) * 2,
        });
      });
    };

    window.addEventListener("mousemove", onMove);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(frame.current);
    };
  }, []);

  const layer = (factor: number): CSSProperties => ({
    transform: `translate(${mouse.x * factor}px, ${mouse.y * factor}px)`,
  });

  return (
    <Canvas>
      <Grain />
      <ParallaxLayer style={layer(12)}>
        <Blob
          $top="-14%"
          $right="-8%"
          $size="460px"
          $shape="42% 58% 70% 30% / 45% 45% 55% 55%"
          $opacity={0.22}
          $dur="19s"
        />
      </ParallaxLayer>
      <ParallaxLayer style={layer(20)}>
        <Blob
          $bottom="2%"
          $left="-10%"
          $size="400px"
          $shape="63% 37% 38% 62% / 49% 53% 47% 51%"
          $opacity={0.16}
          $dur="23s"
        />
      </ParallaxLayer>
      <ParallaxLayer style={layer(8)}>
        <Blob
          $top="34%"
          $right="14%"
          $size="170px"
          $shape="50% 50% 33% 67% / 55% 42% 58% 45%"
          $opacity={0.2}
          $dur="13s"
        />
      </ParallaxLayer>

      <Shell>
        <TopNav>
          <Brandmark>blunt ui</Brandmark>
          <FooterLinks>
            <Link href={STORYBOOK} variant="subtle" external>
              Storybook
            </Link>
            <Link href={GITHUB} variant="subtle" external>
              GitHub
            </Link>
          </FooterLinks>
        </TopNav>

        <LandingHero>
          <LandingBig>blunt ui</LandingBig>
          <LandingHint>
            Everything here is live. Pick a colour and the whole page repaints.
            Type in the editor and it renders.
          </LandingHint>
          <BigSwatchRow>
            {ACCENTS.map((preset, index) => (
              <BigSwatch
                key={preset.name}
                type="button"
                $color={preset.accent}
                $active={index === accentIndex}
                onClick={() => setAccentIndex(index)}
                aria-label={`${preset.name} accent`}
                aria-pressed={index === accentIndex}
              />
            ))}
          </BigSwatchRow>
        </LandingHero>

        <CodePlayground />

        <SectionRule>every component, for real</SectionRule>
        <Panel>
          <Group>
            <GroupLabel>Buttons</GroupLabel>
            <Row>
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="danger">Delete</Button>
            </Row>
          </Group>
          <Group>
            <GroupLabel>Badges</GroupLabel>
            <Row>
              <Badge variant="primary">primary</Badge>
              <Badge variant="success">shipped</Badge>
              <Badge variant="warning">beta</Badge>
              <Badge variant="error">deprecated</Badge>
              <Badge variant="info">info</Badge>
            </Row>
          </Group>
          <Group>
            <GroupLabel>Form controls</GroupLabel>
            <Fields>
              <Input
                label="Email"
                type="email"
                placeholder="you@example.com"
                fullWidth
              />
              <Select
                options={SELECT_OPTIONS}
                defaultValue="button"
                aria-label="Pick a component"
                fullWidth
              />
            </Fields>
            <Row>
              <Switch label="Switch it" defaultChecked />
            </Row>
          </Group>
        </Panel>

        <Footer>
          <span>
            Built by{" "}
            <Link href={GITHUB} variant="subtle" external>
              Kasia Kubisiak
            </Link>
          </span>
          <FooterLinks>
            <Link href={STORYBOOK} variant="subtle" external>
              Storybook
            </Link>
            <Link href={NPM} variant="subtle" external>
              npm
            </Link>
          </FooterLinks>
        </Footer>
      </Shell>
    </Canvas>
  );
}
