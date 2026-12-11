# Zaha: architectural and mathematical principles

Zaha UI draws inspiration from Zaha Hadid's exploration of movement, spatial relationships, landscape and abstraction. These are interpretations for interface design, not claims that a building or formula directly defines an interface. Her work includes both angular early studies and later flowing surfaces; curves are one option, not a requirement.

## Principles

- **Guide movement:** Make navigation and transitions clarify where a person is and what happens next.
- **Connect spaces:** Use continuity, rhythm and negative space to relate sections without weakening their hierarchy.
- **Shape with intent:** Use asymmetry, lines and curvature where they support content and meaning.
- **Adapt to context:** Preserve legibility, contrast, focus and touch targets across screen sizes and layouts.
- **Experiment responsibly:** Treat geometry as a starting point. Support reduced motion and keep decorative graphics separate from essential interaction.

## Shape study 01: superellipse and radial wave

The shape lab starts with a parametric superellipse, a family that includes an ellipse when `n = 2`. Larger values make the form more rectangular; `n = 1` gives a diamond-like contour. For an angle `t`, let `s(v, p) = sign(v) * |v|^p`:

```text
r(t) = 1 + A cos(k t)
x(t) = cx + a r(t) s(cos(t), 2/n)
y(t) = cy + b r(t) s(sin(t), 2/n)
```

`a` and `b` set the horizontal and vertical scales, `n` controls the contour, `A` is wave depth, and integer `k` controls the number of cycles. The lab samples 96 points from `0` inclusive to `2π` exclusive; CSS closes the polygon. It limits `n` to 1–5, `A` to 0–0.24 and `k` to 1–8, with fixed axes so its output stays inside the preview. The wave is a creative modification of a superellipse, not a claim about how Hadid generated a specific building.

Visit `/lab/` to experiment and select the generated CSS. It is a sampled polygon, not an exact curved path; evaluate it at the size where it will be used. Apply it to a decorative layer so clipped text and focus indicators remain usable. The lab contains no automatic animation. If future experiments introduce motion, provide a reduced-motion alternative.

The React `Surface` component uses two fixed, tested presets from the same geometry. Its shape is a separate decorative layer and does not clip its children. The geometry module has no React dependency; it is currently exported as `@zaha-ui/react/geometry` and can be moved to a standalone package when its API stabilizes.

Possible future studies include Bézier curves for paths, 3D surfaces, and responsive parameter ranges. Prototype and evaluate each before making it part of the component API.

## References

- [Zaha Hadid Foundation: About Zaha Hadid](https://zhfoundation.com/about-zaha-hadid)
- [Pritzker Prize: Hadid acceptance speech](https://www.pritzkerprize.com/sites/default/files/file_fields/field_files_inline/2004_Acceptance_Speech_0.pdf)
- [Wolfram MathWorld: Superellipse](https://mathworld.wolfram.com/Superellipse.html)
- [W3C: Reduced-motion media query](https://www.w3.org/WAI/WCAG22/Techniques/css/C39)