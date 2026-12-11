import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Badge, Button, Card, Input, Navigation, Section, Surface } from '../../packages/zaha-ui/src/index';

describe('Button', () => {
  it('invokes an action when activated and defaults to type button', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Open panel</Button>);
    const button = screen.getByRole('button', { name: 'Open panel' });
    expect(button).toHaveAttribute('type', 'button');
    await user.click(button);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('does not invoke an action when disabled', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button disabled onClick={onClick}>Unavailable</Button>);
    await user.click(screen.getByRole('button', { name: 'Unavailable' }));
    expect(onClick).not.toHaveBeenCalled();
  });

  it('renders navigation as a link and forwards its destination', () => {
    render(<Button href="/about" variant="outline">Learn more</Button>);
    const link = screen.getByRole('link', { name: 'Learn more' });
    expect(link).toHaveAttribute('href', '/about');
    expect(link).toHaveClass('zaha-button--outline');
  });

  it('supports keyboard activation', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Open panel</Button>);
    await user.tab();
    expect(screen.getByRole('button', { name: 'Open panel' })).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(onClick).toHaveBeenCalledOnce();
  });
});

describe('surfaces and labels', () => {
  it('forwards semantic elements and accessible labels', () => {
    render(<Section aria-label="Features"><Card as="article" tone="dark"><h2>Featured</h2><Badge>New</Badge></Card></Section>);
    expect(screen.getByRole('region', { name: 'Features' })).toBeInTheDocument();
    expect(screen.getByRole('article')).toHaveClass('zaha-card--dark');
    expect(screen.getByText('New')).toHaveClass('zaha-badge');
  });
});
describe('Input', () => {
  it('connects its label and help text and supports typing', async () => {
    const user = userEvent.setup();
    render(<Input label="Email address" type="email" description="We will send a reply." />);
    const input = screen.getByRole('textbox', { name: 'Email address' });
    expect(input).toHaveAccessibleDescription('We will send a reply.');
    await user.type(input, 'hello@example.com');
    expect(input).toHaveValue('hello@example.com');
  });

  it('reports errors and preserves external descriptions', () => {
    render(<><span id="external-help">Required for contact.</span><Input label="Email" aria-describedby="external-help" description="Use your email." error="Enter a valid email." /></>);
    const input = screen.getByRole('textbox', { name: 'Email' });
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('Required for contact. Use your email. Enter a valid email.');
  });

  it('keeps generated labels distinct and supports explicit IDs', () => {
    render(<><Input label="First name" /><Input label="Last name" /><Input id="email-field" label="Email" disabled /></>);
    expect(screen.getByRole('textbox', { name: 'First name' }).id).not.toBe(screen.getByRole('textbox', { name: 'Last name' }).id);
    expect(screen.getByLabelText('Email')).toHaveAttribute('id', 'email-field');
    expect(screen.getByLabelText('Email')).toBeDisabled();
  });
});
describe('Navigation', () => {
  it('exposes links and marks the current page', () => {
    render(<Navigation brand="Atelier" label="Example navigation" links={[{ label: 'Work', href: '/work', current: true }]} />);
    expect(screen.getByRole('link', { name: 'Atelier' })).toHaveAttribute('href', '/');
    const menu = screen.getByRole('navigation', { name: 'Example navigation' });
    expect(menu).toContainElement(screen.getByRole('link', { name: 'Work', current: 'page' }));
  });

  it('toggles the menu and returns focus when Escape is pressed', async () => {
    const user = userEvent.setup();
    render(<Navigation brand="Atelier" links={[{ label: 'About', href: '/about' }]} />);
    const toggle = screen.getByRole('button', { name: 'Menu' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await user.tab();
    await user.keyboard('{Escape}');
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(toggle).toHaveFocus();
  });
});
describe('Surface', () => {
  it('keeps interactive content outside its decorative layer', async () => {
    const user = userEvent.setup();
    const { container } = render(<Surface preset="flow"><a href="/about">Learn more</a></Surface>);
    const decoration = container.querySelector('.zaha-surface-shape');
    const link = screen.getByRole('link', { name: 'Learn more' });
    expect(decoration).toHaveAttribute('aria-hidden', 'true');
    expect(decoration).not.toContainElement(link);
    await user.tab();
    expect(link).toHaveFocus();
  });
});