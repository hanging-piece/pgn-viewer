import { PgnViewer } from "@/components/PgnViewer";

const DEFAULT_PGN = `
[Event "rated rapid game"]
[Site "https://lichess.org/H1gnXaU3"]
[Date "2026.01.28"]
[Round "-"]
[White "imperatortheking"]
[Black "biraj21"]
[Result "0-1"]
[GameId "H1gnXaU3"]
[UTCDate "2026.01.28"]
[UTCTime "08:03:08"]
[WhiteElo "1855"]
[BlackElo "1901"]
[WhiteRatingDiff "-5"]
[BlackRatingDiff "+5"]
[Variant "Standard"]
[TimeControl "600+0"]
[ECO "D01"]
[Opening "Rapport-Jobava System"]
[Termination "Time forfeit"]
[Annotator "lichess.org"]

1. d4 { [%eval 0.15] [%clk 0:10:00] } 1... d5 { [%eval 0.27] [%clk 0:10:00] }
2. Nc3 { [%eval -0.07] [%clk 0:09:58] } 2... Nf6 { [%eval 0.0] [%clk 0:09:57] }
3. Bf4 { [%eval -0.1] [%clk 0:09:57] } 3... e6 { [%eval -0.05] [%clk 0:09:55] } { D01 Rapport-Jobava System }
4. e3 { [%eval -0.22] [%clk 0:09:54] } 4... a6 { [%eval 0.0] [%clk 0:09:53] }
5. Bd3 { [%eval -0.13] [%clk 0:09:49] } 5... h6 { [%eval 0.18] [%clk 0:09:51] }
6. Nf3 { [%eval 0.0] [%clk 0:09:45] } 6... Bb4 { [%eval 0.32] [%clk 0:09:38] }
7. O-O { [%eval 0.36] [%clk 0:09:39] } 7... O-O { [%eval 0.35] [%clk 0:09:34] }
8. a3 { [%eval 0.48] [%clk 0:09:29] } 8... Bxc3 { [%eval 0.47] [%clk 0:09:02] }
9. bxc3 { [%eval 0.51] [%clk 0:09:29] } 9... Nc6 { [%eval 0.7] [%clk 0:08:46] }
10. c4 { [%eval 0.73] [%clk 0:09:23] } 10... dxc4 { [%eval 0.71] [%clk 0:08:39] }
11. Bxc4 { [%eval 0.7] [%clk 0:09:21] } 11... Ne7 { [%eval 1.01] [%clk 0:08:20] }
12. h3 { [%eval 0.77] [%clk 0:08:39] } 12... b5 { [%eval 0.77] [%clk 0:08:10] }
13. Bd3 { [%eval 0.73] [%clk 0:08:31] } 13... Bb7 { [%eval 0.74] [%clk 0:08:07] }
14. c4 { [%eval 0.93] [%clk 0:08:20] } 14... c6? { (0.93 → 2.55) Mistake. Be4 was best. } { [%eval 2.55] [%clk 0:07:43] } (14... Be4 15. Bxe4 Nxe4 16. c5 f6 17. Qc2 Ng5 18. Nd2 Nf7 19. Bh2 e5 20. dxe5)
15. c5 { [%eval 2.56] [%clk 0:08:04] } 15... Bc8 { [%eval 2.67] [%clk 0:07:33] }
16. a4 { [%eval 2.14] [%clk 0:06:13] } 16... Ned5?! { (2.14 → 3.03) Inaccuracy. Nfd5 was best. } { [%eval 3.03] [%clk 0:07:21] } (16... Nfd5 17. Bd6 a5 18. Rc1 bxa4 19. Bb1 Re8 20. e4 Nc7 21. Qxa4 Ba6 22. Rfe1)
17. Bd6 { [%eval 3.04] [%clk 0:06:03] } 17... Re8 { [%eval 3.0] [%clk 0:07:09] }
18. axb5?! { (3.00 → 1.97) Inaccuracy. Qb3 was best. } { [%eval 1.97] [%clk 0:05:59] } (18. Qb3 Bd7 19. a5 Ne7 20. e4 Rf8 21. Bc2 Ne8 22. Bg3 Ra7 23. Rfe1 Bc8) 18... cxb5 { [%eval 1.88] [%clk 0:06:58] }
19. Bxb5?! { (1.88 → 0.97) Inaccuracy. Ne5 was best. } { [%eval 0.97] [%clk 0:04:49] } (19. Ne5 Bb7 20. Qf3 b4 21. Rfb1 a5 22. Bb5 Qc8 23. c6 Ba6 24. Rxa5 Qd8) 19... Nc3 { [%eval 1.08] [%clk 0:06:55] }
20. Qd3?? { (1.08 → -2.89) Blunder. Bxe8 was best. } { [%eval -2.89] [%clk 0:03:24] } (20. Bxe8 Nxd1 21. Bc6 Nxe3 22. fxe3 Bd7 23. Bb7 Bb5 24. Rfb1 Rc8 25. Bxa6 Bxa6) 20... Nxb5 { [%eval -2.62] [%clk 0:06:53] }
21. Bh2 { [%eval -2.94] [%clk 0:03:17] } 21... Bb7 { [%eval -3.02] [%clk 0:06:45] }
22. Nd2?! { (-3.02 → -4.06) Inaccuracy. Ne5 was best. } { [%eval -4.06] [%clk 0:03:02] } (22. Ne5 Nd7 23. f3 Nxe5 24. Bxe5 f6 25. Bg3 Qd7 26. Rfd1 Red8 27. Qc4 Kh8) 22... e5 { [%eval -3.87] [%clk 0:06:15] }
23. Nb3 { [%eval -4.29] [%clk 0:02:40] } 23... Qd5 { [%eval -4.25] [%clk 0:05:33] }
24. f3 { [%eval -4.18] [%clk 0:02:27] } 24... e4 { [%eval -4.07] [%clk 0:05:21] }
25. Qc2 { [%eval -4.04] [%clk 0:02:10] } 25... exf3 { [%eval -4.12] [%clk 0:05:19] }
26. Rxf3 { [%eval -4.19] [%clk 0:02:06] } 26... Nh5? { (-4.19 → -1.98) Mistake. Qe6 was best. } { [%eval -1.98] [%clk 0:04:36] } (26... Qe6 27. Rxf6 Qxf6 28. Be5 Rxe5 29. dxe5 Qe6 30. Rd1 Bd5 31. Na5 Qxe5 32. Nc4)
27. Rf5 { [%eval -1.91] [%clk 0:01:51] } 27... Qe6 { [%eval -1.8] [%clk 0:03:39] }
28. Rxh5? { (-1.80 → -3.19) Mistake. Re5 was best. } { [%eval -3.19] [%clk 0:01:14] } (28. Re5 Qg6 29. Qxg6 fxg6 30. Rc1 Be4 31. c6 Nf6 32. Nd2 Bd5 33. Rc5 Be6) 28... Qxe3+ { [%eval -3.03] [%clk 0:03:34] }
29. Kh1 { [%eval -3.09] [%clk 0:01:12] } 29... Be4 { [%eval -2.87] [%clk 0:02:52] }
30. Qb2 { [%eval -2.85] [%clk 0:00:37] } 30... g6?! { (-2.85 → -1.78) Inaccuracy. Rad8 was best. } { [%eval -1.78] [%clk 0:02:10] } (30... Rad8 31. Bg1 Qg3 32. Bh2 Qd3 33. Rg1 Rd5 34. Re5 Rexe5 35. dxe5 Nc7 36. Qa2)
31. Re5 { [%eval -1.63] [%clk 0:00:32] } 31... Nxd4?? { (-1.63 → 3.14) Blunder. Rxe5 was best. } { [%eval 3.14] [%clk 0:01:31] } (31... Rxe5 32. dxe5 Qxh3 33. Re1 Qh4 34. Rc1 Bd5 35. c6 Re8 36. Na5 Re6 37. Kg1)
32. Rxe8+ { [%eval 3.03] [%clk 0:00:30] } 32... Rxe8 { [%eval 3.16] [%clk 0:01:29] }
33. Qxd4?? { (3.16 → -1.95) Blunder. Nxd4 was best. } { [%eval -1.95] [%clk 0:00:26] } (33. Nxd4 Qxh3 34. c6 Qg4 35. c7 Bxg2+ 36. Qxg2 Qxd4 37. Rc1 Rc8 38. Bg3 h5) 33... Qxh3?? { (-1.95 → 5.07) Blunder. Qxb3 was best. } { [%eval 5.07] [%clk 0:01:22] } (33... Qxb3 34. Rf1 Bd5 35. Qd2 a5 36. Bf4 Qxh3+ 37. Kg1 Qh5 38. Rf2 a4 39. Bxh6)
34. Qxe4 { [%eval 4.88] [%clk 0:00:20] } 34... Rxe4 { [%eval 5.88] [%clk 0:01:19] }
35. gxh3 { [%eval 5.84] [%clk 0:00:18] } 35... Rc4 { [%eval 5.93] [%clk 0:01:10] }
36. Rxa6 { [%eval 5.41] [%clk 0:00:14] } 36... Rc3?! { (5.41 → 10.41) Inaccuracy. Rb4 was best. } { [%eval 10.41] [%clk 0:01:04] } (36... Rb4 37. Ra3 Rc4 38. Be5 g5 39. Bd4 Rb4 40. Kg1 Rb8 41. c6 Rc8 42. Ra6)
37. Ra3? { (10.41 → 4.87) Mistake. Ra8+ was best. } { [%eval 4.87] [%clk 0:00:10] } (37. Ra8+ Kg7 38. Be5+ f6 39. Bxc3 g5 40. c6 Kf7 41. c7 Ke6 42. c8=Q+ Kd5) 37... f5 { [%eval 5.07] [%clk 0:01:00] }
38. Be5 { [%eval 5.45] [%clk 0:00:09] } 38... Rxh3+ { [%eval 5.29] [%clk 0:00:56] }
39. Kg2 { [%eval 5.35] [%clk 0:00:06] } 39... Re3 { [%eval 5.49] [%clk 0:00:54] }
40. Ra8+ { [%eval 5.3] [%clk 0:00:06] } 40... Kf7 { [%eval 4.65] [%clk 0:00:52] }
41. Rf8+?? { (4.65 → -0.52) Blunder. c6 was best. } { [%eval -0.52] [%clk 0:00:04] } (41. c6 Rxe5 42. c7 Re2+ 43. Kf3 Rc2 44. c8=R Rxc8 45. Rxc8 h5 46. Nd4 Kf6) 41... Kxf8 { [%eval -0.7] [%clk 0:00:51] }
42. Kf2?? { (-0.70 → -5.66) Blunder. Bd6+ was best. } { [%eval -5.66] [%clk 0:00:02] } (42. Bd6+ Kf7 43. Nd4 Re4 44. Nf3 Ke6 45. Kf2 Rb4 46. Bf8 h5 47. Ng5+ Kd5) 42... Rxb3 { [%eval -5.25] [%clk 0:00:49] } { Black wins on time. } 0-1
`;

function App() {
  return <PgnViewer pgn={DEFAULT_PGN} allowPgnEditing />;
}

export default App;
