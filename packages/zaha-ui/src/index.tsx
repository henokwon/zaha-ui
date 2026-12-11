import React, { type ComponentPropsWithoutRef, type ElementType, type ReactNode } from 'react';
import { shapePoints, shapePolygon } from './geometry.ts';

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

export type InputProps = Omit<ComponentPropsWithoutRef<'input'>, 'children'> & {
  label: string;
  description?: ReactNode;
  error?: ReactNode;
  containerClassName?: string;
};

/** A labeled input with connected helper and error messages. */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, description, error, id, className, containerClassName, 'aria-describedby': describedBy, 'aria-invalid': invalid, ...props }, ref,
) {
  const generatedId = React.useId();
  const inputId = id || `zaha-input-${generatedId}`;
  const hasDescription = description !== undefined && description !== null && description !== false && description !== '';
  const hasError = error !== undefined && error !== null && error !== false && error !== '';
  const descriptionId = `${inputId}-description`;
  const errorId = `${inputId}-error`;
  const descriptions = [describedBy, hasDescription && descriptionId, hasError && errorId].filter(Boolean).join(' ') || undefined;
  return <div className={cx('zaha-input-group', containerClassName)}>
    <label className="zaha-input-label" htmlFor={inputId}>{label}</label>
    <input {...props} ref={ref} id={inputId} className={cx('zaha-input', className)} aria-describedby={descriptions} aria-invalid={hasError ? true : invalid} />
    {hasDescription && <div className="zaha-input-description" id={descriptionId}>{description}</div>}
    {hasError && <div className="zaha-input-error" id={errorId}>{error}</div>}
  </div>;
});
export { Dialog, type DialogProps } from './dialog.tsx';

export { Navigation, type NavigationProps, type NavigationLink } from './navigation.tsx';

export type SurfacePreset = 'calm' | 'flow';
export type SurfaceProps = ComponentPropsWithoutRef<'div'> & { preset?: SurfacePreset };

const surfaceShapes: Record<SurfacePreset, string> = {
  calm: shapePolygon(shapePoints(3.5, 0.04, 2)),
  flow: shapePolygon(shapePoints(2.6, 0.16, 3)),
};

/** A decorative geometry layer behind ordinary, unclipped content. */
export function Surface({ preset = 'calm', className, children, ...props }: SurfaceProps) {
  return <div {...props} className={cx('zaha-surface', className)}>
    <div className="zaha-surface-shape" aria-hidden="true" style={{ clipPath: surfaceShapes[preset] }} />
    <div className="zaha-surface-content">{children}</div>
  </div>;
}