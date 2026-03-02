# PGN Viewer

A fully-responsive PGN viewer in React using Lichess's chessground and chessops libraries, open-sourced from [Hanging Piece](https://hangingpiece.com).

![PGN Viewer Screenshot](docs/img/ss-combined.png)

## Features

- Full PGN parsing with headers, moves, evaluations, and annotations
- Move navigation via arrow keys, control buttons, or clicking moves, and sound effects
- Evaluation bar showing pawn advantage and mate-in calculations
- Move quality indicators (??, ?, ?!, !, !!, !¡)
- Annotation blocks with best line variations
- Board flipping with white/black orientation
- Multiple board themes (green, dark-gray)
- Fully responsive design for mobile, tablets and desktop

## Tech Stack

- React 19 + TypeScript, Vite, Tailwind v4
- [@lichess-org/chessground](https://github.com/lichess-org/chessground) (board rendering)
- [chessops](https://github.com/niklasf/chessops) (PGN parsing, move validation, FEN generation)
- lucide-react for icons and sonner for toasts

## Quick Start

Install dependencies:

```bash
pnpm install
```

Run the dev server:

```bash
pnpm dev
```

Build for production:

```bash
pnpm build
```

Lint code:

```bash
pnpm lint
```

## Usage

```tsx
import { PgnViewer } from "@/components/PgnViewer";

const myPGN = `
[Event "My Game"]
[Site "Chess.com"]
[Date "2026.01.28"]
[White "Player 1"]
[Black "Player 2"]
[Result "1-0"]

1. e4 e5 2. Nf3 Nc6 3. Bb5 1-0
`;

function App() {
  return <PgnViewer pgn={myPGN} />;
}

export default App;
```

## Props

| Prop               | Type               | Default | Description                     |
| ------------------ | ------------------ | ------- | ------------------------------- |
| `pgn`              | string             | ""      | PGN string to parse and display |
| `boardOrientation` | "white" \| "black" | "white" | Initial board orientation       |
| `allowPgnEditing`  | boolean            | false   | Allow users to edit PGN input   |

## Project Structure

```
src/
├── components/
│   ├── ChessBoard/           # Board component with themes, eval bar, player info
│   │   ├── ChessPiece.tsx    # Piece icons for move list
│   │   ├── index.tsx         # Main ChessBoard component
│   │   └── style.css         # Board themes and animations
│   └── PgnViewer/            # Main viewer component
│       ├── AnnotationBlock.tsx       # Move annotations with best line
│       ├── EvalBar.tsx               # Evaluation bar with sigmoid scaling
│       ├── MoveControls.tsx          # Navigation buttons
│       ├── MoveItem.tsx              # Individual move in move list
│       ├── MoveQualityIcon.tsx       # Quality badge icons (??, ?, etc.)
│       ├── TellMeWhy.tsx             # Hanging Piece's AI explanation button
│       └── index.tsx                 # Main PgnViewer component
├── helpers/
│   ├── move-quality.ts       # Move quality helpers (colors, symbols, classes)
│   └── pgn.ts                # PGN parsing using chessops
├── utils/
│   └── dom.ts                # DOM utilities (scroll centering)
├── types.ts                  # Shared types
├── App.tsx                   # Demo app with sample PGN
├── main.tsx                  # React entry point
└── index.css                 # Global styles and Tailwind imports
```

## Key Components

### PgnViewer

Main component that orchestrates the board and move list. Manages:

- PGN parsing and move state
- Move navigation and keyboard controls
- Board orientation and eval bar
- Tab switching between Game and Advanced views

### ChessBoard

Renders the chessboard using Chessground. Supports:

- Two themes (green, dark-gray)
- Player info with Elo ratings and winner indicators
- Move arrows and annotation badges
- Check highlighting and last move indication
- Sound effects for moves, captures, castling, and checks

### EvalBar

Displays evaluation advantage using a sigmoid curve. Shows:

- White vs black advantage percentages
- Mate-in calculations
- Flips based on board orientation

## PGN Parsing

Uses chessops to parse PGN files. Extracts:

- Game headers (Event, Site, Date, Players, Elos, Result, etc.)
- Moves with SAN notation
- Evaluations (pawns or mate-in)
- NAGs (Numeric Annotation Glyphs) for move quality
- Clock times per move
- Text comments and variations

## Move Quality System

Parses NAGs to classify moves:

- Blunder (??) - NAG 4
- Mistake (?) - NAG 2
- Inaccuracy (?!) - NAG 6

Annotations show best line variations from PGN variations.

## Development Notes

- Strict TypeScript enabled with path aliases (@/ points to src/)
- SWC for fast React compilation
- Chessground board coordinates are responsive
- Board sounds require `/audio/` directory with move-self.mp3, capture.mp3, castle.mp3, move-check.mp3

## License

Licensed under GNU General Public License v3.0. See LICENSE for details.

This is the same PGN viewer used in production at Hanging Piece.
