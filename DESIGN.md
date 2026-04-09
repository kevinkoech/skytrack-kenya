# Design Brief: Real-Time Environmental & Aviation Dashboard

## Summary
Aeronautical instrument precision interface for real-time weather, GPS, and aircraft tracking in Kenya. Dark mode monitoring dashboard with map-first layout, technical typography, and accent colors highlighting active hazards (aircraft amber, warnings red, elevation teal).

## Tone & Differentiation
Utilitarian precision. Anti-generic aviation dashboard — focus on data legibility, clean sensor readouts, and clear spatial hierarchy. No decoration; every pixel serves information flow.

## Color Palette

| Token              | OKLCH        | Purpose                          |
|--------------------|--------------|----------------------------------|
| background         | 0.12 0 0     | Deep ink primary surface         |
| card               | 0.18 0 0     | Data panel slightly elevated     |
| border             | 0.26 0 0     | Subtle separation between zones  |
| primary            | 0.65 0.16 254| Bright teal — elevation, success |
| accent             | 0.68 0.21 60 | Warm amber — aircraft threats    |
| destructive        | 0.65 0.19 22 | Red — weather warnings           |
| foreground         | 0.93 0 0     | Text, highest contrast           |

## Typography
- **Display**: Fraunces (serif, sparse — temperature callouts, altitude badges)
- **Body**: DM Sans (clean, technical, 14-16px)
- **Mono**: Geist Mono (data readouts, coordinates, flight info)

## Elevation & Depth
Cards stack with 1-2px borders on `bg-card`. No shadows; depth from lightness difference and borders. Minimal radius (0.25rem).

## Structural Zones
| Zone          | Treatment                                      |
|---------------|------------------------------------------------|
| Map (center)  | Full-bleed, Kenya-focused, user blue dot      |
| Top panel     | Weather summary: temp/humidity/pressure cards |
| Right sidebar | Altitude badge, timezone, current weather     |
| Bottom panel  | Aircraft radar list (callsign, alt, speed)    |

## Component Patterns
- **Cards**: `bg-card border border-border rounded-sm`
- **Data badges**: `bg-primary text-primary-foreground font-mono text-data`
- **Aircraft blips**: `bg-accent text-accent-foreground` with directional vector overlay
- **Warnings**: `bg-destructive text-destructive-foreground` for alerts

## Motion
Smooth transitions (0.3s cubic-bezier). Pulsing dot on user location (pulse-dot, 2s cycle). Aircraft blips fade in/out as they enter/exit tracking radius.

## Constraints
- Minimal borders and separators (AA+ contrast maintained)
- No full-page gradients or blur effects
- Real-time data updates must not cause layout shift
- Kenya map always visible as primary context

## Signature Detail
User location as a pulsing blue dot over map. Aircraft as amber directional vectors. Temperature display in serif (Fraunces) for visual hierarchy.
