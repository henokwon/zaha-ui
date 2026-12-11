import { Button, Card, Section, Badge, Input, Dialog, Navigation, Surface } from '@zaha-ui/react';

<Button onClick={(event) => event.currentTarget.focus()} variant="solid">Action</Button>;
<Button href="/about" target="_blank" variant="outline">Navigate</Button>;
<Card as="a" href="/about" tone="dark">Link card</Card>;
<Section aria-label="Features"><Badge>New</Badge></Section>;
// @ts-expect-error invalid variants must be rejected
<Button variant="sparkle">Action</Button>;
// @ts-expect-error href links do not accept a button-only disabled attribute
<Button href="/about" disabled>Navigate</Button>;
// @ts-expect-error article cards do not accept href
<Card as="article" href="/about">Card</Card>;
<Input label="Email" type="email" description="Private" />;
// @ts-expect-error inputs require an accessible label
<Input placeholder="Email" />;

<Dialog open={false} onOpenChange={(open) => console.log(open)} title="Details">Content</Dialog>;
// @ts-expect-error dialogs require an accessible title
<Dialog open={false} onOpenChange={() => {}}>Content</Dialog>;

<Navigation brand="Atelier" links={[{ label: 'Work', href: '/work' }]} />;
// @ts-expect-error navigation links need a destination
<Navigation brand="Atelier" links={[{ label: 'Work' }]} />;

<Surface preset="flow" aria-label="Featured"><a href="/about">Explore</a></Surface>;
// @ts-expect-error unsupported surface presets must be rejected
<Surface preset="unknown">Content</Surface>;