# Zaha UI component guide

Zaha's React components are early-stage primitives. Import the stylesheet once near the root of your application:

```jsx
import '@zaha-ui/react/styles.css';
import { Button, Card, Section, Badge, Input, Dialog, Navigation } from '@zaha-ui/react';
```

## Button

Use `Button` for an action. Pass `href` to render a link for navigation. Without `href`, the component renders a native button with `type="button"` by default; use `type="submit"` for form submission. Additional native attributes and event handlers are forwarded to the rendered element.

```jsx
<Button onClick={openPanel}>Open panel</Button>
<Button variant="outline" href="/about">Learn more</Button>
<Button size="small" type="submit">Save</Button>
```

`variant` supports `solid` (default) and `outline`; `size` supports `medium` (default) and `small`. Use `disabled` for buttons, not links. Ensure the link destination is meaningful and give icon-only buttons an accessible name.

## Card

A `Card` provides a visual surface. Its `as` prop controls the HTML element and defaults to `div`. Use `tone="dark"` for the dark surface; the default tone is `light`.

```jsx
<Card as="article" tone="dark">
  <h2>A considered space</h2>
  <p>Build expressive interfaces with reusable primitives.</p>
</Card>
```

## Section

`Section` constrains content width and centers it. It renders a `section` by default; use `as` to choose an appropriate semantic element. Add an accessible label or heading when the section needs one.

```jsx
<Section aria-labelledby="work-heading">
  <h2 id="work-heading">Selected work</h2>
</Section>
```

## Badge

Use `Badge` for a short label. It renders a `span` and forwards native attributes.

```jsx
<Badge>New release</Badge>
```

## Input

`Input` renders a labeled form field. The `label` prop is required. Use `description` for helper text and `error` for a validation message; both are associated with the input for assistive technology. The input is marked invalid when an error is present. Native input props and refs are supported.

```jsx
<Input label="Email" type="email" description="We will only use this to reply." />
<Input label="Name" error="Enter your name." />
```
## Dialog

`Dialog` is a controlled modal using the native HTML dialog element. Pass `open`, `onOpenChange`, and a descriptive `title`. Escape, the close button, and backdrop clicks request closure through `onOpenChange(false)`. Native modal behavior keeps focus within the dialog and returns focus when it closes. The optional `description` supplies additional context, and `closeLabel` customizes the close button's accessible name.

```jsx
const [open, setOpen] = useState(false);
<Button onClick={() => setOpen(true)}>Open dialog</Button>
<Dialog open={open} onOpenChange={setOpen} title="Details">
  <p>Dialog content</p>
</Dialog>
```

In Next.js, render the dialog in a client component. Manage `open` state in the parent and respond to `onOpenChange`.
## Navigation

`Navigation` provides a branded responsive navigation. Pass a text `brand` and an array of `links` with `label` and `href`; mark the active link with `current: true`. The optional `brandHref` defaults to `/`, `label` names the navigation landmark, and `action` accepts an optional action element. On smaller screens the menu button exposes its expanded state and Escape closes the menu and returns focus to the toggle.

```jsx
<Navigation brand="atelier" links={[{ label: 'Work', href: '/work' }]} />
```

In Next.js, the navigation is a client component. Links use standard HTML anchors.
## Theming and motion

Override the CSS custom properties defined in `packages/zaha-ui/src/styles.css` within a selector that wraps your components. For example:

```css
.my-theme {
  --zaha-ink: #1b2926;
  --zaha-surface: #fffef8;
  --zaha-accent: #c6ff5b;
  --zaha-radius: 1.6rem;
}
```

The button's hover motion is disabled for users who prefer reduced motion. Three.js is used by the showcase artwork and is not required by the core component package.
