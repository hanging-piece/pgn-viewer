import type { Key } from "@lichess-org/chessground/types";
import type { Evaluation } from "chessops/pgn";
import clsx from "clsx";
import { ChessKnightIcon, Loader2Icon, SettingsIcon, type LucideProps } from "lucide-react";
import { useCallback, useEffect, useEffectEvent, useState } from "react";
import { toast } from "sonner";

import { ChessBoard, type BoardArrow } from "@/components/ChessBoard";
import { parsePgnToGame, type ParsedGame } from "@/helpers/pgn";
import type { BlackOrWhite } from "@/types";

import { AnnotationBlock } from "./AnnotationBlock";
import { MoveControls } from "./MoveControls";
import { MoveItem } from "./MoveItem";

interface PgnViewerProps {
  pgn?: string;
  boardOrientation?: BlackOrWhite;
  allowPgnEditing?: boolean;
}

type Tab = "game" | "advanced";

/**
 * Initial FEN for the starting position
 */
export const INITIAL_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";

export const PgnViewer: React.FC<PgnViewerProps> = ({
  pgn: pgnProp = "",
  allowPgnEditing = false,
  boardOrientation: boardOrientationProp = "white",
}) => {
  const [pgn, setPgn] = useState(pgnProp);
  const [boardOrientation, setBoardOrientation] = useState<BlackOrWhite>(boardOrientationProp);
  const [game, setGame] = useState<ParsedGame | null>(null);

  const [currentMoveIndex, setCurrentMoveIndex] = useState(-1);
  const [arrows, setArrows] = useState<Array<BoardArrow>>([]);

  const [previewLastMove, setPreviewLastMove] = useState<[Key, Key] | undefined>(undefined);
  const [previewEvaluation, setPreviewEvaluation] = useState<Evaluation | null>(null);

  // Tab state
  const [activeTab, setActiveTab] = useState<Tab>("game");

  const moves = game?.moves || [];

  // Get current move data
  const currentMove = currentMoveIndex >= 0 ? moves[currentMoveIndex] : null;

  let currentMoveForBoard = { san: "", fen: INITIAL_FEN };
  if (currentMove) {
    currentMoveForBoard = currentMove;
  }

  const previousMove: [Key, Key] | undefined =
    previewLastMove || (currentMove ? [currentMove.from as Key, currentMove.to as Key] : undefined);

  // Player and event metadata
  const whiteName = game?.headers.get("White") || "";
  const blackName = game?.headers.get("Black") || "";
  const whiteElo = game?.headers.get("WhiteElo") || game?.headers.get("WhiteELO") || "";
  const blackElo = game?.headers.get("BlackElo") || game?.headers.get("BlackELO") || "";
  const result = game?.headers.get("Result") || "";

  // Determine winner from result string
  let winner: "white" | "black" | "draw" | undefined;
  if (result === "1-0") {
    winner = "white";
  } else if (result === "0-1") {
    winner = "black";
  } else if (result === "1/2-1/2" || result === "0.5-0.5") {
    winner = "draw";
  }

  // Compute move annotations for the board (show quality indicator badge on current move only)
  const moveAnnotations = (() => {
    if (!game) {
      return [];
    }

    const currentMove = game.moves[currentMoveIndex];
    if (!currentMove) {
      return [];
    }

    const quality = currentMove.getQuality();
    if (!quality) {
      return [];
    }

    return [
      {
        square: currentMove.to as Key,
        quality,
      },
    ];
  })();

  const parsePGN = (pgnText: string) => {
    try {
      const parsed = parsePgnToGame(pgnText);
      if (parsed.moves.length === 0) {
        throw new Error("No valid moves found in PGN");
      }

      setGame(parsed);
      setCurrentMoveIndex(0);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to parse PGN");
      setGame(null);
    }
  };

  const onPGNChange = useEffectEvent(parsePGN);

  // Auto-parse PGN when provided as prop
  useEffect(() => {
    if (pgnProp && pgnProp.trim()) {
      onPGNChange(pgnProp);
    } else {
      setActiveTab("advanced");
    }
  }, [pgnProp]);

  const handlePGNSubmit = () => {
    if (pgn.trim()) {
      parsePGN(pgn);
      setActiveTab("game");
    }
  };

  const handleMoveClick = (index: number) => {
    setCurrentMoveIndex(index);
  };

  const goToFirst = useCallback(() => {
    if (!game) {
      return;
    }

    setCurrentMoveIndex(0);
  }, [game]);

  const goToLast = useCallback(() => {
    if (!game) {
      return;
    }

    const lastIndex = game.moves.length - 1;
    setCurrentMoveIndex(lastIndex);
  }, [game]);

  const flipBoard = () => {
    setBoardOrientation((prev) => (prev === "white" ? "black" : "white"));
  };

  const incrementMoveIndex = useCallback(
    (offset: number) => {
      if (!game) {
        return;
      }

      const newIndex = Math.max(-1, Math.min(currentMoveIndex + offset, game.moves.length - 1));
      setCurrentMoveIndex(newIndex);
    },
    [game, currentMoveIndex],
  );

  const goToNext = useCallback(() => {
    incrementMoveIndex(1);
  }, [incrementMoveIndex]);

  const goToPrevious = useCallback(() => {
    incrementMoveIndex(-1);
  }, [incrementMoveIndex]);

  // Auto-show arrows when navigating to a move with an explanation
  useEffect(() => {
    // or if we don't have a game or valid move index
    if (!game || currentMoveIndex < 0) {
      return;
    }

    // or if we don't have a current move
    const currentMove = game.moves[currentMoveIndex];
    if (!currentMove) {
      console.error(`No current move found for move index ${currentMoveIndex} (length: ${game.moves.length})`);
      return;
    }

    switch (currentMove.getQuality()) {
      case "inaccuracy":
      case "mistake":
      case "blunder":
        {
          const bestVariation = currentMove.variations?.[0];
          if (!bestVariation) {
            setArrows([]);
            return;
          }

          const bestMove = bestVariation[0];
          if (!bestMove) {
            console.error(`No best move found for move index ${currentMoveIndex}`);
            setArrows([]);
            return;
          }

          setArrows([
            {
              orig: currentMove.from as Key,
              dest: currentMove.to as Key,
              brush: "red",
            },
            {
              orig: bestMove.from as Key,
              dest: bestMove.to as Key,
              brush: "green",
            },
          ]);
        }
        break;
      default:
        setArrows([]);
        return;
    }
  }, [currentMoveIndex, game]);

  // Keyboard navigation for moves
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) {
        return;
      }

      switch (e.key) {
        case "ArrowLeft":
          e.preventDefault();
          e.stopPropagation();
          goToPrevious();
          break;
        case "ArrowRight":
          e.preventDefault();
          e.stopPropagation();
          goToNext();
          break;
        case "ArrowUp":
          e.preventDefault();
          e.stopPropagation();
          goToFirst();
          break;
        case "ArrowDown":
          e.preventDefault();
          e.stopPropagation();
          goToLast();
          break;
        default:
          break;
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [goToFirst, goToLast, goToNext, goToPrevious]);

  const tabs: {
    label: string;
    value: Tab;
    onClick: () => void;
    Icon: React.ForwardRefExoticComponent<Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>>;
    isLoading?: boolean;
  }[] = [
    {
      label: "Game",
      value: "game",
      Icon: ChessKnightIcon,
      onClick() {
        if (activeTab === this.value) {
          return;
        }

        setActiveTab(this.value);

        setPreviewLastMove(undefined);
        setPreviewEvaluation(null);
      },
    },

    {
      label: "Advanced",
      value: "advanced",
      Icon: SettingsIcon,
      onClick() {
        setActiveTab(this.value);
      },
    },
  ];

  return (
    <div className="h-screen w-full p-4 sm:p-6 overflow-scroll">
      <div className="h-full flex flex-col lg:grid lg:grid-cols-2 lg:grid-rows-1 lg:gap-6 landscape:grid landscape:grid-cols-2 landscape:grid-rows-1 landscape:gap-6">
        {/* Left Column: Board */}
        <div className="shrink-0 flex flex-col gap-3 overflow-y-auto min-h-0">
          <div className="flex flex-col gap-3 max-w-[50vh]  max-lg:landscape:max-w-[70vh] lg:max-w-[80vh] mx-auto w-full">
            {/* Chessboard */}
            <ChessBoard
              theme="green"
              move={currentMoveForBoard}
              previousMove={previousMove}
              arrows={arrows}
              orientation={boardOrientation}
              evaluation={previewEvaluation || currentMove?.evaluation || { pawns: 0.0 }}
              players={{
                white: { name: whiteName || "White", elo: whiteElo || "-" },
                black: { name: blackName || "Black", elo: blackElo || "-" },
              }}
              winner={winner}
              moveAnnotations={moveAnnotations}
            />
          </div>

          {moves.length > 0 && (
            <MoveControls
              goToFirst={goToFirst}
              goToLast={goToLast}
              goToNext={goToNext}
              goToPrevious={goToPrevious}
              flipBoard={flipBoard}
            />
          )}
        </div>

        {/* Right Column: Tabbed Panel */}
        <div className="grow mt-4 flex flex-col text-xs lg:text-sm min-h-96 lg:h-full lg:mt-0 landscape:h-full landscape:mt-0">
          {/* Tab Headers */}
          <div className="flex gap-1 mb-2 shrink-0 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.value}
                onClick={() => tab.onClick()}
                className={clsx(
                  "px-2 font-medium transition pb-1 border-b-2 flex items-center gap-1 text-xs shrink-0",
                  {
                    "text-white border-emerald-500": activeTab === tab.value,
                    "text-neutral-400 border-transparent hover:text-neutral-300": activeTab !== tab.value,
                  },
                )}
              >
                {!tab.isLoading && <tab.Icon className="w-3 h-3 lg:w-4 lg:h-4" />}
                {tab.isLoading && <Loader2Icon className="w-3 h-3 lg:w-4 lg:h-4 animate-spin" />}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="bg-neutral-900/60 border border-neutral-600/50 rounded-xl p-4 lg:p-5 shadow-lg shadow-black/20 flex flex-col flex-1 overflow-y-auto">
            {/* Game Tab */}
            <div className={clsx({ hidden: activeTab !== "game" })}>
              {moves.length === 0 && (
                <div className="text-neutral-500 text-center py-12">
                  <p className="text-sm opacity-60">Load a PGN from Advanced tab to see moves</p>
                </div>
              )}
              {moves.length > 0 && (
                <div className="space-y-1.5 flex-1">
                  {(() => {
                    const rows: React.ReactNode[] = [];
                    for (let i = 0; i < moves.length; ) {
                      // Capture current indices to avoid closure issues
                      const whiteIndex = i;
                      const blackIndex = i + 1;

                      const isWhite = i % 2 === 0;
                      const moveNumber = Math.floor(i / 2) + 1;
                      const move = moves[i];
                      const annotationType = move.getQuality();
                      const bestLine = move.variations?.[0];
                      const hasAnnotation = !!annotationType && !!bestLine?.length;
                      const hasSimpleAnnotation = !hasAnnotation && move.textComments.length > 0;

                      if (isWhite) {
                        // White's move
                        const blackMove = moves[blackIndex];
                        const blackAnnotationType = blackMove ? blackMove.getQuality() : null;
                        const blackBestLine = blackMove?.variations?.[0];
                        const blackHasAnnotation = !!blackAnnotationType && !!blackBestLine?.length;
                        const blackHasSimpleAnnotation =
                          !blackHasAnnotation && blackMove?.textComments.length
                            ? blackMove.textComments.length > 0
                            : false;

                        if (hasAnnotation) {
                          // Full annotation with best line
                          // White has annotation: show white alone, then comment
                          rows.push(
                            <div key={`row-${whiteIndex}`} className="flex gap-1.5 items-stretch">
                              <span className="text-neutral-400 text-xs sm:text-sm font-semibold w-6 shrink-0 flex items-center justify-center opacity-75">
                                {moveNumber}.
                              </span>
                              <MoveItem
                                key={`move-${whiteIndex}`}
                                move={move}
                                index={whiteIndex}
                                isSelected={whiteIndex === currentMoveIndex}
                                onClick={handleMoveClick}
                                className="rounded-md"
                              />
                              <div className="flex-1 px-2 py-1" />
                            </div>,
                          );
                          // Annotation comment with best line
                          rows.push(<AnnotationBlock key={`ann-${whiteIndex}`} moves={moves} moveIndex={whiteIndex} />);
                          i++;

                          // Now show black's move on continuation row: ... | black
                          if (blackMove) {
                            rows.push(
                              <div key={`row-${blackIndex}`} className="flex gap-1.5 items-stretch">
                                <span className="text-neutral-500 text-xs sm:text-sm w-6 shrink-0 flex items-center justify-center opacity-60">
                                  ...
                                </span>
                                <div className="flex-1 px-2 py-1" />
                                <MoveItem
                                  key={`move-${blackIndex}`}
                                  move={blackMove}
                                  index={blackIndex}
                                  isSelected={blackIndex === currentMoveIndex}
                                  onClick={handleMoveClick}
                                />
                              </div>,
                            );
                            if (blackHasAnnotation) {
                              rows.push(
                                <AnnotationBlock key={`ann-${blackIndex}`} moves={moves} moveIndex={blackIndex} />,
                              );
                            } else if (blackHasSimpleAnnotation) {
                              rows.push(
                                <AnnotationBlock
                                  key={`ann-${blackIndex}`}
                                  moves={moves}
                                  moveIndex={blackIndex}
                                  isSimple
                                />,
                              );
                            }
                            i++;
                          }
                        } else if (hasSimpleAnnotation) {
                          // Simple annotation without best line (e.g., "Black resigns." or opening name)
                          rows.push(
                            <div key={`row-${whiteIndex}`} className="flex gap-1.5 items-stretch">
                              <span className="text-neutral-400 text-xs sm:text-sm font-semibold w-6 shrink-0 flex items-center justify-center opacity-75">
                                {moveNumber}.
                              </span>
                              <MoveItem
                                move={move}
                                index={whiteIndex}
                                isSelected={whiteIndex === currentMoveIndex}
                                onClick={handleMoveClick}
                                className="rounded-md"
                              />
                              <div className="flex-1 px-2 py-1" />
                            </div>,
                          );
                          // Simple annotation comment
                          rows.push(
                            <AnnotationBlock key={`ann-${whiteIndex}`} moves={moves} moveIndex={whiteIndex} isSimple />,
                          );
                          i++;

                          // Now show black's move on continuation row: ... | black
                          if (blackMove) {
                            rows.push(
                              <div key={`row-${blackIndex}`} className="flex gap-1.5 items-stretch">
                                <span className="text-neutral-500 text-xs sm:text-sm w-6 shrink-0 flex items-center justify-center opacity-60">
                                  ...
                                </span>
                                <div className="flex-1 px-2 py-1" />
                                <MoveItem
                                  move={blackMove}
                                  index={blackIndex}
                                  isSelected={blackIndex === currentMoveIndex}
                                  onClick={handleMoveClick}
                                />
                              </div>,
                            );
                            if (blackHasAnnotation) {
                              rows.push(
                                <AnnotationBlock key={`ann-${blackIndex}`} moves={moves} moveIndex={blackIndex} />,
                              );
                            } else if (blackHasSimpleAnnotation) {
                              rows.push(
                                <AnnotationBlock
                                  key={`ann-${blackIndex}`}
                                  moves={moves}
                                  moveIndex={blackIndex}
                                  isSimple
                                />,
                              );
                            }
                            i++;
                          }
                        } else if (blackHasAnnotation || blackHasSimpleAnnotation) {
                          // White has no annotation but black has annotation (full or simple): show white | black then annotation
                          rows.push(
                            <div key={`row-${whiteIndex}`} className="flex gap-1.5 items-stretch">
                              <span className="text-neutral-400 text-xs sm:text-sm font-semibold w-6 shrink-0 flex items-center justify-center opacity-75">
                                {moveNumber}.
                              </span>
                              <MoveItem
                                move={move}
                                index={whiteIndex}
                                isSelected={whiteIndex === currentMoveIndex}
                                onClick={handleMoveClick}
                                className="rounded-md"
                              />
                              <MoveItem
                                move={blackMove!}
                                index={blackIndex}
                                isSelected={blackIndex === currentMoveIndex}
                                onClick={handleMoveClick}
                              />
                            </div>,
                          );
                          i++;

                          // Black's annotation
                          if (blackHasAnnotation) {
                            rows.push(
                              <AnnotationBlock key={`ann-${blackIndex}`} moves={moves} moveIndex={blackIndex} />,
                            );
                          } else if (blackHasSimpleAnnotation) {
                            rows.push(
                              <AnnotationBlock
                                key={`ann-${blackIndex}`}
                                moves={moves}
                                moveIndex={blackIndex}
                                isSimple
                              />,
                            );
                          }
                          i++;
                        } else {
                          // Neither has annotation: show both moves together
                          rows.push(
                            <div key={`row-${whiteIndex}`} className="flex gap-1.5 items-stretch">
                              <span className="text-neutral-400 text-xs sm:text-sm font-semibold w-6 shrink-0 flex items-center justify-center opacity-75">
                                {moveNumber}.
                              </span>
                              <MoveItem
                                move={move}
                                index={whiteIndex}
                                isSelected={whiteIndex === currentMoveIndex}
                                onClick={handleMoveClick}
                                className="rounded-md"
                              />
                              {blackMove ? (
                                <MoveItem
                                  move={blackMove}
                                  index={blackIndex}
                                  isSelected={blackIndex === currentMoveIndex}
                                  onClick={handleMoveClick}
                                />
                              ) : (
                                <div className="flex-1 px-2 py-1" />
                              )}
                            </div>,
                          );
                          i++;
                          if (blackMove) i++;
                        }
                      } else {
                        // Shouldn't happen in normal flow, but handle edge case
                        i++;
                      }
                    }

                    return rows;
                  })()}
                </div>
              )}
            </div>

            {/* Advanced Tab */}
            <div
              className={clsx({ hidden: activeTab !== "advanced", "flex flex-col flex-1": activeTab === "advanced" })}
            >
              {/* FEN Display */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-neutral-300 mb-2 uppercase tracking-wide">FEN</label>
                <input
                  type="text"
                  value={currentMoveForBoard.fen}
                  readOnly
                  className="w-full px-3 py-2 bg-neutral-900 border border-neutral-600 rounded text-sm text-neutral-300 cursor-not-allowed"
                />
              </div>

              {/* PGN Input */}
              <div className="mb-4 flex-1 min-h-30 flex flex-col">
                <label className="block text-sm font-semibold text-neutral-300 mb-2 uppercase tracking-wide">PGN</label>
                <textarea
                  value={pgn.trim()}
                  onChange={(e) => setPgn(e.target.value)}
                  readOnly={allowPgnEditing ? false : !!pgnProp}
                  placeholder="Paste your PGN here (with or without headers)"
                  className="flex-1 w-full px-3 py-2 bg-neutral-900 border border-neutral-600 rounded text-sm text-neutral-200 placeholder-neutral-500 focus:outline-none focus:border-neutral-400 focus:ring-1 focus:ring-neutral-400 resize-none"
                />
              </div>

              {(allowPgnEditing || !pgnProp) && (
                <button
                  onClick={handlePGNSubmit}
                  className="w-full px-4 py-2 bg-neutral-700 hover:bg-neutral-600 rounded font-semibold text-sm transition"
                >
                  Load PGN
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
