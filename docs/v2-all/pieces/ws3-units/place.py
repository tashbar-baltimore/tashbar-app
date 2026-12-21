# Level 3 Word Study: where each delivered scene's growing pieces go (WS3-1/WS3-2 arrived 2026-12-21; placed by session_018i8rBvbTFErWYRpi4WkiFq).
# GROW[n] = (size in % of the scene width, [[x, y, turn], ...] in % of the scene): each first-try right answer puts the next piece on the
# empty thing the picture was drawn with (a bin, a shelf, a basket, a nest, the track), so the place fills back in, as the story says.
# WRITE[n] = where he writes each word (the letter boxes) when the default middle (50, 46) would cover the thing that grows.
GROW = {
 1: (6, [[22, 16], [34, 16], [46, 16], [58, 16], [22, 34], [34, 34], [46, 34], [58, 34]]),        # the empty bins fill
 2: (6, [[30, 18], [42, 18], [54, 18], [66, 18], [30, 32], [42, 32], [54, 32], [66, 32]]),        # paint cans on the shelves
 3: (6, [[14, 33], [22, 33], [30, 33], [38, 33], [46, 33], [54, 33], [62, 33], [70, 33]]),        # the baskets fill
 4: (8, [[28.5, 10], [56, 16], [71, 23], [78.5, 26], [42, 14], [64, 20]]),                          # the dark lamps light
 5: (8, [[16, 30], [30, 30], [44, 28], [58, 31], [70, 29], [23, 36], [37, 36], [51, 35]]),        # boats come back to the water
 6: (6, [[48, 17], [56, 17], [64, 17], [72, 17], [46, 31], [53, 31], [60, 31], [67, 31]]),        # instruments on the hooks
 7: (10, [[10, 39, -12], [18, 37, -12], [26, 35, -12], [34, 33, -10], [42, 32, -10], [50, 31, -8], [58, 30, -8], [66, 29, -6]]),   # planks go down
 8: (10, [[35, 46], [45, 46], [55, 46], [65, 46], [75, 46]]),                                      # cars couple on behind the engine
 9: (9, [[11, 26], [29, 26], [46, 26], [64, 26], [81, 26]]),                                       # each door opens
 10: (6, [[13, 35], [23, 35], [33, 35], [43, 35], [53, 35], [18, 30], [38, 30], [48, 30]]),       # the crates fill
 11: (6, [[8, 18], [14, 18], [44, 18], [52, 18], [76, 18], [84, 18], [11, 12], [48, 12]]),        # birds come home to the nests
 12: (6, [[22, 12], [30, 12], [38, 12], [46, 12], [54, 12], [62, 12], [70, 12], [78, 12]]),       # toys on the high shelf
 13: (9, [[8, 45], [17, 40], [26, 36], [35, 32], [44, 29], [5, 58], [14, 52], [52, 27]]),         # plants in the rows by the markers
 14: (6, [[10, 25], [22, 25], [10, 39], [22, 39], [31, 22], [31, 36], [50, 30], [57, 30]]),       # the shelves and the crate fill
 15: (6, [[26, 40], [31, 40], [38, 40], [43, 40], [50, 40], [55, 40], [61, 40], [66, 40]]),       # fruit in the four boxes
 16: (6, [[18, 13], [10, 24], [20, 24], [28, 24], [44, 30], [56, 30], [66, 40], [73, 40]]),       # the scoreboard and the bench
 17: (5, [[64, 37], [70, 37], [76, 37], [25, 33], [30, 46], [40, 46], [50, 46], [60, 46]]),       # goggles by the pool
 18: (6, [[8, 40], [16, 40], [24, 40], [8, 50], [16, 50], [24, 50], [53, 25], [53, 40]]),         # the case and the rack fill
 19: (7, [[18, 31], [26, 31], [34, 31], [42, 31], [50, 31], [58, 31], [66, 31], [72, 31]]),       # clothes on the line
 20: (7, [[34, 30], [42, 30], [50, 30], [58, 30], [66, 30], [38, 18], [50, 18], [62, 18]]),       # the sukkah frame fills
 21: (6, [[12, 70], [22, 61], [29, 53], [34, 46], [63, 52], [67, 47], [71, 42], [74, 38]]),       # caps and bags on the seats
 22: (6, [[22, 38], [30, 38], [38, 38], [46, 38], [54, 38], [62, 38], [70, 38], [78, 38]]),       # pots on the counter
 23: (7, [[30, 36], [38, 36], [46, 36], [64, 36], [72, 36], [10, 86], [22, 90], [90, 76]]),       # the flower beds and path
 24: (6, [[8, 48], [18, 48], [28, 38], [36, 38], [74, 38], [80, 38], [12, 44], [32, 34]]),        # the market tables fill
 25: (7, [[20, 68], [28, 66], [36, 64], [14, 74], [26, 74], [38, 70], [8, 64], [22, 60]]),        # the picnic on the blanket
 26: (8, [[10, 26], [24, 26], [40, 24], [54, 24], [66, 24], [74, 22], [17, 32], [48, 32]]),       # animals in the three yards
 27: (8, [[8, 32], [18, 36], [28, 34], [40, 38], [50, 40], [62, 35], [70, 30], [34, 44]]),        # the shore and the pier
 28: (6, [[9, 22], [17, 22], [9, 34], [17, 34], [9, 46], [17, 46], [40, 66], [60, 66]]),          # the shelves and the table fill
}
WRITE = {
 8: {'x': 50, 'y': 76, 'w': 44},    # under the track: the cars couple on at y 46
 15: {'x': 50, 'y': 78, 'w': 44},   # on the ground: the fruit boxes are at y 40
 22: {'x': 50, 'y': 62, 'w': 44},   # on the cabinet: the pots go on the counter at y 38
 17: {'x': 44, 'y': 84, 'w': 44},   # on the deck: the goggles are at y 33-46 (review r1)
 18: {'x': 46, 'y': 84, 'w': 40},   # on the floor: the case and the rack are at y 25-50 (review r1)
 21: {'x': 46, 'y': 84, 'w': 36},   # in the aisle: the caps are on the seats at y 38-70 (review r1)
}
