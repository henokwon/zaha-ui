import React, { type ComponentPropsWithoutRef, type ElementType, type ReactNode } from 'react';

const cx = (...values: Array<string | false | null | undefined>) => values.filter(Boolean).join(' ');

type ButtonBase = { children?: ReactNode; variant?: 'solid' | 'outline'; size?: 'small' | 'medium'; className?: string };
type NativeButton = ButtonBase & { href?: never } & Omit<ComponentPropsWithoutRef<'button'>, keyof ButtonBase | 'href' | 'size'>;
type LinkButton = ButtonBase & { href: string } & Omit<ComponentPropsWithoutRef<'a'>, keyof ButtonBase | 'href' | 'size'>;
export type ButtonProps = NativeButton | LinkButton;

/** An action button, or a navigation link when href is provided. */
export function Button(props: ButtonProps) {
  const { children, variant = 'solid', size = 'medium', className } = props;
  const classes = cx('zaha-button', `zaha-button--${variant}`, `zaha-button--${size}`, className);
  if (props.href !== undefined) {
    const { variant: _variant, size: _size, className: _className, children: _children, ...linkProps } = props;
    return <a {...linkProps} className={classes}>{children}</a>;
  }
  const { variant: _variant, size: _size, className: _className, children: _children, href: _href, type = 'button', ...buttonProps } = props;
  return <button {...buttonProps} type={type} className={classes}>{children}</button>;
}

type PolymorphicProps<E extends ElementType, P = object> = P & { as?: E; children?: ReactNode; className?: string } & Omit<ComponentPropsWithoutRef<E>, keyof P | 'as' | 'children' | 'className'>;
export type CardProps<E extends ElementType = 'div'> = PolymorphicProps<E, { tone?: 'light' | 'dark' }>;
export type SectionProps<E extends ElementType = 'section'> = PolymorphicProps<E>;
export type BadgeProps = ComponentPropsWithoutRef<'span'>;

export function Card<E extends ElementType = 'div'>({ as, children, tone = 'light', className, ...props }: CardProps<E>) {
  const Component: ElementType = as || 'div';
  return <Component {...props} className={cx('zaha-card', `zaha-card--${tone}`, className)}>{children}</Component>;
}

export function Section<E extends ElementType = 'section'>({ as, children, className, ...props }: SectionProps<E>) {
  const Component: ElementType = as || 'section';
  return <Component {...props} className={cx('zaha-section', className)}>{children}</Component>;
}

export function Badge({ children, className, ...props }: BadgeProps) {
  return <span {...props} className={cx('zaha-badge', className)}>{children}</span>;
}
