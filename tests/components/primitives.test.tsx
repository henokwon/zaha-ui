import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Badge, Button, Card, Section } from '../../packages/zaha-ui/src/index';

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